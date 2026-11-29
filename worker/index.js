// Мудрости дня — Cloudflare Worker: serves the static site (public/) and a tiny favorites-sync API.
//
//   /api/health          GET → { ok: true }  (the page switches sync on only when this answers)
//   /api/favs/:key       GET → { favs: [ids], updated: <ms> }
//   /api/favs/:key       PUT { favs, updated } → stores it if it is newer than what is kept; returns what is kept
//
// :key is a long random code made on the device (the personal link wisdomdice.com/#k-<key>). Whoever has the key
// can read and change that list, and nothing else: no accounts, no emails, only wisdom ids and a timestamp.
// One Durable Object per key (SQLite-backed, created automatically on first deploy).

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const bad = (msg, status = 400) => json({ error: msg }, status);

const KEY_RE = /^[A-Za-z0-9]{20,40}$/;
const ID_RE = /^[a-z0-9-]{1,40}$/;
const MAX_FAVS = 2000;
const MAX_BODY = 64 * 1024;

// ── Pages with link previews ──────────────────────────────────────────────────
// "/" and "/w/<id>" get the same index.html, with <title>, description and Open Graph tags filled in
// (from public/og/meta.json, made by tools/make_og.py), so a shared link shows the wisdom and its picture
// in Telegram, WhatsApp, iMessage… ?lang=en picks the English text and picture.
let META = null;
async function meta(env, origin) {
  if (!META) {
    const r = await env.ASSETS.fetch(new Request(origin + "/og/meta.json"));
    META = r.ok ? await r.json() : {};
  }
  return META;
}
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

async function page(request, env, url) {
  const id = url.pathname === "/" ? "default" : url.pathname.slice(3).replace(/\/+$/, "");
  const m = await meta(env, url.origin);
  if (id !== "default" && !m[id]) return Response.redirect(url.origin + "/", 302);
  const lang = url.searchParams.get("lang") === "en" ? "en" : "ru";
  const info = (m[id] || {})[lang];
  const res = await env.ASSETS.fetch(new Request(url.origin + "/"));
  if (!info || !(res.headers.get("content-type") || "").includes("text/html")) return res;

  const brand = lang === "en" ? "Wisdom of the day" : "Мудрости дня";
  const title = id === "default" ? brand : `${info.title} · ${brand}`;
  const pageUrl = id === "default" ? `${url.origin}/` : `${url.origin}/w/${id}${lang === "en" ? "?lang=en" : ""}`;
  const image = `${url.origin}/og/${id}-${lang}.jpg?v=${info.h}`;
  const tags = [
    ["og:type", "website"], ["og:site_name", brand], ["og:title", info.title], ["og:description", info.essence],
    ["og:url", pageUrl], ["og:image", image], ["og:image:width", "1200"], ["og:image:height", "630"],
    ["og:locale", lang === "en" ? "en_US" : "ru_RU"],
  ].map(([p, c]) => `<meta property="${p}" content="${attr(c)}">`).join("") +
    `<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${attr(pageUrl)}">`;

  const out = new HTMLRewriter()
    .on("head", { element(el) {
      if (id !== "default") el.prepend('<base href="/">', { html: true }); // relative paths keep working under /w/
      el.append(tags, { html: true });
    } })
    .on("title", { element(el) { el.setInnerContent(title); } })
    .on('meta[name="description"]', { element(el) { el.setAttribute("content", info.essence); } })
    .transform(res);
  const headers = new Headers(out.headers);
  headers.set("cache-control", "no-cache");
  return new Response(out.body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // one address for everyone: the workers.dev address redirects pages to the real domain
    const home = env.CANONICAL_HOST;
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (home && !local && url.hostname !== home && !path.startsWith("/api/") &&
        (request.method === "GET" || request.method === "HEAD")) {
      return Response.redirect("https://" + home + path + url.search, 301);
    }

    if (path === "/" || path.startsWith("/w/")) return page(request, env, url);
    if (!path.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (path === "/api/health") return json({ ok: true });

    const m = path.match(/^\/api\/favs\/([^/]+)$/);
    if (!m) return bad("not found", 404);
    if (!KEY_RE.test(m[1])) return bad("bad key");
    if (request.method !== "GET" && request.method !== "PUT") return bad("method", 405);
    if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return bad("too large", 413);

    const stub = env.VAULT.get(env.VAULT.idFromName(m[1]));
    return stub.fetch(request);
  },
};

export class Vault {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS favs (id INTEGER PRIMARY KEY CHECK (id = 1), list TEXT NOT NULL, updated INTEGER NOT NULL)");
  }

  read() {
    const row = this.sql.exec("SELECT list, updated FROM favs WHERE id = 1").toArray()[0];
    return row ? { favs: JSON.parse(row.list), updated: row.updated } : { favs: [], updated: 0 };
  }

  async fetch(request) {
    if (request.method === "GET") return json(this.read());

    let body;
    try { body = await request.json(); } catch { return bad("invalid json"); }
    const favs = body && body.favs, updated = body && body.updated;
    if (!Array.isArray(favs) || favs.length > MAX_FAVS || !favs.every(id => typeof id === "string" && ID_RE.test(id))) {
      return bad("bad favs");
    }
    if (!Number.isFinite(updated) || updated < 0) return bad("bad updated");

    // last change wins: an older copy from a device that was offline never overwrites a newer one
    const cur = this.read();
    if (updated >= cur.updated) {
      const list = [...new Set(favs)];
      this.sql.exec(
        "INSERT INTO favs (id, list, updated) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET list = excluded.list, updated = excluded.updated",
        JSON.stringify(list), updated,
      );
      return json({ favs: list, updated });
    }
    return json(cur);
  }
}
