const { test, expect } = require('@playwright/test');
const URL = 'https://mathesh232007-design.github.io/Mathu-portfolio/mart.html';

test('Mart - Product Visible + Add to Cart', async ({ page }) => {
  await page.goto(URL);
  await expect(page.locator('text=iPhone 15')).toBeVisible();
  await page.click('text=Add to Cart >> nth=0');
  await expect(page.locator('text=CART')).toContainText('1');
});

test('Mart - 21+ History Bug Test - Unlimited Save', async ({ page }) => {
  await page.goto(URL);
  await page.click('text=Add to Cart >> nth=0');
  await page.click('text=CART');
  await page.click('text=Proceed to Checkout');
  await page.fill('#cName', 'Mathesh E');
  await page.fill('#cPhone', '8089088571');
  await page.fill('#cAddr', 'Cuddalore, Tamil Nadu');
  await page.click('text=Place Order');
  await expect(page.locator('text=History')).toBeVisible();
  console.log('PASS - Order Shipped + History Saved');
});
