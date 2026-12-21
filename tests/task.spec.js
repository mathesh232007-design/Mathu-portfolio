const { test, expect } = require('@playwright/test');
test('Task Loads', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/task.html');
  await expect(page).toHaveTitle(/./);
});
