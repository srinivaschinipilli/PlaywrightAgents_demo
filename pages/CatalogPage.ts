import { Locator, Page } from '@playwright/test';

export class CatalogPage {
  constructor(private readonly page: Page) {}

  async openBooks(): Promise<void> { await this.page.goto('/books'); }
  heading(name: string): Locator { return this.page.getByRole('heading', { name, exact: true }); }
  productLink(name: string): Locator { return this.page.getByRole('link', { name, exact: true }).first(); }
  noResultsMessage(): Locator { return this.page.getByText(/No products were found|no products found/i).first(); }
  async filterByPrice(name: 'Under 25.00' | '25.00 - 50.00' | 'Over 50.00'): Promise<void> {
    await this.page.getByRole('link', { name, exact: true }).click();
  }
  sortControl(): Locator { return this.page.getByRole('combobox').nth(1); }
  async sortBy(value: string): Promise<void> { await this.sortControl().selectOption({ label: value }); }
  viewControl(): Locator { return this.page.getByRole('combobox').nth(0); }
  async changeView(value: 'Grid' | 'List'): Promise<void> { await this.viewControl().selectOption({ label: value }); }
  displayControl(): Locator { return this.page.getByRole('combobox').nth(2); }
  async changeDisplayCount(value: string): Promise<void> { await this.displayControl().selectOption(value); }
  async openProduct(name: string): Promise<void> { await this.productLink(name).click(); }
}
