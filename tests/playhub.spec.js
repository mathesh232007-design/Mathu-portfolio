const { test, expect } = require('@playwright/test');
test('Playhub Loads', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/playhub.html');
  await expect(page).toHaveTitle(/./);
});
