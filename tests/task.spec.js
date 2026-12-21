const { test, expect } = require('@playwright/test');

test('Task - Add Task Flow', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/task.html');
  await expect(page).toHaveTitle(/./);

  // Input irundha - Type pannu
  const input = page.locator('input').first();
  if (await input.count() > 0) {
    await input.fill('My First Test Task');
    // Add button ah click pannu
    const addBtn = page.locator('button').first();
    await addBtn.click();
  }

  // Page innum work aagudhu nu check pannu
  await expect(page).toHaveTitle(/./);
});

test('Task - Buttons Visible', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/task.html');
  const count = await page.locator('button').count();
  expect(count).toBeGreaterThan(0);
});
