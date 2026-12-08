# Кубик Мудростей · Wisdom Dice

A personal collection of wisdoms from articles Nik reads. One wisdom at a time, with the essence, an explanation and a real-life example, in Russian (default) and English. A big dice button gives a random one without repeats until every wisdom has come up.

Live: **https://wisdomdice.com/** (also https://wisdomdice.nikolay-lebedev.workers.dev/).

Plain HTML and JavaScript, no framework, no build step. One Cloudflare Worker serves the site and a tiny favorites-sync API.

## Features

- One wisdom per screen, round dice button for the next random one (no repeats until the deck is used up)
- Topics (tags) with a multi-select filter; tap a tag on a card to filter by it
- "Related" links between similar wisdoms, across articles
- Favorites, text size, RU / EN, remembered per device (localStorage)
- Personal sync link: favorites follow you to any device via wisdomdice.com/#k-<key>, no account
- Add to home screen: works like an app on iPhone and Android

## Files

| Path | What it is |
| --- | --- |
| `public/wisdoms.js` | The collection: `SOURCES` (articles), `WISDOMS`, `RELATED_PAIRS`, `TAGS`. Edit this to add articles. |
| `public/index.html` | The app: layout, styles, logic, UI strings |
| `public/manifest.webmanifest`, `icon*.png`, `icon.svg` | Home-screen app name and icons |
| `public/_headers` | Cache headers (page and data always fresh) |
| `worker/index.js` | The Worker: serves `public/`, `/api/health`, `/api/favs/:key` (one Durable Object per key) |
| `wrangler.jsonc` | Cloudflare Worker config: assets, Durable Object `Vault`, `CANONICAL_HOST` redirect |
| `tests/check.mjs` | Validates the collection (ids, tags, sources, both languages, related links) |

## Run and check

```bash
npm run dev     # serve public/ on http://localhost:5173 (no sync)
npx wrangler dev  # site + sync API on http://127.0.0.1:8787
npm run check   # validate wisdoms.js
```

## Adding an article

1. Add the article to `SOURCES` with a short key.
2. Add its wisdoms to `WISDOMS` with ids `<key>-<n>`, `tags` from `TAGS` (add a tag there if needed), and `ru` and `en` versions of `title`, `essence`, `why`, `example`.
3. Link similar wisdoms in `RELATED_PAIRS`.
4. Run `npm run check`, commit, push to `main`. Cloudflare redeploys in about a minute.

## Deploy

Cloudflare Worker `wisdomdice`, connected to this repo (Workers & Pages → wisdomdice → Settings → Build):
no build command, deploy command `npx wrangler deploy`. Every push to `main` goes live.
Live: https://wisdomdice.com/ (custom domain: Worker → Settings → Domains & Routes → Add → Custom domain).

## Favorites sync

The first ★ on a device creates a random 24-character key and a personal link `https://wisdomdice.com/#k-<key>`
(shown in the menu with a Copy button). Opening the link on another device adopts the key and merges what was there.
The server keeps one list per key, `{ favs: [ids], updated }`; the newest change wins, so removals don't come back.
No accounts, no emails, nothing else stored. Whoever has the link can see and change that list; a lost link can't be recovered.

| Route | What it does |
| --- | --- |
| `GET /api/health` | `{ ok: true }`. The page turns sync on only when this answers (the Claude preview has no API, so it stays local). |
| `GET /api/favs/:key` | `{ favs, updated }` |
| `PUT /api/favs/:key` | `{ favs, updated }`, stored if newer than the kept copy; returns the kept copy |

Storage is a SQLite-backed Durable Object (`Vault`), created automatically on the first deploy; nothing to set up by hand.
