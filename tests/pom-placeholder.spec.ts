import { test, expect } from '@playwright/test';

test.describe('Generated test placeholder', () => {
  test('placeholder', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);
  });
});
