import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

const VALID_USER = {
    // "customer" was locked after failed login attempts, so the demo uses "customer2"
    email: 'customer2@practicesoftwaretesting.com',
    password: 'welcome01',
};

test("should log in with a valid user", { tag: '@smoke' }, async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER.email, VALID_USER.password);

    await expect(page).toHaveURL(/\/account$/);
})
