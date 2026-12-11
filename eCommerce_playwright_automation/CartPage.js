class CartPage {
  constructor(page) {
    this.page = page;
    this.items = page.locator('.cart_item');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async removeBackpack() {
    await this.page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  }

  async continueShoppingClick() {
    await this.continueShopping.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
