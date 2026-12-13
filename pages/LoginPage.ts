import { Locator, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> { await this.page.goto('/login'); }
  async login(email: string, password: string): Promise<void> {
    await this.page.getByLabel('Email:', { exact: true }).fill(email);
    await this.page.getByLabel('Password:', { exact: true }).fill(password);
    await this.page.getByRole('button', { name: 'Log in' }).click();
  }
  async submit(email: string, password: string): Promise<void> { await this.login(email, password); }
  validationSummary(): Locator { return this.page.locator('.validation-summary-errors'); }
  invalidRegistrationMessage(): Locator { return this.page.locator('.field-validation-error').first(); }
}
