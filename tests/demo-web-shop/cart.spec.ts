import { test, expect } from '@playwright/test';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Shopping Cart', () => {
  test('add, update, validate, remove, and recalculate cart items', async ({ page }) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await product.openComputingAndInternet();
    await product.setQuantity('2');
    await product.addToCart();

    await cart.open();
    await expect(cart.productName('Computing and Internet')).toBeVisible();

    await cart.setQuantity('Computing and Internet', '3');
    await cart.updateCart();
    await expect(cart.quantityFor('Computing and Internet')).toHaveValue('3');

    await cart.setQuantity('Computing and Internet', '-1');
    await cart.updateCart();
    await expect(page.locator('body')).not.toContainText('Subtotal: -');

    await cart.removeProduct('Computing and Internet');
    await expect(cart.emptyMessage()).toBeVisible();
  });

  test('cart handles multiple products and coupon validation', async ({ page }) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await product.openComputingAndInternet();
    await product.addToCart();

    await page.goto('/health');
    await product.setQuantity('1');
    await product.addToCart();

    await cart.open();
    await expect(cart.productName('Computing and Internet')).toBeVisible();
    await expect(cart.productName('Health Book')).toBeVisible();

    await cart.applyCoupon('NOT-A-REAL-COUPON');
    await expect(cart.couponMessage()).toBeVisible();

    await page.reload();
    await expect(cart.cartTable()).toBeVisible();
  });
});
