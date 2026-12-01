const { test, expect } = require('../fixtures/test-fixtures');
const { products } = require('../test-data/checkout');

test.describe('Cart', () => {
  test.beforeEach(async ({ loggedInPage }) => {});

  test('adding a product updates the cart badge @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('cart shows the products that were added', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText([products.backpack, products.bikeLight]);
  });

  test('removing a product from the inventory page clears the badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.removeFromCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('removing a product inside the cart works', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.removeItem(products.backpack);
    await expect(cartPage.items).toHaveCount(0);
  });
});
