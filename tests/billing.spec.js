const { test, expect } = require('@playwright/test');
test('Billing Loads', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/billing.html');
  await expect(page).toHaveTitle(/./);
});
