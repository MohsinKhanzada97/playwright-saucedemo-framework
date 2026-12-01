const { test, expect } = require('../fixtures/test-fixtures');
const { products, validCustomer } = require('../test-data/checkout');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedInPage, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.startCheckout();
  });

  test('user can complete an order @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(validCustomer);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('first name is required', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...validCustomer, firstName: '' });
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('last name is required', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...validCustomer, lastName: '' });
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('postal code is required', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...validCustomer, postalCode: '' });
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
