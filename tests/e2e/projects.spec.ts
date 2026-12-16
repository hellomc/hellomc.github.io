import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import projects from '../../src/content/projects.json' with { type: 'json' };

const cardButtons = (page: Page) => page.locator('#projects [id^="open-"]');
const dialog = (page: Page) => page.getByRole('dialog');
const chip = (page: Page, name: string) =>
  page.getByRole('group', { name: 'Filter by topic' }).getByRole('button', { name, exact: true });

test('filters combine, the count updates and All resets', async ({ page }) => {
  await page.goto('/#projects');
  const section = page.locator('#projects');
  const count = section.locator('[aria-live="polite"]');

  await chip(page, 'Security').click();
  await expect(cardButtons(page)).toHaveText([projects[0].title, projects[3].title]);
  await expect(count).toHaveText('2 projects');

  await chip(page, 'Data').click();
  await expect(count).toHaveText('3 projects');

  await chip(page, 'All').click();
  await expect(cardButtons(page)).toHaveCount(projects.length);
  await expect(chip(page, 'All')).toHaveAttribute('aria-pressed', 'true');
});

test('a card opens the dialog and sets the hash; Escape closes it and returns focus', async ({
  page,
}) => {
  await page.goto('/#projects');
  const card = page.locator('#open-mlops-taxi');
  await card.click();
  await expect(dialog(page)).toBeVisible();
  await expect(dialog(page).getByRole('heading', { level: 2 })).toHaveText(projects[1].title);
  await expect(page).toHaveURL(/#project-mlops-taxi$/);
  const link = dialog(page).getByRole('link', { name: /Experiment-tracking module/ });
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener');

  await page.keyboard.press('Escape');
  await expect(dialog(page)).toBeHidden();
  await expect(card).toBeFocused();
  await expect(page).not.toHaveURL(/#project-/);
});

test('"Back to projects" closes a dialog opened from the keyboard', async ({ page }) => {
  await page.goto('/#projects');
  const card = page.locator('#open-nlp-translation');
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(dialog(page)).toBeVisible();
  await dialog(page).getByRole('button', { name: 'Back to projects' }).click();
  await expect(dialog(page)).toBeHidden();
  await expect(card).toBeFocused();
});

test('a deep link opens the featured case study, with <SOON> parts tagged', async ({ page }) => {
  await page.goto('/#project-document-pipeline');
  await expect(dialog(page)).toBeVisible();
  await expect(dialog(page).getByRole('heading', { level: 2 })).toHaveText(projects[0].title);
  await expect(dialog(page).getByText('To be updated soon', { exact: true })).toHaveCount(2);
  await expect(dialog(page).getByText('Architecture diagram: to be updated soon')).toBeVisible();

  const { violations } = await new AxeBuilder({ page })
    .include('dialog')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const blocking = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(blocking.map((v) => v.id)).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog(page)).toBeHidden();
  await expect(page.locator('#open-document-pipeline')).toBeFocused();
});
