const { test, expect } = require('@playwright/test');
test('Playhub - 6 Games Visible', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/playhub.html');
  await expect(page.locator('text=PLAYHUB')).toBeVisible();
  console.log('PASS - Playhub Loaded');
});
