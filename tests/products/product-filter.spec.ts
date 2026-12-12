import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should narrow the product list when filtering by category", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    const totalPages = await searchPage.getPageCount();

    await searchPage.filterByCategory("Hand Tools");

    await expect(async () => {
        expect(await searchPage.getPageCount()).toBeLessThan(totalPages);
    }).toPass();
    await expect(searchPage.productNames.first()).toBeVisible();
})

test("should narrow the product list when filtering by brand", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    const totalPages = await searchPage.getPageCount();

    await searchPage.filterByBrand("ForgeFlex Tools");

    await expect(async () => {
        expect(await searchPage.getPageCount()).toBeLessThan(totalPages);
    }).toPass();
    await expect(searchPage.productNames.first()).toBeVisible();
})

test("should only show products within the selected price range", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);
    const maxPrice = 40;

    await searchPage.goto();
    // The price slider goes from 0 to 200 in steps of 1: 100 presses of ArrowLeft move the max handle from 100 to 0
    await searchPage.setMaxPrice(100 - maxPrice);

    await expect(async () => {
        const prices = await searchPage.getProductPrices();
        expect(prices.length).toBeGreaterThan(0);
        for (const price of prices) {
            expect(price).toBeLessThanOrEqual(maxPrice);
        }
    }).toPass();
})

test("should combine category and brand filters", { tag: '@p2' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();
    const totalPages = await searchPage.getPageCount();

    await searchPage.filterByCategory("Hand Tools");
    let categoryPages = 0;
    await expect(async () => {
        categoryPages = await searchPage.getPageCount();
        expect(categoryPages).toBeLessThan(totalPages);
    }).toPass();

    await searchPage.filterByBrand("ForgeFlex Tools");
    await expect(async () => {
        expect(await searchPage.getPageCount()).toBeLessThanOrEqual(categoryPages);
    }).toPass();
    await expect(searchPage.productNames.first()).toBeVisible();
})

const menuCategories = [
    { menuItem: "hand-tools", path: "/category/hand-tools" },
    { menuItem: "power-tools", path: "/category/power-tools" },
];

for (const { menuItem, path } of menuCategories) {
    test(`should open the ${menuItem} category from the menu`, { tag: '@p2' }, async ({ page }) => {

        const searchPage = new SearchPage(page);

        await searchPage.goto();
        await searchPage.openCategoryFromMenu(menuItem);

        await expect(page).toHaveURL(new RegExp(`${path}$`));
        await expect(searchPage.productNames.first()).toBeVisible();
    })
}
