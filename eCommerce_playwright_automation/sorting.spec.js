const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Product sorting', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('SORT_001 - Sort products by name ascending', async ({ productsPage }) => {
    await productsPage.sortBy('az');
    const names = await productsPage.itemNames.allTextContents();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('SORT_002 - Sort products by name descending', async ({ productsPage }) => {
    await productsPage.sortBy('za');
    const names = await productsPage.itemNames.allTextContents();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('SORT_003 - Sort products by price low to high', async ({ productsPage }) => {
    await productsPage.sortBy('lohi');
    const prices = await productsPage.pricesAsNumbers();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('SORT_004 - Sort products by price high to low', async ({ productsPage }) => {
    await productsPage.sortBy('hilo');
    const prices = await productsPage.pricesAsNumbers();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('SORT_005 - Selected sort option remains selected', async ({ productsPage }) => {
    await productsPage.sortBy('lohi');
    await expect(productsPage.sort).toHaveValue('lohi');
  });

  test('SORT_006 - Changing sort order updates product ordering', async ({ productsPage }) => {
    await productsPage.sortBy('az');
    const ascending = await productsPage.itemNames.allTextContents();
    await productsPage.sortBy('za');
    const descending = await productsPage.itemNames.allTextContents();
    expect(descending).toEqual([...ascending].reverse());
  });
});
