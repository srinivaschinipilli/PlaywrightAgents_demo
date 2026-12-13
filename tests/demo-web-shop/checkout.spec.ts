import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

const EMAIL = process.env.DEMOWEBSHOP_EMAIL ?? 'athmakuri.sreddy@gmail.com';
const PASSWORD = process.env.DEMOWEBSHOP_PASSWORD ?? 'Sudha@123';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Checkout', () => {
  test('checkout validation, terms, address, shipping, and review', async ({ page }) => {
    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.open();
    await login.login(EMAIL, PASSWORD);

    await cart.open();
    if (await cart.emptyMessage().isVisible()) {
      await product.openComputingAndInternet();
      await product.addToCart();
      await cart.open();
    }

    await expect(cart.cartTable()).toBeVisible();
    await cart.checkout();

    if (await checkout.termsWarning().isVisible()) {
      await checkout.acceptTerms();
      await cart.checkout();
    }

    await expect(checkout.billingHeading()).toBeVisible();
    await checkout.fillBillingAddress({
      country: 'United States', city: 'Test City', address1: '100 Test Street', zip: '10001', phone: '5551234567',
    });
    await checkout.continueBilling();
    await expect(checkout.shippingHeading()).toBeVisible();
    await checkout.continueShipping();
    await expect(checkout.shippingMethodHeading()).toBeVisible();
    await checkout.selectFirstShippingMethod();
    await checkout.continueShippingMethod();
    await expect(checkout.paymentHeading()).toBeVisible();
  });

  test('empty cart checkout is blocked', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.open();
    await expect(cart.emptyMessage()).toBeVisible();
    await expect(cart.checkoutButton()).not.toBeVisible();
  });
});
