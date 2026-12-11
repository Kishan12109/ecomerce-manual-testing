const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { users, checkoutCustomer } = require('../test-data/users');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const object = new LoginPage(page);
    await object.open();
    await use(object);
  },
  productsPage: async ({ page }, use) => {
    const object = new ProductsPage(page);
    await use(object);
  },
  cartPage: async ({ page }, use) => {
    const object = new CartPage(page);
    await use(object);
  },
  checkoutPage: async ({ page }, use) => {
    const object = new CheckoutPage(page);
    await use(object);
  },
  standardUser: async ({}, use) => use(users.standard),
  checkoutCustomer: async ({}, use) => use(checkoutCustomer)
});

module.exports = { test, expect: base.expect };
