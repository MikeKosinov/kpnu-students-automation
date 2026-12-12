import { test, expect } from '@testExtenter';
import { uiConst } from '@utils/constants/uiConst';
import { fakerDataGenerator } from '@utils/helpers/fakerGeneratedData';

test.describe('Authentication negative validation and catalog browsing (BDD)', () => {
  test.beforeEach(async ({ page, homePage }) => {
    await test.step('Given the user opens the Home page', async () => {
      await page.route(/googlesyndication\.com|doubleclick\.net|googleadservices\.com/, (route) => route.abort());
      await page.addLocatorHandler(page.getByRole('button', { name: 'Consent' }), async (consentButton) => {
        await consentButton.click();
      });
      await homePage.load();
      await homePage.waitUntilLoad();
    });
  });

  test('Negative login with invalid credentials and login form UI verification', async ({ page, homePage, loginPage }) => {
    const signupLoginLink = page.getByRole('banner').getByRole('link', { name: /Signup \/ Login/ });
    const loginEmailField = page.locator('[data-qa="login-email"]');
    const loginPasswordField = page.locator('[data-qa="login-password"]');
    const loginButton = page.locator('[data-qa="login-button"]');
    const invalidLoginMessage = page.locator('div.login-form p');
    const invalidUser = fakerDataGenerator.generateNewUserData();

    await test.step('And the "Signup / Login" navigation link in header is visible and enabled', async () => {
      await expect(signupLoginLink).toBeVisible();
      await expect(signupLoginLink).toBeEnabled();
    });

    await test.step('When the user clicks the "Signup / Login" menu item', async () => {
      await homePage.clickOnMenuItem(uiConst.navigationMenu.SignUpOrLogin);
    });

    await test.step('Then the browser navigates to "/login" and login form controls are ready', async () => {
      await loginPage.verifyPageURL('/login');
      await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
      await expect(loginEmailField).toBeVisible();
      await expect(loginEmailField).toBeEnabled();
      await expect(loginEmailField).toBeEmpty();
      await expect(loginPasswordField).toBeVisible();
      await expect(loginPasswordField).toBeEnabled();
      await expect(loginButton).toBeVisible();
      await expect(loginButton).toBeEnabled();
    });

    await test.step('When the user submits non-existent credentials', async () => {
      await loginPage.fillAndSubmitLoginForm({
        email: invalidUser.email,
        password: `Wrong_${invalidUser.password}`,
      });
    });

    await test.step('Then invalid credentials error is displayed and user stays unauthenticated on "/login"', async () => {
      await loginPage.verifyInvalidCredentialsMessage();
      await expect(invalidLoginMessage).toBeVisible();
      await expect(invalidLoginMessage).toHaveCSS('color', 'rgb(255, 0, 0)');
      await loginPage.verifyPageURL('/login');
      await expect(signupLoginLink).toBeVisible();
      await expect(page.getByRole('banner').getByRole('link', { name: /Logout/ })).toBeHidden();
    });
  });

  test('Catalog category filtering and adding a product to cart with modal confirmation', async ({
    page,
    homePage,
    navigarationComponent,
    caterogyProductsPage,
    productPage,
    addedToCardModal,
  }) => {
    await test.step('And featured and recommended items sections are displayed on Home page', async () => {
      await homePage.verifyFeaturedItemsDisplayed();
      await homePage.verifyRecommendedItemsDisplayed();
    });

    await test.step('When the user selects category "Men" -> "Tshirts"', async () => {
      await homePage.selectCategory(uiConst.filters.GeneralCategories.Men, uiConst.filters.MenCategories.Tshirts);
    });

    await test.step('Then the category products page displays 6 Men Tshirts items', async () => {
      await expect(page).toHaveURL(/\/category_products\/3/);
      await caterogyProductsPage.verifyCategoryTitle(uiConst.filters.GeneralCategories.Men, uiConst.filters.MenCategories.Tshirts);
      await caterogyProductsPage.verifyNumberOfProductsDisplayed(6);
      await caterogyProductsPage.verifyProductNameAndDespription('Rs. 400', 'Men Tshirt');
    });

    await test.step('When the user navigates to the Products page', async () => {
      await navigarationComponent.clickOnMenuItem(uiConst.navigationMenu.Products);
    });

    await test.step('Then "All Products" title and products list are visible', async () => {
      await productPage.verifyPageURL('/products');
      await productPage.verifyProductPageTitle();
      await productPage.verifyPorductsListIsDisplayed();
    });

    await test.step('When the user adds a product to the cart', async () => {
      await productPage.clickOnAddToCartButtonByIndex(1);
    });

    await test.step('Then the confirmation modal is visible with expected message', async () => {
      await addedToCardModal.veridyModalIsVisible();
      await addedToCardModal.verifyAddedToCartMessage();
    });

    await test.step('When the user clicks "Continue Shopping"', async () => {
      await addedToCardModal.clickOnContinueShoppingButton();
    });

    await test.step('Then the modal closes and user remains on the Products page', async () => {
      await expect(page.locator('#cartModal')).toBeHidden();
      await productPage.verifyPageURL('/products');
    });
  });
});
