# Phase 1 research

Date: 8 December 2026. Written for the project owner, to be read before Gate 1.

**How to read this file.** "Verified" means I read the page or document myself, or a research helper fetched it and said so. Helpers received page text as markdown, not a rendered page, so nothing about mobile layout or speed on other sites is verified. "Opinion" is my judgement. Anything I could not confirm is listed under "Not verified" in each section and again at the end.

---

## 1. Audit of `preview.html`

Method: Playwright (Chromium) at 360, 390, 768, 1024 and 1440px. I read the DOM measurements and looked at screenshots at 360 and 768. Fixes 4, 8, 9 and 10 are from reading the source, not from a live test.

| # | Brief item | Result | Evidence |
|---|---|---|---|
| 1 | Broken script | **Confirmed** | `ERR_FILE_NOT_FOUND` for `preview-config.js`, then `Cannot read properties of undefined (reading 'name')` at every width. The script stops before the phone switch and both forms are wired. |
| 2 | Tablet hero breaks | **Confirmed** | At 768px the phone is 167×209px. The marigold circle spans x 391–711, y 281–601 and sits over the intro (x 38–497, y 406–489) and the audit button (y 513–573). The button text is cut off. |
| 3 | Headline collision | **Confirmed** | Seen at 360 and 768. The marigold block on "searches" covers the bottom of "websites that turn". |
| 4 | Service arrows wrap | **Confirmed** | At 1440px the first arrow sits at x=100, below the row, not at the right. The grid has four columns for five items. |
| 5 | Arrows are not links | Confirmed from source | `<article>` with a `<span class="arrow">`. |
| 6 | Three identical buttons | **Confirmed** | At 360px the header, hero and bottom bar all show "Get a free website audit" on the first screen. |
| 7 | No phone menu | Confirmed from source | `.navlinks a:not(.cta){display:none}` below 760px. |
| 8 | URL field rejects domains | Confirmed from source, not run | `type="url"` in both forms. |
| 9 | Low contrast | Confirmed from source, not measured | `#a28a96`, `#a18a95`, `#8b7480` on light backgrounds and `#d9c2ce` field borders. I will measure ratios in Phase 3. |
| 10 | Missing focus style | Confirmed from source | `.auditbox input{outline:0}` and no `:focus-visible` rule anywhere. |
| 11 | Small tap targets | **Confirmed** | Phone switch buttons 79×35 and 82×35. FAQ summary rows are 33px high. |
| 12 | Phone looks like a tablet | **Confirmed** | 440×550 (4:5) at 1440px and 262×308 at 360px. |
| 13 | Header wraps | **Confirmed** | At 360, 390 and 768px the placeholder "Agency name" (11 characters) already wraps onto two lines. |
| 14 | Names | Confirmed from source | "SOUND RICH" in the stamp, "SoundRich" elsewhere, "Groww-It" in the FAQ. |
| 15 | Builder notes visible | Confirmed from source | "Insert approved screenshot…", "Design preview only…", "We couldn't access the live demo…". |
| 16 | Vague copy | Confirmed from source | |

**Extra problems I found that the brief does not list**
- The computed font is `"Anek Latin", "Anek Devanagari", Arial`. Neither Anek family is loaded, so the design you liked is rendered in Arial with a synthesised heavy weight. Real Anek Latin will have different widths. Headline sizes will need re-checking in Phase 3.
- At 768px "Our work" wraps onto two lines in the header.
- Text inside the phone mock-up is clipped at 768px ("CAPTURE MOBILE" is cut by the stamp and the switch).
- There is no skip link and no `:focus-visible` anywhere.
- The nav, hero, ticker and sections carry all-caps labels the brief asks me to remove.
- A hardcoded "g" logo letter and "Agency name" are patched at runtime by the script that fails.

---

## 2. Soundrich Hearing

Method: a research helper fetched both sites as text. I did not see them rendered. Screenshots at 390×844 and 1440×900 are a Phase 3 task, and I will look at each one.

### 2.1 Current site, soundrichhearing.com (WordPress)

Verified (home page, `/about-us/`, `/contact-us/`, `/our-centre-location/`):
- Name varies: "Soundrich Hearing" in title and footer, "Sound Rich Hearing Aid" in a section heading, "Sound-rich" in a logo filename, and a typo "sound aid hearing" in a button.
- Price: the home page says digital hearing aids "start from ₹20,990 per ear", then shows tier ranges labelled "(pair)", with no explanation.
- Navigation has city dropdowns for about eleven cities, many with near-identical page names.
- Claims on the home page: "99.9% client satisfaction", "Over 10,000+ Happy Clients", "10+ Centre Location". **We will not repeat these.**
- Hours "Mon-Sat 10am - 7.30pm". Phones "98112 24051 / 98112 24059".
- Address blocks for Dwarka, Uttam Nagar and Janakpuri. The centre page also lists Derawal Nagar (Delhi) and Varanasi, Meerut, Agra, Noida, Chandigarh, Ahmedabad, Patna.
- No named audiologist, no four routes, no self-check, no price page, no Hindi page and no scheme pages found.

Not verified: the mobile bar on the live site, city pages, blog.

### 2.2 Redesign, soundrichhearingdemo.vercel.app

Verified (home, price, Hindi price, online hearing test, government schemes, Dwarka and Uttam Nagar clinic pages, about):
- Four starting routes on the home page: for myself, for my parent, for my child, I already wear one.
- A 10-question self-check at `/hearing-test-online/`. It says "No sign-up, nothing is stored" and that it is not a diagnosis.
- Price page `/hearing-aid-price/` with brand rows, EMI information and a section titled "Is a hearing aid price for one ear or for a pair?". The demo has therefore partly solved the per-ear and pair confusion. Our write-up should say it now explains the difference, not that it is missing.
- A partial Hindi price page at `/hi/hearing-aid-price/`. Nav, footer and booking form stay in English.
- Reviewer on the price page: "Mr. Mritunjay Kumar, Audiologist (RCI Reg. A14052)". The about page repeats this as "CRR No. A14052, valid to March 2029". **I did not check the RCI register.**
- Clinic pages with their own content. Government scheme pages (CGHS, DGEHS, NDMC) with "Reimbursement or approval is not guaranteed".
- A bottom bar with Call, WhatsApp and Book in the markup, and a cookie banner with "Only essential" and "Accept". I could not confirm position or behaviour without a render.
- Claims on the demo home page: "10,000+ happy clients", "99.9% satisfaction", "4.9 on Google · 229 reviews". **We will not repeat or screenshot these.**

**Inconsistencies between the two sites** (useful to the client, and a reason to ask before we publish any fact about them):
- Hours: demo closes 6:00 PM, live site 7:30 PM.
- Phone: live site lists a second number the demo does not.
- Centres: live site lists Janakpuri and Derawal Nagar, the demo does not.
- Named audiologist: the demo about page names Mr. Mritunjay Kumar. The demo's reviews mention "Audiologist Mr. Gautam", who is not on the about page.
- The Hindi price page says "updated 5 December 2026", the English says "8 Dec 2026".

Not verified: the other clinic pages, `/areas/`, scheme sub-pages, EMI page, Google review numbers, RCI registration.

**Opinion:** the case study should tell the story of the four decisions we can see and defend (routes by who is asking, an honest price page with the per-ear/pair explanation, clinic pages with real local content, a persistent mobile contact bar). It should not claim any outcome.

---

## 3. Agencies a clinic owner could find

Verified from the agency's own pages, read as text. Mobile experience is **not verified** for any of them.

| Agency | Offer | Proof | Published prices | Main action | Weaknesses (opinion, from what was read) |
|---|---|---|---|---|---|
| Ichelonconsulting.com (ICG) | Healthcare-only marketing, offices in Gurgaon, Dallas, Sydney | "150+ healthcare brands", own CPQL benchmark (₹1,220 vs "market" ₹2,100, no method shown), anonymised cases, doctor video testimonials, client logos | From ₹20,000 a month or $499; packaged tiers ₹9.9k–₹4L; pay-for-performance ladder | WhatsApp "Chat with Co-Founder's Office", free 30-minute benchmarking call | Very dense navigation with hundreds of links. Proof is mostly self-generated and unlinked. Variable pay is tied to platform metrics, not patients. |
| Gujjoma.com | Varanasi healthcare agency, founder-led | "India's #1", "100+ brands on Page 1", Yashoda Hospitals results | ₹29,999 / ₹54,999 / from ₹1,49,999 a month, ad spend and 18% GST extra | "Book FREE Audit" by WhatsApp or form, "2 hours" reply promise | Superlatives with no method. The hospital results were earned while the founder was an employee there. Three reviews. |
| Digistreetmedia.com | Noida full-service agency, 12 industries | "14+ years", "4.8 from 250+ reviews", awards, big-brand logos | Management fee 15%/10%/8%/4% of media budget with a ₹50,000 floor; website from ₹1,00,000; SEO ₹75,000 a month (calculator page) | "Enquire Now", "Get a Free Audit", a calculator | 100+ footer links and repeated location lists. Healthcare is one vertical of twelve. Case figures have no method. |
| Dgtlinnovations.in | Healthcare websites in Delhi NCR | None verifiable | None, though the page says "transparent pricing" | "Get Free Consultation", 24-hour reply | Template-like copy, a 2017 copyright line, no prices, no client names. |
| Smply Studio (Clutch profile) | Med-spa and aesthetic clinic sites, New Delhi, 2–9 people | 4 Clutch reviews, none from a clinic | "start at USD 3,000"; a reviewer quotes about $900 | "Get a real-time quote" | New, thin proof, inconsistent price signals. |

Not read: `irpr.agency` (page returned 404). The brief asks for 6–8 agencies and I have **five**. Web search results also surfaced IndiaMART seller listings and Clutch directory pages for Delhi SEO. Those were not read as agencies. I would rather say so than pad the list. **I can extend this in Phase 2 if you want more.**

**Pattern (opinion):** the biggest agencies lead on counts, logos and "No. 1". The smaller ones have no proof, or borrowed proof. Almost nobody shows a real project explained in depth. Very few publish a price, and the ones who do (Gujjoma, DigiStreet) are the easiest to compare. That supports the brief's plan.

### Market price ranges (context only, not for setting your prices)
Vendor pages, so indicative:
- Clinic websites: about ₹10,000–₹50,000 for a basic profile site and about ₹50,000–₹2,50,000 with booking and integrations (colorwhistle.com, codingclave.com).
- Delhi local SEO / Google Business Profile packages listed by small sellers: about ₹5,000–₹12,000 a month or a one-time ₹12,000 setup (IndiaMART and agency pages).
- Healthcare retainers from the agencies above: ₹20,000–₹54,999 a month for performance and SEO work.

---

## 4. Small studio sites (principles, nothing copied)

Read as text: pentagram.com, hellomonday.com, studiofnt.com, instrument.com, ueno.co. (locomotive.ca, basic.agency and koto.studio failed to load.) Only studiofnt.com is a genuinely small studio. I have 3 usable examples, not 3–4 strong ones, and nothing about type or motion could be seen from text.

Principles I can support from what was read:
- One clear intent per home page and a short path to the work (studiofnt: two nav links).
- Contact routed by intent ("Work with us", "General inquiries"), which suits our audit-or-WhatsApp split.
- A clear size step between section titles and card titles (Pentagram).
- Progressive disclosure over motion (filters, "Show more").
- None publish prices. That is where we differ on purpose.

---

## 5. Search results for the Section 7 intents

Two searches only, so this is thin. Results are mostly agency pages, Clutch lists, IndiaMART listings and long "cost guide" blog posts. No volumes were checked, and I will not invent any.
- "website design for clinics doctors Delhi NCR": agency service pages, many template-style pages from one non-Delhi agency, a Clutch profile, one Delhi-specific healthcare developer.
- "local SEO agency Delhi": directories (Clutch), IndiaMART listings with ₹5,000–₹9,999 monthly packages, a few "best of" guides.
- "how much does a website cost for a clinic in India": cost-guide pages that give ranges and say "it depends".
- "free website audit for small business India": small agency offers (one promises 15 points in 24 hours), freelance marketplaces, DIY checklists.

**Opinion:** pricing questions are answered by cost-guide pages with ranges, so a page that gives our real starting prices and what changes them is differentiated. Directory-style pages dominate "local SEO Delhi", and a new site is unlikely to outrank them quickly. The intent table in Section 7 is a hypothesis, not a forecast. I would not promise ranking to ourselves either.

Not verified: People Also Ask questions, the live ranking order, any search volumes.

---

## 6. Official guidance

Fetched 8 December 2026 unless noted.

### Google Search Central and Google Business Profile Help
- Unique, descriptive title per page, one clear H1. Google may rewrite titles. The meta keywords tag is not used.
- Canonical: prefer redirects, then `rel="canonical"`, then the sitemap. Use absolute URLs and a self-referential canonical. `noindex` needs the page to be crawlable, so do not block preview pages in `robots.txt` and rely on `noindex` instead.
- Structured data must match visible content. For LocalBusiness only `address` and `name` are required, so **a LocalBusiness block needs a street address, which we do not have.** We will use Organization and WebSite, plus BreadcrumbList. `Service` has no Google rich result, so it is for meaning only. No review or rating markup.
- Site name markup goes on the home page only.
- Spam policy names scaled content abuse and doorway pages (templated city pages with only the city swapped). This supports the brief's "no thin city pages".
- Local ranking is "mainly based on relevance, distance, and popularity" (Google's wording). Distance is not something an agency controls. The Local SEO page will say so.

### web.dev and WCAG 2.2
- Good thresholds at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. The brief's targets (LCP < 2.0s, CLS < 0.05, TBT < 100ms) are stricter than Google's and fine as our own bar. TBT is a lab measure and not a Core Web Vital.
- Font guidance: WOFF2, subset, `font-display`, `size-adjust` to limit layout shift, be careful with preload.
- WCAG 2.2: Target Size (Minimum) is 24×24px at AA. The brief asks for 44px, which is stricter and fine. **Focus Appearance (2.4.13) is level AAA, not AA.** We will build a strong focus ring anyway. Dragging Movements, Consistent Help, Redundant Entry and Accessible Authentication (Minimum) are new in 2.2. Redundant Entry matters for the hero-to-form carry-over.

### Astro and Cloudflare (all from official docs pages)
- Astro latest stable: **7.4.14** (GitHub releases page, 1 Dec). The npm page returned 403, so the npm `latest` tag is **not verified**. Docs say Node 22.23.4 or higher. The Cloudflare guide says 22.12.0 or later. This machine has Node 24.14.0, which satisfies both.
- Static output is Astro's default. No adapter is needed for a pure static site. `@astrojs/sitemap` 3.7.7.
- Astro has a built-in Fonts API (`fontProviders.fontsource()` or local files) that downloads at build and serves from our own site. I will confirm it is stable when I install.
- Cloudflare Workers static assets: `assets.directory: ./dist`, `run_worker_first: ["/api/*"]` to put a Worker in front of the API only. `wrangler.jsonc` is recommended for new projects. `_headers` and `_redirects` work for static files, **but not for responses generated by Worker code**, so the Worker must set its own headers.
- Workers Free: 100,000 requests a day, 10ms CPU per request. Plenty for a form.
- D1 Free: 5 GB total. Rate Limiting binding: `period` must be 10 or 60 seconds, counts are approximate per location.
- **Cloudflare Email Service (beta):** on the Free plan it sends only to *verified destination addresses*, which is exactly our need (email the owner). Anything else needs the Paid plan. It requires an onboarded sending domain.
- Resend free: 3,000 a month, 100 a day. Postmark free: 100 a month. AWS SES: $0.10 per 1,000, and the old free tier is **not** confirmed. Brevo and MailChannels could **not** be confirmed.
- Turnstile pricing not verified.

### GA4 consent
Set `gtag('consent','default', …denied…)` before any tag, update on acceptance, and persist the choice ourselves. Consent mode v2 adds `ad_user_data` and `ad_personalization`.

### India DPDP Act 2023 and DPDP Rules 2025 — **NOT VERIFIED**
Every official page I tried returned 403, a certificate error or 404. What I remember, and cannot cite: the Rules were notified in November 2025 in phases, with most obligations arriving about 18 months later (around May 2027). The NMC document itself mentions the DPDP Act and "Rules made thereunder in 2025". I will not state commencement dates, notice contents or breach timelines on the site until you or a lawyer confirm them from the Gazette. The privacy policy will be a draft marked for legal review.

---

## 7. NMC advertising guidelines — read in full

Official PDF: <https://nmc.org.in/whats-new/download/1874> (listed on nmc.org.in/whats-new as "06/10/2026"). The PDF is a scan, so I read all 12 pages as images. Checked 8 December 2026. No amendment or November revision appears on the NMC "What's New" or circulars pages (checked through 7 December). One trade column used the word "revises", but it describes the same 6 October document.

**Verified from the document** (clause numbers from the PDF):
- Public Notice No. R-13014/01/2024-Ethics, dated 06/10/2026, signed by the NMC Secretary. In force with immediate effect. Issued in view of Writ Petition (Civil) No. 1160/2023.
- **Who it covers:** Registered Medical Practitioners (RMPs) and hospitals/medical institutions (cl. 3.4, 3.7, 4). The text does not mention audiologists, dentists or allied professionals. *My inference:* professionals registered with other councils may fall outside it, and other rules will apply. Soundrich is a hearing clinic, so I would not assume the NMC guidelines apply to that client.
- **Advertisement is defined broadly** (cl. 3.2): search-engine, sponsored, influencer-led, AI-assisted and platform-based communication counts where it is promotional. **Websites and messaging apps are named as media** (cl. 3.5).
- **Agencies do not remove responsibility** (cl. 4.4): publishing through an agency or intermediary does not absolve an RMP or institution for content it authorised.
- **Reviews and testimonials** (cl. 3.2 Explanation V): no one may solicit, purchase, procure or manipulate fake, paid or misleading reviews, ratings or testimonials, and *"An RMP shall not request or share patient testimonials, recommendations, endorsements or reviews for professional promotion on social media."*
- **Prohibited** (cl. 8.1): fear-based marketing and creating demand for unnecessary procedures; self-promotion; "Guaranteed cures", "Best doctors", "No.1 Specialist"; before-and-after photos; success stories; payment to agencies or influencers linked to the referral or procurement of individual patients (viii); comparative claims such as "best", "No.1", "leading", "most trusted", "top" unless objectively verifiable (ix); discounts, free procedures and similar inducements likely to encourage unnecessary consultation (x); buying fake followers or reviews, or manipulating search rankings (xii).
- **Allowed** (cl. 8.2, 8.3, 9.1): formal announcements (starting practice, change of address, fee declaration), factual institutional information (name, location, contact, departments, facilities, accreditation, fees), and a directory of doctors with names, qualifications and registration details.
- **AI** (cl. 7.2): AI-generated promotional campaigns for commercial interest are prohibited. Permitted AI content must carry an explicit AI source mark. AI may not create a synthetic patient testimonial or endorsement.
- **Patient privacy** (cl. 6, 7.4): no identifiable patient information, and patient consent does not make a prohibited testimonial or before-and-after allowed (6.2).
- **Penalties** (cl. 10.1): warning and ethics training for a first violation, up to suspension of 3–6 months for a third, 6–12 months for serious violations, removal for 1–3 years for repeats. Described as "may be contemplated" by the State Medical Council, and hospitals follow the Clinical Establishments Act.

**What this changes for us (opinion, not legal advice):**
1. **Local SEO page and "ethical review requests".** The brief lists review requests as part of Local SEO. Clause 3.2 Explanation V is aimed at social media, and Google reviews are a grey area. I will not write "we collect patient reviews for you" on the clinics page. I will describe it as helping a clinic make it easy to leave a review, mark it "check with your professional body", and **ask you to get a lawyer's view before launch.**
2. **Pricing and Google Ads.** Clause 8.1(viii) bars agency payment linked to the referral of individual patients. Our prices must be flat fees, not per-patient or per-lead. The Google Ads page should say so plainly.
3. **No superlatives.** Our own rule already matches 8.1(ix).
4. **Free audit is a service to the business, not an inducement to patients.** Still, clinic-facing copy will never offer free consultations or discounts to patients.
5. **Clinic website content.** The Clinics page will cover doctor directories with registration details (9.1), no before/after photos (8.1(v)), no patient photos without a lawful basis (6), and AI content disclosure.
6. **We do not certify compliance.** The page will say it is general information, show the date checked, and link to the official PDF.

---

## 8. Ten findings that should change what we build

1. **The preview currently renders in Arial.** Neither Anek family is loaded. Loading Anek Latin will change widths, so the headline and header must be re-fitted, and the Gate 2 font comparison is real, not cosmetic.
2. **Email can be free and simple.** Cloudflare Email Service on the Free plan sends to verified addresses only. That is enough because the form only emails you. It is a beta, so keep the stored copy as the safety net and name Resend as the fallback.
3. **Store first, email second.** D1 (free) holds every enquiry. If the email fails, the row stays and a retry picks it up. This is the brief's own rule, and the free tools support it.
4. **`_headers` does not cover the Worker's responses.** The form endpoint must set its own security headers, or the policy has a hole exactly where the data goes.
5. **No LocalBusiness markup without a street address.** We will ship Organization, WebSite and BreadcrumbList, and add a business subtype only if you give an address.
6. **Lighthouse "SEO 100" and a `noindex` preview conflict.** `noindex` fails the crawlable-page audit. We will run Lighthouse on a production-flag build without the `noindex` header, and say so in the report.
7. **The NMC guidelines change what we may offer clinics.** Per-patient pricing, review solicitation and superlatives all need care. Soundrich may sit outside NMC jurisdiction (audiology), but our clinics page will still follow the stricter standard.
8. **Competitors win on counts and lose on honesty.** Their headline numbers have no method and some belong to a founder's former employer. A named founder pair, one explained project, published starting prices and "we don't know yet" about results is a real difference.
9. **Soundrich's own facts conflict** (hours, phones, centres, named audiologist). Before any of it appears on our site, you or the client must confirm the current facts. Written permission is also still **not confirmed**, which is a launch blocker.
10. **DPDP specifics are unverified.** The privacy policy and form notice need a lawyer and a Gazette check before launch. I will not write commencement dates or timelines I cannot cite.

---

## 9. Not verified (single list)

- DPDP Rules 2025 contents and dates.
- npm `latest` tag for Astro, Astro Fonts API stability, `html_handling` values.
- Anek Latin and Anek Devanagari licence and axes (believed OFL and variable; the specimen pages need a browser).
- Cloudflare Email Service daily quota for new accounts, Turnstile pricing, Brevo, MailChimp-style alternatives, SES free tier.
- Mobile rendering and speed of every competitor and studio site.
- RCI registration A14052.
- Search result ordering and People Also Ask questions.
- Whether the Soundrich bottom bar is `position: fixed`, and what its consent banner covers.
- Founder portfolio sites (ganpatikumar.me, nareshsuthar.me), which I have not opened yet.
