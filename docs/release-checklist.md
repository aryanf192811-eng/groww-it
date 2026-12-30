# Release checklist

Follow this before every change goes to groww-it.com, however small. Stop at the first failure, fix it, and start section 1 again. No secrets in this file: the repository is public.

## 0. Before you start
- [ ] `git status` is clean apart from the change you mean to ship. No private files staged (see `.git/info/exclude`).
- [ ] Note the version that is live now, for rollback: `npx wrangler@4 deployments list`.
- [ ] Facts changed? They were changed only in `src/config/site.ts`, in English **and** Hindi.

## 1. Automated checks (all must pass)
```
npm run build            # also writes the dollar copy; fails if a rupee price is left in it
npm run test:worker      # forms, validation, redirects, prices by country
npm run check:links
npm run check:launch
npx playwright test      # Chromium, Firefox, WebKit, axe on every page; about 18 minutes
```
Do not rebuild while Playwright is running: it tests the files in `dist/`.

**Scoped run.** For a change that only swaps images or edits text on a few pages, with no change to layout, styles, scripts, the Worker or `src/config/`, the full run may be replaced by the pages touched plus the sitewide checks:
```
npx playwright test -g "<page names>|homepage|JavaScript budget|sitemap|llms|FAQPage|social image"   # about 2 minutes
```
Still run the build, `check:links`, `check:launch`, Lighthouse on the touched pages and the live smoke test. Anything else gets the full run.

## 2. Through the real Worker
Security headers, the content security policy, country prices and form posts only exist here, not in `npm run preview`.
```
npx wrangler@4 dev --port 8787 --var MOCK:1 --var ALLOWED_ORIGINS:http://localhost:8787 --local-upstream localhost:8787
node scripts/smoke.mjs http://localhost:8787
```

## 3. Speed (preview server running on 4321)
```
npm run preview -- --port 4321
node scripts/lighthouse.mjs 3
```
- [ ] Every indexable page: 100 on all four, LCP under 2 s, CLS under 0.05, TBT under 100 ms, homepage under 500 KB.
- [ ] It only measures pages listed in the sitemap. In Git Bash, with `ONLY=`, prefix `MSYS_NO_PATHCONV=1` and check the page really appears in the output.

## 4. By eye, on a real phone and a laptop
- [ ] Homepage, one price page, one service page, `/hi/`, contact.
- [ ] No page scrolls sideways. Rows that are meant to swipe do swipe.
- [ ] Every button goes where it says, including "Start a project", Call, WhatsApp and Book.
- [ ] Phone menu opens, closes and shows the right links. Keyboard only: Tab reaches everything and the focus is visible.
- [ ] The bot check (Turnstile) appears under both forms.
- [ ] Client screenshots are shown whole and unaltered.

## 5. Words and search
- [ ] No invented clients, results, reviews or numbers. No ranking promises. No "best", "leading", "No. 1", "top".
- [ ] Every service we sell (websites, local SEO, Google Ads) is on the homepage, pricing and llms.txt, and nothing else is offered.
- [ ] New pages: unique title (62 characters or fewer) and description, one `h1`, in the sitemap, linked from at least one other page, share image made (`npm run build && node scripts/og.mjs && npm run build`).
- [ ] No `noindex` on a page that should be found.

## 6. Release
- [ ] The person who owns the site has said yes to this release.
- [ ] Commit under your own name, no co-author or tool trailers, then push.
- [ ] `npm run build && npx wrangler@4 deploy`

## 7. Straight after (10 minutes)
- [ ] `node scripts/smoke.mjs https://groww-it.com` (read-only; creates no lead).
- [ ] Send **one** real audit request marked "test" from a phone: the row appears in the sheet, the email arrives, then delete the row.
- [ ] Open the homepage on mobile data, not office Wi-Fi.
- [ ] `node scripts/indexnow.mjs` (tells Bing and other IndexNow engines to recrawl).
- [ ] Google Search Console: Sitemaps shows `sitemap-index.xml` as read successfully; request indexing for new or much-changed pages (URL inspection, a few a day).

## 8. Rollback
Anything broken that a visitor can see, or a form that does not deliver: roll back first, investigate after.
```
npx wrangler@4 rollback <version-id-noted-in-section-0>
```
Or Cloudflare dashboard → Workers → groww-it → Deployments → Rollback. Then run section 7 again.

## 9. Next day and next week
- [ ] The lead sheet has no failed or duplicate rows. Cloudflare logs show no new errors.
- [ ] Search Console: no new indexing or Core Web Vitals problems.
