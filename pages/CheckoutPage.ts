import { Locator, Page } from '@playwright/test';

export interface BillingAddress {
  country: string;
  city: string;
  address1: string;
  zip: string;
  phone: string;
}

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  billingHeading(): Locator { return this.page.getByRole('heading', { name: 'Billing address', exact: true }); }
  shippingHeading(): Locator { return this.page.getByRole('heading', { name: 'Shipping address', exact: true }); }
  shippingMethodHeading(): Locator { return this.page.getByRole('heading', { name: 'Shipping method', exact: true }); }
  paymentHeading(): Locator { return this.page.getByRole('heading', { name: 'Payment method', exact: true }); }
  termsWarning(): Locator { return this.page.getByText(/terms of service/i).first(); }
  validationMessage(): Locator { return this.page.locator('.field-validation-error').first(); }

  async acceptTerms(): Promise<void> {
    await this.page.locator('#termsofservice').check();
  }
  async continueBilling(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue', exact: true }).first().click();
  }
  async fillBillingAddress(address: BillingAddress): Promise<void> {
    const country = this.page.getByLabel('Country:', { exact: true });
    if (await country.isVisible()) {
      await country.selectOption({ label: address.country });
    }
    const city = this.page.getByLabel('City:', { exact: true });
    if (await city.isVisible()) await city.fill(address.city);
    const address1 = this.page.getByLabel('Address 1:', { exact: true });
    if (await address1.isVisible()) await address1.fill(address.address1);
    const zip = this.page.getByLabel('Zip / postal code:', { exact: true });
    if (await zip.isVisible()) await zip.fill(address.zip);
    const phone = this.page.getByLabel('Phone number:', { exact: true });
    if (await phone.isVisible()) await phone.fill(address.phone);
  }
  async selectFirstShippingMethod(): Promise<void> {
    const shippingOptions = this.page.locator('input[type="radio"][name="shippingoption"]');
    if (await shippingOptions.count() > 0) {
      await shippingOptions.first().check();
    }
  }
  async continueShipping(): Promise<void> {
    await this.page.locator('#shipping-buttons-container input.new-address-next-step-button').click();
  }
  async continueShippingMethod(): Promise<void> {
    await this.page.locator('input[onclick="ShippingMethod.save()"]').click();
  }
}
