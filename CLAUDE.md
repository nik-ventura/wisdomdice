# Мудрости дня — working agreement

Live site: https://wisdomdice.com/ (Cloudflare Worker `wisdomdice`, auto-deploys on push to `main`).

Nik sends article links (often Medium, he has a subscription); Claude turns them into wisdoms and ships them.

## Adding an article
- Read the article (Medium is paywalled: open it in Nik's Chrome via Claude in Chrome, where he is signed in).
- One wisdom per distinct idea; merge ideas that repeat within the article.
- Every wisdom in Russian (default) and English: `title`, `essence` (one line), `why` (2–4 sentences, paraphrased, no long quotes), `example` (a concrete, everyday situation).
- Tags from `TAGS` in `public/wisdoms.js`; add a new tag only if no existing one fits.
- Link each new wisdom to 1–3 similar ones in `RELATED_PAIRS`, preferably from other articles.
- Run `node tests/check.mjs`, commit to `main`, push. Cloudflare redeploys automatically. Tell Nik how many wisdoms were added and the new total.

## Notes
- The app keeps favorites, language, text size, filter and the dice "bag" in localStorage per device; there is no server or accounts.
- Nik shares the site with his kid, so keep content suitable for a young reader.
