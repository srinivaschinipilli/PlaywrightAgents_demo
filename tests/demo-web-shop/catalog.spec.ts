import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { CatalogPage } from '../../pages/CatalogPage';
import { ProductPage } from '../../pages/ProductPage';

test.use({ baseURL: 'https://demowebshop.tricentis.com' });

test.describe('Search and Catalog Browsing', () => {
  test('search, no-results, and empty search states', async ({ page }) => {
    const home = new HomePage(page);
    const catalog = new CatalogPage(page);

    await home.open();
    await home.search('Computing and Internet');
    await expect(catalog.productLink('Computing and Internet')).toBeVisible();

    await home.search(`zz-no-product-${Date.now()}`);
    await expect(catalog.noResultsMessage()).toBeVisible();

    await home.search('');
    await expect(page.locator('body')).toBeVisible();
  });

  test('browse Books, filter, sort, and change view', async ({ page }) => {
    const catalog = new CatalogPage(page);

    await catalog.openBooks();
    await expect(catalog.heading('Books')).toBeVisible();

    await catalog.filterByPrice('Under 25.00');
    await expect(page).toHaveURL(/price=-25/);

    await catalog.sortBy('Name: A to Z');
    await expect(catalog.sortControl()).toHaveValue(/orderby=5/);

    await catalog.changeView('List');
    await expect(catalog.viewControl()).toHaveValue(/.+/);

    await catalog.changeDisplayCount('4');
    await expect(catalog.displayControl()).toHaveValue(/pagesize=4/);

    await catalog.openProduct('Computing and Internet');
    await expect(new ProductPage(page).heading('Computing and Internet')).toBeVisible();
  });
});
