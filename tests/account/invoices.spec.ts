import * as fs from 'fs';
import { test, expect } from '@playwright/test';
import { AccountPage } from '../../pages/AccountPage';
import { CUSTOMER_AUTH_FILE } from '../../global-setup';

// Reuses the session saved by global-setup.ts, so this test does not log in again
test.use({ storageState: CUSTOMER_AUTH_FILE });

// Skipped for now: the logged customer is a new account and has no invoices yet.
// Re-enable it once a checkout test places an order for this customer.
test.fixme("should list the invoices of the logged user", { tag: '@p3' }, async ({ page }) => {

    if (!fs.existsSync(CUSTOMER_AUTH_FILE)) {
        throw new Error('The customer session was not saved by global-setup. The customer account may be locked.');
    }

    const accountPage = new AccountPage(page);

    await accountPage.gotoInvoices();

    await expect(accountPage.invoiceRows.first()).toBeVisible();
    await expect(accountPage.invoiceRows.first().locator('td').first()).toHaveText(/^INV-/);
})
