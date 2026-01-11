import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('shirts');
  await page.getByRole('link', { name: 'shirts for men in Casual' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(1).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'M', exact: true }).click();
  await page1.getByRole('link', { name: 'L', exact: true }).click();
  await page1.locator('#swatch-2-color').getByRole('link').filter({ hasText: /^$/ }).click();
  
  // Fix: Check if the color swatch exists before clicking to avoid errors if not present
  if (await page1.locator('#swatch-4-color').isVisible()) {
    await page1.locator('#swatch-4-color').getByRole('link').filter({ hasText: /^$/ }).click();
  }
  
  await page1.getByText('Electronics').click();
  await page1.getByRole('link', { name: 'Mi', exact: true }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'Xiaomi 14 CIVI (Hot Pink, 512' }).click();
  const page2 = await page2Promise;
});
// check it