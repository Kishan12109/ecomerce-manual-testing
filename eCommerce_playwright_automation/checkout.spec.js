const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Checkout information and order flow', () => {
  test.beforeEach(async ({ loginPage, productsPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.addBackpack();
    await productsPage.openCart();
    await productsPage.page.locator('[data-test="checkout"]').click();
  });

  test('CHECKOUT_001 - Checkout information page opens', async ({ page }) => {
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
  });

  test('CHECKOUT_002 - Missing first name is validated', async ({ checkoutPage }) => {
    await checkoutPage.lastName.fill('Engineer');
    await checkoutPage.postalCode.fill('560037');
    await checkoutPage.continue();
    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('CHECKOUT_003 - Missing last name is validated', async ({ checkoutPage }) => {
    await checkoutPage.firstName.fill('QA');
    await checkoutPage.postalCode.fill('560037');
    await checkoutPage.continue();
    await expect(checkoutPage.error).toContainText('Last Name is required');
  });

  test('CHECKOUT_004 - Missing postal code is validated', async ({ checkoutPage }) => {
    await checkoutPage.firstName.fill('QA');
    await checkoutPage.lastName.fill('Engineer');
    await checkoutPage.continue();
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });

  test('CHECKOUT_005 - Valid information proceeds to overview', async ({ checkoutPage, checkoutCustomer, page }) => {
    await checkoutPage.fillCustomer(checkoutCustomer);
    await checkoutPage.continue();
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
  });

  test('CHECKOUT_006 - Cancel returns to cart', async ({ checkoutPage, page }) => {
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('CHECKOUT_007 - Overview shows selected product', async ({ checkoutPage, checkoutCustomer, page }) => {
    await checkoutPage.fillCustomer(checkoutCustomer);
    await checkoutPage.continue();
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
  });

  test('CHECKOUT_008 - Overview displays item total and total', async ({ checkoutPage, checkoutCustomer, page }) => {
    await checkoutPage.fillCustomer(checkoutCustomer);
    await checkoutPage.continue();
    await expect(page.locator('.summary_subtotal_label')).toContainText('Item total');
    await expect(page.locator('.summary_total_label')).toContainText('Total');
  });

  test('CHECKOUT_009 - Finish button is available on overview', async ({ checkoutPage, checkoutCustomer }) => {
    await checkoutPage.fillCustomer(checkoutCustomer);
    await checkoutPage.continue();
    await expect(checkoutPage.finishButton).toBeVisible();
  });

  test('CHECKOUT_010 - Order completion confirmation is shown', async ({ checkoutPage, checkoutCustomer }) => {
    await checkoutPage.fillCustomer(checkoutCustomer);
    await checkoutPage.continue();
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
