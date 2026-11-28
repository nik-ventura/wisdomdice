# Мудрости дня · Daily Wisdoms

A personal collection of wisdoms from articles Nik reads. One wisdom at a time, with the essence, an explanation and a real-life example, in Russian (default) and English. A big dice button gives a random one without repeats until every wisdom has come up.

Live: **https://wisdomdice.com/** (also https://wisdomdice.nikolay-lebedev.workers.dev/).

Plain HTML and JavaScript, no framework, no build step. Hosted as a static site on a Cloudflare Worker.

## Features

- One wisdom per screen, round dice button for the next random one (no repeats until the deck is used up)
- Topics (tags) with a multi-select filter; tap a tag on a card to filter by it
- "Related" links between similar wisdoms, across articles
- Favorites, text size, RU / EN, all remembered per device (localStorage)
- Add to home screen: works like an app on iPhone and Android

## Files

| Path | What it is |
| --- | --- |
| `public/wisdoms.js` | The collection: `SOURCES` (articles), `WISDOMS`, `RELATED_PAIRS`, `TAGS`. Edit this to add articles. |
| `public/index.html` | The app: layout, styles, logic, UI strings |
| `public/manifest.webmanifest`, `icon*.png`, `icon.svg` | Home-screen app name and icons |
| `public/_headers` | Cache headers (page and data always fresh) |
| `wrangler.jsonc` | Cloudflare Worker config: serves `public/` |
| `tests/check.mjs` | Validates the collection (ids, tags, sources, both languages, related links) |

## Run and check

```bash
npm run dev     # serve public/ on http://localhost:5173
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
