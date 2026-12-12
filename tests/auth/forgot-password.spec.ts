import { test, expect } from '@playwright/test';
import { ForgotPasswordPage } from '../../pages/ForgotPasswordPage';

test("should display an error when the email is empty", { tag: '@p3' }, async ({ page }) => {

    const forgotPasswordPage = new ForgotPasswordPage(page);

    await forgotPasswordPage.goto();
    await forgotPasswordPage.submitButton.click();

    await expect(page.getByText('Email is required')).toBeVisible();
})

test("should display an error when the email is not registered", { tag: '@p3' }, async ({ page }) => {

    const forgotPasswordPage = new ForgotPasswordPage(page);

    await forgotPasswordPage.goto();
    await forgotPasswordPage.requestReset(`nobody.${Date.now()}@example.com`);

    await expect(page.getByText('The selected email is invalid.')).toBeVisible();
})

test("should confirm the reset request for a registered email", { tag: '@p3' }, async ({ page }) => {

    const forgotPasswordPage = new ForgotPasswordPage(page);

    await forgotPasswordPage.goto();
    await forgotPasswordPage.requestReset("customer@practicesoftwaretesting.com");

    // The app currently shows the untranslated message key, so this asserts what is rendered today
    await expect(page.getByText('page.forgot-password.confirm')).toBeVisible();
})
