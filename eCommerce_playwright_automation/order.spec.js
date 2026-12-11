const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Order confirmation', () => {
  test.beforeEach(async ({ loginPage, productsPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.addBackpack();
    await productsPage.openCart();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('QA');
    await page.locator('[data-test="lastName"]').fill('Engineer');
    await page.locator('[data-test="postalCode"]').fill('560037');
    await page.locator('[data-test="continue"]').click();
  });

  test('ORDER_001 - Order can be completed', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('ORDER_002 - Confirmation page displays dispatch message', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-text')).toContainText('Your order has been dispatched');
  });

  test('ORDER_003 - Back home returns to products', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('ORDER_004 - Confirmation page has a success icon', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.pony_express')).toBeVisible();
  });

  test('ORDER_005 - Order completion page displays complete heading', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.title')).toHaveText('Checkout: Complete!');
  });
});
