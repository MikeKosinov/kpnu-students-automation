import { test } from '@testExtenter';
import { uiConst } from '@utils/constants/uiConst';

test.describe(`Cart Functionality (BDD Scenario)`, async () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.load();
    });

    test('Verify adding a product to cart and checking modal details', async ({
        homePage,
        loginPage,
        headerComponent,
        navigarationComponent,
        productPage,
        addedToCardModal
    }) => {
        await homePage.clickOnMenuItem(uiConst.navigationMenu.SignUpOrLogin);
        const loginData = { email: 'test151@example.ocm', password: 'Test_12345' };
        await loginPage.fillAndSubmitLoginForm(loginData);
        await headerComponent.verifyLoggedInMessage('Logged in as John joe');
        await navigarationComponent.clickOnMenuItem(uiConst.navigationMenu.Products);
        await productPage.verifyProductPageTitle();
        await productPage.clickOnAddToCartButtonByIndex(1);
        await addedToCardModal.veridyModalIsVisible();
        await addedToCardModal.verifyAddedToCartMessage();
        await addedToCardModal.verifyProductNameInModal('Men Tshirt');
        await addedToCardModal.verifyProductPriceInModal('Rs. 400');
        await addedToCardModal.verifyViewCartButtonIsVisible();
    });
});