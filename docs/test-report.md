# Test report (9 December 2026)

Written for: the project owners. Honest status of what was and was not verified.

## Passed
- Playwright, Chromium, Firefox and WebKit: 212 passed, 1 skipped (WebKit skip-link test; WebKit does not Tab to links). Includes axe on all 14 pages at 390 and 1440, metadata, links, form flows with mocked responses, consent, budgets, robots, sitemap and llms.txt.
- Worker tests (Node test runner, no network): 15 of 15.
- `node scripts/audit-pages.mjs`: all 14 pages clean at 360, 390 and 1440.
- Lighthouse (median of 3, mobile and desktop, every page): 100 on all four categories on all runs except home on mobile and Google Ads on mobile, which vary between 98 and 100 on main-thread time (TBT 100 to 160 ms on a throttled phone profile). Home with 5 runs after limiting the decorative animations to desktop: all 100. LCP about 0.76 s mobile, CLS 0.

## Not verified
- Google Sheets and email delivery: tested only with mocks and stubbed fetch, never against live services.
- Privacy policy and terms: not reviewed by a lawyer; DPDP details not verified.
- Lighthouse is a lab test. It does not prove real-user speed or a ranking.
- `npm run check:launch` fails by design on the `[[NEEDED: ...]]` markers (phone, WhatsApp, email, hours, socials, founder photos, GA4 ID, payment stages, lawyer review, Soundrich permission).
