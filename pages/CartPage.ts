import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly itemNames: Locator;

    constructor(page: Page) {
        super(page);
        this.itemNames = page.locator('[data-test="product-title"]');
    }

    async goto() {
        await super.goto('/checkout');
    }
}
