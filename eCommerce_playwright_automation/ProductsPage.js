class ProductsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.title');
    this.items = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.sort = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addBackpack() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async removeBackpack() {
    await this.page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  }

  async openBackpackDetails() {
    await this.page.locator('[data-test="item-4-title-link"]').click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(value) {
    await this.sort.selectOption(value);
  }

  async pricesAsNumbers() {
    const values = await this.itemPrices.allTextContents();
    return values.map(value => Number(value.replace('$', '')));
  }
}

module.exports = { ProductsPage };
