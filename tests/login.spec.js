import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://uatbtrack.itoms.in/RSR');
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).fill('ADMIN');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('ADMIN');
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.locator('div').filter({ hasText: 'Total Contracts54Total' }).nth(4).click();
});