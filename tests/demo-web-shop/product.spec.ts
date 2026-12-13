import { test, expect } from '@playwright/test';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { WishlistPage } from '../../pages/WishlistPage';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Product and Wishlist', () => {
  test('product details, invalid quantity, and quantity add to cart', async ({ page }) => {
    const product = new ProductPage(page);

    await product.openComputingAndInternet();
    await expect(product.heading('Computing and Internet')).toBeVisible();
    await expect(product.availability()).toHaveText(/In stock/);
    await expect(product.price()).toContainText('10.00');
    await expect(product.quantity()).toHaveValue('1');

    await product.setQuantity('-1');
    await product.addToCart(false);
    await expect(product.cartCount()).not.toContainText('(-1)');

    await product.openComputingAndInternet();
    await product.setQuantity('2');
    await product.addToCart();

    const cart = new CartPage(page);
    await cart.open();
    await expect(cart.productName('Computing and Internet')).toBeVisible();
  });

  test('wishlist and secondary product actions', async ({ page }) => {
    const product = new ProductPage(page);
    const wishlist = new WishlistPage(page);

    await product.openComputingAndInternet();
    await product.addToCompareList();
    await expect(product.compareListLink()).toBeVisible();

    await product.openComputingAndInternet();
    await product.emailFriend();
    await expect(product.emailFriendHeading()).toBeVisible();

    await wishlist.open();
    await expect(wishlist.heading()).toBeVisible();
  });
});
