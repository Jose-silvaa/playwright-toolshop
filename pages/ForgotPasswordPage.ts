import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ForgotPasswordPage extends BasePage {

    readonly emailInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('[data-test="email"]');
        this.submitButton = page.locator('[data-test="forgot-password-submit"]');
    }

    async goto() {
        await super.goto('/auth/forgot-password');
    }

    async requestReset(email: string) {
        await this.emailInput.fill(email);
        await this.submitButton.click();
    }
}
