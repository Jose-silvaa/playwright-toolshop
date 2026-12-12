import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

const VALID_USER = {
    // "customer" was locked after failed login attempts, so the demo uses "customer2"
    email: 'customer2@practicesoftwaretesting.com',
    password: 'welcome01',
};

test("should list the invoices of the logged user", { tag: '@p3' }, async ({ page }) => {

    const loginPage = new LoginPage(page);
    const accountPage = new AccountPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USER.email, VALID_USER.password);
    await page.waitForURL(/\/account$/);

    await accountPage.gotoInvoices();

    await expect(accountPage.invoiceRows.first()).toBeVisible();
    await expect(accountPage.invoiceRows.first().locator('td').first()).toHaveText(/^INV-/);
})
