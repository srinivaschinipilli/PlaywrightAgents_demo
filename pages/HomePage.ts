import { Locator, Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> { await this.page.goto('/'); }
  async search(term: string): Promise<void> {
    await this.page.locator('#small-searchterms').fill(term);
    await this.page.locator('.search-box-button').click();
  }
  accountEmail(email: string): Locator { return this.page.getByRole('link', { name: email, exact: true }); }
  logoutLink(): Locator { return this.page.getByRole('link', { name: 'Log out', exact: true }); }
  loginLink(): Locator { return this.page.getByRole('link', { name: 'Log in', exact: true }); }
  registerLink(): Locator { return this.page.getByRole('link', { name: 'Register', exact: true }); }
  async logout(): Promise<void> { await this.logoutLink().click(); }
}
