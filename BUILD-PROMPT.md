# Build brief: agency website

You are the lead designer, front-end engineer, SEO specialist and conversion copywriter on this project. Research, plan, build, test and prepare this site for launch. Work to the standard of a small, excellent studio: specific, fast, honest and easy to use on a phone.

Read this whole file and `preview.html` before you do anything.

---

## 0. My details (I fill these in)

Anything left blank is unknown. Never invent it. Section 3 says how to handle gaps.

```text
Brand name: Groww-It

Domain: https://groww-it.com

Founder name: Ganpati Kumar and Naresh Suthar

Founder background (2–3 true sentences):
Groww-It is founded by two technology-focused entrepreneurs with complementary interests in software development, digital experiences, and business growth. Ganpati Kumar works on full-stack and backend engineering, building scalable web applications and digital products. Naresh Suthar brings his own development and digital expertise; his founder bio should be finalized from his current portfolio.

Founder photo file: Not provided yet — use approved founder portraits from both founders.

Phone: [Add official business phone]

WhatsApp number: [Add official business WhatsApp]

Public email: [Add official business email]

Email that receives audit requests: [Add inbox for audit submissions]

City / area served: India-wide — serving businesses across India remotely.

Working hours: [Confirm actual working hours]

Reply time I can really keep: Within 2 working days (confirm this is manageable)

Website design, starting price: [Set starting price]

Local SEO, starting price per month: [Set monthly starting price]

Google Ads management, starting price per month: [Set monthly starting price]

SoundRich permission in writing: Not confirmed — obtain written permission before publishing client name, logo, screenshots, or case study.

Instagram / LinkedIn URLs:
[Add official Groww-It social links]

Founder portfolios:
https://ganpatikumar.me/
https://nareshsuthar.me/
```

The old preview mentions "Groww-It". Treat that name as dropped unless I enter it above. The name may still change, so it must live in one config file and nowhere else.

---

## 1. What we are building and why

**Business:** a new web design and local search agency with one real client so far.

**Customers:** owners of clinics and local service businesses in Delhi NCR. They are busy, mostly on an Android phone, often on mobile data, and wary of agencies that overpromise.

**One-sentence pitch:** We build websites that turn searches into calls and WhatsApp enquiries.

**The site has one job:** get the right owner to request a free website audit. WhatsApp is the second route for people who dislike forms. Everything else supports those two actions.

**A visitor must understand within five seconds on a phone:**
1. What we do.
2. Who it is for.
3. What to do next.

**How we win against bigger agencies:** clear language, visible starting prices, one real project explained in depth, a named founder and no exaggerated claims. We cannot win on client count, so do not imitate agencies that sell on it.

---

## 2. Files I am giving you

- `BUILD-PROMPT.md`: this brief.
- `preview.html`: the approved visual direction. I like this design. **Keep its look. Do not redesign it.**
- Photos, logo or screenshots, if I add any, will be in `/assets-from-me`.

Reference sites:
- Soundrich redesign, our work in progress: https://soundrichhearingdemo.vercel.app
- Soundrich current live site: https://soundrichhearing.com

If this brief and `preview.html` disagree, this brief wins on content, accessibility and behaviour. The preview wins on look and feel.

---

## 3. Rules that always apply

**Honesty**
- Never invent clients, logos, testimonials, reviews, statistics, awards, certifications, team members, years of experience, office addresses or results.
- Never promise rankings, lead numbers or revenue.
- Do not call us "best", "leading", "No. 1" or "top".

**Missing facts**
- Ask me for all missing facts in one numbered list at the end of Phase 1. Do not ask one at a time.
- If I have not answered, continue with a visible marker in this exact format: `[[NEEDED: founder photo]]`.
- Write a script, `npm run check:launch`, that fails and lists every remaining `[[NEEDED` marker in the built site. The site must not go live until it passes.

**Working method**
- Use your task list. Keep me updated in short, plain sentences.
- Stop for my approval at the two gates in Section 12. Otherwise keep going without asking permission for routine decisions.
- Check current official documentation before you install or configure anything. Do not rely on memory for versions or commands.
- Put the project in git. Commit at the end of each phase with a clear message. Never commit secrets.
- Do not buy anything, create accounts or deploy to production without my explicit yes.
- If a step fails, tell me what failed and what you did instead. Never report something as tested unless you ran the test.

---

## 4. Technology

I want a simple static site: real HTML, CSS and a very small amount of plain JavaScript. No Next.js, React, Tailwind, UI kit, jQuery or animation library.

**Use Astro in static mode.** It builds plain HTML files and sends no JavaScript unless we add some. It also lets about a dozen pages share one header, footer and config, so a phone number change is one edit instead of twelve.

| Part | Choice |
|---|---|
| Generator | Astro, current stable version, static output |
| Language | `.astro` files, TypeScript only for config and the form handler |
| Styling | Hand-written CSS using the tokens in Section 5 |
| Browser JavaScript | Plain modules, under 10 KB compressed in total, excluding analytics |
| Images | Astro image tools: AVIF/WebP, responsive sizes, explicit width and height |
| Fonts | Self-hosted WOFF2, subset, `font-display: swap` |
| Hosting | Cloudflare Workers static assets |
| Form | One small Worker endpoint at `/api/audit` |
| Tests | Playwright, axe and Lighthouse |

Do not use Vercel's free Hobby plan for this site. It is limited to personal, non-commercial use.

The site must still make sense with JavaScript turned off: navigation, FAQs, all copy and the audit form must work.

**Suggested structure**

```text
/
├── BUILD-PROMPT.md
├── CLAUDE.md                  short project rules, commands and decisions
├── docs/
│   ├── research.md
│   ├── plan.md
│   └── launch-checklist.md
├── reference/preview.html     untouched original
├── public/                    favicon, robots, _headers, _redirects
├── src/
│   ├── config/site.ts         all business facts
│   ├── styles/                tokens.css, base.css, components.css
│   ├── layouts/Base.astro
│   ├── components/
│   ├── assets/
│   └── pages/
├── worker/                    form handler
└── tests/
```

`src/config/site.ts` holds the name, logo letter, domain, phone, WhatsApp number, emails, area, hours, reply time, prices, social links and founder details. The logo letter comes from the brand name, so the hardcoded "g" in the preview must go.

---

## 5. Design: keep this

The idea is an Indian shop signboard, done with restraint: big confident lettering, flat marigold, deep maroon and plenty of clean space.

**Colour tokens**

| Token | Value | Use |
|---|---|---|
| `--marigold` | `#FFB81C` | Large flat fields, headline highlight, logo tile |
| `--maroon` | `#4A0D2B` | Headlines, buttons, dark sections |
| `--ink` | `#27101D` | Device frame, darkest text |
| `--paper` | `#FFFDF9` | Page background |
| `--sand` | `#F6E9D9` | Case study and form background |
| `--muted` | `#654052` | Secondary text |
| `--line` | `#EADFE4` | Decorative dividers only |
| `--field-line` | `#8B6878` | Form field borders; verify at least 3:1 contrast |

- Marigold is a background colour. Never use it for text or thin icons on a light background.
- No green brand colour, no blue-violet, no gradients, no glass effects.
- The official WhatsApp icon may appear in maroon or white. Do not add a floating green bubble.

**Keep these parts of the preview**
- Huge, tight, heavy headline with the last phrase highlighted in marigold.
- Rounded website field with the audit button inside it.
- Phone frame with the marigold circle behind it and the tilted maroon label.
- Previous / Redesign switch on the phone.
- Maroon strip under the hero.
- Split case study panel, sand on the left and marigold on the right.
- Services as wide ruled rows, not three matching cards.
- Full-width marigold audit band.
- Five-step process row, maroon founder section, simple FAQ and sand form section.
- Pill buttons, 24-30px radius on major panels, thin dividers and generous spacing.

**Typography**
- The preview names Anek Latin but never loads it, so it displays in a fallback font. The design I liked may therefore look different with the real font.
- Self-host variable **Anek Latin**, with Anek Devanagari loaded only where Hindi text appears.
- At Gate 2, show me the hero in two versions side by side: Anek Latin, and one self-hosted open-source grotesque that closely matches the preview's fallback look. Recommend one. I will choose.
- Body 17px with about 1.5 line height. Nothing smaller than 14px. Form inputs at least 16px so iPhones do not zoom in.
- Sentence case everywhere. Remove the all-caps labels.

**Motion**
- One signature moment: the phone screen changes from the previous Soundrich site to the redesign. It plays once when visible, then the visitor controls it with the switch.
- Small hover, focus and press feedback is fine.
- No scroll-triggered fade-ins, counters, marquees, parallax, custom cursors or page loaders.
- With reduced motion enabled, the phone shows the redesign immediately and changes without animation.

---

## 6. Design: fix this

I tested `preview.html` at 360, 390, 768 and 1440px. Fix every item below and record each fix in `docs/plan.md`.

1. **Broken script.** The page expects `preview-config.js`. Without it the script stops, so the phone switch and both forms do nothing. Replace it with build-time config.
2. **Tablet hero breaks.** At 768px the marigold circle covers the intro and audit button, and the phone shrinks to about 160px. Stack the hero below about 1000px and keep the circle behind all content.
3. **Headline collision.** The marigold highlight covers the bottom of the letters on the line above. Loosen the line height slightly or draw the highlight behind all the text.
4. **Service arrows fall onto a second row on desktop.** The row has five items but four grid columns. Give it five columns.
5. **Service arrows are not links.** Make each full service row one clear link to its page.
6. **Three identical audit buttons on the first phone screen.** The header, hero and bottom bar all show it. On phones, the header gets the logo and a menu button. The bottom bar appears only after the hero form leaves the screen, and hides while the main form is visible or a field is focused.
7. **No phone menu.** Add an accessible one that works by keyboard and closes with Escape.
8. **The website field rejects normal input.** `type="url"` refuses `myclinic.com` without `https://`. Use a text field with `inputmode="url"`, accept a bare domain and add `https://` on the server.
9. **Low contrast.** Small notes and the 01/02/03 numbers fall below 4.5:1. Darken them. Field borders are too faint as well.
10. **Missing focus style.** The hero field removes its outline. Give every interactive element a clear focus ring.
11. **Small tap targets.** The phone switch buttons are about 35px high. Make every control at least 44px.
12. **The phone looks like a tablet.** Use a realistic phone shape of about 9:19 with a real mobile screenshot.
13. **The header wraps.** The brand name and button wrap at narrow widths. Support names of up to about 18 characters on one line.
14. **Hardcoded and misspelled names.** Remove "Groww-It" from the FAQ. The client is **Soundrich Hearing**, not "SOUND RICH" or "SoundRich".
15. **Builder notes visible to visitors.** Remove all text about missing assets and unconnected forms.
16. **Vague copy.** Replace lines such as "Growth you can measure" and "Three ways to get growing" using Section 8.

---

## 7. Pages

Launch with these pages. Do not add thin city pages or generic blog posts.

| URL | Job | Main search intent |
|---|---|---|
| `/` | Explain the offer, show proof, start an audit | Brand, web design for local businesses Delhi NCR |
| `/services/website-design/` | Sell a website project | Website design for small business Delhi |
| `/services/local-seo/` | Sell local search work | Local SEO, Google Business Profile services Delhi |
| `/services/google-ads/` | Sell ads management | Google Ads management for local business |
| `/industries/clinics/` | Show we understand clinics | Clinic website design Delhi |
| `/work/soundrich-hearing/` | Prove how we think | Soundrich case study, hearing clinic website |
| `/pricing/` | Set honest expectations | Website cost for small business or clinic in India |
| `/free-audit/` | Convert, with few distractions | Free website audit |
| `/about/` | Show who is accountable | Brand and founder |
| `/contact/` | Quick contact | Brand contact |
| `/thank-you/` | Confirm and set expectations, `noindex` | None |
| `/privacy-policy/`, `/terms/` | Explain data use and terms | None |
| `404` | Help people recover | None |

The intents are starting hypotheses. Check them in Phase 1.

**Header:** Services, Our work, Pricing, About, audit button. "Services" goes to the homepage services section. Redirect `/services/` there, `/work/` to the case study and `/industries/` to the clinics page.

**Footer:** all services, clinics, case study, pricing, about, contact, legal pages, area served and contact details.

### Homepage, in order

1. **Hero:** headline, one supporting sentence, website field and button, a small WhatsApp link, and the Soundrich phone.
2. **Maroon strip:** three plain statements of what we do.
3. **Soundrich case study:** the problem, three decisions and a real screenshot.
4. **Services:** three rows with outcome, deliverables and starting price.
5. **Audit band:** exactly what the free audit checks and what the visitor receives.
6. **Process:** Audit, Plan, Build, Launch, Improve. Say what the client does and gets at each step.
7. **Founder:** real photo, name and short note. If I have not supplied these, use markers, not a fake quote.
8. **FAQ:** cost, timeline, ownership, support, ranking guarantees and whether we work outside clinics.
9. **Audit form.**

### Each service page

1. Service-specific H1 and a two-sentence answer to "what is this and who needs it?"
2. Signs the visitor has this problem.
3. Exactly what is included, and what is not.
4. Starting price and what changes it.
5. How the work runs and what we need from the client.
6. Relevant Soundrich evidence, only where it is true. Soundrich is not evidence for Google Ads unless I confirm we ran its ads.
7. Four to six real questions, different on every page.
8. Links to related pages, then the audit form.

Cover these points:
- **Website design:** mobile-first design, copy structure, contact paths, speed, basic SEO, analytics, redirects from the old site, training, handover and ownership.
- **Local SEO:** Google Business Profile, accurate business details, useful service and location pages, ethical review requests, local listings, tracking. Explain that ranking in Maps also depends on distance and prominence.
- **Google Ads:** account owned by the client, search terms, landing page, call and WhatsApp tracking, monthly reporting. State clearly that ad spend is separate from our fee.

### Clinics page

Cover appointment paths, doctor and service information, locations, Hindi content, accessibility for older patients and patient privacy.

Include a section on healthcare advertising rules. The National Medical Commission issued guidelines on ethical advertising and public communication on 6 October 2026. Find and read the official document. Summarise only what it supports, link to it and show the date checked. Say that it is general information, not legal advice. Do not claim we certify compliance. Note that rules can differ for audiologists, dentists and other professionals.

### Pricing page

Show starting prices, what each includes, what raises the cost, payment stages, ongoing costs such as domain and ad spend, GST treatment if I confirm it, and what happens if the client leaves. Use the prices I supply. Research market ranges for context, but never set my prices.

### Free audit

Promise only this: a short, human review with the top three fixes in priority order. It checks mobile experience, page speed, search basics, Google Business Profile, contact journey, and clarity and trust. It is not a full strategy. Show the reply time from the config.

---

## 8. Voice and starting copy

Write for a clinic owner reading between patients. Short sentences, common words, specific claims. Use Indian English spelling and the ₹ symbol. Say "calls", "WhatsApp messages" and "bookings", not "leads", "solutions" or "digital transformation".

Avoid: unlock, elevate, seamless, cutting-edge, holistic, supercharge, "take your business to the next level", "in today's digital world", and "it's not just X, it's Y".

Use this as the starting point and improve it only if you can make it clearer:

- **Label:** Websites and local search for Delhi NCR businesses
- **H1:** We build websites that turn *searches into calls.*
- **Support:** For clinics and local businesses that want more people to find them, trust them and get in touch.
- **Field:** Your website, for example myclinic.com
- **Main button, same words everywhere:** Get a free website audit
- **Under the field:** No website yet? Send us your Google profile or message us on WhatsApp.
- **Strip:** Websites that load fast / Google profiles that are complete / Ads you can track
- **Case study heading:** A hearing clinic website built around the patient's first question
- **Services heading:** Start with what is costing you customers
- **Audit heading:** Find out what your website is losing
- **Process heading:** You will always know what happens next
- **Form heading:** Send us your website. We'll tell you what to fix first.
- **Ranking FAQ:** No. Nobody outside Google controls its rankings. We can fix technical problems, improve your pages and profile, and show you what changed.

The ownership answer must be definite, not "terms will be agreed". Propose this and ask me to confirm it: "Yes. Once you have paid for the work, the website, domain, content and accounts are yours."

---

## 9. Soundrich case study

Label it **"Redesign in progress"** until I tell you it has launched.

Open both Soundrich sites yourself. Verify every point below before using it, because either site may have changed.

**What I noticed on the current site**
- WordPress site with many repeated navigation and contact blocks.
- Inconsistent name: "Soundrich" and "Sound Rich".
- Price shown "per ear" in one place and "(pair)" in another.

**What I noticed in the redesign**
- Four starting routes: for myself, for my parent, for my child, and I already wear one.
- A two-minute hearing self-check.
- A detailed price page with a Hindi version.
- A named audiologist shown as the reviewer on the price page.
- Individual pages for clinic locations.
- A fixed Call / WhatsApp / Book bar on phones.
- Pages explaining government scheme assistance.

**Page structure**
1. The client and who visits the site.
2. The problem, described respectfully. The client will read this.
3. Four or five decisions. For each: what we saw, what we changed and why.
4. Previous and redesigned screens at the same size.
5. What is still in progress.
6. What we will measure after launch: Search Console clicks, calls, WhatsApp taps and booking requests.

Do not show results until I supply measured before-and-after data. Do not repeat the clinic's "99.9% satisfaction" or "10,000+ happy clients" claims, and do not reuse its patient reviews. Avoid capturing those areas in screenshots.

**Screenshots:** capture both sites with Playwright at 390x844 and 1440x900. Wait for fonts and images to load, and close cookie banners using the privacy-friendly option. Suggested redesign shots: the four starting routes, the price page, the Hindi page, a clinic page and the mobile contact bar. Look at each image before using it. If a site cannot be reached, tell me and use a `[[NEEDED]]` marker. Never draw a fake version.

If written permission is blank or "no" in Section 0, you may build the page locally, but mark permission as a launch blocker.

---

## 10. Audit form

**Fields**
- Name
- WhatsApp number
- Website or Google profile link
- What is the biggest problem right now?

There is also a hidden honeypot field. Entering a website in the hero should carry it into the full form and move focus to the next empty field.

Without JavaScript, the hero form goes to `/free-audit/`. Do not put names, phone numbers or other personal details in a URL.

**Behaviour**
- Real labels, correct autocomplete, helpful inline errors and no lost input after an error.
- Accept Indian numbers with spaces, `0` or `+91`, and valid international numbers.
- Accept bare domains and Google Maps links. Let people say they have no website.
- Validate again on the server. Limit lengths, escape all output and reject unexpected fields.
- Use a honeypot and rate limit. Add a CAPTCHA only if spam becomes a real problem.
- Allow submissions only from our own site.
- Do not fetch submitted URLs from the server.
- Email the request to me and keep one stored copy, so a failed email does not lose an enquiry. Propose the simplest storage in the plan and a deletion period, for example 12 months.
- Redirect to `/thank-you/` only after the request is safely stored.
- If it fails, keep the text and offer WhatsApp.
- Near the button, explain how the details will be used and link to the privacy policy. Do not add a pre-ticked marketing box.

Research current email-sending options that work with Cloudflare Workers. Compare free limits, setup and reliability, then recommend one in the plan. Keep secrets in environment variables and provide `.dev.vars.example`.

Test with a mock email sender until I provide real credentials. Say clearly which parts have been tested only with a mock.

---

## 11. SEO, analytics, performance and accessibility

**SEO**
- Each page has one clear purpose, a unique title, description, H1, canonical URL and social image.
- XML sitemap, `robots.txt`, breadcrumbs on inner pages and consistent trailing slashes.
- Descriptive internal links. No orphan pages.
- Structured data only for facts visible on the page: Organization or a suitable subtype, WebSite, Service and BreadcrumbList. No ratings or reviews. Do not add a street address unless I supply one.
- Preview and staging URLs must be `noindex`.
- Do not create doorway pages, hidden text or bulk AI content.
- For AI search tools, use the same basics: clear answers, crawlable HTML, named authorship and accurate facts. Do not sell or build gimmicks.

**Analytics**
- Use GA4 only after consent, and Google Search Console.
- Events: `audit_start`, `audit_submit`, `whatsapp_click`, `call_click` and `case_study_view`.
- Count `audit_submit` only after the server confirms success.
- Never send names, phone numbers, message text or submitted URLs to analytics.

**Performance targets, on a simulated mid-range phone**
- Lighthouse: 95+ performance; 100 for accessibility, best practices and SEO.
- LCP under 2.0s, CLS under 0.05, total blocking time under 100ms.
- Homepage under 500 KB transferred on first load, fonts included.
- Preload only the main font and hero image when testing shows it helps.

Lab scores do not predict rankings or prove real-user performance. Report them honestly.

**Accessibility**
- WCAG 2.2 AA.
- Semantic HTML, skip link, logical headings, visible focus and full keyboard use.
- Useful alt text for screenshots and empty alt text for decoration.
- Works at 200% zoom and with large text.
- The phone switch announces its state and does not rely on colour alone.

**Security**
- HTTPS, a strict content security policy that still permits approved analytics, and sensible referrer, permissions and content-type headers.
- No secrets in browser code.

**Privacy policy and terms:** draft them from what the site really does, taking India's current data protection rules into account. Mark both as drafts for review by a legal professional.

---

## 12. Phases and approval gates

### Phase 1: Research
Create `docs/research.md` with links and dates. Separate facts you verified from your own opinion.

1. Audit `preview.html` yourself in a browser and compare it with Section 6.
2. Review both Soundrich sites on phone and desktop.
3. Study 6-8 agencies that a Delhi NCR clinic or local business could really find. Include ichelonconsulting.com, gujjoma.com and digistreetmedia.com. Record their offer, proof, prices, main action, mobile experience and weaknesses.
4. Look at 3-4 excellent small studio sites for layout, type and interaction lessons. Learn principles. Do not copy designs, code or text.
5. Check search results for the intents in Section 7. Note what kinds of pages appear and which questions people ask. Do not invent search volumes.
6. Read current official guidance from Google Search Central, web.dev, WCAG, Astro and Cloudflare on the parts we use.
7. Read the official NMC document for the clinics page.

Finish with the ten findings that should change what we build.

### Phase 2: Plan
Create `docs/plan.md` containing:
- Final sitemap, page purposes, titles and meta descriptions.
- Section-by-section outline of every page.
- Component list, tokens and responsive behaviour at 360, 390, 768, 1024 and 1440px.
- Technical decisions, form data flow and email recommendation.
- How each Section 6 issue will be fixed.
- Risks, assumptions and all missing facts in one list.

**GATE 1: stop.** Give me a short summary, the decisions you need and the missing-facts list. Wait for my approval.

### Phase 3: Foundation and homepage
- Set up the project, config, tokens, layout and tests.
- Build the full homepage with real Soundrich captures.
- Screenshot it at 360, 390, 768, 1024 and 1440px. Look at every screenshot.
- Write an honest critique: hierarchy, spacing, clipping, alignment, copy and whether it still feels like my preview. Fix the problems and take new screenshots.

**GATE 2: stop.** Show me the phone and desktop homepage and the two font options. Wait for my approval.

### Phase 4: Remaining pages
- Build the case study first, then services, clinics, pricing, audit, about, contact and utility pages.
- Reuse the visual system, but give each page a layout suited to its content. Do not repeat the homepage with new words.
- Read all copy aloud in your head. Cut filler and repeated points.

### Phase 5: Form and tracking
- Build and test the endpoint, storage, email, rate limit, errors, thank-you page, consent and events.

### Phase 6: Test
Run these checks and fix what fails:
- Production build with no errors.
- Playwright on every page at the five widths: no horizontal scroll, overlap, clipped text or console errors.
- Chromium, Firefox and WebKit for the main journey.
- axe on every page, followed by a keyboard check.
- JavaScript-off and reduced-motion checks.
- Form: valid, invalid, bare domain, no website, duplicate click, spam, rate limit, storage failure and email failure.
- Broken links, redirects, 404, sitemap, canonicals, metadata and structured data.
- Lighthouse three times on the homepage, a service page and the case study. Report the median.
- Change the brand name in the config to an 18-character test name, rebuild, confirm nothing breaks, then restore it.
- Run `npm run check:launch`.

### Phase 7: Handover
- Create `docs/launch-checklist.md` covering domain, DNS, email records, secrets, Search Console, GA4, Google Business Profile, backups and a real form test.
- Update `CLAUDE.md` with commands, structure and rules.
- Explain in simple steps how I change a price, phone number, image and case study.
- Deploy a `noindex` preview only after I approve and connect my account. Production needs a separate yes.

---

## 13. Finished means

- [ ] A first-time visitor on a 360px phone understands the offer and can start an audit without scrolling.
- [ ] It is recognisably the design in `preview.html`, with every Section 6 issue fixed.
- [ ] Every claim is true and every business fact comes from me or a verified source.
- [ ] The Soundrich screenshots are real and used with permission.
- [ ] Changing the brand name or phone number takes one edit.
- [ ] The audit form has delivered a real test request to my inbox.
- [ ] All Phase 6 checks pass, or I have accepted the exceptions in writing.
- [ ] No `[[NEEDED` marker remains.

Your final report must list what was built, the test results, what was not tested, and what I need to do next.

**Start now with Phase 1. Do not write website code before Gate 1 is approved.**
