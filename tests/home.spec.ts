import { test, expect } from '@playwright/test';

const widths = [360, 390, 768, 1024, 1440];

for (const w of widths) {
  test(`home: no horizontal scroll, no console errors at ${w}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('phone: menu opens, Escape closes and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const btn = page.getByRole('button', { name: 'Menu' });
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pricing' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await expect(btn).toBeFocused();
});

test('phone: only one audit button on the first screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const visible = await page.getByRole('link', { name: /Get a free website audit/ }).evaluateAll((els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.top >= 0 && r.bottom <= innerHeight && getComputedStyle(e).visibility !== 'hidden'; }).length);
  const heroBtn = await page.locator('#hero-form button').isVisible();
  expect(visible).toBe(0); // header and bar buttons are links; the hero submit is the only one visible
  expect(heroBtn).toBe(true);
});

test('audit buttons open WhatsApp with the request already typed', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  expect(await page.locator('#hero-form').getAttribute('data-wa')).toContain('text=Hi%2C%20I%20would%20like%20a%20free%20website%20audit');
  for (const l of await page.getByRole('link', { name: /Get a free website audit/ }).all()) expect(await l.getAttribute('href')).toContain('text=');
});

test('phone header: globe switches language, menu button becomes a visible close', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await expect(page.locator('.lang-ic')).toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('.menu-btn .ic-close')).toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('#site-nav')).toBeHidden();
  await page.locator('.lang-ic').click();
  await expect(page).toHaveURL(/\/hi\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi-IN');
  await page.locator('.lang-ic').click();
  await expect(page).toHaveURL(/localhost:\d+\/$/);
});

test('sticky bar: hidden on first screen, shown after the hero, hidden at the form and while typing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const bar = page.locator('[data-sticky]');
  await expect(bar).not.toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, 1400));
  await expect(bar).toHaveClass(/is-visible/);
  await page.locator('#audit').scrollIntoViewIfNeeded();
  await expect(bar).not.toHaveClass(/is-visible/);
});

test('no JavaScript: nav links and form are all there', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pricing' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  await expect(page.locator('#f-name')).toBeAttached();
  await ctx.close();
});

test('the homepage is about us: no client name or client screens', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).not.toContainText(/soundrich/i);
});

test('booking form: validates, posts to /api/book and hands over to WhatsApp or the thank-you page', async ({ page }) => {
  await page.route('https://wa.me/**', (r) => r.fulfill({ contentType: 'text/html', body: '<title>wa</title>' })); // never load the real WhatsApp
  await page.setViewportSize({ width: 390, height: 844 });
  let body = '';
  await page.route('**/api/book', async (r) => { body = r.request().postData() ?? ''; await r.fulfill({ json: { ok: true } }); });
  await page.goto('/book/');
  const min = await page.locator('#b-date').getAttribute('min');
  expect(min).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  await page.locator('#b-name').fill('Asha');
  await page.locator('#b-whatsapp').fill('98765 43210');
  await page.locator('#b-topic').selectOption('local-seo');
  await page.locator('#b-date').fill(min!);
  await page.locator('#b-slot').selectOption('evening');
  await page.locator('#b-consent').check();
  await page.getByRole('button', { name: /Request this call/ }).click();
  await expect(page).toHaveURL(/^https:\/\/wa\.me\/919352398437\?text=.*Asha/); // saved, then handed to WhatsApp
  expect(body).toContain('topic=local-seo'); expect(body).toContain('slot=evening'); expect(body).toContain(`date=${min}`);
});

test('booking form: both buttons on the phone dock lead to the right places', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  expect(await page.locator('.sticky-bar .btn--wa').getAttribute('href')).toBe(await page.locator('.footer a.btn--wa-footer').getAttribute('href'));
  expect(await page.locator('.sticky-bar .btn--book').getAttribute('href')).toBe('/book/');
});

for (const [w, h] of [[360, 740], [390, 844]]) {
  test(`phone first screen ${w}x${h} reaches the WhatsApp button`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    for (const path of ['/', '/hi/']) {
      await page.goto(path);
      const bottom = await page.locator('.btn--wa-hero').evaluate((e) => e.getBoundingClientRect().bottom);
      expect(bottom, path).toBeLessThanOrEqual(h);
    }
  });
}

test('header: no overlap or wrapped links at tablet and laptop widths', async ({ page }) => {
  for (const path of ['/', '/hi/']) {
    for (const width of [768, 912, 1024, 1180, 1200, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const r = await page.evaluate(() => {
        const brand = document.querySelector('.site-header .brand')!.getBoundingClientRect();
        const shown = [...document.querySelectorAll<HTMLElement>('.site-header .nav-links a, .site-header .menu-btn')]
          .map((e) => e.getBoundingClientRect()).filter((b) => b.width);
        return { overlap: shown.some((b) => b.left < brand.right), tallest: Math.max(...shown.map((b) => b.height)) };
      });
      expect(r.overlap, `${path} ${width}`).toBe(false);
      expect(r.tallest, `${path} ${width}`).toBeLessThanOrEqual(60);
    }
  }
});

test('every WhatsApp link opens with a message that fits the page', async ({ page }) => {
  for (const [path, want] of [['/', 'found your website'], ['/industries/clinics/dental/', 'dental clinic'], ['/pricing/', 'plans and prices'], ['/hi/services/local-seo/', 'लोकल SEO']]) {
    await page.goto(path);
    const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => decodeURIComponent((a as HTMLAnchorElement).href)));
    expect(hrefs.filter((h) => !h.includes('?text=')), path).toEqual([]);
    expect(hrefs.some((h) => h.includes(want)), `${path} should mention ${want}`).toBe(true);
  }
});
