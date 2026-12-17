import { expect, test } from '@playwright/test';

test('the footer link reaches the build section', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer').getByRole('link', { name: 'How this site was built' }).click();
  await expect(page).toHaveURL(/#built$/);
  await expect(page.getByRole('heading', { name: 'How this site was built' })).toBeInViewport();
});

test('the build section is left out of the printout', async ({ page }) => {
  await page.goto('/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#built')).toBeHidden();
});
