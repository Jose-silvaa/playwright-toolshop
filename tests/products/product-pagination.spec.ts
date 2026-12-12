import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should go to the next page and show different products", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    const firstPageNames = await searchPage.getProductNames();

    await searchPage.goToNextPage();

    await expect(searchPage.activePage).toHaveText("2");
    await expect(async () => {
        expect(await searchPage.getProductNames()).not.toEqual(firstPageNames);
    }).toPass();
})

test("should go back to the previous page", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    const firstPageNames = await searchPage.getProductNames();

    await searchPage.goToNextPage();
    await searchPage.prevPageButton.click();

    await expect(searchPage.activePage).toHaveText("1");
    await expect(async () => {
        expect(await searchPage.getProductNames()).toEqual(firstPageNames);
    }).toPass();
})

test("should go to a specific page number", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.goToPage(3);

    await expect(searchPage.activePage).toHaveText("3");
})

test("should disable the previous button on the first page", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();

    await expect(searchPage.prevPageItem).toHaveClass(/disabled/);
})
