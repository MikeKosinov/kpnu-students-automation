import { test } from '@testExtenter';
import { uiConst } from '@utils/constants/uiConst';
import { fakerDataGenerator } from '@utils/helpers/fakerGeneratedData';

test.describe('Registration scenario', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.load();
  });

  test('Register new user from base page and verify name in header', async ({
    page,
    homePage,
    loginPage,
    registrationPage,
    accountCreated,
    headerComponent,
    navigarationComponent,
  }) => {
    const consentButton = page.getByRole('button', { name: 'Consent' });
    try {
      await consentButton.waitFor({ state: 'visible', timeout: 3000 });
      await consentButton.click();
    } catch {
      // Consent dialog is not shown in non-EEA regions
    }

    const registrationData = fakerDataGenerator.generateNewUserData();
    registrationData.firstname = 'Vlad';
    registrationData.lastname = 'Osadchuk';
    registrationData.name = `${registrationData.firstname} ${registrationData.lastname}`;

    await homePage.clickOnMenuItem(uiConst.navigationMenu.SignUpOrLogin);
    await loginPage.verifyPageURL('/login');
    await loginPage.fillAndSubmitSignupForm({
      name: registrationData.name,
      email: registrationData.email,
    });
    await registrationPage.fillAndSubmitRegistrationForm(registrationData);
    await accountCreated.verifyAccountCreatedMessage();
    await accountCreated.clickOnContinueButton();
    await headerComponent.verifyLoggedInMessage(`Logged in as ${registrationData.firstname} ${registrationData.lastname}`);

    // test cleanup - delete created user
    await navigarationComponent.clickOnMenuItem(uiConst.navigationMenu.DeleteAccount);
  });
});
