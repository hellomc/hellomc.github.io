import { expect, test } from '@playwright/test';
import profile from '../../src/content/profile.json' with { type: 'json' };

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('name, headline, one stat and the primary action fit on the first screen', async ({
  page,
}) => {
  const hero = page.locator('#top');
  await expect(hero.getByRole('heading', { level: 1, name: profile.name })).toBeInViewport({
    ratio: 1,
  });
  await expect(hero.getByText(profile.headline, { exact: true })).toBeInViewport({ ratio: 1 });
  await expect(hero.getByRole('listitem').first()).toBeInViewport({ ratio: 1 });
  await expect(hero.getByRole('link', { name: 'Download resume' })).toBeInViewport({ ratio: 1 });
});

test('portrait shows on desktop only, with its alt text', async ({ page }) => {
  const portrait = page.getByRole('img', { name: profile.photoAlt });
  if ((page.viewportSize()?.width ?? 0) >= 1024) await expect(portrait).toBeVisible();
  else await expect(portrait).toBeHidden();
});

test('about renders the bios, the chips and a hidden illustration', async ({ page }) => {
  const about = page.locator('#about');
  await expect(about.getByRole('heading', { name: 'A bit about me' })).toBeVisible();
  await expect(about.getByText(profile.bioShort)).toBeVisible();
  await expect(about.getByText(profile.bioLong)).toBeVisible();
  for (const item of profile.beyondResume) {
    await expect(about.getByRole('listitem').filter({ hasText: item })).toBeVisible();
  }
  await expect(about.getByRole('img')).toHaveCount(0);
  await expect(about.locator('[aria-hidden="true"]')).toBeVisible();
});
