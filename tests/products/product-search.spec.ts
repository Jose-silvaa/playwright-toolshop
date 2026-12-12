import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should display products when searching by a valid name", async ({page}) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.searchProduct("Court Hammer");

    await expect(searchPage.productCards).toHaveCount(1);
    await expect(searchPage.productNames).toContainText(['Court Hammer']);
})


test("should display a message when the search returns no results", { tag: '@p2' }, async ({page}) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.searchProduct("zzzz-no-such-product");

    await expect(searchPage.noResultsMessage).toBeVisible();
    await expect(searchPage.allProductCards).toHaveCount(0);
})

test("should display matching products when searching by a partial name", { tag: '@p2' }, async ({page}) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.searchProduct("pli");

    await expect(async () => {
        const names = await searchPage.getProductNames();
        expect(names.length).toBeGreaterThan(0);
        for (const name of names) {
            expect(name.toLowerCase()).toContain("pli");
        }
    }).toPass();
})

