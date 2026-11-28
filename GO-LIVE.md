# Мудрости дня — Go-live plan

Live at https://wisdomdice.com. Right now it's for Nik and his son. The money parts below (ads, the $3 ad-free purchase)
are a **learning project**: set them up properly once here, so the same playbook works for any future project.
Nothing here is urgent; tick items as they get done.

Legend: `[x]` done · `[ ]` to do · **Nik** = needs Nik's account or decision · **Claude** = Claude builds it.

---

## 1. Foundation (done)

- [x] Static site + Worker on Cloudflare, auto-deploy from GitHub `main` (`dev` for work in progress)
- [x] Domain wisdomdice.com bought at Cloudflare Registrar, connected to the Worker
- [x] Preview in Claude (artifact) → `dev` → "ship" → `main` loop (see `CLAUDE.md`)
- [x] Favorites sync via personal link (Worker + Durable Object, no accounts)
- [x] Home-screen app (manifest + icons)
- [x] Ad card + "Remove ads — $3" flow, as a **simulation** (no real ads, no real payment)

## 2. Legal basics (needed before any ads or payments)

- [ ] **Claude** — Privacy page `wisdomdice.com/privacy`: who runs the site (Nikolay Lebedev, contact email), what is stored
      (favorites list per sync key, nothing personal), cookies/ads (Google AdSense once enabled), how to ask for deletion.
      Google's consent banner needs this URL.
- [ ] **Claude** — Footer/menu links: Privacy · Privacy settings (re-open the consent banner) · Contact
- [ ] **Nik** — Decide the contact email for the site (could reuse intrend.tallinn@gmail.com)
- [ ] **Nik** — Decide the age framing: general audience that kids may use (recommended) vs. made for kids.
      Either way, ads go out with Google's child-safe age tag and non-personalized mode.

## 3. Ads with Google AdSense (learning)

How it works: you rent out ad space; advertisers bid per view; you earn per 1,000 views (RPM).
A wisdom site is "low-intent" content: expect roughly $0.50–2 per 1,000 ad views. With an ad every 5th card,
1,000 visitors × 20 cards a month ≈ 4,000 ad views ≈ $2–8 a month. Real money only starts at tens of thousands of visitors.

- [ ] **Nik** — Create an AdSense account (adsense.google.com), add wisdomdice.com, fill in payment + tax details
- [ ] **Nik** — Send Claude the publisher ID (`pub-…`)
- [ ] **Claude** — Add the AdSense code to the page `<head>` (only for people who haven't removed ads),
      `public/ads.txt` with `google.com, pub-…, DIRECT, f08c47fec0942fa0`, and the privacy page (section 2)
- [ ] **Nik** — AdSense → Sites → Request review (a few days to ~4 weeks; low-traffic sites can be slower)
- [ ] **Nik** — AdSense → Privacy & messaging → European regulations message: sites = wisdomdice.com,
      countries = EEA/UK/Switzerland, privacy URL = wisdomdice.com/privacy, publish.
      This is Google's own certified consent banner (required for ads in the EU); no code needed.
- [ ] **Nik** — AdSense → Ads → By ad unit → Display, responsive, name "Wisdom card"; send Claude the slot ID
- [ ] **Claude** — Replace the placeholder on the ad card with the real ad unit (a fresh `<ins class="adsbygoogle">`
      each time the ad card is dealt), with the age tag for child treatment and non-personalized ads
- [ ] **Claude** — "Privacy settings" link in the menu that re-opens the consent banner
- [ ] Test: preview (no ads load there) → ship → check on phone in Estonia that the banner shows, then an ad card
- [ ] After a month: compare ad income with the $3 purchases; decide whether to keep, tune `ADS_EVERY`, or drop ads

Gotchas learned:
- AdSense rejects sites with "thin content" — keep adding articles before requesting review.
- Without the consent banner, EU visitors get no ads at all (or only limited ones).
- Ads + kids: child-safe tag turns off personalization and blocks sensitive categories → lower RPM, but required.

## 4. "Remove ads" for $3 with Stripe (learning)

Goal: one tap → Apple Pay / Google Pay sheet right on the page → ads gone on all of that person's devices.
Same pattern as planned for Clock Out tips, so it is reusable.

- [ ] **Nik** — Stripe account (stripe.com), business details for Estonia, bank account for payouts; verify identity
- [ ] **Nik** — Turn on Apple Pay / Google Pay in Stripe; verify the domain wisdomdice.com for Apple Pay
- [ ] **Nik** — Put the Stripe secret key into Cloudflare → Worker `wisdomdice` → Settings → Variables and Secrets
      (type Secret, name `STRIPE_SECRET_KEY`). Never paste keys into chat.
- [ ] **Claude** — Worker route `POST /api/pay/ad-free` creates a $3 PaymentIntent tied to the person's sync key
- [ ] **Claude** — Payment sheet in the app (Stripe Payment Request / Express Checkout), card form as fallback
- [ ] **Claude** — Stripe webhook → Worker marks that sync key as ad-free; every device with the link drops the ads
- [ ] **Claude** — "Restore purchase": opening your personal link on a new device restores ad-free
- [ ] Test with Stripe test mode and test cards first, then one real $3 purchase by Nik, then refund it
- [ ] **Nik** — Taxes: selling digital services to EU consumers means VAT in the buyer's country (EU OSS scheme);
      Stripe Tax can calculate it. Check with an accountant before switching on real payments.

Alternative to try: "pay what you want" (from $1) or a tip jar instead of a fixed $3.

## 5. Nice to have before sharing beyond the family

- [ ] Cloudflare Web Analytics (free, cookie-less): see visits without a consent banner
- [ ] Social preview image + description for link previews (WhatsApp, Telegram)
- [ ] 404 page, offline support (service worker) so the app opens without network
- [ ] More articles: aim for 150+ wisdoms before applying to AdSense

---

## Reusable playbook (any future project)

1. **Ship the free thing first**: GitHub repo → Cloudflare Worker (auto-deploy) → custom domain. Preview in Claude, ship from `dev` to `main`.
2. **Legal basics before money**: privacy page, contact, consent banner if any ads or tracking.
3. **Ads**: AdSense account → site + ads.txt → review → consent message → ad units → child-safe tag if kids may visit.
4. **Payments**: Stripe account → Apple/Google Pay + domain verification → secret key as a Cloudflare secret →
   Worker creates the payment, webhook confirms it → unlock tied to an anonymous key (no accounts needed).
5. **Measure, then decide**: one month of numbers before adding more monetization.
