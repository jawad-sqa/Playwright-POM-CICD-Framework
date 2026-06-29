import { expect } from '@playwright/test';
import test from '../Basic/baseTest.js';
import { inventoryPageLocators, loginPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../Utils/actions.js';
import { TestUsers } from '../config.js';

test.describe('Login', () => {
  // beforeEach (in fixture.js) already lands us on the login page.

  test('TC01 - valid credentials log the user in @smoke', async ({ loginPage, verification }) => {
    await loginPage.login(TestUsers.standard.username, TestUsers.standard.password);
    await verification.verifyActions(inventoryPageLocators.inventoryContainer, AssertionType.DISPLAYED);
  });

  test('TC02 - invalid credentials show an error @regression', async ({ loginPage }) => {
    await loginPage.login(TestUsers.invalid.username, TestUsers.invalid.password);
    expect(await loginPage.getErrorMessage()).toContain('Username and password do not match');
  });

  test('TC03 - locked-out user is blocked @regression', async ({ loginPage }) => {
    await loginPage.login(TestUsers.lockedOut.username, TestUsers.lockedOut.password);
    expect(await loginPage.getErrorMessage()).toContain('Sorry, this user has been locked out');
  });

  test('TC04 - logout returns to the login screen @smoke', async ({ logIn: page, inventoryPage, verification }) => {
    await inventoryPage.logout();
    await verification.verifyActions(loginPageLocators.loginButton, AssertionType.DISPLAYED);
  });
});
