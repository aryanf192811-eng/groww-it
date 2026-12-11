// Production smoke test: the things only the real Worker does (headers, CSP, redirects, country prices, forms).
// Local, before deploy:  npx wrangler@4 dev --port 8787 --var MOCK:1 --var ALLOWED_ORIGINS:http://localhost:8787 --local-upstream localhost:8787
//                        node scripts/smoke.mjs http://localhost:8787
// After deploy:          node scripts/smoke.mjs https://groww-it.com   (read-only: it never creates a lead)
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const base = (process.argv[2] ?? 'http://localhost:8787').replace(/\/$/, '');
const local = /localhost|127\.0\.0\.1/.test(base);
let failed = 0, passed = 0;
const check = (name, ok, detail = '') => { if (ok) passed++; else { failed++; console.log(`FAIL  ${name} ${detail}`); } };
const get = (path, headers = {}) => fetch(base + path, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0', ...headers } });

const paths = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

// Every page answers, with the security headers. ?stay keeps the country switch out of this part.
for (const path of [...paths, '/robots.txt', '/sitemap-index.xml', '/llms.txt', '/thank-you/']) {
  const r = await get(`${path}?stay`);
  check(`${path} is 200`, r.status === 200, r.status);
  if (!path.endsWith('/')) continue;
  const csp = r.headers.get('content-security-policy') ?? '';
  check(`${path} has the strict policy`, csp.includes("script-src 'self'") && csp.includes("style-src 'self'"));
  check(`${path} has nosniff and HSTS`, r.headers.get('x-content-type-options') === 'nosniff' && !!r.headers.get('strict-transport-security'));
}
check('unknown page is 404', (await get('/no-such-page/')).status === 404);
check('the dollar copy cannot be opened directly', (await get('/usd/')).status === 404);
for (const line of readFileSync('public/_redirects', 'utf8').split('\n')) {
  const [from, to, code] = line.trim().split(/\s+/);
  if (!to || from.startsWith('#') || from.includes('*') || from.includes(':')) continue;
  const r = await get(from);
  check(`redirect ${from}`, r.status === Number(code) && (r.headers.get('location') ?? '').endsWith(to), `${r.status} ${r.headers.get('location')}`);
}

// Nothing the browser refuses to run: the policy only exists here, not in the preview server.
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error' && !/challenges\.cloudflare|private access token|status of 401/i.test(m.text())) errors.push(`${page.url()} ${m.text()}`); });
await page.addInitScript(() => localStorage.setItem('analytics', 'no'));
for (const path of paths) await page.goto(`${base}${path}?stay`, { waitUntil: 'load' });
check('no console or policy errors on any page', !errors.length, `\n  ${errors.slice(0, 8).join('\n  ')}`);

// The bot check appears next to the form.
await page.goto(`${base}/free-audit/?stay`);
await page.locator('#audit-form').scrollIntoViewIfNeeded();
const widget = await page.waitForFunction(() => window.turnstile && document.querySelector('[data-ts]').getBoundingClientRect().height > 40, null, { timeout: 20000 }).then(() => true, () => false);
check('Turnstile widget shows on the audit form', widget);

if (local) {
  // End to end with the mock store: a real browser, a real POST, the thank-you page.
  await page.getByLabel('Your name').fill('Smoke Test');
  await page.getByLabel('WhatsApp number').fill('98765 43210');
  await page.getByLabel('Website or Google profile link').fill('example.com');
  await page.getByLabel('What is the biggest problem right now?').fill('Testing before release');
  await page.getByLabel(/I agree that/).check();
  await page.waitForTimeout(1500); // the test widget fills its token
  await page.getByRole('button', { name: /Get a free website audit/ }).click();
  check('audit form reaches the thank-you page', await page.waitForURL(/thank-you/, { timeout: 15000 }).then(() => true, () => false), await page.locator('[data-form-status]').textContent().catch(() => ''));

  // Country switching (the ?country= override only exists with MOCK=1).
  const body = async (path) => (await get(path)).text();
  check('India sees rupees', (await body('/?country=IN')).includes('₹9,999'));
  const us = await body('/?country=US');
  check('abroad sees dollars, same address', us.includes('$') && !us.includes('₹9,999'));
  check('abroad: Hindi plan page in dollars', (await body('/hi/pricing/web-app/?country=US')).includes('$3,000'));
  check('abroad: pricing goes to the dollar page', (await get('/pricing/web-app/?country=AE')).headers.get('location')?.startsWith('/pricing/international/web-app/'));
  check('abroad: India-only plan goes to the dollar list', (await get('/pricing/starter-site/?country=GB')).headers.get('location')?.startsWith('/pricing/international/?'));
  check('India: dollar page goes back to rupees', (await get('/pricing/international/?country=IN')).headers.get('location')?.startsWith('/pricing/'));
  check('crawlers are never switched', (await (await get('/?country=US', { 'user-agent': 'Googlebot/2.1' })).text()).includes('₹9,999'));
}
await browser.close();

// A post from somewhere else is refused (safe to run against the live site: nothing is stored).
const forged = await fetch(`${base}/api/audit`, { method: 'POST', headers: { origin: 'https://example.com', 'content-type': 'application/x-www-form-urlencoded' }, body: 'name=x' });
check('a form post from another site is refused', forged.status === 403, forged.status);

console.log(`\n${passed} passed, ${failed} failed (${base})`);
process.exit(failed ? 1 : 0);
