import { expect, test } from '@playwright/test';
import profile from '../../src/content/profile.json' with { type: 'json' };

test('static files for search and sharing are served', async ({ request }) => {
  for (const path of ['/robots.txt', '/sitemap.xml', '/favicon.svg', '/og-image.png']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('noscript shows name, email, LinkedIn and the resume', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(profile.name);
    await expect(page.getByRole('link', { name: profile.email })).toBeVisible();
    await expect(page.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Download resume/ })).toBeVisible();
  });
});

test('print hides navigation and shows every role', async ({ page }) => {
  await page.goto('/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('header')).toBeHidden();
  await expect(page.getByRole('switch', { name: 'Dark theme' })).toBeHidden();
  const panels = page.locator('[id^="role-"]');
  for (const panel of await panels.all()) await expect(panel).toBeVisible();
});

test('print fits on two pages', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'page.pdf is Chromium only');
  await page.goto('/');
  await page.emulateMedia({ media: 'print' });
  const pdf = await page.pdf({ format: 'Letter' });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? [];
  expect(pages.length).toBeLessThanOrEqual(2);
});

test('reflows at 200% zoom without sideways scrolling', async ({ page }) => {
  // 1280 px at 200% zoom lays out like a 640 px viewport.
  await page.setViewportSize({ width: 640, height: 360 });
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
