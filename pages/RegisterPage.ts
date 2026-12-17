import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginPage } from './LoginPage';

export interface NewUser {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
}

export function buildNewUser(): NewUser {
    const id = Date.now();
    return {
        firstName: 'Ana',
        lastName: 'Teste',
        email: `qa.${id}@example.com`,
        password: `Qa-${id}Xy!9`,
        phone: '11999999999',
    };
}

export class RegisterPage extends BasePage {

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly dateOfBirthInput: Locator;
    readonly countrySelect: Locator;
    readonly postalCodeInput: Locator;
    readonly houseNumberInput: Locator;
    readonly streetInput: Locator;
    readonly phoneInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator('[data-test="first-name"]');
        this.lastNameInput = page.locator('[data-test="last-name"]');
        this.dateOfBirthInput = page.locator('[data-test="dob"]');
        this.countrySelect = page.locator('[data-test="country"]');
        this.postalCodeInput = page.locator('[data-test="postal_code"]');
        this.houseNumberInput = page.locator('[data-test="house_number"]');
        this.streetInput = page.locator('[data-test="street"]');
        this.phoneInput = page.locator('[data-test="phone"]');
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.submitButton = page.locator('[data-test="register-submit"]');
    }

    async goto() {
        await super.goto('/auth/register');
    }

    async fillUser(user: NewUser) {
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.dateOfBirthInput.fill('1990-01-01');
        await this.countrySelect.selectOption({ label: 'Germany' });
        // Street, city and state are filled in automatically from the postal code and house number
        await this.postalCodeInput.fill('10115');
        await this.houseNumberInput.fill('10');
        await this.houseNumberInput.blur();
        await expect(this.streetInput).not.toHaveValue('');
        await this.phoneInput.fill(user.phone);
        await this.emailInput.fill(user.email);
        await this.passwordInput.fill(user.password);
    }

    async register(user: NewUser) {
        await this.fillUser(user);
        await this.submitButton.click();
    }

    async registerAndLogin(user: NewUser) {
        await this.goto();
        await this.register(user);
        await expect(this.page).toHaveURL(/\/auth\/login$/);
        await new LoginPage(this.page).login(user.email, user.password);
        // Checks only the URL: waitForURL also waits for the "load" event, which may never fire here
        await expect(this.page).toHaveURL(/\/account$/);
    }
}
