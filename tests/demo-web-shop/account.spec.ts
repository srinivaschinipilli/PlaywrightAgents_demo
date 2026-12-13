import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

const EMAIL = process.env.DEMOWEBSHOP_EMAIL ?? 'athmakuri.sreddy@gmail.com';
const PASSWORD = process.env.DEMOWEBSHOP_PASSWORD ?? 'Sudha@123';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Account and Address Management', () => {
  test('customer information validation and restore', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);

    await login.open();
    await login.login(EMAIL, PASSWORD);
    await account.openCustomerInfo();

    await expect(account.heading()).toBeVisible();
    await expect(account.firstName()).toHaveValue(/./);
    await expect(account.lastName()).toHaveValue(/./);
    await expect(account.email()).toHaveValue(EMAIL);

    const firstName = await account.firstName().inputValue();
    const lastName = await account.lastName().inputValue();

    await account.firstName().fill('');
    await account.save();
    await expect(account.requiredValidation()).toBeVisible();

    await account.email().fill('invalid-email');
    await account.save();
    await expect(account.emailValidation()).toBeVisible();

    await account.firstName().fill(firstName);
    await account.lastName().fill(lastName);
    await account.email().fill(EMAIL);
    await account.save();
    await expect(account.email()).toHaveValue(EMAIL);
  });

  test('address, password, and order operations', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);

    await login.open();
    await login.login(EMAIL, PASSWORD);

    await account.openAddresses();
    await expect(account.addressHeading()).toBeVisible();

    await account.openOrders();
    await expect(account.ordersHeading()).toBeVisible();

    await account.openChangePassword();
    await account.submitPasswordChange('Wrong@123', 'Wrong@123', 'Different@123');
    await expect(account.passwordValidation()).toBeVisible();
  });

  test('protected account routes require authentication', async ({ page }) => {
    for (const route of ['/customer/info', '/customer/orders', '/customer/addresses', '/wishlist']) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login|\/wishlist/);
    }
  });
});
