import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {

    readonly productName: Locator;
    readonly unitPrice: Locator;
    readonly addToCartButton: Locator;
    readonly addToFavoritesButton: Locator;

    constructor(page: Page) {
        super(page);
        this.productName = page.locator('[data-test="product-name"]');
        this.unitPrice = page.locator('[data-test="unit-price"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async addToFavorites() {
        await Promise.all([
            this.page.waitForResponse(response => response.request().method() === 'POST' && response.url().endsWith('/favorites')),
            this.addToFavoritesButton.click(),
        ]);
    }
}
