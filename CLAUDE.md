# Кубик Мудростей — working agreement

## Two outputs, one codebase
- **Preview in Claude**: the "Кубик Мудростей" artifact (formerly «Мудрости дня»), https://claude.ai/artifact/1rud4aoCfxsRweVdnhgHLS (slug `06f7dfc0-fd5d-4001-8832-3b839729925f`).
  It is published from the files in `public/` (index.html, wisdoms.js, questions.js, bg-zen.jpg, manifest, icons; not `_headers`, `sw.js` or `og/`) with the Artifact tool's
  publish_files, mode `patch`. Same code as the site, nothing to build. localStorage there is separate from the live site.
- **Live site**: https://wisdomdice.com/ (Cloudflare Worker `wisdomdice`, auto-deploys on push to `main`).

## Loop
1. Every change (features, design, new articles): edit `public/` (and `worker/` for the API), run `node tests/check.mjs`, republish the preview artifact,
   commit to branch `dev` and push it. Pushing `dev` does not touch the live site.
2. When Nik says ship / deploy / go live: merge `dev` into `main` (fast-forward) and push. Tell him what went live.

Nik sends article links (often Medium, he has a subscription); Claude turns them into wisdoms and ships them.

## Adding a book
- Review page for new wisdoms: https://claude.ai/artifact/DQgtaaoRpoBzmiveHd2iHZ (slug `647c5a70-943b-495d-a1af-408aaa34b1ac`), built from `tools/review/` (`cat head.html data.js tail.html > index.html`, edit `data.js`). Nik marks ✓/✕ per idea and pastes the copied decisions into chat. Proposed ideas go there first, then the full drafted cards, before anything is added to the deck.
Nik doesn't always have new articles, so the deck also takes books, one at a time.
- First propose the book's key ideas in chat (title + one line each, overlaps with existing wisdoms marked, planned skips with reasons). Write nothing until Nik approves.
- Work from the book's text when Nik attaches it; otherwise say plainly the ideas come from general knowledge of the book. Paraphrase only, no long quotes.
- Then follow the article rules below. The `SOURCES` entry gets `kind: "book"`, `book: "<BOOKS key>"`, `titleRu`, `authorRu`, no `url`; add the book to `BOOKS` and as the first `refs` entry.
  The card then says «Из книги …» and the title opens the book on the shelf.

## Adding an article
- Read the article (Medium is paywalled: open it in Nik's Chrome via Claude in Chrome, where he is signed in).
- One wisdom per distinct idea; merge ideas that repeat within the article. Deep articles can give many wisdoms.
- Write every wisdom so it works for anyone: a narrow audience in the article (e.g. men dating women) becomes a general principle,
  with adult examples from work, family and partners and teen examples from friends, school and sport.
- Check every idea fits the format before adding it. A wisdom is a principle you can apply to life in many ways
  ("one hard thing a day", "say no boldly"). Skip narrow tactics and to-dos tied to a specific tool, platform or
  career move ("start a YouTube channel", "start a Substack", "record a video daily"). Tell Nik what was skipped and why.
- Duplicates: before skipping an idea that overlaps an existing wisdom, check whether it looks at the same thing
  from a new angle, offers a fresh metaphor or a different practical method. If it does, keep it as its own wisdom
  (word it around that new angle, not the shared core) and link it to the existing one in `RELATED_PAIRS`.
  Skip only true repeats that add nothing new.
- Depth over brevity: keep each wisdom concise, but never cut its depth to make the card short. If the idea needs the mechanism,
  the nuance (what it is NOT) or the trap behind it, write it out, even if `why` grows to 5–6 sentences.
- Every wisdom in Russian (default) and English: `title`, `essence` (one line), `why` (2–6 sentences, paraphrased, no long quotes), and two examples:
  `example` for adults (work, family, money, projects) and `exampleTeen` for teens (school, friends, sport, hobbies, phone).
  Title, essence and why must read well for both. The menu setting «Примеры: Взрослые / Подростки» picks which example shows (adults by default).
- Questions: give every new wisdom 2–4 questions in `public/questions.js` (`QUESTIONS[id]`), each of a different type:
  `recall` «Вспомни» (when this already happened to you), `check` «Проверь себя» (where you are in this trap now),
  `argue` «Поспорь» (when the wisdom doesn't hold — include it whenever it fits), `together` «Вдвоём» (to discuss with someone).
  Only the types that fit naturally. Short (~15 words), personal, no "right" answer, clean for a kid. Add `ruTeen`/`enTeen`
  only where the adult wording doesn't fit a teen (work, money, partner); otherwise one question serves both.
- References: give the article's `SOURCES` entry `refs: [{ kind, ru, en }]` — the books, authors, ideas and studies the article
  itself names and builds on (`kind`: book / person / idea / study). Only what the article actually mentions, never guessed; skip
  passing name-drops that carry no idea. The card shows them under «Опирается на» as chips linking to Wikipedia.
  For every `book` ref also add an entry to `BOOKS` in `public/wisdoms.js` (ru/en title, authors, `q` = Open Library search query,
  `hue` for the drawn fallback cover) and set `book: "<key>"` on the ref — it then appears on the bookshelf under the card.
- Give the article's `SOURCES` entry `added: "YYYY-MM-DD"` (today). Its wisdoms show as «Новое» for `NEW_DAYS` (7) days and get the ✦ Новое filter chip. The dice is random over the whole deck by default; new-first and newest-first order only if the person picks them in the menu.
- Merging or removing a wisdom: never just delete its id. Add it to `MOVED` in `public/wisdoms.js` (old id → new id, or "" if removed) so old `/w/<id>` links redirect and saved favorites follow.
- Tags from `TAGS` in `public/wisdoms.js`; add a new tag only if no existing one fits.
- Link each new wisdom to 1–3 similar ones in `RELATED_PAIRS`, preferably from other articles.
- Run `python3 tools/make_og.py` (link-preview pictures + `public/og/meta.json` for `/w/<id>`, plus `sitemap.xml`, `llms.txt`, `robots.txt`; only changed pictures are redrawn),
  then `node tests/check.mjs`, then follow the Loop above. Tell Nik how many wisdoms were added and the new total.

## Notes
- Every wisdom has its own address `wisdomdice.com/w/<id>` (`?lang=en` for English). The Worker fills in title and Open Graph tags
  from `public/og/meta.json`, so shared links show a preview picture. The address bar follows the open card; the ⤴ button on the card shares it.
- Search and AI discovery: the site is described everywhere as a curated deck («курируемая колода»). The Worker pre-renders each
  wisdom's text (and on `/` the list of all wisdoms) into `#list`, adds hreflang ru/en, canonical and schema.org JSON-LD
  (CreativeWork with `isBasedOn` the source article; CollectionPage + ItemList on `/`). `/a/` pages are `noindex`.
- «Спросить близкого»: the button under a question sends it to one person as `wisdomdice.com/a/<id>` (Worker `/api/ask`, one `Thread`
  Durable Object per question). The asker may answer first; the first person to answer becomes the replier; both answers show only to
  those two, once both answered. Devices keep their own threads (`wisdom-asks`, `wisdom-replies`, `wisdom-name`); the menu row «Ответы»
  lists them and a dot on the menu button marks a new answer. Answers are people's own text, shown only to the two of them.
  Sending needs the API, so in the Claude preview the sheet opens but the send button is off.
- Language: saved choice → `?lang=` in the link → first-visit guess from the browser languages (ru/uk/be/kk → Russian, else English),
  with a one-time «Showing English · Переключить на русский» hint. The guess is not saved; the server never guesses (`/` is Russian for SEO).
- Bookshelf: under the card, only the current article's books (no books → no shelf); the whole library opens from the shelf link and the menu row «Книжная полка». Covers come from Open Library via the Worker
  (`/api/cover/<key>`, edge-cached a month); without a cover — or in the Claude preview — a drawn cover in the book's `hue` shows.
  Never draw imitations of real covers. Store links: `AFFILIATES` in `index.html` (empty until Nik sends IDs; LitRes uses `lfrom`).
- Monetization and launch steps live in `GO-LIVE.md` (now donations: €3/€5/€10 via payment links). Tick items there as they get done.
- Landing page: `public/welcome.html`, served at `/welcome` (RU/EN, reads `wisdoms.js` and `questions.js` for live counts and real examples). The deck links to it from the menu row «О колоде»; it links back to the deck from the top bar, the CTAs and a floating «В колоду» button. Design preview: https://claude.ai/artifact/N6bgdjiNYmYQQySGf6eEAw (publish welcome.html there as index.html).
- Themes: two — light («бумага», warm paper palette with a faint grain) and dark. Until the person picks one with the button, the theme follows the time of day (light 7:00–20:00, dark otherwise, checked every minute); a pick is saved as `wisdom-skin` (an old saved "paper" means light). The landing page reads the same key, so both pages match.
- Bottom bar edges (same pattern as Question Dice): ♥ at the far left opens the support drawer (`openSupportSheet`: €3/€5/€10 → `support()`), ⤴ at the far right opens the share-the-deck drawer (`openDeckShare`: link preview with `og/default-<lang>.jpg` (drawn by `home_page` in make_og.py) and one gradient button: the OS share sheet on phones, copy link where there's none; shares the site root, not one card).
- Product icon: the golden cube (`public/cube.png`, favicon `favicon.png`, app icons `icon-*.png` on the paper background; source `tools/cube-512.png`). Used top-left in the deck, in the landing header and hero, and in every link-preview picture. The dice button in the bottom bar keeps its own icon (Nik will send one).
- Google AdSense: publisher `ca-pub-5281706440181269`. The AdSense script is in the `<head>` of `index.html` and `welcome.html`, and `public/ads.txt` authorizes it. Auto ads are OFF in AdSense; ads go only into a manual ad-unit card every 15th roll (`GAD` in `index.html`: slot `8688588230`, `gadCardHTML`; counter `wisdom-gad-rolls`; not in favorites or the Claude preview, where a placeholder shows). That card must move on only via its «Дальше» button, never on tap/swipe of the card (accidental clicks get AdSense accounts banned).
- Legal pages for AdSense: `/privacy` and `/contact` (`public/privacy.html`, `public/contact.html`, RU/EN, built by `python3 tools/legal.py`; contact email intrend.tallinn@gmail.com). Linked from the landing footer and a small row at the bottom of the deck menu (`legal-row`); in the sitemap. Edit the texts in `tools/legal.py`, not the HTML.
- Usage counters (same idea as Question Dice): `track()` in `index.html` → `POST /api/e` → `Stats` Durable Object, daily totals only (no cookies, ids or IPs). Page: `wisdomdice.com/stats` (`?days=7|30|90`; `/stats.json` for data), open to anyone, no key (Nik's decision, Dec 22, 2026), noindex. So never add anything personal to it.
  A visit = opening the deck or coming back after 30 minutes. The device remembers its first day (`wisdom-first`) and reports `back1` (next day) / `back7` (days 7–13), filed under the first day. New events go into `EVENTS` in `worker/index.js`; what is counted must stay described in `tools/legal.py`.
  Off in the Claude preview, for robots, and on devices that opened `/?me=1` (`/?me=0` turns it back on). Mark links in posts with `?ref=<source>`.
- Search: the 🔍 button at the top opens a sheet that searches title, essence, text, examples and author in both languages; an empty query lists the last 30 opened cards (`wisdom-seen`, per device).
- Favorites sync across devices through the personal link (`worker/index.js`, see README). Language, text size, filter and the dice "bag" stay per device. No accounts.
- The Claude preview has no API, so sync is off there (the menu says so); test sync with `npx wrangler dev`.
- If `worker/` or `wrangler.jsonc` changed, run the Worker locally and check `/api/health` and `/api/favs/:key` before shipping.
- Support card (replaced the ad simulation): every 10th card in random mode (`ADS_EVERY`, `adCardHTML`) asks to support the project with €3 / €5 / €10; the menu row «♥ Поддержать проект» opens it. Favorites mode never shows it.
  Payments use the same Stripe account as Clock Out: tapping an amount opens a sheet with Apple Pay / Google Pay (Express Checkout) and a card form fallback (`support()` in `index.html`).
  `POST /api/support` {a: 3|5|10} creates the PaymentIntent (amounts in `PAY_CENTS` in `worker/index.js`, so the page can't change the price); `/api/support/config` says whether it's on.
  It's on only when the `wisdomdice` Worker has the Cloudflare Secrets `STRIPE_SECRET_KEY` (restricted key, PaymentIntents: Write) and `STRIPE_PUBLISHABLE_KEY` — Nik pastes them himself, never in chat or the repo.
  The pay sheet is prepared in advance (`warmPay` in `index.html`): opening the ♥ drawer or showing the support card loads Stripe and mounts Apple/Google Pay and the card form into the hidden (`.parked`) pay sheet with deferred intent; choosing an amount only calls `elements.update({amount})` and slides the ready sheet in. The PaymentIntent is still created only at payment (`POST /api/support`).
  Until then (no keys and no `SUPPORT.links`) the whole support feature is hidden on the site (♥ button, menu row, the every-10th card; `supportOn` in `index.html`) and appears by itself once `/api/support/config` says enabled. The Claude preview always shows it. Whoever pays doesn't see the card for 30 days (`wisdom-supported`). No payments in the Claude preview.
- Nik shares the site with his kid: all text stays clean (no swearing or adult themes) even in adult examples.
