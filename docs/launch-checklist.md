# Launch checklist

Nothing here has been done for you. No account was created, nothing was bought and nothing was deployed. Work top to bottom. `npm run build && npm run check:launch` must pass before launch: it lists every `[[NEEDED: …]]` still on the site.

## 1. Facts to fill in (one file: `src/config/site.ts`)

| Marker on the site | What to put | Where |
|---|---|---|
| business phone number | with country code, e.g. `+91 98xxx xxxxx` | `phone` |
| public business email | shown on the site | `email` |
| founder photo: each founder | a portrait file in `src/assets/founders/`, then show it in the Founders section and About page (replace the dashed circle) | `founders[].photoMissing` |
| LinkedIn company page (optional) | add to `social`; Instagram is already there | `social` |
| Google Analytics 4 measurement ID | `G-XXXXXXXXXX` from your GA4 property | `ga4` |
| Soundrich written permission, stored | store the written yes (email or letter) somewhere safe, then set the text to where it is kept | `permission` |
| name of the founder who handles privacy and complaint requests | one of the three founders | `grievanceOfficer` |
| city whose courts will hear disputes | for example the founders' home city | `jurisdiction` |
| lawyer review of this page | replace with the date a lawyer reviewed the privacy policy, terms and clinics page | `legalReview` |

## 2. Confirm the copy I assumed
These are written as plain facts on the site. Change or remove any that are not true.
- Five-page sites take "two to three weeks" (`timeline`, homepage FAQ).
- "30 days of free fixes after launch" (`supportDays`).
- The five process steps and their "You / You get" lines (homepage).
- The price chart in `site.ts` follows the 10 December price list. Not in that list, so confirm: GST on top, the three-month minimum on a stand-alone Growth plan, call and WhatsApp buttons on Basic, and 30 days of free fixes on every website plan.
- The ownership sentence (`ownership`).
- Reply within "2 working days" (`replyTime`).
- Founder bios: only roles and skills from the portfolio sites were used. Add anything else you want said.
- Hindi: no Hindi copy was written. The clinics page and service pages mention Hindi pages as an option only.

## 3. Checks only you can do
- **Name:** the founders decided on 10 December 2026 to keep Groww-It. Get a lawyer's view before spending much on the name. It lives in `site.name` and `site.url`; the logo, social images and Instagram handle would change with it.
- **Lawyer:** privacy policy, terms, the clinics page (NMC summary) and the review wording on the Local SEO page.
- **Soundrich:** confirm hours, phone numbers, centres and the named audiologist before any of them appear on our site. The case study shows screenshots that contain their phone number and hours; confirm they are current or retake the screens. Confirm whether we ran their Google Ads (the Ads page shows no Soundrich evidence for that reason).
- **Hindi reader:** needed before any Hindi page is added.

## 4. Accounts and secrets (you create them; tell me and I will wire them)
1. **Cloudflare:** add `groww-it.com` (DNS on Cloudflare). Create a Workers project named `groww-it` (`wrangler.jsonc` already has the settings).
2. **Google Sheet:** create a sheet with a tab named `Requests` and a header row: `Received, Name, WhatsApp, Website, Problem, Source, Consent`. Create a Google Cloud service account, enable the Sheets API, share the sheet with the service account's email as Editor.
3. **Email:** onboard `groww-it.com` in Cloudflare Email Service (beta) and verify your notification address (the Free plan sends only to verified addresses). Fallback if that fails: Resend.
4. **Worker secrets** (never put these in the repo): `GOOGLE_SA_EMAIL`, `GOOGLE_SA_KEY`, `SHEET_ID`, `NOTIFY_TO`, `MAIL_FROM`, `SALT`. Set with `npx wrangler secret put NAME`. `.dev.vars.example` lists them.
5. **Rate limit:** the binding `RATE` (5 requests a minute) is already in `wrangler.jsonc`. Change `namespace_id` only if it clashes with another Worker of yours.
6. **GA4:** create a property and copy its measurement ID into `site.ga4`.

## 4b. Privacy and legal set-up that the policy promises (do these, then tick)
The privacy policy says we do these things. Do them before launch, or change the policy.
- [ ] **Two-step sign-in** on Google (sheet, email), Cloudflare, GitHub and the domain registrar. Use a password manager, never share a login.
- [ ] **Only the founders** can open the request sheet and the notification inbox.
- [ ] **GA4:** set data retention to the shortest option (2 months), turn off Google signals and ad personalisation (already off in code), and do not collect user IDs.
- [ ] **Delete notification emails** after 12 months (a Gmail filter or a yearly reminder), to match the sheet's automatic deletion.
- [ ] **Write the one-page incident plan** (`docs/legal-review.md`, section 5) and run through it once.
- [ ] **Log privacy requests** (who, what, date, answered): a simple sheet. Reply within 30 days.
- [ ] **Store permissions** (client portfolio, couples, Soundrich) in one folder.
- [ ] **Register the entity** (partnership deed plus registration, or LLP), then update `legalLine` and add the GSTIN when issued.
- [ ] Read `docs/legal-review.md`, then book the single fixed-fee lawyer session (section 9).

## 5. Before the first deploy
- `npm run build`, `npm run check:launch`, `npm run test:worker`, `npx playwright test`, `node scripts/lighthouse.mjs 3` (needs `npm run preview` running).
- Test the form end to end on a **preview** deploy with a real submission: the row must appear in the sheet and the email must arrive. Until then the Sheets and email code has only been tested with a mock and a stubbed network (see `docs/test-report.md`).
- Preview deploys must not be indexed: add a rule `/*` with `X-Robots-Tag: noindex` to `public/_headers` for the preview build only, and remove it for production. (A page with `noindex` cannot score 100 on Lighthouse SEO, so the scores in the test report are from a build without it.)

## 6. After launch: search and answer engines (the part that wins visibility)
Already built in: sitemap (`/sitemap-index.xml`), `robots.txt` (search and AI crawlers allowed), `llms.txt`, canonical URLs, titles and descriptions on every page, Organization, WebSite, WebPage, Service, BreadcrumbList and FAQPage data, social images, and answer-first FAQs. What remains needs your accounts:
1. **Google Search Console:** add `groww-it.com` as a Domain property (DNS TXT record in Cloudflare), submit `https://groww-it.com/sitemap-index.xml`, and request indexing for the home page.
2. **Bing Webmaster Tools:** import from Search Console. Bing feeds several AI assistants.
3. **IndexNow (optional, instant Bing/Yandex pings):** I can add the key file when you want it.
4. **Google Business Profile for Groww-It:** only if the founders meet clients in person (service-area business, address hidden). Google excludes online-only businesses: https://support.google.com/business/answer/13763036
5. **Rich Results Test and Schema validator** on `/`, `/pricing/` and one service page.
6. **PageSpeed Insights** on the live URL: lab scores are in the test report, real-user data appears only after traffic.
7. **Links and mentions, honestly earned:** both founders' portfolio sites link to us, the Soundrich site links to its case study once launched, and the official social profiles are added to `social` (they become `sameAs` in the data automatically).
8. **Monthly:** read Search Console queries, fix what real searches show, update the "last reviewed" dates when prices or rules change.

## 7. Deploy (only when you say so)
Preview first, then production, each after a separate yes: `npm run build && npx wrangler deploy`. Rollback: redeploy the previous version from the Cloudflare dashboard.

## 8. Added 9 December
- Have a native Hindi reader check every `/hi/` page and the Hindi FAQ.
- Landing pages are noindex on purpose. Before running ads: GA4 ID, Google Ads account and conversion action (form submit and WhatsApp click), Google Ads policy check of the claims, then the final URLs.
- Foreign clients: have the lawyer cover them in the privacy policy and terms (for example GDPR for EU or UK visitors), and decide on prices outside rupees and GST.
