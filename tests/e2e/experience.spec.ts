import { expect, test } from '@playwright/test';
import roles from '../../src/content/experience.json' with { type: 'json' };

test.beforeEach(async ({ page }) => {
  await page.goto('/#experience');
});

test('roles render newest first, and current roles say Present', async ({ page }) => {
  const section = page.locator('#experience');
  await expect(section.getByRole('heading', { level: 3 })).toContainText(roles.map((r) => r.title));
  await expect(section.getByRole('heading', { level: 3 }).first()).toContainText('Present');
});

test('Enter and Space expand and collapse a role, and expose the state', async ({ page }) => {
  const section = page.locator('#experience');
  const role = section.getByRole('button', { name: roles[1].title });
  const bullet = section.getByText(roles[1].bullets[0].text);

  await role.focus();
  await expect(role).toHaveAttribute('aria-expanded', 'false');
  await expect(bullet).toBeHidden();

  await page.keyboard.press('Enter');
  await expect(role).toHaveAttribute('aria-expanded', 'true');
  await expect(bullet).toBeVisible();
  await expect(role).toBeFocused();

  await page.keyboard.press('Space');
  await expect(role).toHaveAttribute('aria-expanded', 'false');
  await expect(bullet).toBeHidden();
  await expect(role).toBeFocused();
});
