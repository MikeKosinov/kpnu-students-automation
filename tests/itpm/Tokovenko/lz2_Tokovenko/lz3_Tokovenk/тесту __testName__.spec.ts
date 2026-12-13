import { test, expect } from '@playwright/test';
// Підставте актуальні шляхи імпорту з вашого проєкту:
// import { LoginPage } from '...';
// import { fakerDataGenerator } from '...';

test.describe('Feature: Реєстрація нового користувача в додатку', () => {
  test('Scenario: Реєстрація з базової сторінки з перевіркою власного імені у header', async ({ page }) => {
    const loginPage = new LoginPage(page);

    const firstName = 'YOUR_NAME';
    const lastName = 'YOUR_SURNAME';

    // Given: підготовлено тестові дані з власним ім'ям і прізвищем
    const registrationData = fakerDataGenerator.generateNewUserData();
    registrationData.firstname = firstName;
    registrationData.lastname = lastName;

    // When: з базової сторінки виконується реєстрація у додатку
    await test.step('When: перейти з базової сторінки та виконати реєстрацію', async () => {
      await loginPage.open();
      await loginPage.register(registrationData);
    });

    // Then: у верхній лівій секції сторінки (header) відображається власне ім'я
    await test.step('Then: перевірити наявність власного імені у секції header', async () => {
      const header = page.locator('header').first();
      await expect(header).toBeVisible();
      await expect(header).getByText(`Welcome, ${firstName} ${lastName}!`).toBeVisible();
    });
  });
});
