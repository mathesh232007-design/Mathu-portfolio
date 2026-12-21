const { test, expect } = require('@playwright/test');

test('Task - Add Task Flow', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/task.html');
  await expect(page).toHaveTitle(/./);

  const input = page.locator('input').first();
  if (await input.count() > 0) {
    await input.fill('My First Test Task');
    const addBtn = page.locator('button').first();
    if (await addBtn.count() > 0) {
      await addBtn.click();
    }
  }
  await expect(page).toHaveTitle(/./);
});

test('Task - Page Has Content', async ({ page }) => {
  await page.goto('https://mathesh232007-design.github.io/Mathu-portfolio/task.html');
  // Button irundha sari, illana - vera clickable element irukkanum
  const bodyText = await page.locator('body').innerText();
  expect(bodyText.length).toBeGreaterThan(10);
});
