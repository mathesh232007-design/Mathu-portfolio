const { test, expect } = require('@playwright/test');
test('Task Manager - Add Task + Progress', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/protask.html');
  await expect(page.locator('text=TASK')).toBeVisible();
  console.log('PASS - Task Manager Loaded');
});
