import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';

const EMAIL = process.env.DEMOWEBSHOP_EMAIL ?? 'athmakuri.sreddy@gmail.com';
const PASSWORD = process.env.DEMOWEBSHOP_PASSWORD ?? 'Sudha@123';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Authentication and Registration', () => {
  test('login validation and successful logout', async ({ page }) => {
    const login = new LoginPage(page);
    const home = new HomePage(page);

    await login.open();
    await login.submit('', '');
    await expect(login.validationSummary()).toBeVisible();

    await login.submit('not-an-email', 'wrong-password');
    await expect(page).toHaveURL(/\/login/);

    await login.login(EMAIL, PASSWORD);
    await expect(home.accountEmail(EMAIL)).toBeVisible();
    await expect(home.logoutLink()).toBeVisible();

    await home.logout();
    await expect(home.loginLink()).toBeVisible();
    await expect(home.registerLink()).toBeVisible();
  });

  test('registration rejects invalid data and remains on register page', async ({ page }) => {
    await page.goto('/register');
    await page.getByRole('button', { name: 'Register' }).click();
    await expect(page).toHaveURL(/\/register/);

    await page.getByLabel('Email:', { exact: true }).fill('not-an-email');
    await page.getByLabel('Password:', { exact: true }).fill('Valid@123');
    await page.getByLabel('Confirm password:', { exact: true }).fill('Different@123');
    await page.getByRole('button', { name: 'Register' }).click();

    await expect(page).toHaveURL(/\/register/);
  });
});
