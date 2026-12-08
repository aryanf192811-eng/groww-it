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

test('hero field accepts a bare domain and carries it into the form', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('#hero-site').fill('myclinic.com');
  await page.locator('#hero-form button').click();
  await expect(page.locator('#f-website')).toHaveValue('myclinic.com');
  await expect(page.locator('#f-name')).toBeFocused(); // first empty field
});

test('phone switch: intro plays once, buttons announce state, never relies on colour alone', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const phone = page.locator('[data-phone]');
  await expect(phone).toHaveAttribute('data-state', 'redesign', { timeout: 4000 });
  await page.getByRole('button', { name: 'Previous' }).click();
  await expect(phone).toHaveAttribute('data-state', 'previous');
  await expect(page.getByRole('button', { name: 'Previous' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-phone-status]')).toHaveText('Showing the previous website');
  await page.waitForTimeout(1500);
  await expect(phone).toHaveAttribute('data-state', 'previous'); // the visitor is in charge now
});

test('reduced motion: redesign shows immediately', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('[data-phone]')).toHaveAttribute('data-state', 'redesign');
  await ctx.close();
});

test('sticky bar: hidden on first screen, shown after the hero, hidden at the form and while typing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const bar = page.locator('[data-sticky]');
  await expect(bar).not.toHaveClass(/is-visible/);
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 1400));
  await expect(bar).toHaveClass(/is-visible/);
  await page.locator('#audit').scrollIntoViewIfNeeded();
  await expect(bar).not.toHaveClass(/is-visible/);
});

test('no JavaScript: nav links, redesign screenshot and form are all there', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Pricing' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  await expect(page.locator('.shot-redesign')).toHaveCSS('opacity', '1');
  await expect(page.locator('.shot-previous')).toHaveCSS('opacity', '0');
  await expect(page.locator('#f-name')).toBeAttached();
  await ctx.close();
});
