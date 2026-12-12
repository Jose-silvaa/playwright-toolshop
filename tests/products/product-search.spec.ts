import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should display products when searching by a valid name", async ({page}) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.searchProduct("Court Hammer");

    await expect(searchPage.productCards).toHaveCount(1);
    await expect(searchPage.productNames).toContainText(['Court Hammer']);
})


test("should display a message when the search returns no results", async ({page}) => {

})

