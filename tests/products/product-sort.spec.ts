import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should sort products by name from A to Z", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.sortBy("name,asc");

    await expect(async () => {
        const names = await searchPage.getProductNames();
        expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    }).toPass();
})

test("should sort products by name from Z to A", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.sortBy("name,desc");

    await expect(async () => {
        const names = await searchPage.getProductNames();
        expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
    }).toPass();
})

test("should sort products by price from lowest to highest", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.sortBy("price,asc");

    await expect(async () => {
        const prices = await searchPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }).toPass();
})

test("should sort products by price from highest to lowest", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    await searchPage.sortBy("price,desc");

    await expect(async () => {
        const prices = await searchPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
    }).toPass();
})
