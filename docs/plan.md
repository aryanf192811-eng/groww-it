# Phase 2 plan

Date: 8 December 2026. Status: **waiting for Gate 1 approval.** No site code has been written.
Written for: the project owner. Goals and the 100-score target are in `docs/handoff.md`. Evidence is in `docs/research.md`.

---

## 1. Decisions (Gate 1 answered 8 December 2026)

| # | Decision | Outcome |
|---|---|---|
| D1 | Area wording | **India-wide, remote.** First-screen label: "Websites and local search for clinics and local businesses across India". Delhi appears only as where our first client is. |
| D2 | Two founders | **Yes.** One section, two portraits, one short note each. |
| D3 | Founder bios | I draft both from the portfolio sites. Nothing goes live unapproved. |
| D4 | Hosting and email | **Cloudflare** (static assets, Worker, Email Service to your verified inbox). Resend is the named fallback. |
| D5 | Where audit requests are stored | **Google Sheets** (replaces D1). Design in section 5. Rows older than 12 months are deleted by a scheduled job. |
| D6 | Hero form with no JavaScript | Delegated. **Picked:** opens `/free-audit/`; visitor types the domain again; nothing personal in a URL. With JS the domain carries across. |
| D7 | Review wording | Delegated. **Picked:** we "help make it easy for patients to leave a review", never solicit or write reviews, and add "check your professional body's rules". Lawyer reads it before launch. |
| D8 | Pricing structure | Delegated. **Picked:** flat fees only, no per-lead or per-patient pricing (NMC cl. 8.1(viii)). Prices in section 1.1. |
| D9 | Framework | Astro 7.x, confirmed with the official install command in Phase 3. |
| D10 | "Number 1" | Internal goal only. Never in copy. |
| D11 | Soundrich | You confirmed permission. I will use the name and real screenshots. The launch checklist keeps a line to store the written confirmation. The page stays "Redesign in progress" with no results. |
| D12 | Business name | **Groww-It** stays (brief, Section 0). Risk and next step in section 1.2. |

### 1.1 Starting prices (my picks from the competitor data)

Sources: published prices on Gujjoma, DigiStreet, Ichelon (market bands), Codingclave, Himalayan IT Solutions, ColorWhistle, Gaurav Tiwari (helper-read pages, 8 December 2026; some DigiStreet and Ichelon figures came from summaries and are marked unconfirmed in the research notes).

| Service | What the market publishes | Our starting price | Why |
|---|---|---|---|
| Website design (one-time) | Basic sites ₹15,000–₹30,000. Brochure median about ₹40,000–₹45,000. Clinic sites with booking ₹90,000–₹2,50,000. Nothing published in between. | **From ₹39,999** | Five-page, mobile-first clinic or local-business site with tracking and handover. Booking, Hindi pages and more pages raise it. Sits in the empty gap between cheap templates and booking-site prices. |
| Local SEO and Google Business Profile (monthly) | ₹10,000 (Codingclave), ₹18,000 (Gaurav Tiwari), bundled ₹29,999 (Gujjoma) | **From ₹12,999 a month** | One location, one city. Three-month minimum, then month to month. Priced above the cheapest and well below the healthcare bundles. |
| Google Ads management (monthly) | ₹10,000–₹15,000 flat (Codingclave), about ₹20,000 median, percentage-of-spend at larger agencies | **From ₹14,999 a month** | Flat fee for ad spend up to ₹75,000 a month. Never a percentage of spend. Ad spend is paid to Google separately. |

All prices are before GST. GST is added where it applies. These are my proposals from public data, not market proof that they will win work. Change them in one place (`src/config/site.ts`). Real quotes may still differ by project.

### 1.2 Business name

The brand name is Groww-It, as in your brief. Facts I checked:
- Groww (groww.in) describes itself as India's largest stockbroker by active users. Its terms say its marks may not be used without consent. I found nothing about trademark disputes, but I could not search the trademark register or the web for other "Growwit" businesses.
- The domain `groww-it.com` did not resolve when checked, which does not tell us whether it is registered.
- Spoken, "Groww-It" sounds like "Grow it" and the hyphen is dropped by many people, so it collapses to "Growwit". The "-It" can also read as "IT".

**Next step for you (about 15 minutes):** search "GROWW" and "GROWWIT" on the IP India trademark search in classes 35 and 42, and confirm you own `groww-it.com`. If either goes badly, the name lives in one config file and the change is one edit. Until then the legal line in the privacy policy and terms reads "Groww-It, operated by Ganpati Kumar and Naresh Suthar", which is the only fact I can state.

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
| Form | Worker at `/api/audit`; Google Sheet (service account, Sheets API) for storage; Email Service binding to notify |
| Tests | Playwright, `@axe-core/playwright`, Lighthouse CLI |
| Headers | `public/_headers` for pages. The Worker sets its own headers on `/api/audit` because `_headers` does not apply to Worker responses. |
| Config | All business facts in `src/config/site.ts`. Nothing else holds a name, price, phone or email. |

Lighthouse note: SEO 100 needs an indexable page, so the 100-score runs use a build without the preview `noindex` header.

### Form data flow
1. Browser posts a form (JS fetch, or a normal POST with 303 redirect when JS is off) to `/api/audit`.
2. Worker checks: `Origin` is our domain, method is POST, body size under 8 KB, only the expected fields, honeypot empty, Rate Limiting binding allows (key from a hash of IP plus a daily salt, not the raw IP).
3. Worker validates again: name 1–100 characters, WhatsApp number accepted as Indian (spaces, `0`, `+91`) or valid international, website accepts bare domains, Google Maps links or "I don't have a website", problem text up to 1,000 characters. Adds `https://` to bare domains. **Never fetches the submitted URL.**
4. Worker appends one row to a private Google Sheet through the **Sheets API v4 with a service account**: it signs a short-lived JWT with the key held in a Worker secret, exchanges it for a token, and calls `values.append` with `valueInputOption=RAW`. RAW matters: Google's docs say RAW stores `=1+2` as text, so a visitor cannot plant a formula in the sheet. The sheet is shared only with the service account and with you. There is no public endpoint to guess. (Apps Script was the alternative. I chose the service account because it exposes no public URL.)
5. After the append succeeds the Worker emails you through the Cloudflare binding as a notification. If the email fails the row is still safe and the visitor still sees success. If the Sheet append fails but the email goes out, the email holds the full request, so nothing is lost. The visitor sees success only when at least one of the two worked. If both fail the visitor keeps their text and gets a WhatsApp fallback.
6. A scheduled Worker (daily) deletes rows older than 12 months using `batchUpdate` with a delete-dimension request. Write quotas are 60 a minute per user, which is far above our traffic. Worker returns 303 to `/thank-you/` (or JSON for JS).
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

## 8. Still needed from you (after the 8 December answers)

Closed: area wording, founders section, Cloudflare, Sheets, prices, Soundrich permission, business name, GST wording.

1. Business phone, WhatsApp number and public email (you said you will send these), plus the inbox for audit requests.
2. Working hours, and confirm "reply within 2 working days".
3. Confirm the ownership sentence: "Yes. Once you have paid for the work, the website, domain, content and accounts are yours."
4. Both founder portraits, and approval of the bios I draft from your portfolios.
5. Instagram, LinkedIn and other official profile URLs.
6. Soundrich: where the written permission is kept, whether the redesign has launched, whether we ran its Google Ads, and which facts are current (hours 6:00 PM vs 7:30 PM, phone numbers, centres, the named audiologist).
7. A Google account for the Sheet, and a Google Cloud service account key (I will guide you step by step when we reach Phase 5).
8. `groww-it.com` on Cloudflare DNS, and the trademark check in 1.2.
9. A street address, only if you want one in structured data and the footer.
10. A reader for the Hindi copy.
11. A lawyer to read the privacy policy, terms and clinics page before launch.
12. Whether you want more agencies researched (I read five, the brief asks for six to eight).

Until items 1 to 5 arrive, the site carries `[[NEEDED: …]]` markers and `check:launch` fails, as the brief requires.
