# Handoff: goals for the Groww-It website

Written for: the project owners, and any Claude session that picks this up. Read with `BUILD-PROMPT.md`. If the two disagree on content, accessibility or behaviour, the brief wins.

## The ambition

Groww-It should become the agency people in India find first when they search for clinic and local-business websites and local search work. We want to be the reference in this field, not one more agency in a list.

**What we can control and will build to:**
- A score of 100 in Lighthouse Performance, Accessibility, Best Practices and SEO on **every indexable page**, measured on a simulated mid-range phone and on desktop.
- Technical SEO with no errors: valid sitemap, canonicals, metadata, structured data and internal links.
- AEO (answer-engine optimisation): pages that search assistants and AI answer tools can quote correctly.
- Content that is clearer, more honest and more specific than the competitors we read (see `docs/research.md`, section 3).

**What nobody can control, so we do not promise it, anywhere:**
- A ranking. Google decides rankings and nobody outside it can guarantee one. The brief forbids promising rankings and forbids calling ourselves "best", "leading", "No. 1" or "top". The site, the pitch and the FAQ keep saying so, because that honesty is part of how we win trust. "Number 1" is the goal we work toward privately, and it never appears in copy.
- Lighthouse is a lab test. A perfect score does not cause a ranking, and it does not prove real-user speed. We report it for what it is.

## Design direction: visual first

The audience scans on a phone, so the site shows before it tells. Rules for every page:
- **A picture or diagram per idea, then at most two short lines.** Sections that were paragraphs become illustrations, real screens or simple diagrams.
- **Real evidence over stock.** Real Soundrich screens, side by side at the same size. No stock photos, no fake dashboards, no invented results.
- **Own illustrations in the brand palette.** Flat marigold, maroon, sand and paper only. Illustrations are decorative (hidden from screen readers) and carry no text smaller than 14px, so they use shapes, not tiny labels.
- **Content that must be read stays text**: prices, what is included, FAQs, legal. Visuals support it, never replace it.
- **Every visual earns its bytes.** AVIF/WebP, explicit sizes, lazy-load below the fold. The homepage is 131 KB on first load today against a 500 KB budget.

## Scoreboard (how we will know)

| Measure | Target | When measured |
|---|---|---|
| Lighthouse Performance / Accessibility / Best Practices / SEO | 100 each, mobile and desktop, every indexable page | Phase 6, median of 3 runs per page, on a build without the preview `noindex` header (that header makes the SEO audit fail by design) |
| Field Core Web Vitals (real users) | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile | After launch, once enough traffic exists. Not testable before. |
| Our stricter lab bar | LCP < 2.0s, CLS < 0.05, TBT < 100ms, homepage under 500 KB first load | Phase 6 |
| axe accessibility | 0 violations on every page, plus a keyboard pass | Phase 6 |
| Structured data | Valid in Google's Rich Results Test and Schema.org validator, and only for facts visible on the page | Phase 6 |
| Crawl health | Sitemap lists every indexable page, no orphans, no broken links or redirect chains | Phase 6 |
| Search Console, after launch | Impressions, clicks, queries and indexed pages tracked monthly | From launch |

## SEO plan (what we do, in order of effect)

1. **One page, one job, one search intent.** The 13 pages in the brief, no thin city pages and no bulk pages (Google's spam policy names doorway pages and scaled content abuse).
2. **Crawlable static HTML.** Astro static output, real headings, descriptive links, a unique title, description, H1 and self-referencing canonical on every page.
3. **Speed by construction.** No client framework, a few KB of JavaScript, AVIF/WebP with explicit sizes, one self-hosted subset WOFF2 family. GA4 loads only after consent, so it cannot lower the lab score.
4. **Own the topics with real substance.** The pricing page (real starting prices), the Soundrich case study (a real project explained), the clinics page (NMC rules read from the official PDF) are things competitors do not have.
5. **Earn links and mentions honestly.** Founder portfolios, the client's own site, local business directories and genuine writing worth citing. No bought links, no fake reviews.
6. **Measure and improve after launch.** Search Console queries drive what we add next. Nothing gets added to chase volume we have not seen.

## AEO plan (answer engines and AI assistants)

Nobody publishes how these tools pick sources, so this is good practice, not a guarantee.
- **Answer first.** Under each question heading, the direct answer in the first sentence or two, then the detail. Every service page and the FAQ follow this.
- **Visible, specific facts.** Prices, what is included, what is not, timelines, ownership and who we serve are plain text in HTML, not images or scripts.
- **Named people.** Both founders named on the pages they wrote or reviewed, linked to their portfolios and, once supplied, their profiles via `sameAs`.
- **Dates.** A visible "last reviewed" date on pricing, clinics and the case study, and an honest "checked on" date next to any rule we cite.
- **Consistent facts.** One config file feeds every page, so the name, prices, area and contact details never disagree.
- **Structured data that matches the page.** Organization, WebSite, Service and BreadcrumbList. No rating or review markup. No street address unless supplied.
- **Crawler access.** `robots.txt` allows ordinary search and AI crawlers. Blocking them would defeat the goal. We can revisit if you object.
- **No gimmicks.** No hidden text, no machine-written pages, no keyword blocks. `llms.txt` is published (built from the config), though it has no confirmed effect.

## Rules that stay fixed

Taken from the brief: no invented clients, results, reviews, statistics or awards. No promised rankings, leads or revenue. No "best / leading / No. 1 / top". Soundrich is "Redesign in progress" with no results until measured data exists. Written permission from Soundrich is **not yet confirmed** and blocks launch. Missing facts stay as `[[NEEDED: …]]` and `npm run check:launch` fails until none remain.

## Where things stand (9 December 2026)

All phases are built: 14 pages, Worker, SEO files, tests. Nothing is deployed.

**Done**
- Logo: layered, tilted window-G mark, "Groww-It" wordmark with the marigold "It" tile and swoosh. Files in `public/logo/` (regenerate with `node scripts/logo-export.mjs`; OG images with `node scripts/og.mjs`). Hero keywords (`site.taglineKeywords`) sit in the homepage hero, not the nav.
- Homepage: soft-card layout from the approved mockup (layout and style only: no Soundrich on the homepage, no stock photo, our real prices). Styles live in `src/styles/premium.css`, loaded last.
- WhatsApp is the only direct channel, so it is green and prominent in the header, hero, FAQ side card, footer and the scroll-activated bottom bar. A floating button was tried and removed on request.
- FAQ: sticky left column with an illustration and a WhatsApp card; eight extra homepage questions.
- Inner pages: boxed hero cards with colourful scenes (`HeroScene.astro`), tinted cards, boxed price and cost layouts, a WhatsApp-first contact page, and the Soundrich case study as a five-chapter story (own illustration for chapter 3).
- SEO/AEO: robots.txt (search and AI crawlers allowed, `/api/` closed), sitemap, llms.txt, JSON-LD, canonicals, OG images.
- Tests (see `docs/test-report.md`): 212 Playwright passes (1 skipped), 15 Worker tests, all pages clean on the audit script.

**Next session**
1. Look at every page on a real phone; clinics, services and legal pages are lighter than the rest and may still feel generic.
2. Optional polish: more colour and motion in the homepage hero art; tinted cards in the strip and process sections.
3. Perfect-score pass just before the real domain: `node scripts/lighthouse.mjs 3` (home and Google Ads on mobile vary between 98 and 100 on main-thread time).
4. Supply the facts and accounts below, then `npm run check:launch` must pass.

**Decisions made this session**
- Mockup: layout and style only; keep our own art and prices.
- No floating WhatsApp button; keep the scroll-activated bottom bar.
- Perfect Lighthouse scores are a pre-launch task, not a per-change task.

## Open items that most affect the "100 everywhere" goal

- Founder photos and the Naresh Suthar bio (needed for the founder section and for trust).
- Soundrich written permission and a launch status.
- Confirm the prices, 'two to three weeks' and '30 days of free fixes' (assumptions).
- Phone, WhatsApp, email, hours, social links, GA4 ID, payment stages.
- IP India check on the Groww name.
- Google Search Console and Bing Webmaster verification, then submit the sitemap (needs your accounts).
- A street address, only if you want a local-business subtype in structured data.
- Lawyer review of the privacy policy, terms and the clinics-page review wording.

## 9 December (later): work hub, bios, swipe rows
- `/work/` is a hub: founder boxes, client work, per-founder project boxes, keyword links. 17 projects live in `src/config/projects.ts`; a new entry gets a box and a story page (`/work/<slug>/`). Soundrich keeps its bespoke page.
- Founder bio pages at `/about/<slug>/` (photo, LinkedIn, GitHub, portfolio). Three founders now; Sudhanshu Ranjan is a partner. Founder facts are in `site.ts`.
- Soundrich may be named anywhere except the homepage (CLAUDE.md and the test updated). All clients have given permission.
- Mobile: long stacks are swipe rows via the `.rail` class (CSS in `premium.css`, needs `tabindex="0"` for keyboard).
- Photos in `src/assets/founders/`. Naresh's template demos are linked (couples gave permission).
- Still open: phone/WhatsApp/email/hours, social links, GA4, Lighthouse pass before deploy.

## 9 December (latest): Hindi, landing pages, keywords, FAQ page
- **Hindi (`/hi/`)**: home, free-audit, pricing, 3 services, FAQ. UI strings in `src/config/ui.ts`, content in `src/content/services-hi.ts` and `src/content/faqs.ts`. hreflang en-IN/hi-IN/x-default and sitemap alternates are wired. Clinics, about, work, contact and legal stay English (the Hindi UI links to them). **A native Hindi reader should review the copy before launch.**
- **Ad landing pages** (`/lp/clinic-website/`, `/lp/google-business-profile/`, `/lp/google-ads-for-local-business/`, `/hi/lp/clinic-website/`): noindex, not in the sitemap, no site nav, one goal (the audit form). Content in `src/content/landing.ts`. Point Google Ads final URLs here; add UTM params freely. Conversion tracking needs the GA4 ID and a Google Ads account (not set up).
- **Keywords**: visible "What people search for" chips plus question-style FAQs on the homes and service pages. No hidden or stuffed text on purpose; it hurts SEO.
- **FAQ**: pages show 6 questions, then "More questions" to `/faq/` (`/hi/faq/`) with all of them; the WhatsApp card sits below the list. Shared FAQs live in `src/content/faqs.ts`.
- Sitemap: 40 indexable URLs. Playwright: 428 passed on the previous build; audit-pages clean on 46 pages.
- Lighthouse (3-run median, 4x CPU throttle): every page 100/100/100/100 on desktop; mobile 100 except the three `/hi/services/*` pages at 98-99 (TBT about 150 ms, all Style & Layout from Devanagari text; font-display, content-visibility and text-wrap experiments did not move it). Revisit if it matters; the Hindi pages are still LCP 0.76 s, CLS under 0.03.

## 9 December (night): any-business positioning, WhatsApp-first audit, header
- Positioning is "businesses of every kind" (shops, services, startups, clinics), not clinics only. The clinics page stays as one industry page; a general landing page `/lp/business-website/` (and `/hi/lp/business-website/`) is the main ads page.
- **Every "Get a free website audit" button opens WhatsApp with the request already typed** (`auditWa()` in `src/config/ui.ts`, `site.waLink()` in `site.ts`). The hero field adds the typed website to the message. The audit form stays for people who prefer it (second button, `/free-audit/`). This depends on `site.whatsapp` being filled in.
- Phone header: globe icon switches language (English/Hindi; pages without a translation lead to the other language's home), icon-only menu button turns into an X. Contact is now in the main menu.
- `npm run check:links` verifies every internal link, anchor, canonical, hreflang and og:image path in `dist/`; all 17 external links were checked (LinkedIn answers bots with 999).
- The 404 you may see on localhost is the preview server while `dist/` is being rebuilt; stop rebuilding while browsing, or rerun `npm run build`.
- Known: Hindi home scores 92 on mobile Lighthouse (TBT ~300 ms at 4x throttle, Devanagari layout). English pages are 100. Animations, font-display, text-wrap and content-visibility experiments did not remove it.

## 9 December (end of session): state and what to do next
**Live preview:** https://groww-it.groww-it-site.workers.dev (Cloudflare Worker `groww-it`, workers.dev, `noindex, nofollow`). Deployed from commit 9f44245 plus a temporary `X-Robots-Tag: noindex, nofollow` line in `public/_headers` that was NOT committed. Production domain is not connected. Wrangler is logged in on this machine.
- Git: everything up to 6828309 is pushed; 9f44245 (CSP `form-action` allows `https://wa.me`) is committed locally, not pushed.
- Verified: Playwright 467 passed (3 browsers, axe on every page), audit-pages clean on 48 pages, `npm run check:links` clean, external links 200. Lighthouse: all pages 100 on desktop and mobile except the Hindi pages on mobile (service pages 98-99, Hindi home 92, TBT from Devanagari layout).
- On the preview, these do not work yet: WhatsApp audit buttons (no number), contact details (`[[NEEDED]]`), the audit form (no Worker secrets), analytics (no GA4 ID).

**What I need from you to finish (then redeploy the preview, then production)**
1. Business WhatsApp number, phone, public email, working hours, Instagram and LinkedIn links (all in `src/config/site.ts`).
2. Payment stages wording, grievance officer name and contact, courts jurisdiction city, legal review date (privacy policy and terms).
3. GA4 measurement ID (optional until ads start).
4. Google Cloud service account + Google Sheet (with a Consent column), email sending setup, then the six Worker secrets: `GOOGLE_SA_EMAIL`, `GOOGLE_SA_KEY`, `SHEET_ID`, `NOTIFY_TO`, `MAIL_FROM`, `SALT` (`npx wrangler secret put NAME`).
5. Permission check: the wedding, proposal and birthday demo pages contain real family names.
6. A native Hindi reader for the `/hi/` pages and `/hi/faq/`.
7. Your explicit yes for: connecting `groww-it.com`, the production deploy (build without the noindex header), Search Console and Bing verification.

**Steps once the details arrive:** fill `site.ts` → `npm run check:launch` must pass → set secrets → `npm run build && npx playwright test && node scripts/audit-pages.mjs && npm run check:links` → preview redeploy (add the noindex header line for preview only) → test the form and WhatsApp buttons on a phone → production deploy after your yes → Search Console, Bing, GBP, GA4 and Google Ads conversion setup.

## 9 December (late): booking, security, dock, footer
- `/book/` and `/hi/book/`: appointment request form (topic, date, time of day, optional site and note, consent). Posts to `/api/book`, which writes the same Sheet tab (Source column = `booking`) and emails the founders; the browser then opens WhatsApp with the details typed. The footer and phone dock "Book a call" buttons lead here.
- Security: see `docs/security.md` (origin and `Sec-Fetch-Site` checks, per-address and per-number rate limits, strict validation, no endpoint that reads leads, headers). The account-level steps there (2FA, Sheet not shared by link, service account only for this Sheet, `workers_dev:false` at production) are yours.
- Phone dock is frosted glass (WhatsApp + Book a call). First phone screen ends at the WhatsApp button (tested at 360x740 and 390x844). Footer redesigned (brand, two link columns, contact card, legal bar).
- Preview redeployed from commit 53f24a6 (version 6671ec7e). Live Lighthouse on the preview: 99 / 100 / 100 / SEO 69. The SEO 69 is only the preview's `noindex` header (`is-crawlable`); the production build will not have it.

- **Turnstile** is live on the audit and booking forms (widget "Groww-It forms", Worker secret `TURNSTILE_SECRET`, CSP allows challenges.cloudflare.com, privacy policy updated). Preview redeployed from this commit (version e3ab2887). The forms need JavaScript now; WhatsApp is the no-JS route. If you add a new domain, add it to the widget's hostnames in the Cloudflare dashboard.

## 10 December: live on groww-it.com
- Production deploy on `groww-it.com` and `www.groww-it.com`; `workers_dev` and preview URLs are off. No noindex header (never commit one).
- Business address `info@groww-it.com` (Cloudflare Email Routing to a founder's inbox); form notifications are sent from it.
- Leads sheet: Worker writes `Requests!A:G`; `google/leads.gs` adds follow-up columns, dashboard, WhatsApp-lead menu and a 9 am summary (paste into the sheet, run `setup` once).
- Done: live form writes to the sheet; "Always Use HTTPS" on; Search Console domain property verified (keep the TXT record) and sitemap submitted; GA4 (consent-gated, 2-month retention, signals and enhanced measurement off).
- Cloudflare Web Analytics for groww-it.com is set to Disable (account level, Web analytics): its injected beacon breaks the CSP and Best Practices score. Leave it off.
- Accounts: Cloudflare is on the founder's own login; Google (sheet, script, Cloud project `groww-it-forms-0805e4`, Search Console, Analytics) is on `info@`.
- Bing Webmaster: imported from Search Console on both info@ and the founder login; sitemap accepted; all 42 URLs submitted.
- Open: Google Ads (no campaign or card yet); lawyer review; native Hindi check. Google Business Profile only if founders meet clients in person.
