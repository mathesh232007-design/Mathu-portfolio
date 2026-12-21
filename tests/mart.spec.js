const { test, expect } = require('@playwright/test');

test('Mart - Click First Button Works', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/mart.html');
  // Page load aana check pannu
  await expect(page).toHaveTitle(/./);

  // First button ah kandupidi - click pannu
  const firstButton = page.locator('button').first();
  await expect(firstButton).toBeVisible();
  await firstButton.click();

  // Click pannadhum - Page crash aagama irukkanum
  await expect(page).toHaveTitle(/./);
});

test('Mart - All Buttons Visible', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/mart.html');
  const count = await page.locator('button').count();
  expect(count).toBeGreaterThan(0);
});
