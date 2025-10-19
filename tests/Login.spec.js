import { test, expect } from '@playwright/test';

test('User can login successfully', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.waitForSelector('#login', { timeout: 5000 });
  await page.fill('#username', 'michael');
  await page.fill('#password', '1234');
  await page.click('#login'); // lowercase id

  // Wait for the message to appear
  await page.waitForSelector('#login-message', { timeout: 300 });

  // Then check its text
  await expect(page.locator('#login-message')).toHaveText('Login Successful', { timeout: 300 });
});

test('User login fails with wrong credentials', async ({ page }) => {
  

  await page.goto('http://localhost:5173/');
  await page.waitForSelector('#login', { timeout: 5000 });
  await page.fill('#username', 'wrong');
  await page.fill('#password', 'wrong');
  await page.click('#login'); // lowercase id

  await page.waitForSelector('#login-message', { timeout: 300 });

  await expect(page.locator('#login-message')).toHaveText('Invalid Credentials', { timeout: 300 });
});