import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';
import { ProductPage } from '../../pages/ProductPage';

test("should display the product details when opening a product", { tag: '@smoke' }, async ({ page }) => {

    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);

    await searchPage.goto();
    const firstProductName = (await searchPage.productNames.first().textContent())?.trim();

    await searchPage.allProductCards.first().click();

    await expect(page).toHaveURL(/\/product\//);
    await expect(productPage.productName).toHaveText(firstProductName ?? '');
    await expect(productPage.unitPrice).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();
})
