const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('CART_001 - Add backpack updates cart badge', async ({ productsPage }) => {
    await productsPage.addBackpack();
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('CART_002 - Added product appears in cart', async ({ productsPage, cartPage }) => {
    await productsPage.addBackpack();
    await productsPage.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items.first()).toContainText('Sauce Labs Backpack');
  });

  test('CART_003 - Remove product empties cart', async ({ productsPage, cartPage }) => {
    await productsPage.addBackpack();
    await productsPage.openCart();
    await cartPage.removeBackpack();
    await expect(cartPage.items).toHaveCount(0);
  });

  test('CART_004 - Continue shopping returns to inventory', async ({ productsPage, cartPage, page }) => {
    await productsPage.openCart();
    await cartPage.continueShoppingClick();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('CART_005 - Cart page displays its heading', async ({ productsPage, page }) => {
    await productsPage.openCart();
    await expect(page.locator('.title')).toHaveText('Your Cart');
  });

  test('CART_006 - Cart displays selected product price', async ({ productsPage, cartPage }) => {
    await productsPage.addBackpack();
    await productsPage.openCart();
    await expect(cartPage.items.first().locator('.inventory_item_price')).toHaveText('$29.99');
  });

  test('CART_007 - Cart badge increments when two different products are added', async ({ page, productsPage }) => {
    await productsPage.addBackpack();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(productsPage.cartBadge).toHaveText('2');
  });

  test('CART_008 - Cart badge disappears after removing the only item', async ({ productsPage, cartPage }) => {
    await productsPage.addBackpack();
    await productsPage.openCart();
    await cartPage.removeBackpack();
    await expect(productsPage.cartBadge).toHaveCount(0);
  });
});
