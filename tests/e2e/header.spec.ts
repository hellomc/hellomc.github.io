import { expect, test, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 640;
// Scoped to the header nav: the hero has its own #projects and #contact links.
const navLink = (page: Page, id: string) => page.locator(`nav[aria-label="Main"] a[href="#${id}"]`);

async function openMenuIfMobile(page: Page) {
  if (isMobile(page)) await page.getByRole('button', { name: 'Menu' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('nav link scrolls to its section, focuses it and marks it current', async ({ page }) => {
  await openMenuIfMobile(page);
  await navLink(page, 'projects').click();
  await expect(page.locator('#projects')).toBeFocused();
  await expect(page.locator('#projects')).toBeInViewport();
  await expect(navLink(page, 'projects')).toHaveAttribute('aria-current', 'true');
  if (isMobile(page)) await expect(page.locator('#site-menu')).toBeHidden();
});

test('active link follows scrolling', async ({ page }) => {
  await expect(page.locator('nav [aria-current]')).toHaveCount(0);
  await page.locator('#experience').evaluate((el) => el.scrollIntoView());
  await expect(navLink(page, 'experience')).toHaveAttribute('aria-current', 'true');
  await page.locator('#contact').evaluate((el) => el.scrollIntoView());
  await expect(navLink(page, 'contact')).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('nav [aria-current]')).toHaveCount(1);
});

test('mobile menu works by keyboard', async ({ page, browserName }) => {
  test.skip(!isMobile(page), 'menu button only shows under 640 px');
  const button = page.getByRole('button', { name: 'Menu' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'About' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#site-menu')).toBeHidden();
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});

test.describe('theme', () => {
  test.use({ colorScheme: 'dark' });

  test('follows the system on first visit, then keeps the saved choice', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await openMenuIfMobile(page);
    const toggle = page.getByRole('switch', { name: 'Dark theme' });
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
