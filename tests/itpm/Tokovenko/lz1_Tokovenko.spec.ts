import { test, expect } from '@playwright/test';
import { fakerDataGenerator } from '@utils/helpers/fakerGeneratedData';
import { LoginPage } from '@pages/LoginPage';

test('Реєстрація з базової сторінки та перевірка імені у header', async ({ page }) => {
  const loginPage = new LoginPage(page);

  const firstName = 'DAVID';
  const lastName = 'TOKOVENKO';

  const registrationData = fakerDataGenerator.generateNewUserData();
  registrationData.firstname = firstName;
  registrationData.lastname = lastName;

  // Action: реєстрація з базової сторінки (назви методів уточніть у LoginPage)
  await loginPage.open();
  await loginPage.register(registrationData);

  // Assertion: перевірка вітання з власним ім'ям у header
  const welcomeLocator = page.locator('header').getByText(`Welcome, ${firstName} ${lastName}!`);
  await expect(welcomeLocator).toBeVisible();
});
