import { test, expect } from '@playwright/test';
import { RegisterPage, buildNewUser } from '../../pages/RegisterPage';

const EXISTING_EMAIL = 'customer@practicesoftwaretesting.com';

test("should register a new account with valid data", { tag: '@p3' }, async ({ page }) => {

    const registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.register(buildNewUser());

    await expect(page).toHaveURL(/\/auth\/login$/);
})

test("should display an error when the email is already registered", { tag: '@p3' }, async ({ page }) => {

    const registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.register({ ...buildNewUser(), email: EXISTING_EMAIL });

    await expect(page.getByText('A customer with this email address already exists.')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/register$/);
})

test("should display validation messages when required fields are empty", { tag: '@p3' }, async ({ page }) => {

    const registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.submitButton.click();

    await expect(page.getByText('First name is required')).toBeVisible();
    await expect(page.getByText('Last name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Phone is required.')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/register$/);
})

test("should reject a weak password", { tag: '@p3' }, async ({ page }) => {

    const registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.register({ ...buildNewUser(), password: "abc" });

    await expect(page.getByText('Be at least 8 characters long')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/register$/);
})
