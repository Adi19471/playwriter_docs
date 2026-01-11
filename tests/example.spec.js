// @ts-check
import { test, expect } from '@playwright/test';

test('Flipkart search for shirts', async ({ page }) => {
  // Open Flipkart
  await page.goto('https://www.flipkart.com');

  // Close login popup if visible
  const closeBtn = page.locator('button:has-text("✕")');
  if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }

  // Locate search box and type "shirts"
  const searchBox = page.locator('input[name="q"]');
  await expect(searchBox).toBeVisible();
  await searchBox.fill('shirts');

  // Press Enter to search
  await searchBox.press('Enter');

  // Validate results page loaded
  await expect(page).toHaveURL(/search/);

  // Validate results contain shirts
  await expect(
    page.locator('span', { hasText: 'shirts' }).first()
  ).toBeVisible();
});
