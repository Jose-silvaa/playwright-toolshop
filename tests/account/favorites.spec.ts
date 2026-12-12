import { test, expect } from '@playwright/test';
import { RegisterPage, buildNewUser } from '../../pages/RegisterPage';
import { AccountPage } from '../../pages/AccountPage';
import { ProductPage } from '../../pages/ProductPage';
import { SearchPage } from '../../pages/SearchPage';

test("should add a product to favorites", { tag: '@p3' }, async ({ page }) => {

    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const accountPage = new AccountPage(page);

    await new RegisterPage(page).registerAndLogin(buildNewUser());

    await searchPage.goto();
    await searchPage.allProductCards.first().click();
    const productName = (await productPage.productName.textContent())?.trim();
    expect(productName, 'product name should be readable on the product page').toBeTruthy();

    await productPage.addToFavorites();

    await accountPage.gotoFavorites();
    await expect(accountPage.favoriteNames).toContainText([productName!]);
})

test("should remove a product from favorites", { tag: '@p3' }, async ({ page }) => {

    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const accountPage = new AccountPage(page);

    await new RegisterPage(page).registerAndLogin(buildNewUser());

    await searchPage.goto();
    await searchPage.allProductCards.first().click();
    await productPage.addToFavorites();

    await accountPage.gotoFavorites();
    await expect(accountPage.favoriteNames).toHaveCount(1);

    await accountPage.deleteFavoriteButtons.first().click();

    await expect(accountPage.favoriteNames).toHaveCount(0);
})
