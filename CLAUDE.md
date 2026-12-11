# Groww-It website

Static Astro site (no UI framework) for an India-wide agency serving clinics and local businesses. Worker at `/api/audit` stores audit requests in Google Sheets and emails the founders. Hosting: Cloudflare Workers static assets. Read `BUILD-PROMPT.md` (the brief; it wins on content, accessibility and behaviour), `docs/plan.md` (decisions), `docs/handoff.md` (goals) and `docs/launch-checklist.md`.

## Commands
- `npm run build` then `npm run preview -- --port 4321`
- `npx playwright test` (Chromium, Firefox, WebKit; axe on every page; builds first)
- `npm run test:worker` (Node's test runner, no network)
- `node scripts/lighthouse.mjs 3` (needs preview running) · `node scripts/audit-pages.mjs` · `node scripts/og.mjs`
- `npm run check:launch` fails while any `[[NEEDED: …]]` is in `dist/`

## Rules
- Every business fact lives in `src/config/site.ts`. Nothing else holds a name, price, contact or link.
- Never invent clients, results, reviews or statistics. Never promise rankings. Never write "best", "leading", "No. 1", "top". No per-lead or per-patient pricing.
- Soundrich Hearing and other clients may be named wherever relevant, including the homepage (decided 11 December 2026). The homepage shows client work only, not personal projects. All clients have given permission.
- Before any deploy, follow `docs/release-checklist.md`.
- Visual first: our own flat illustrations and real screens, no stock photos. Palette and tokens in `src/styles/tokens.css`. Illustrations contain no text.
- CSP is strict (`script-src 'self'`, `style-src 'self'`): no inline scripts or styles. JavaScript stays under 10 KB compressed and the site must work with it off.
- Targets: Lighthouse 100 on all four on every indexable page, LCP < 2 s, CLS < 0.05, TBT < 100 ms, homepage < 500 KB.
- Commits are under the user's identity only. No Co-Authored-By or Claude trailers.
- Do not create accounts, spend money or deploy without an explicit yes.
