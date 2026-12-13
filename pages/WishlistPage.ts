import { Locator, Page } from '@playwright/test';

export class WishlistPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> { await this.page.goto('/wishlist'); }
  heading(): Locator { return this.page.getByRole('heading', { name: 'Wishlist', exact: true }); }
}
