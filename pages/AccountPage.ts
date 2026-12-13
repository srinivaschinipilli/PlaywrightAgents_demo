import { Locator, Page } from '@playwright/test';

export class AccountPage {
  constructor(private readonly page: Page) {}

  async openCustomerInfo(): Promise<void> { await this.page.goto('/customer/info'); }
  async openAddresses(): Promise<void> { await this.page.goto('/customer/addresses'); }
  async openOrders(): Promise<void> { await this.page.goto('/customer/orders'); }
  async openChangePassword(): Promise<void> { await this.page.goto('/customer/changepassword'); }

  heading(): Locator { return this.page.getByRole('heading', { name: 'My account - Customer info', exact: true }); }
  addressHeading(): Locator { return this.page.getByRole('heading', { name: /address/i }).first(); }
  ordersHeading(): Locator { return this.page.getByRole('heading', { name: /order/i }).first(); }
  firstName(): Locator { return this.page.getByLabel('First name:', { exact: true }); }
  lastName(): Locator { return this.page.getByLabel('Last name:', { exact: true }); }
  email(): Locator { return this.page.getByLabel('Email:', { exact: true }); }
  requiredValidation(): Locator { return this.page.locator('.field-validation-error').first(); }
  emailValidation(): Locator { return this.page.getByText('Wrong email', { exact: true }); }
  passwordValidation(): Locator { return this.page.locator('.field-validation-error').first(); }

  async save(): Promise<void> { await this.page.getByRole('button', { name: 'Save', exact: true }).click(); }
  async submitPasswordChange(oldPassword: string, newPassword: string, confirmPassword: string): Promise<void> {
    await this.page.getByLabel('Old password:', { exact: true }).fill(oldPassword);
    await this.page.getByLabel('New password:', { exact: true }).fill(newPassword);
    await this.page.getByLabel('Confirm password:', { exact: true }).fill(confirmPassword);
    await this.page.getByRole('button', { name: 'Change password', exact: true }).click();
  }
}
