import { expect, test } from '@playwright/test';
import profile from '../../src/content/profile.json' with { type: 'json' };

test('every resume link serves the one PDF', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('a[download]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')))]);
  expect(hrefs).toEqual(['/resume/Michelle-Adea-Resume.pdf']);
  const response = await request.get(hrefs[0]!);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('pdf');
});

test('contact links point to email, LinkedIn and GitHub', async ({ page }) => {
  await page.goto('/#contact');
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: profile.email })).toHaveAttribute(
    'href',
    `mailto:${profile.email}`,
  );
  for (const [name, href] of [
    ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
  ]) {
    const link = contact.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});

test('at the bottom the nav marks Contact, and Back to top returns', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(page.locator('nav[aria-label="Main"] a[href="#contact"]')).toHaveAttribute(
    'aria-current',
    'true',
  );
  await page.getByRole('link', { name: /Back to top/ }).click();
  await expect(page).toHaveURL(/#top$/);
  await expect(page.locator('#top')).toBeInViewport();
});
