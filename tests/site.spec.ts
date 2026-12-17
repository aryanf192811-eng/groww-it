import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';

// Never call Cloudflare from tests: an empty script stands in for the Turnstile widget.
test.beforeEach(({ page }) => page.route('https://challenges.cloudflare.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: '' })));

const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
const indexable = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const all = [...indexable, '/thank-you/'];

test('sitemap lists every indexable page and nothing else', () => {
  expect(indexable.length).toBe(80);
  expect(indexable).not.toContain('/thank-you/');
});

test.describe('every page', () => {
  const titles = new Map<string, string>();
  for (const path of all) {
    test(`${path}: metadata, one h1, canonical, structured data, no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      const res = await page.goto(path);
      expect(res!.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10); expect(title.length).toBeLessThanOrEqual(65);
      expect(titles.get(title), `duplicate title ${title}`).toBeUndefined(); titles.set(title, path);
      const desc = await page.locator('meta[name=description]').getAttribute('content');
      expect(desc!.length).toBeGreaterThan(40); expect(desc!.length).toBeLessThanOrEqual(165);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://groww-it.com${path}`);
      expect(await page.locator('html').getAttribute('lang')).toBe(path.startsWith('/hi/') ? 'hi-IN' : 'en-IN');
      const robots = await page.locator('meta[name=robots]').count();
      expect(robots).toBe(path === '/thank-you/' ? 1 : 0);
      for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        const data = JSON.parse(raw);
        expect(data['@context']).toBe('https://schema.org');
        expect(JSON.stringify(data)).not.toMatch(/"(aggregateRating|reviews?|ratingValue)":|"@type":"(Review|AggregateRating)"/);
      }
      for (const img of await page.locator('img').all()) expect(await img.getAttribute('alt')).not.toBeNull();
      expect(errors).toEqual([]);
    });
  }
});

test('every internal link resolves (no 404s, no redirect chains)', async ({ page, request }) => {
  test.setTimeout(120_000); // walks every page; Firefox and WebKit need about 35 s
  const hrefs = new Set<string>();
  for (const path of all) {
    await page.goto(path);
    for (const h of await page.locator('a[href]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!))) {
      if (h.startsWith('/') && !h.startsWith('//')) hrefs.add(h.split('#')[0] || '/');
    }
  }
  for (const h of hrefs) {
    const r = await request.get(h, { maxRedirects: 0 });
    expect([200], `${h} -> ${r.status()}`).toContain(r.status());
  }
});

test('old paths redirect once to real pages', async () => {
  const sw = readFileSync('public/_redirects', 'utf8');
  for (const [from, to] of [['/services', '/#services'], ['/industries', '/industries/clinics/']]) expect(sw).toContain(`${from} ${to} 301`);
});

test('unknown address shows our 404 page', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('That page is not here');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
});

test('keyboard: skip link is the first stop and works', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit does not Tab to links by default (Safari setting), so this cannot be checked there');
  await page.goto('/pricing/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('header stays on screen while scrolling', async ({ page }) => {
  await page.goto('/pricing/');
  await page.evaluate(() => window.scrollTo(0, 1500));
  expect((await page.locator('.site-header').boundingBox())!.y).toBe(0);
});

test('every link to a place further down lands on that place', async ({ page }) => {
  test.setTimeout(240_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const path of ['/', '/hi/', '/pricing/', '/hi/pricing/', '/industries/clinics/', '/work/soundrich-hearing/', '/services/website-design/']) {
    await page.goto(path);
    const targets: string[] = await page.locator('a[href]').evaluateAll((as, here) => [...new Set(as.map((a) => new URL((a as HTMLAnchorElement).href)).filter((u) => u.origin === location.origin && u.hash.length > 1).map((u) => u.pathname + u.hash))], path);
    for (const t of targets) {
      const [to, hash] = t.split('#');
      if (hash === 'main' || hash.startsWith('case-')) continue; // skip link has its own test; case cards scroll sideways
      await page.goto(path);
      await page.goto(to === path ? `${path}#${hash}` : t);
      const el = page.locator(`[id="${hash}"]`);
      await expect(el, `${path} -> ${t}`).toHaveCount(1);
      await expect.poll(() => el.evaluate((e) => { const r = e.getBoundingClientRect(); const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2; return (r.top > -5 && r.top < 200) || (atEnd && r.top < innerHeight && r.bottom > 0); }), { message: `${path} -> ${t}` }).toBe(true);
    }
  }
});

test('homepage "Start a project" shows the form', async ({ page }) => {
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.getByRole('link', { name: 'Start a project' }).click();
    await expect(page.locator('#f-name')).toBeInViewport();
  }
});

test('no banned claims anywhere', async ({ request }) => {
  const banned = /\b(best|leading|no\.? ?1|number one|top-rated|guaranteed? (rank|result|lead))\b/i;
  for (const path of all) {
    const html = (await (await request.get(path)).text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
    const hits = html.match(new RegExp(banned.source, 'gi')) ?? [];
    // Allowed only where we quote or reject the words (clinics rules list, FAQs that say we cannot promise).
    const ok = path === '/industries/clinics/' || /faq|about|pricing|services|free-audit|terms|privacy/.test(path);
    if (!ok) expect(hits, path).toEqual([]);
  }
});

// ---------- form ----------
async function fill(page: Page) {
  await page.getByLabel('Your name').fill('Dr Rao');
  await page.getByLabel('WhatsApp number').fill('98765 43210');
  await page.getByLabel('Website or Google profile link').fill('myclinic.com');
  await page.getByLabel('What is the biggest problem right now?').fill('Few calls');
  await page.getByLabel(/I agree that Groww-It may use these details/).check();
}
test('form: success posts the fields and goes to the thank-you page', async ({ page }) => {
  let body = '';
  await page.route('**/api/audit', async (r) => { body = r.request().postData() ?? ''; await r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
  await page.goto('/free-audit/');
  await fill(page);
  await page.getByRole('button', { name: /Get a free website audit/ }).click();
  await expect(page).toHaveURL(/\/thank-you\/$/);
  expect(body).toContain('website=myclinic.com'); expect(body).toContain('company=');
});
test('form: field errors appear beside the fields, focus moves, text is kept', async ({ page }) => {
  await page.route('**/api/audit', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ ok: false, message: 'Please check the highlighted fields.', errors: { whatsapp: 'Please enter a WhatsApp number, for example 98765 43210.' } }) }));
  await page.goto('/free-audit/');
  await fill(page);
  await page.getByRole('button', { name: /Get a free website audit/ }).click();
  const wa = page.getByLabel('WhatsApp number');
  await expect(wa).toHaveAttribute('aria-invalid', 'true');
  await expect(wa).toBeFocused();
  await expect(page.locator('#err-whatsapp')).toBeVisible();
  await expect(page.getByLabel('Your name')).toHaveValue('Dr Rao');
});
test('form: when saving fails the visitor keeps their text and is offered WhatsApp', async ({ page }) => {
  await page.route('**/api/audit', (r) => r.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"message":"We could not save your request. Please message us on WhatsApp instead."}' }));
  await page.goto('/free-audit/');
  await fill(page);
  await page.getByRole('button', { name: /Get a free website audit/ }).click();
  await expect(page.locator('[data-form-status]')).toContainText('WhatsApp');
  await expect(page.getByLabel('What is the biggest problem right now?')).toHaveValue('Few calls');
});
test('form: without JavaScript it is a normal POST to /api/audit', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/free-audit/');
  await expect(page.locator('form#audit-form')).toHaveAttribute('method', 'post');
  await expect(page.locator('form#audit-form')).toHaveAttribute('action', '/api/audit');
  await ctx.close();
});

// ---------- consent ----------
test('analytics: nothing loads before consent, and only after "yes"', async ({ page }) => {
  const gtm: string[] = [];
  await page.route('**/*', async (r) => {
    const u = r.request().url();
    if (u.includes('googletagmanager.com')) { gtm.push(u); return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); }
    if (r.request().resourceType() === 'document') { const res = await r.fetch(); return r.fulfill({ response: res, body: (await res.text()).replace(/(<meta name="ga4-id" content)(="[^"]*")?/, '$1="G-TEST123456"') }); }
    return r.continue();
  });
  await page.goto('/');
  await expect(page.locator('[data-consent]')).toBeVisible();
  await page.waitForTimeout(500);
  expect(gtm).toEqual([]);
  await page.getByRole('button', { name: 'Yes, count my visit' }).click();
  await expect.poll(() => gtm.length).toBeGreaterThan(0);
  await page.reload();
  await expect(page.locator('[data-consent]')).toBeHidden(); // choice remembered
});
test('analytics: without a measurement ID there is no banner and no script', async ({ page }) => {
  await page.route('**/', async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace(/(<meta name="ga4-id" content)(="[^"]*")?/, '$1=""') }); });
  await page.goto('/');
  await expect(page.locator('[data-consent]')).toBeHidden();
});

// ---------- accessibility ----------
for (const w of [390, 1440]) {
  for (const path of all) {
    test(`axe: ${path} @${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
    });
  }
}

// ---------- budgets and assets ----------
test('every page has a real social image', async ({ page, request }) => {
  for (const path of all) {
    await page.goto(path);
    const img = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!).pathname;
    expect((await request.get(img)).status(), `${path} -> ${img}`).toBe(200);
  }
});
test('JavaScript budget: under 10 KB compressed in total', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const { gzipSync } = await import('node:zlib');
  const total = readdirSync('dist/_astro').filter((f) => f.endsWith('.js')).reduce((n, f) => n + gzipSync(readFileSync(`dist/_astro/${f}`)).length, 0);
  expect(total).toBeLessThan(10 * 1024);
});
test('homepage first load stays under 500 KB', async ({ page }) => {
  let bytes = 0;
  page.on('response', async (r) => { const b = await r.body().catch(() => null); if (b) bytes += b.length; });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(bytes).toBeLessThan(500 * 1024);
});
test('pages with an FAQ publish matching FAQPage data', async ({ page }) => {
  await page.goto('/pricing/');
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t)).find((d) => d['@type'] === 'FAQPage');
  const visible = await page.locator('.faq-item summary').allTextContents();
  expect(ld.mainEntity.map((q: { name: string }) => q.name)).toEqual(visible.map((v) => v.trim()));
});

// ---------- crawl and answer-engine files ----------
test('robots.txt allows crawlers, closes only /api/ and names the sitemap', async ({ request }) => {
  const t = await (await request.get('/robots.txt')).text();
  expect(t).toContain('Sitemap: https://groww-it.com/sitemap-index.xml');
  for (const bot of ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) expect(t).toContain(`User-agent: ${bot}`);
  expect(t).toContain('Disallow: /api/');
  expect(t).not.toMatch(/Disallow:\s*\/\s*$/m);
});
test('sitemap index and sitemap are valid and list every indexable page', async ({ request }) => {
  const idx = await (await request.get('/sitemap-index.xml')).text();
  expect(idx).toContain('<sitemap><loc>https://groww-it.com/sitemap-0.xml</loc>');
  const map = await (await request.get('/sitemap-0.xml')).text();
  for (const p of indexable) expect(map).toContain(`<loc>https://groww-it.com${p}</loc>`);
  expect(map).not.toContain('thank-you');
});
test('llms.txt is served as text and its prices match the site config', async ({ request }) => {
  const r = await request.get('/llms.txt');
  expect(r.headers()['content-type']).toContain('text/plain');
  const t = await r.text();
  expect(t).toContain('₹9,999'); expect(t).toContain('/pricing/'); expect(t).toContain('Founders:');
});
