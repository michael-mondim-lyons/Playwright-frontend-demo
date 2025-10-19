import { test, expect } from '@playwright/test';

test('homepage has Vue', async ({ page }) => {
  // Step 1: Go to your local dev server
  await page.goto('http://localhost:5173/');

  // Step 2: Check if the main heading contains 'Vite + Vue'
  await expect(page.locator('h1')).toContainText('Vite + Vue');
});
