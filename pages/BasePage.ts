import { Locator, Page } from '@playwright/test';

export class BasePage {

    readonly cartLink: Locator;
    readonly cartQuantity: Locator;

    constructor(protected page: Page) {
        this.cartLink = page.locator('[data-test="nav-cart"]');
        this.cartQuantity = page.locator('[data-test="cart-quantity"]');
    }

    async goto(path: string = '/') {
        await this.page.goto(path);
    }

    async openCart() {
        await this.cartLink.click();
    }
}
