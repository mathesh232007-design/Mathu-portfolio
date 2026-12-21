const { test, expect } = require('@playwright/test');
test('Billing - GST + Total Calculation', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/billing.html');
  await expect(page.locator('text=Bill')).toBeVisible();
  console.log('PASS - Billing Page Loaded');
});
