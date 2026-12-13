import * as fs from 'fs';
import * as path from 'path';
import { chromium, FullConfig } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

export const CUSTOMER_AUTH_FILE = path.resolve('playwright/.auth/customer.json');

const CUSTOMER = {
    email: 'customer@practicesoftwaretesting.com',
    password: 'welcome01',
};

// Logs in once per run and saves the session, so tests that need a logged customer reuse it.
// If the login fails (for example, the account is locked), no file is written and only the
// tests that depend on it fail, with a clear message.
export default async function globalSetup(config: FullConfig) {
    // Remove a session saved by a previous run, so a failed login cannot reuse it
    fs.rmSync(CUSTOMER_AUTH_FILE, { force: true });

    const baseURL = config.projects[0].use.baseURL;
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ baseURL });
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(CUSTOMER.email, CUSTOMER.password);
        await page.waitForURL(/\/account$/, { timeout: 15000 });

        fs.mkdirSync(path.dirname(CUSTOMER_AUTH_FILE), { recursive: true });
        await page.context().storageState({ path: CUSTOMER_AUTH_FILE });
    } catch (error) {
        console.warn(`Customer login failed in global setup: ${(error as Error).message}`);
    } finally {
        await browser.close();
    }
}
