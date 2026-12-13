import { Locator, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> { await this.page.goto('/cart'); }
  cartTable(): Locator { return this.page.locator('.cart'); }
  emptyMessage(): Locator { return this.page.getByText('Your Shopping Cart is empty!', { exact: true }); }
  checkoutButton(): Locator { return this.page.getByRole('button', { name: 'Checkout', exact: true }); }
  async checkout(): Promise<void> { await this.checkoutButton().click(); }

  productName(name: string): Locator { return this.page.getByRole('link', { name, exact: true }); }
  quantityFor(name: string): Locator {
    return this.page.locator('tr').filter({ hasText: name }).locator('input.qty-input');
  }
  async setQuantity(name: string, quantity: string): Promise<void> { await this.quantityFor(name).fill(quantity); }
  async updateCart(): Promise<void> { await this.page.getByRole('button', { name: 'Update shopping cart' }).click(); }
  async removeProduct(name: string): Promise<void> {
    const row = this.page.locator('tr').filter({ hasText: name });
    if (await row.count() > 0) {
      await row.locator('input[name="removefromcart"]').check();
      await this.updateCart();
    }
  }
  couponMessage(): Locator { return this.page.getByText(/coupon|couldn|not applied/i).first(); }
  async applyCoupon(code: string): Promise<void> {
    await this.page.locator('input[name="discountcouponcode"]').fill(code);
    await this.page.locator('.coupon-box input[type="submit"]').click();
  }
}
