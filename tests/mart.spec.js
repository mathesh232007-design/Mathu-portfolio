const { test, expect } = require('@playwright/test');
test('Mart Loads', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/mart.html');
  await expect(page).toHaveTitle(/./);
});
