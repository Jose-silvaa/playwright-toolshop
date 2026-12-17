import * as fs from 'fs';
import * as path from 'path';
import { chromium, FullConfig } from '@playwright/test';
import { RegisterPage, buildNewUser } from './pages/RegisterPage';

export const CUSTOMER_AUTH_FILE = path.resolve('playwright/.auth/customer.json');

// Registers a new customer once per run and saves the logged session, so tests that need a
// logged customer reuse it. A fresh account is used instead of the shared demo account
// (customer@practicesoftwaretesting.com), which anyone can lock with failed login attempts.
// If the setup fails, no file is written and only the tests that depend on it fail.
export default async function globalSetup(config: FullConfig) {
    // Remove a session saved by a previous run, so a failed setup cannot reuse it
    fs.rmSync(CUSTOMER_AUTH_FILE, { force: true });

    const baseURL = config.projects[0].use.baseURL;
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ baseURL });
        await new RegisterPage(page).registerAndLogin(buildNewUser());

        fs.mkdirSync(path.dirname(CUSTOMER_AUTH_FILE), { recursive: true });
        await page.context().storageState({ path: CUSTOMER_AUTH_FILE });
    } catch (error) {
        console.warn(`Customer setup failed in global setup: ${(error as Error).message}`);
    } finally {
        await browser.close();
    }
}
