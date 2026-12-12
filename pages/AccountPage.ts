import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly updateProfileButton: Locator;
    readonly favoriteNames: Locator;
    readonly deleteFavoriteButtons: Locator;
    readonly invoiceRows: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator('[data-test="first-name"]');
        this.lastNameInput = page.locator('[data-test="last-name"]');
        this.emailInput = page.locator('[data-test="email"]');
        this.phoneInput = page.locator('[data-test="phone"]');
        this.updateProfileButton = page.locator('[data-test="update-profile-submit"]');
        this.favoriteNames = page.locator('[data-test="product-name"]');
        this.deleteFavoriteButtons = page.locator('[data-test="delete"]');
        this.invoiceRows = page.locator('table tbody tr');
    }

    async gotoProfile() {
        // The form is filled from the API after load and would overwrite values typed before that
        await Promise.all([
            this.page.waitForResponse(response => response.request().method() === 'GET' && response.url().endsWith('/users/me')),
            this.page.goto('/account/profile'),
        ]);
    }

    async gotoFavorites() {
        await this.page.goto('/account/favorites');
    }

    async gotoInvoices() {
        await this.page.goto('/account/invoices');
    }

    async updatePhone(phone: string) {
        await this.phoneInput.fill(phone);
        // Wait for the save request to finish, so a reload does not cancel it
        await Promise.all([
            this.page.waitForResponse(response => response.request().method() === 'PUT' && response.url().includes('/users/')),
            this.updateProfileButton.click(),
        ]);
    }
}
