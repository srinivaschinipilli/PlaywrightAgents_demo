import { expect, Locator, Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async openComputingAndInternet(): Promise<void> { await this.page.goto('/computing-and-internet'); }
  heading(name: string): Locator { return this.page.getByRole('heading', { name, exact: true }); }
  availability(): Locator { return this.page.getByText(/In stock/, { exact: false }).first(); }
  price(): Locator { return this.page.locator('.product-price'); }
  quantity(): Locator { return this.page.getByLabel('Qty:', { exact: true }); }
  addToCartButton(): Locator { return this.page.getByRole('button', { name: 'Add to cart', exact: true }).first(); }
  successNotification(): Locator { return this.page.locator('.bar-notification.success').first(); }
  cartCount(): Locator { return this.page.locator('a.ico-cart').first(); }
  compareListLink(): Locator { return this.page.getByRole('link', { name: /Compare products/i }); }
  emailFriendHeading(): Locator { return this.page.getByRole('heading', { name: /Email a friend/i }); }

  async setQuantity(quantity: string): Promise<void> { await this.quantity().fill(quantity); }
  async addToCart(expectSuccess = true): Promise<void> {
    const beforeCount = await this.cartCount().textContent();
    await this.addToCartButton().click();
    if (expectSuccess) {
      await expect(this.cartCount()).not.toHaveText(beforeCount ?? '', { timeout: 5000 });
    }
  }
  async addToCompareList(): Promise<void> { await this.page.getByRole('button', { name: 'Add to compare list' }).click(); }
  async emailFriend(): Promise<void> { await this.page.getByRole('button', { name: 'Email a friend', exact: true }).click(); }
}
