import { expect, test } from '@playwright/test';

test('a skill outlines the roles and projects that use it, nothing is dimmed', async ({ page }) => {
  await page.goto('/#skills');
  const react = page.locator('#skills').getByRole('button', { name: 'React', exact: true });
  await react.click();

  const marked = page.locator('[data-uses]');
  await expect(marked).toHaveCount(2);
  await expect(page.locator('#experience [data-uses]')).toContainText('Uses React');
  await expect(page.locator('#projects [data-uses]')).toContainText('Uses React');
  await expect(page.locator('#skills [aria-live="polite"]')).toHaveText(
    'React: 1 role and 1 project',
  );

  const others = page.locator('#experience li:not([data-uses]), #projects li:not([data-uses])');
  for (const opacity of await others.evaluateAll((els) =>
    els.map((e) => getComputedStyle(e).opacity),
  ))
    expect(opacity).toBe('1');

  await react.focus();
  await page.keyboard.press('Enter');
  await expect(react).toHaveAttribute('aria-pressed', 'false');
  await expect(marked).toHaveCount(0);
});

test('Credly links open in a new tab and badges have alt text', async ({ page }) => {
  await page.goto('/#skills');
  const links = page.locator('#skills a', { hasText: 'on Credly' });
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener');
  }
  await expect(page.locator('#skills img[alt*="Tier 1"]')).toBeVisible();
});
