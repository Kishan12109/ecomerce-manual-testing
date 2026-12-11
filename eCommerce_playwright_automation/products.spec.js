const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Product listing and details', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('PRODUCT_001 - Inventory page displays six products', async ({ productsPage }) => {
    await expect(productsPage.heading).toHaveText('Products');
    await expect(productsPage.items).toHaveCount(6);
  });

  test('PRODUCT_002 - Product names are visible', async ({ productsPage }) => {
    await expect(productsPage.itemNames).toHaveCount(6);
    await expect(productsPage.itemNames.first()).toBeVisible();
  });

  test('PRODUCT_003 - Product prices are displayed', async ({ productsPage }) => {
    await expect(productsPage.itemPrices).toHaveCount(6);
    for (const price of await productsPage.itemPrices.all()) {
      await expect(price).toContainText('$');
    }
  });

  test('PRODUCT_004 - Product images are visible', async ({ productsPage }) => {
    const images = productsPage.page.locator('.inventory_item_img img');
    await expect(images).toHaveCount(6);
    await expect(images.first()).toBeVisible();
  });

  test('PRODUCT_005 - Backpack details page opens', async ({ productsPage, page }) => {
    await productsPage.openBackpackDetails();
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_details_price')).toBeVisible();
  });

  test('PRODUCT_006 - Product details can return to inventory', async ({ productsPage, page }) => {
    await productsPage.openBackpackDetails();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(productsPage.heading).toHaveText('Products');
  });

  test('PRODUCT_007 - Product sort control is available', async ({ productsPage }) => {
    await expect(productsPage.sort).toBeVisible();
  });

  test('PRODUCT_008 - Product listing has add-to-cart actions', async ({ productsPage }) => {
    await expect(productsPage.page.locator('[data-test^="add-to-cart-"]')).toHaveCount(6);
  });
});
