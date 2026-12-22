// Кубик Мудростей — Cloudflare Worker: serves the static site (public/) and a tiny favorites-sync API.
//
//   /api/health          GET → { ok: true }  (the page switches sync on only when this answers)
//   /api/favs/:key       GET → { favs: [ids], updated: <ms> }
//   /api/favs/:key       PUT { favs, updated } → stores it if it is newer than what is kept; returns what is kept
//
// "Ask someone" — a question from a wisdom sent to one person; answers open only to those who answered:
//   /api/ask             POST { wid, qi, lang, teen, name, answer? } → { id, k }   (k = the asker's secret)
//   /api/ask/:id         GET ?k=<secret> → { wid, qi, lang, teen, name, ownerAnswered, taken, role?, owner?, reply? }
//                        (answers are included only for the asker or the replier, and only once both answered)
//   /api/ask/:id/answer  POST { name?, answer } → { k, ...thread }  (the first person to answer becomes the replier)
//   /api/ask/:id/owner   POST { k, answer } → thread   (the asker adds their answer later)
// One Durable Object per question (Thread). Stored: wisdom id, question number, two names, two answers, times.
//
// Anonymous usage counters (Stats, one Durable Object): only "how many times per day", no cookies, ids or IPs stored.
//   /api/e               POST { e: <event>, … }  → adds one (or k, for "cards") to that day's total
//   /stats?k=<STATS_KEY> the numbers as a page (&days=7|30|90); /stats.json?k=… the same as data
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
  const m = await meta(env, url.origin);
  let id = url.pathname === "/" ? "default" : url.pathname.slice(3).replace(/\/+$/, "");
  let lang = url.searchParams.get("lang") === "en" ? "en" : "ru";
  let info, askLine = null;
  if (url.pathname.startsWith("/w/") && m._moved && id in m._moved) {   // merged or removed card: old links keep working
    const to = m._moved[id];
    return Response.redirect(url.origin + (to ? `/w/${to}` : "/") + url.search, 301);
  }
  if (url.pathname.startsWith("/a/")) {
    // a question someone sent: the preview shows who asks and the question, with the wisdom's picture
    const t = THREAD_RE.test(id) ? await threadInfo(env, id) : null;
    if (!t || !m[t.wid]) return Response.redirect(url.origin + "/", 302);
    lang = t.lang; id = t.wid;
    const q = (m[id].q || {})[lang] || [];
    const asks = lang === "en" ? `${t.name || "Someone"} asks you` : `${t.name || "Тебя"} спрашивает`;
    askLine = { title: asks, text: q[t.qi] || m[id][lang].title };
  }
  if (id !== "default" && !m[id]) return Response.redirect(url.origin + "/", 302);
  info = (m[id] || {})[lang];
  const res = await env.ASSETS.fetch(new Request(url.origin + "/"));
  if (!info || !(res.headers.get("content-type") || "").includes("text/html")) return res;

  const en = lang === "en", brand = en ? "Wisdom Dice" : "Кубик Мудростей";
  const site = m._site || { count: 0, articles: 0, order: [] };
  const deck = en ? `a curated deck of ${site.count} life wisdoms from ${site.articles} articles`
                  : `курируемая колода из ${site.count} мудростей из ${site.articles} статей`;
  const home = id === "default" && !askLine;
  const title = askLine ? `${askLine.title} · ${brand}` : home ? `${brand} — ${en ? "a curated deck of life wisdoms" : "курируемая колода мудростей"}` : `${info.title} · ${brand}`;
  const description = askLine ? askLine.text : home
    ? (en ? `Wisdom Dice is ${deck} on psychology, philosophy and personal growth. One card at a time: the essence, why it works, an example and a question to discuss.`
          : `Кубик Мудростей — ${deck} о психологии, философии и саморазвитии. По одной карточке: суть, объяснение, пример и вопрос для разговора.`)
    : `${info.essence} ${info.why || ""}`.trim().slice(0, 300);
  const path = home ? "/" : `/w/${id}`;
  const pageUrl = askLine ? url.origin + url.pathname : `${url.origin}${path}${en ? "?lang=en" : ""}`;
  const image = `${url.origin}/og/${id}-${lang}.jpg?v=${info.h}`;
  const tags = [
    ["og:type", home ? "website" : "article"], ["og:site_name", brand], ["og:title", askLine ? askLine.title : info.title], ["og:description", askLine ? askLine.text : info.essence],
    ["og:url", pageUrl], ["og:image", image], ["og:image:width", "1200"], ["og:image:height", "630"],
    ["og:locale", en ? "en_US" : "ru_RU"],
  ].map(([p, c]) => `<meta property="${p}" content="${attr(c)}">`).join("") +
    `<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${attr(pageUrl)}">` +
    (askLine ? '<meta name="robots" content="noindex">' :
      `<link rel="alternate" hreflang="ru" href="${url.origin}${path}"><link rel="alternate" hreflang="en" href="${url.origin}${path}?lang=en">` +
      `<link rel="alternate" hreflang="x-default" href="${url.origin}${path}">`) +
    `<link rel="sitemap" type="application/xml" href="/sitemap.xml">` +
    `<script type="application/ld+json">${jsonLd(m, id, lang, home, pageUrl, image, deck, url.origin).replace(/</g, "\\u003c")}</script>`;

  const out = new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", lang); } })
    .on("head", { element(el) {
      if (url.pathname !== "/") el.prepend('<base href="/">', { html: true }); // relative paths keep working under /w/ and /a/
      el.append(tags, { html: true });
    } })
    .on("title", { element(el) { el.setInnerContent(title); } })
    .on('meta[name="description"]', { element(el) { el.setAttribute("content", description); } })
    // the same text the app shows, already in the HTML: search engines and AI crawlers that don't run JavaScript can read it
    // (the app replaces it with the interactive card as soon as its script runs)
    .on("#list", { element(el) { if (!askLine) el.setInnerContent(home ? homeHTML(m, lang, deck) : wisdomHTML(m, id, lang), { html: true }); } })
    .transform(res);
  const headers = new Headers(out.headers);
  headers.set("cache-control", "no-cache");
  return new Response(out.body, { status: 200, headers });
}

const text = s => attr(s).replace(/>/g, "&gt;");

function wisdomHTML(m, id, lang) {
  const w = m[id][lang], src = m[id].src || {}, en = lang === "en", q = (m[id].q || {})[lang] || [];
  return `<article class="seo"><p>${en ? "Wisdom Dice · a curated deck" : "Кубик Мудростей · курируемая колода"}</p>
<h1>${text(w.title)}</h1><p><strong>${text(w.essence)}</strong></p><p>${text(w.why || "")}</p>
${w.example ? `<p>${en ? "Example" : "Пример"}: ${text(w.example)}</p>` : ""}
${q.length ? `<h2>${en ? "Questions to think about" : "Вопросы, чтобы подумать"}</h2><ul>${q.map(x => `<li>${text(x)}</li>`).join("")}</ul>` : ""}
${w.tags ? `<p>${en ? "Topics" : "Темы"}: ${text(w.tags.join(", "))}</p>` : ""}
${src.kind === "book"
  ? `<p>${en ? "From the book" : "Из книги"} «${text(en ? src.title || "" : src.titleRu || src.title || "")}», ${text(en ? src.author || "" : src.authorRu || src.author || "")}.</p>`
  : `<p>${en ? "From the article" : "Из статьи"} <a href="${attr(src.url || "")}">${text(src.title || "")}</a>, ${text(src.author || "")}.</p>`}
<p><a href="/${en ? "?lang=en" : ""}">${en ? "All wisdoms in the deck" : "Все мудрости колоды"}</a></p></article>`;
}

function homeHTML(m, lang, deck) {
  const en = lang === "en", order = (m._site && m._site.order) || [];
  const items = order.filter(id => m[id]).map(id =>
    `<li><a href="/w/${id}${en ? "?lang=en" : ""}">${text(m[id][lang].title)}</a> — ${text(m[id][lang].essence)}</li>`).join("");
  return `<article class="seo"><h1>${en ? "Wisdom Dice" : "Кубик Мудростей"}</h1>
<p>${en ? `Wisdom Dice is ${deck}, chosen and rewritten by hand: one card at a time, with the essence, why it works, an example for adults and for teens, and questions to discuss with someone close.`
         : `Кубик Мудростей — ${deck}, отобранных и пересказанных вручную: по одной карточке, с сутью, объяснением, примером для взрослых и подростков и вопросами для разговора с близкими.`}</p>
<ul>${items}</ul></article>`;
}

function jsonLd(m, id, lang, home, pageUrl, image, deck, origin) {
  const en = lang === "en";
  const site = { "@type": "WebSite", "@id": `${origin}/#site`, name: en ? "Wisdom Dice" : "Кубик Мудростей", alternateName: en ? "Кубик Мудростей" : "Wisdom Dice",
    url: `${origin}/`, inLanguage: ["ru", "en"], description: en ? `${deck[0].toUpperCase()}${deck.slice(1)}.` : `${deck[0].toUpperCase()}${deck.slice(1)}.` };
  if (home) {
    const order = (m._site && m._site.order) || [];
    return JSON.stringify({ "@context": "https://schema.org", "@graph": [site, {
      "@type": "CollectionPage", url: pageUrl, name: site.name, description: site.description, inLanguage: lang, isPartOf: { "@id": site["@id"] },
      mainEntity: { "@type": "ItemList", numberOfItems: order.length, itemListElement: order.map((wid, i) => ({
        "@type": "ListItem", position: i + 1, url: `${origin}/w/${wid}${en ? "?lang=en" : ""}`, name: (m[wid] && m[wid][lang].title) || wid })) },
    }] });
  }
  const w = m[id][lang], src = m[id].src || {};
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [site, {
    "@type": "CreativeWork", url: pageUrl, name: w.title, headline: w.title, description: w.essence, text: `${w.essence} ${w.why || ""}`.trim(),
    image, inLanguage: lang, keywords: (w.tags || []).join(", "), isPartOf: { "@id": site["@id"] },
    isBasedOn: src.kind === "book" ? { "@type": "Book", name: src.title, author: { "@type": "Person", name: src.author } }
      : { "@type": "Article", name: src.title, url: src.url, author: { "@type": "Person", name: src.author } },
  }] });
}

// ── Book covers for the bookshelf ─────────────────────────────────────────────
// /api/cover/<book key> → the cover picture from Open Library (openlibrary.org, free and open), found by the book's
// search query from meta.json (_books). Cached at Cloudflare's edge for a month; 404 when no cover is found, and the
// app then shows its own drawn cover.
async function cover(request, env, url, ctx) {
  const key = url.pathname.slice("/api/cover/".length);
  if (!/^[a-z0-9-]{2,40}$/.test(key)) return bad("not found", 404);
  const cache = caches.default, cacheKey = new Request(url.origin + "/api/cover/v2/" + key);
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  const book = ((await meta(env, url.origin))._books || {})[key];
  if (!book) return bad("not found", 404);
  let res = null;
  const ua = { headers: { "user-agent": "wisdomdice.com bookshelf (contact via site)" } };
  const image = img => img.ok && (img.headers.get("content-type") || "").startsWith("image/")
    ? new Response(img.body, { headers: { "content-type": img.headers.get("content-type"),
        "cache-control": "public, max-age=2592000", "x-cover-source": "openlibrary.org" } }) : null;
  // 1) pinned editions (isbn in BOOKS) — exact cover, no guessing; default=false → 404 instead of a blank picture
  for (const isbn of book.isbn || []) {
    if (res) break;
    try { res = image(await fetch(`https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`, ua)); } catch (e) {}
  }
  // 2) otherwise search by the query (hyphens dropped: "Kabat-Zinn" reads as "Kabat NOT Zinn")
  if (!res) try {
    const q = encodeURIComponent(book.q.replace(/-/g, " "));
    const s = await fetch(`https://openlibrary.org/search.json?q=${q}&fields=cover_i,edition_count&limit=10`,
      { headers: { "user-agent": "wisdomdice.com bookshelf (contact via site)" } });
    const docs = s.ok ? ((await s.json()).docs || []) : [];
    const best = docs.filter(d => d.cover_i).sort((a, b) => (b.edition_count || 0) - (a.edition_count || 0))[0];
    if (best) res = image(await fetch(`https://covers.openlibrary.org/b/id/${best.cover_i}-M.jpg`, ua));
  } catch (e) {}
  if (!res) res = new Response("no cover", { status: 404, headers: { "cache-control": "public, max-age=3600" } });   // retry within the hour
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}

// ── Ask someone ───────────────────────────────────────────────────────────────
const THREAD_RE = /^[A-Za-z0-9]{16}$/;
const SECRET_RE = /^[A-Za-z0-9]{24}$/;
const MAX_ANSWER = 1000, MAX_NAME = 40;
const rand = n => {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789", b = crypto.getRandomValues(new Uint8Array(n));
  return [...b].map(x => abc[x % abc.length]).join("");
};
const clean = (v, max) => typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "";
const thread = (env, id) => env.THREAD.get(env.THREAD.idFromName(id));

async function threadInfo(env, id) {
  const r = await thread(env, id).fetch("https://t/info");
  return r.ok ? r.json() : null;
}

async function ask(request, env, path) {
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return bad("too large", 413);
  if (path === "/api/ask") {
    if (request.method !== "POST") return bad("method", 405);
    let b; try { b = await request.json(); } catch { return bad("invalid json"); }
    if (!b || !ID_RE.test(b.wid || "") || !Number.isInteger(b.qi) || b.qi < 0 || b.qi > 9) return bad("bad question");
    const id = rand(16), k = rand(24);
    const r = await thread(env, id).fetch("https://t/create", { method: "POST", body: JSON.stringify({
      wid: b.wid, qi: b.qi, lang: b.lang === "en" ? "en" : "ru", teen: !!b.teen,
      name: clean(b.name, MAX_NAME), answer: clean(b.answer, MAX_ANSWER), k,
    }) });
    if (!r.ok) return r;
    return json({ id, k });
  }
  const m = path.match(/^\/api\/ask\/([^/]+)(?:\/(answer|owner))?$/);
  if (!m || !THREAD_RE.test(m[1])) return bad("not found", 404);
  const stub = thread(env, m[1]);
  if (!m[2]) {
    if (request.method !== "GET") return bad("method", 405);
    const k = new URL(request.url).searchParams.get("k") || "";
    return stub.fetch("https://t/get?k=" + encodeURIComponent(SECRET_RE.test(k) ? k : ""));
  }
  if (request.method !== "POST") return bad("method", 405);
  let b; try { b = await request.json(); } catch { return bad("invalid json"); }
  const answer = clean(b && b.answer, MAX_ANSWER);
  if (!answer) return bad("empty answer");
  if (m[2] === "answer") return stub.fetch("https://t/answer", { method: "POST", body: JSON.stringify({ name: clean(b.name, MAX_NAME), answer, k: rand(24) }) });
  if (!SECRET_RE.test((b && b.k) || "")) return bad("bad key", 403);
  return stub.fetch("https://t/owner", { method: "POST", body: JSON.stringify({ k: b.k, answer }) });
}

// ===== Поддержать проект (Stripe, тот же аккаунт, что у Clock Out) =====
// Включается, только когда в Worker заданы секреты STRIPE_SECRET_KEY (restricted key, PaymentIntents: Write)
// и STRIPE_PUBLISHABLE_KEY — оба вставлены из Stripe, никогда не в чате и не в репозитории.
// Суммы живут здесь: страница присылает только «3», «5» или «10», цену подменить нельзя.
const PAY_CENTS = { 3: 300, 5: 500, 10: 1000 }, PAY_CURRENCY = "eur";
const payOn = env => !!(env.STRIPE_SECRET_KEY && /^pk_(live|test)_/.test(String(env.STRIPE_PUBLISHABLE_KEY || "").trim()));
const payHits = new Map();   // ip → недавние попытки (чтобы скрипт не долбил Stripe)
async function createPayment(request, env) {
  if (!payOn(env)) return bad("payments are not open yet", 503);
  let body; try { body = await request.json(); } catch { return bad("invalid json"); }
  const a = body && body.a, amount = PAY_CENTS[a];
  if (!amount) return bad("bad amount");
  const ip = request.headers.get("CF-Connecting-IP") || "x", now = Date.now();
  const recent = (payHits.get(ip) || []).filter(t => now - t < 10 * 60000);
  if (recent.length >= 12) return bad("too many tries, give it a few minutes", 429);
  recent.push(now); payHits.set(ip, recent);
  if (payHits.size > 5000) payHits.clear();
  const form = new URLSearchParams({
    amount: String(amount), currency: PAY_CURRENCY, "automatic_payment_methods[enabled]": "true",
    description: "Wisdom Dice support: €" + a, "metadata[support]": String(a), "metadata[site]": "wisdomdice.com",
  });
  let res;
  try {
    res = await fetch("https://api.stripe.com/v1/payment_intents", { method: "POST",
      headers: { Authorization: "Bearer " + String(env.STRIPE_SECRET_KEY).trim(), "Content-Type": "application/x-www-form-urlencoded" }, body: form });
  } catch (e) { console.log("stripe unreachable", e && e.message); return bad("payment is stuck, try again later", 502); }
  const d = await res.json().catch(() => ({}));
  if (!res.ok || !d.client_secret) { console.log("stripe payment_intents failed", res.status, d.error && d.error.message); return bad("payment is stuck, try again later", 502); }
  return json({ clientSecret: d.client_secret });
}

// ===== Anonymous usage counters =====
// One row per (day, event, wisdom, lang, ref, src, who, tod) with a count. Nothing about who the person is.
// back1 / back7 are filed under the day the person FIRST came (sent by the device), so each day's newcomers
// can be compared with how many of them returned the next day / on days 7–13.
const EVENTS = new Set(["landing", "new", "visit", "day", "back1", "back7", "cards", "cards3", "cards10", "fav", "share", "ask", "answer", "ai", "book", "install", "sup_open", "sup_pick", "sup_paid"]);
const tok = (v, re, dflt = "-") => (typeof v === "string" && re.test(v) ? v : dflt);
const dayStr = ms => new Date(ms).toISOString().slice(0, 10);
const statHits = new Map();   // ip → [count, window start], in memory only: a script can't flood the counters
async function track(request, env, url) {
  if (!env.STATS) return json({ ok: false }, 503);
  if (Number(request.headers.get("content-length") || 0) > 2048) return bad("too large", 413);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return bad("bad origin", 403);
  const ip = request.headers.get("cf-connecting-ip") || "-", now = Date.now(), h = statHits.get(ip);
  if (h && now - h[1] < 6e5) { if (++h[0] > 200) return json({ ok: false }, 429); }
  else { if (statHits.size > 5000) statHits.clear(); statHits.set(ip, [1, now]); }
  let b; try { b = JSON.parse(await request.text()); } catch { return bad("invalid json"); }
  if (!b || !EVENTS.has(b.e)) return bad("bad event");
  let day = dayStr(now), n = 1, w = "-";
  if (b.e === "back1" || b.e === "back7") {
    const c = tok(b.c, /^\d{4}-\d{2}-\d{2}$/, ""), age = c ? Math.round((Date.parse(day) - Date.parse(c)) / 864e5) : NaN;
    if (!(b.e === "back1" ? age >= 0 && age <= 2 : age >= 6 && age <= 14)) return bad("bad day");
    day = c;
  }
  if (b.e === "cards") { if (!Number.isInteger(b.k) || b.k < 1 || b.k > 300) return bad("bad count"); n = b.k; }
  if (typeof b.w === "string" && ID_RE.test(b.w)) { const m = await meta(env, url.origin); if (Object.hasOwn(m, b.w) && m[b.w].ru) w = b.w; }
  const row = [day, b.e, w, tok(b.l, /^(ru|en)$/), tok(b.r, /^[a-z0-9_-]{1,24}$/), b.s ? "app" : "web", b.n ? "new" : "back", tok(b.t, /^(morning|day|evening|night)$/), n];
  await env.STATS.get(env.STATS.idFromName("v1")).fetch("https://s/add", { method: "POST", body: JSON.stringify(row) });
  return json({ ok: true });
}
const sameKey = (a, b) => { if (!a || a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };
async function statsPage(env, url, asJson) {
  const key = String(env.STATS_KEY || "").trim(), closed = t => new Response(t, { status: 403, headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
  if (!key) return closed("Stats are closed: add the Cloudflare Secret STATS_KEY to the wisdomdice Worker.");
  if (!sameKey(url.searchParams.get("k") || "", key)) return closed("Wrong or missing ?k=");
  const days = Math.min(90, Math.max(1, Math.floor(Number(url.searchParams.get("days"))) || 30));
  const rows = await (await env.STATS.get(env.STATS.idFromName("v1")).fetch("https://s/rows?days=" + days)).json();
  if (asJson) return json({ days, rows });
  return new Response(statsHTML(rows, days, key, await meta(env, url.origin)), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" } });
}
function statsHTML(rows, days, k, m) {
  const sum = f => rows.reduce((a, x) => f(x) ? a + x.n : a, 0), ev = (e, f) => sum(x => x.e === e && (!f || f(x)));
  const pct = (a, b) => b ? Math.round(a / b * 100) + "%" : "—", avg = (a, b) => b ? (a / b).toFixed(1) : "—";
  const table = (head, list) => list.length ? `<div class="scroll"><table><tr>${head.map(h => `<th>${text(h)}</th>`).join("")}</tr>${list.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ""}>${text(c)}</td>`).join("")}</tr>`).join("")}</table></div>` : '<p class="muted">Пока пусто.</p>';
  const visits = ev("visit"), today = Date.now();
  // возвращаемость считаем только по тем дням, у которых срок уже прошёл
  const ripe = d => x => x.day <= dayStr(today - d * 864e5), n1 = ev("new", ripe(2)), n7 = ev("new", ripe(15));
  const big = [["Визиты", visits, `${pct(ev("visit", x => x.who === "back"), visits)} — вернувшиеся`], ["Новые люди", ev("new"), "устройства, впервые"],
    ["Карточек за визит", avg(ev("cards"), visits), `${ev("cards")} всего`], ["Дошли до 3 карточек", pct(ev("cards3"), visits), `до 10 — ${pct(ev("cards10"), visits)}`],
    ["Вернулись назавтра", pct(ev("back1", ripe(2)), n1), `${ev("back1", ripe(2))} из ${n1} новых`], ["Вернулись через неделю", pct(ev("back7", ripe(15)), n7), `${ev("back7", ripe(15))} из ${n7} · цель ~20%`]];
  const COLS = [["visit", "Визиты"], ["day", "Устройств"], ["new", "Новые"], ["back1", "…назавтра"], ["back7", "…через неделю"], ["cards", "Карточки"], ["fav", "★"], ["share", "Поделились"], ["ask", "Спросили близкого"],
    ["answer", "Ответили"], ["ai", "Открыли ИИ"], ["book", "Книги"], ["install", "Установили"], ["landing", "Лендинг"], ["sup_open", "♥ открыли"], ["sup_pick", "♥ сумма"], ["sup_paid", "♥ оплатили"]];
  const dayList = [...new Set(rows.map(x => x.day))].sort().reverse();
  const split = (field, label, names = {}) => { const keys = [...new Set(rows.map(x => x[field]))];
    return table([label, "Визиты", "Новые", "Карточек за визит", "3+ карточки", "★", "Поделились"], keys.map(v => { const f = x => x[field] === v, vis = ev("visit", f);
      return [names[v] || v, vis, ev("new", f), avg(ev("cards", f), vis), pct(ev("cards3", f), vis), ev("fav", f), ev("share", f)]; }).sort((a, b) => b[1] - a[1])); };
  const ids = [...new Set(rows.filter(x => x.w !== "-").map(x => x.w))];
  const top = ids.map(id => { const c = e => ev(e, x => x.w === id); return [(m[id] && m[id].ru.title) || id, c("fav"), c("share"), c("ask"), c("ai")]; })
    .sort((a, b) => (b[1] + b[2] + b[3] + b[4]) - (a[1] + a[2] + a[3] + a[4])).slice(0, 20);
  const link = d => `<a href="?k=${encodeURIComponent(k)}&days=${d}"${d === days ? ' class="on"' : ""}>${d}</a>`;
  return `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Статистика — Кубик Мудростей</title><style>body{font:15px/1.5 system-ui,sans-serif;background:#efe7d8;color:#2e261b;margin:0;padding:18px}h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:26px 0 8px}
.wrap{max-width:900px;margin:0 auto}.big{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.big div{background:#faf5ea;border:1px solid #ddd0b9;border-radius:14px;padding:10px 14px}.big b{display:block;font-size:26px;line-height:1.2}.big small{color:#7b6c57}
table{border-collapse:collapse;width:100%;background:#faf5ea;font-size:13px}th,td{padding:6px 8px;border-bottom:1px solid #ddd0b9;text-align:left;white-space:nowrap}td.n{text-align:right}th{background:#ece1cd}
.scroll{overflow-x:auto;border-radius:12px}.muted{color:#7b6c57;font-size:13px}a{color:#2e261b;padding:4px}a.on{font-weight:700;text-decoration:none}</style></head><body><div class="wrap">
<h1>Кубик Мудростей — статистика</h1><p class="muted">Последние дни: ${[7, 30, 90].map(link).join(" · ")} · дни по UTC · без cookies и личных данных</p>
<div class="big">${big.map(([t, n, s]) => `<div>${text(t)}<b>${text(n)}</b><small>${text(s)}</small></div>`).join("")}</div>
<h2>По дням</h2>${table(["День", ...COLS.map(c => c[1])], dayList.map(d => [d, ...COLS.map(([e]) => ev(e, x => x.day === d))]))}
<p class="muted">«Назавтра» и «через неделю» стоят в строке дня, когда человек пришёл впервые.</p>
<h2>Откуда пришли</h2>${split("ref", "Источник", { "-": "напрямую", ask: "«Спросить близкого»", "card-link": "ссылка на карточку", landing: "лендинг" })}
<h2>Время суток</h2>${split("tod", "Когда", { morning: "утро 5–12", day: "день 12–18", evening: "вечер 18–24", night: "ночь 0–5" })}
<h2>Мудрости, на которые откликаются</h2>${table(["Мудрость", "★", "Поделились", "Спросили", "ИИ"], top)}
<h2>Язык</h2>${split("lang", "Язык")}
<h2>Новые и вернувшиеся</h2>${split("who", "Кто", { new: "первый день", back: "вернулись" })}
<h2>Приложение или браузер</h2>${split("src", "Где", { app: "приложение", web: "браузер" })}
</div></body></html>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // one address for everyone: the workers.dev address redirects pages to the real domain
    const home = env.CANONICAL_HOST;
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (home && !local && url.hostname !== home && !path.startsWith("/api/") &&
        (request.method === "GET" || request.method === "HEAD")) {
      return Response.redirect("https://" + home + path + url.search, 301);
    }

    if (path === "/stats" || path === "/stats.json") return statsPage(env, url, path.endsWith(".json"));
    if (path === "/" || path.startsWith("/w/") || path.startsWith("/a/")) return page(request, env, url);
    if (!path.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (path === "/api/health") return json({ ok: true });
    if (path === "/api/e") return request.method === "POST" ? track(request, env, url) : bad("method", 405);

    if (path === "/api/ask" || path.startsWith("/api/ask/")) return ask(request, env, path);
    if (path.startsWith("/api/cover/")) return cover(request, env, url, ctx);
    if (path === "/api/support/config") return json({ enabled: payOn(env), pk: payOn(env) ? String(env.STRIPE_PUBLISHABLE_KEY).trim() : "", currency: PAY_CURRENCY, amounts: Object.keys(PAY_CENTS).map(Number) });
    if (path === "/api/support") return request.method === "POST" ? createPayment(request, env) : bad("method", 405);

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

export class Thread {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS t (id INTEGER PRIMARY KEY CHECK (id = 1), wid TEXT, qi INTEGER, lang TEXT, teen INTEGER,
      name TEXT, answer TEXT, k TEXT, rname TEXT, ranswer TEXT, rk TEXT, created INTEGER, replied INTEGER)`);
  }
  row() { return this.sql.exec("SELECT * FROM t WHERE id = 1").toArray()[0] || null; }

  // what anyone with the link may see, plus both answers for the asker or the replier once both answered
  view(t, k) {
    const role = k && k === t.k ? "owner" : k && k === t.rk ? "reply" : null;
    const v = { wid: t.wid, qi: t.qi, lang: t.lang, teen: !!t.teen, name: t.name, rname: role ? t.rname : undefined,
      ownerAnswered: !!t.answer, taken: !!t.ranswer, role };
    if (role && t.answer && t.ranswer) { v.owner = t.answer; v.reply = t.ranswer; }
    else if (role === "owner" && t.answer) v.owner = t.answer;
    else if (role === "reply") v.reply = t.ranswer;
    return v;
  }

  async fetch(request) {
    const url = new URL(request.url), t = this.row();
    if (url.pathname === "/create") {
      if (t) return bad("exists", 409);
      const b = await request.json();
      this.sql.exec("INSERT INTO t (id, wid, qi, lang, teen, name, answer, k, created) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)",
        b.wid, b.qi, b.lang, b.teen ? 1 : 0, b.name, b.answer || null, b.k, Date.now());
      return json({ ok: true });
    }
    if (!t) return bad("not found", 404);
    if (url.pathname === "/info") return json({ wid: t.wid, qi: t.qi, lang: t.lang, name: t.name });
    if (url.pathname === "/get") return json(this.view(t, url.searchParams.get("k")));
    const b = await request.json();
    if (url.pathname === "/answer") {
      if (t.ranswer) return json({ error: "taken", ...this.view(t, null) }, 409);
      this.sql.exec("UPDATE t SET rname = ?, ranswer = ?, rk = ?, replied = ? WHERE id = 1", b.name, b.answer, b.k, Date.now());
      return json({ k: b.k, ...this.view(this.row(), b.k) });
    }
    if (url.pathname === "/owner") {
      if (b.k !== t.k) return bad("bad key", 403);
      this.sql.exec("UPDATE t SET answer = ? WHERE id = 1", b.answer);
      return json(this.view(this.row(), b.k));
    }
    return bad("not found", 404);
  }
}

// Anonymous counters: see track() above.
export class Stats {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS c (day TEXT, e TEXT, w TEXT, lang TEXT, ref TEXT, src TEXT, who TEXT, tod TEXT, n INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (day, e, w, lang, ref, src, who, tod))`);
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/add") {
      this.sql.exec(`INSERT INTO c (day, e, w, lang, ref, src, who, tod, n) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (day, e, w, lang, ref, src, who, tod) DO UPDATE SET n = n + excluded.n`, ...(await request.json()));
      return json({ ok: true });
    }
    if (url.pathname === "/rows") {
      const since = dayStr(Date.now() - (Number(url.searchParams.get("days")) - 1) * 864e5);
      return json(this.sql.exec("SELECT * FROM c WHERE day >= ? ORDER BY day", since).toArray());
    }
    return bad("not found", 404);
  }
}
