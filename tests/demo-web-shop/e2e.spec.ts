import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

const EMAIL = process.env.DEMOWEBSHOP_EMAIL ?? 'athmakuri.sreddy@gmail.com';
const PASSWORD = process.env.DEMOWEBSHOP_PASSWORD ?? 'Sudha@123';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Protected Routes and Core E2E', () => {
  test('primary authenticated search, add, cart, and logout journey', async ({ page }) => {
    const login = new LoginPage(page);
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await login.open();
    await login.login(EMAIL, PASSWORD);

    await home.search('Computing and Internet');
    await page.getByRole('link', { name: 'Computing and Internet', exact: true }).first().click();

    await product.setQuantity('1');
    await product.addToCart();

    await cart.open();
    await expect(cart.productName('Computing and Internet')).toBeVisible();

    await cart.setQuantity('Computing and Internet', '2');
    await cart.updateCart();
    await expect(cart.quantityFor('Computing and Internet')).toHaveValue('2');

    await home.logout();
    await expect(home.loginLink()).toBeVisible();
  });

  test('logged-out protected routes do not expose account data', async ({ page }) => {
    for (const route of ['/customer/info', '/customer/orders', '/customer/addresses']) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login/);
    }
  });
});
