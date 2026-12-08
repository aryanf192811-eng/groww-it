# Phase 2 plan

Date: 8 December 2026. Status: **waiting for Gate 1 approval.** No site code has been written.
Written for: the project owner. Goals and the 100-score target are in `docs/handoff.md`. Evidence is in `docs/research.md`.

---

## 1. Decisions I need at Gate 1

Each has my recommendation. Say "go with your picks" to accept all.

| # | Decision | Recommendation |
|---|---|---|
| D1 | **Area wording.** The brief's copy says Delhi NCR. Section 0 says India-wide, serving businesses remotely. | Keep "Delhi NCR" in the first-screen label because it matches who we can serve in person and what clinics search. Say "We work with businesses across India, remotely" on About, Contact and the footer. Tell me if you want the reverse. |
| D2 | **Two founders.** The brief assumes one named founder and one photo. | One founder section with two portraits side by side and one short note per founder. A shared quote is only allowed if you write it. |
| D3 | **Naresh Suthar's bio.** Section 0 says it should be finalised from his portfolio. | I read both portfolio sites and draft bios from what is public there. You approve each line. No bio goes live unapproved. |
| D4 | **Email sending.** | Cloudflare Email Service, which sends free to verified addresses only. That fits because we only email you. It is a beta, so the stored copy is the safety net and Resend (free, 100 a day) is the named fallback. Requires your domain on Cloudflare. |
| D5 | **Storage and retention.** | One D1 table. Delete rows after 12 months with a scheduled job. Say so on the form and in the privacy policy. |
| D6 | **Hero form with no JavaScript.** A static page cannot read a query string without JavaScript. | Without JS, the hero form opens `/free-audit/` and the visitor types the domain again (nothing personal in any URL). With JS, the domain carries across and focus moves to the next empty field. |
| D7 | **Reviews on the Local SEO and clinics pages.** NMC clause 3.2 Explanation V restricts RMPs from requesting patient reviews for promotion on social media. | We say we help make it easy for patients to leave a review, never that we solicit or write them, and add "check your professional body's rules". You have a lawyer read it before launch. |
| D8 | **Pricing structure.** NMC cl. 8.1(viii) bars agency payment linked to referral of individual patients. | All fees are flat monthly or project fees. No per-lead or per-patient pricing, ever. The Google Ads page says so. |
| D9 | **Framework version.** | Astro 7.4.14 (latest on the GitHub release page, 1 Dec). I confirm the npm tag and install with the official command in Phase 3. |
| D10 | **Founder-facing wording of the goal.** | "Number 1" stays an internal goal and never appears in copy. |

---

## 2. Sitemap, titles and descriptions

All URLs end in `/`. The site name comes from config (`Groww-It` today). Titles are written to stay under about 60 characters and descriptions under about 155, with the real name filled in at build time.

| URL | Title | Meta description |
|---|---|---|
| `/` | Websites and local search for clinics and local businesses \| {name} | We build fast websites and set up local search so more people call or WhatsApp you. Get a free website audit from {name}. |
| `/services/website-design/` | Website design for small businesses and clinics \| {name} | Mobile-first websites with clear contact paths, fast loading and basic SEO. See what is included, the starting price and how it works. |
| `/services/local-seo/` | Local SEO and Google Business Profile setup \| {name} | We fix your Google Business Profile, local pages and listings so nearby people can find you. Starting price and scope shown. |
| `/services/google-ads/` | Google Ads management for local businesses \| {name} | Search ads you own, with call and WhatsApp tracking and monthly reports. Ad spend is separate from our fee. |
| `/industries/clinics/` | Clinic website design: what to include and avoid \| {name} | Appointment paths, doctor details, Hindi content and privacy for clinic websites, plus what the NMC advertising guidelines say. |
| `/work/soundrich-hearing/` | Soundrich Hearing website redesign (in progress) \| {name} | How we are redesigning a hearing clinic website around the first question a patient asks. Decisions, screens and what we will measure. |
| `/pricing/` | Website and local SEO pricing in India \| {name} | Starting prices, what raises the cost, payment stages and ongoing costs. No hidden terms. |
| `/free-audit/` | Free website audit \| {name} | Send your website and we will reply with the top three fixes in priority order within 2 working days. |
| `/about/` | About {name} and its founders \| {name} | Meet the two founders behind {name}, what we do and how we work. |
| `/contact/` | Contact {name} \| {name} | Call, WhatsApp or email us. We reply within 2 working days. |
| `/thank-you/` | Thank you \| {name} | `noindex`. |
| `/privacy-policy/`, `/terms/` | Privacy policy / Terms \| {name} | Plain-language drafts for legal review. |
| `404` | Page not found \| {name} | `noindex`. |

Redirects: `/services/` → `/#services`, `/work/` → `/work/soundrich-hearing/`, `/industries/` → `/industries/clinics/` (301, in `public/_redirects`).
Breadcrumbs on every inner page. Every page is linked from the header, footer or a related-pages block, so there are no orphans.

Social image: one 1200×630 per page type, generated at build from the name and page title in the design's colours (no stock art).

---

## 3. Page outlines

### Homepage
1. **Hero.** Label (sentence case, from config) · H1 "We build websites that turn *searches into calls.*" · one support sentence · rounded website field with the audit button inside · small WhatsApp link · the Soundrich phone with the circle behind it and the tilted "Redesign in progress" label.
2. **Maroon strip.** Websites that load fast / Google profiles that are complete / Ads you can track.
3. **Case study.** Sand/marigold split panel: problem, three decisions, one real screenshot, link to the full page.
4. **Services.** Three full-row links, each with outcome, deliverables, starting price.
5. **Audit band.** What it checks (six items) and what you receive (top three fixes, priority order, human reply).
6. **Process.** Audit, Plan, Build, Launch, Improve, each with "you do / you get".
7. **Founders.** Two portraits, short notes, portfolio links. Markers until supplied.
8. **FAQ.** Cost, timeline, ownership, support, ranking guarantees, work outside clinics.
9. **Audit form.** Sand section, real labels, honeypot, privacy note.

### Service pages (each uses the same eight blocks but its own content and layout emphasis)
1. H1 and a two-sentence "what and who for". 2. Signs you have this problem. 3. Included / not included (two columns). 4. Starting price and what changes it. 5. How it runs and what we need from you. 6. Soundrich evidence only where true (website design and local profile work yes; **Google Ads: none unless you confirm we ran its ads**). 7. Four to six different questions. 8. Related pages, then the form.
- *Website design:* mobile-first, copy structure, contact paths, speed, basic SEO, analytics, old-site redirects, training, handover and ownership.
- *Local SEO:* Google Business Profile, accurate details, useful service and location pages, review-request process (see D7), listings, tracking. States plainly that Maps ranking also depends on distance and prominence.
- *Google Ads:* the account is the client's, search terms, landing page, call and WhatsApp tracking, monthly report, flat fee, ad spend separate (D8).

### Clinics page
Appointment paths, doctor and service information, locations, Hindi content (Anek Devanagari loads here), accessibility for older patients, patient privacy. Then **"Advertising rules for clinics"**: NMC notice dated 6 October 2026, linked to the official PDF, "checked 8 December 2026", a short summary of only what the document says (superlatives, reviews and testimonials, before-and-after, AI content, patient data, agencies do not remove responsibility), "general information, not legal advice", "we do not certify compliance", and a line that audiologists, dentists and other professionals may fall under different councils.

### Case study (Soundrich)
Label "Redesign in progress". Order: client and visitors → the problem, described respectfully → four or five decisions (what we saw, what we changed, why) → previous and redesign at the same size → what is still in progress → what we will measure (Search Console clicks, calls, WhatsApp taps, booking requests). No results. No satisfaction or client-count claims. Hours, phone and centre list shown only after the client confirms them (research section 2.2).

### Pricing
Starting prices from config, what each includes, what raises the cost, payment stages, ongoing costs (domain, hosting, ad spend), GST if confirmed, what happens if the client leaves (the brief's ownership statement), and a short market-range note that makes no claim about our prices.

### Free audit
Promise only: a short human review with the top three fixes, in priority order. The six checks. "Not a full strategy." Reply time from config. Form with minimal distraction (no main nav links beyond logo and contact).

### About, Contact
About: both founders, how we work, what we will not claim. Contact: phone, WhatsApp, email, hours, reply time, area served, the form.

### Utility
Thank-you (`noindex`, what happens next, when to expect a reply), Privacy policy and Terms (drafts for legal review), 404 (links back to home, audit and contact).

---

## 4. Design system and responsive behaviour

**Tokens** (in `src/styles/tokens.css`): the brief's table exactly. `--muted` `#654052` and `--field-line` `#8B6878` are used for all small text and field borders. I will measure contrast ratios and adjust only if a pair fails. Marigold is never used for text or thin icons on light backgrounds.

**Components:** Header, MobileMenu, Button, AuditField (hero), Phone (with switch), Strip, CaseSplit, ServiceRow, AuditBand, Process, Founders, Faq (native `<details>`), AuditForm, StickyBar, Footer, Breadcrumbs, PageHero, PricingTable, IncludedList, ScreenshotFrame.

**Widths, tested at 360 / 390 / 768 / 1024 / 1440:**
- 360–390: single column, header = logo + menu button, bottom bar only after the hero form leaves the screen, hides when the main form is visible or a field has focus. Hero stacks, phone below the form.
- 768: still stacked (breakpoint below about 1000px), phone 300px wide, circle behind all content, header links collapse.
- 1024–1440: two-column hero, five-column service row, phone beside the headline.

**Type:** self-hosted variable Anek Latin, body 17px, nothing under 14px, inputs ≥ 16px, sentence case. Gate 2 shows Anek Latin and one open-source grotesque side by side.

**Motion:** the Soundrich phone changes from previous to redesign once when visible, then the switch controls it. Reduced motion shows the redesign immediately. No other scroll or entry animation.

---

## 5. Technical decisions

| Part | Choice |
|---|---|
| Generator | Astro 7.x, static output, no adapter |
| Styling | Plain CSS in three files |
| JS | Plain modules under 10 KB compressed: menu, phone switch, sticky bar, hero carry-over, form submit, consent, events |
| Images | `astro:assets`, AVIF and WebP, explicit width and height |
| Fonts | Astro Fonts API (or a local file) → self-hosted WOFF2, subset, `font-display: swap`, `size-adjust` fallback, preload the main weight only if testing shows it helps |
| Hosting | Cloudflare Workers static assets, `wrangler.jsonc`, `run_worker_first: ["/api/*"]` |
| Form | Worker at `/api/audit`; D1 for storage; Email Service binding to send |
| Tests | Playwright, `@axe-core/playwright`, Lighthouse CLI |
| Headers | `public/_headers` for pages. The Worker sets its own headers on `/api/audit` because `_headers` does not apply to Worker responses. |
| Config | All business facts in `src/config/site.ts`. Nothing else holds a name, price, phone or email. |

Lighthouse note: SEO 100 needs an indexable page, so the 100-score runs use a build without the preview `noindex` header.

### Form data flow
1. Browser posts a form (JS fetch, or a normal POST with 303 redirect when JS is off) to `/api/audit`.
2. Worker checks: `Origin` is our domain, method is POST, body size under 8 KB, only the expected fields, honeypot empty, Rate Limiting binding allows (key from a hash of IP plus a daily salt, not the raw IP).
3. Worker validates again: name 1–100 characters, WhatsApp number accepted as Indian (spaces, `0`, `+91`) or valid international, website accepts bare domains, Google Maps links or "I don't have a website", problem text up to 1,000 characters. Adds `https://` to bare domains. **Never fetches the submitted URL.**
4. Worker writes one row to D1 (`id`, `created_at`, fields, `email_status`).
5. Only after the write succeeds, it sends the email through the binding and updates `email_status`. If sending fails the row stays, the visitor still sees success, and a scheduled job retries and also deletes rows older than 12 months.
6. Worker returns 303 to `/thank-you/` (or JSON for JS). If storage fails, the visitor keeps their text and sees a WhatsApp fallback.
7. All output in the email is escaped. Analytics receives only the event name, never names, numbers, text or submitted URLs. `audit_submit` fires only after step 5's storage confirmation.

Email choice: Cloudflare Email Service (D4). Tested with a **mock sender** until you provide the domain and credentials. Test reports will say which parts used the mock. Secrets go in Worker secrets and `.dev.vars.example` lists the names only.

Analytics: GA4 loads only after consent is accepted. Events: `audit_start`, `audit_submit`, `whatsapp_click`, `call_click`, `case_study_view`.

Security: strict CSP allowing our own origin, the GA4 hosts and nothing else; `Referrer-Policy: strict-origin-when-cross-origin`; `X-Content-Type-Options: nosniff`; a restrictive `Permissions-Policy`; HTTPS only.

---

## 6. How each Section 6 issue gets fixed

| # | Fix |
|---|---|
| 1 | Delete `preview-config.js`. Config is read at build time from `src/config/site.ts`. |
| 2 | Stack the hero below about 1000px. Circle is `position:absolute` inside the art block with `z-index` below everything and `pointer-events:none`. Phone keeps a real width. |
| 3 | Draw the highlight as a background layer behind the text and open the line height slightly. Check against real Anek Latin metrics. |
| 4 | Service row is a five-column grid on desktop (number, title, outcome, price, arrow). |
| 5 | Each service row is one `<a>` to its page. |
| 6 | Phones: header = logo + menu button. Bottom bar appears only once the hero form leaves the screen and hides while the main form is visible or an input is focused. |
| 7 | Accessible menu: button with `aria-expanded`, focus moves in and returns, Escape closes, works without JS (details-based fallback). |
| 8 | `type="text"` with `inputmode="url"`. Server adds `https://` to a bare domain. |
| 9 | Raise small text to `--muted`, darken the 01/02/03 numbers, field borders `--field-line`. Measure every pair. |
| 10 | One global `:focus-visible` ring, 3px, visible on every background. |
| 11 | Every control at least 44px high. |
| 12 | Phone is a 9:19 shape with a real mobile screenshot of the Soundrich redesign and previous site. |
| 13 | Brand text does not wrap; the layout is tested with an 18-character name. |
| 14 | "Groww-It" comes from config only. The client is **Soundrich Hearing** everywhere. |
| 15 | All builder notes removed from visitor-facing text. Remaining gaps appear only as `[[NEEDED: …]]` markers that `check:launch` catches. |
| 16 | Copy from Section 8 of the brief. |

---

## 7. Risks and assumptions

- **Soundrich permission is not confirmed.** I build the page locally and mark it as a launch blocker. No client name, logo or screenshot goes live without written permission.
- **Soundrich facts conflict** (hours, phone, centres, auditor's name). We show a fact only after the client confirms it.
- **Real Anek Latin will change the look.** Headline size and header fit get re-measured. Gate 2 shows the fonts side by side.
- **Cloudflare Email Service is beta.** The stored copy prevents loss. Resend is the fallback.
- **DPDP details are unverified.** Privacy copy stays a draft until a lawyer checks it.
- **Lighthouse 100 on every page** is a goal we test, not a promise. Real-user speed can only be measured after launch traffic.
- **Hindi copy.** I can draft it but need a native reader to review it before it goes live.
- **Assumption:** `groww-it.com` can be moved to Cloudflare DNS. If not, email sending needs another route.
- **Assumption:** no accounts are created and nothing is deployed without your yes.

---

## 8. Missing facts (one list)

1. Official business phone number.
2. Official business WhatsApp number.
3. Public business email.
4. Email that receives audit requests.
5. Working hours.
6. Confirm "reply within 2 working days" is realistic.
7. Starting price for website design.
8. Starting monthly price for Local SEO.
9. Starting monthly price for Google Ads management.
10. Whether prices are before or after GST, and whether you charge GST.
11. Confirm the ownership statement: "Yes. Once you have paid for the work, the website, domain, content and accounts are yours."
12. Founder portraits for Ganpati Kumar and Naresh Suthar.
13. Approval to draft founder bios from the two portfolio sites, plus anything else you want said.
14. Instagram, LinkedIn and any other official profile URLs.
15. **Written permission from Soundrich Hearing** to use their name, screenshots and case study, and whether the redesign has launched.
16. Whether we ran Soundrich's Google Ads (if not, the Ads page uses no Soundrich evidence).
17. Which Soundrich facts are current: hours (6:00 PM vs 7:30 PM), phone numbers, centres, who the named audiologist is.
18. Legal name of the business for the privacy policy and terms, and a contact for data requests.
19. Confirm 12-month retention for audit requests.
20. Whether `groww-it.com` is, or can be, on Cloudflare, and whether I may set up the account later (I will not create one without your yes).
21. A street address, only if you want one in the structured data and footer.
22. Google Analytics 4 and Search Console details, when ready.
23. Final answer on D1 (Delhi NCR versus India-wide first-screen wording).
24. A reader for the Hindi copy.
25. Whether you want more agencies researched (I read five, the brief asks for six to eight).
