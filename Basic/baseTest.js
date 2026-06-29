// Basic/baseTest.js
//
// Extends the shared fixture with:
//   * page-object fixtures (loginPage, inventoryPage, cartPage, checkoutPage)
//   * a `logIn` fixture that performs a full login and yields a logged-in page
//
// Import THIS file in test specs (not Playwright's `test` directly) so all the
// helpers and page objects are available via destructuring.

import baseFromFixture from '../Actions/fixture.js';
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from '../pom/pageObjects.js';
import { AppConfig } from '../config.js';

const test = baseFromFixture.extend({
  loginPage: async ({ page, actionHelper }, use) => {
    await use(new LoginPage(page, actionHelper));
  },

  inventoryPage: async ({ page, actionHelper }, use) => {
    await use(new InventoryPage(page, actionHelper));
  },

  cartPage: async ({ page, actionHelper }, use) => {
    await use(new CartPage(page, actionHelper));
  },

  checkoutPage: async ({ page, actionHelper }, use) => {
    await use(new CheckoutPage(page, actionHelper));
  },

  /**
   * logIn fixture — navigates to the app and logs in with the configured
   * default credentials, then yields the logged-in `page`. Request it as
   * `{ logIn: page }` to start a test already authenticated.
   */
  logIn: async ({ page, loginPage }, use) => {
    await page.goto(AppConfig.BaseURL);
    await loginPage.login(AppConfig.UserName, AppConfig.Password);
    await use(page);
  },
});

export default test;
