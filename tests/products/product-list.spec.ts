import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';

test("should display the product list on the home page", { tag: '@smoke' }, async ({ page }) => {

    const searchPage = new SearchPage(page);

    await searchPage.goto();

    await expect(searchPage.allProductCards.first()).toBeVisible();
    expect(await searchPage.allProductCards.count()).toBeGreaterThan(0);
})
