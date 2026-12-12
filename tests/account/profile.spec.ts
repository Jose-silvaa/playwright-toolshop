import { test, expect } from '@playwright/test';
import { RegisterPage, buildNewUser } from '../../pages/RegisterPage';
import { AccountPage } from '../../pages/AccountPage';

test("should show the profile data of the logged user", { tag: '@p3' }, async ({ page }) => {

    const user = buildNewUser();
    const accountPage = new AccountPage(page);

    await new RegisterPage(page).registerAndLogin(user);
    await accountPage.gotoProfile();

    await expect(accountPage.firstNameInput).toHaveValue(user.firstName);
    await expect(accountPage.lastNameInput).toHaveValue(user.lastName);
    await expect(accountPage.emailInput).toHaveValue(user.email);
})

test("should update the phone number of the profile", { tag: '@p3' }, async ({ page }) => {

    const accountPage = new AccountPage(page);
    const newPhone = '11988887777';

    const user = buildNewUser();
    await new RegisterPage(page).registerAndLogin(user);
    await accountPage.gotoProfile();
    // Make sure the form was filled from the API before editing it
    await expect(accountPage.firstNameInput).toHaveValue(user.firstName);
    await accountPage.updatePhone(newPhone);

    await expect(page.getByText('Your profile is successfully updated!')).toBeVisible();

    await page.reload();
    await expect(accountPage.phoneInput).toHaveValue(newPhone);
})
