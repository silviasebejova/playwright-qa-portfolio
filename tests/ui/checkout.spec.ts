import { test, expect } from './fixtures';
import { customer } from '../../test-data/users';

test.describe('Checkout', () => {
  const products = ['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'];

  test('user can buy products end to end', async ({ loggedIn, cartPage, checkoutPage }) => {
    for (const product of products) {
      await loggedIn.addToCart(product);
    }
    await loggedIn.openCart();
    await cartPage.expectProducts(products);

    await cartPage.checkout();
    await checkoutPage.fillInformation(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.expectSubtotalMatchesItems();

    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout requires the postal code', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(products[0]);
    await loggedIn.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation(customer.firstName, customer.lastName, '');
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
