import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { RegisterPage, buildNewUser } from '../../pages/RegisterPage';

test("should log in with a valid user", { tag: '@smoke' }, async ({ page }) => {

    // A new account for this test, so a locked shared account cannot break it
    const user = buildNewUser();
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);

    await registerPage.goto();
    await registerPage.register(user);
    // The site sends the user to the login page only after the account is saved
    await expect(page).toHaveURL(/\/auth\/login$/);

    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(/\/account$/);
})
