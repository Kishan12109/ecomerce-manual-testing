const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Negative and edge scenarios', () => {
  test('NEG_001 - Locked out account is rejected', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await expect(loginPage.error).toContainText('locked out');
  });

  test('NEG_002 - Invalid username is rejected', async ({ loginPage }) => {
    await loginPage.login('unknown_user', users.standard.password);
    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  test('NEG_003 - Login with whitespace-only username is rejected', async ({ loginPage }) => {
    await loginPage.login('   ', users.standard.password);
    await expect(loginPage.error).toBeVisible();
  });

  test('NEG_004 - Inventory is not directly accessible without authentication', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('NEG_005 - Cart is not directly accessible without authentication', async ({ page }) => {
    await page.goto('/cart.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('NEG_006 - Checkout is not directly accessible without authentication', async ({ page }) => {
    await page.goto('/checkout-step-one.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('NEG_007 - Checkout overview is not directly accessible without authentication', async ({ page }) => {
    await page.goto('/checkout-step-two.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('NEG_008 - Checkout complete is not directly accessible without authentication', async ({ page }) => {
    await page.goto('/checkout-complete.html');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('NEG_009 - Cart remains empty before adding a product', async ({ loginPage, productsPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.openCart();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('NEG_010 - Checkout cannot continue with all fields empty', async ({ loginPage, productsPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.addBackpack();
    await productsPage.openCart();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });
});
