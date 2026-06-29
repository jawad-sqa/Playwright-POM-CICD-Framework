import { expect } from '@playwright/test';
import test from '../Basic/baseTest.js';
import { checkoutPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../Utils/actions.js';
import { productNames, checkoutInfo } from '../Helper/verifyHelper.js';

test.describe('Checkout', () => {
  test('TC14 - a full checkout completes successfully @smoke', async ({ logIn: page, inventoryPage, cartPage, checkoutPage, verification }) => {
    await inventoryPage.addItemToCart(productNames[0]);
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    await checkoutPage.continue();
    await checkoutPage.finish();

    await verification.verifyActions(checkoutPageLocators.completeHeader, AssertionType.DISPLAYED);
    await verification.verifyActions(checkoutPageLocators.completeHeader, AssertionType.CONTAINTEXT, 'Thank you for your order');
  });

  test('TC15 - checkout without a first name is rejected @regression', async ({ logIn: page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addItemToCart(productNames[0]);
    await inventoryPage.openCart();
    await cartPage.checkout();

    // Leave first name blank.
    await checkoutPage.fillInformation('', checkoutInfo.lastName, checkoutInfo.postalCode);
    await checkoutPage.continue();

    expect(await checkoutPage.getErrorMessage()).toContain('First Name is required');
  });
});
