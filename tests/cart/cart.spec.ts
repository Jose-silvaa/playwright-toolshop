import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

test("should add a product to the cart", { tag: '@smoke' }, async ({ page }) => {

    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await searchPage.goto();
    await searchPage.allProductCards.first().click();

    const productName = (await productPage.productName.textContent())?.trim();

    await productPage.addToCart();

    await cartPage.openCart();
    await expect(cartPage.itemNames).toContainText([productName ?? '']);
})
