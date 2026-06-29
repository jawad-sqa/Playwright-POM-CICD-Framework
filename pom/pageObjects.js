import { ActionTypes } from '../Utils/actions.js';
import {
  loginPageLocators,
  inventoryPageLocators,
  cartPageLocators,
  checkoutPageLocators,
} from './locatorObjects.js';

/**
 * Convert a product display name into the slug SauceDemo uses inside its
 * `data-test` attributes, e.g. "Sauce Labs Backpack" -> "sauce-labs-backpack".
 */
const toSlug = (name) => name.toLowerCase().replace(/\s+/g, '-');

/**
 * LoginPage — interactions with the SauceDemo login screen.
 *
 * Page objects receive the Playwright `page` plus the framework's
 * `actionHelper` (the action dispatcher). Actions go through actionHelper so
 * every click/type is logged and handled consistently; read-only queries use
 * `page` directly.
 */
export class LoginPage {
  constructor(page, actionHelper) {
    this.page = page;
    this.actionHelper = actionHelper;
  }

  async login(username, password) {
    await this.actionHelper.actionMethod(ActionTypes.SETTEXT, loginPageLocators.usernameField, username);
    await this.actionHelper.actionMethod(ActionTypes.SETTEXT, loginPageLocators.passwordField, password);
    await this.actionHelper.actionMethod(ActionTypes.CLICK, loginPageLocators.loginButton);
  }

  /** Returns the trimmed error-banner text (used by negative tests). */
  async getErrorMessage() {
    return (await this.page.locator(loginPageLocators.errorMessage).textContent())?.trim();
  }
}

/**
 * InventoryPage — the product listing shown after a successful login.
 */
export class InventoryPage {
  constructor(page, actionHelper) {
    this.page = page;
    this.actionHelper = actionHelper;
  }

  /** Number of product cards currently displayed. */
  async productCount() {
    return this.page.locator(inventoryPageLocators.inventoryItem).count();
  }

  /** All product names, in the order they appear on the page. */
  async getProductNames() {
    return this.page.locator(inventoryPageLocators.itemName).allTextContents();
  }

  /** All product prices as numbers, in display order. */
  async getProductPrices() {
    const raw = await this.page.locator(inventoryPageLocators.itemPrice).allTextContents();
    return raw.map((p) => parseFloat(p.replace('$', '')));
  }

  /** Select a sort option by its visible label, e.g. "Name (Z to A)". */
  async sortBy(label) {
    await this.actionHelper.actionMethod(ActionTypes.SETDROPDOWN, inventoryPageLocators.sortDropdown, label);
  }

  async addItemToCart(productName) {
    const slug = toSlug(productName);
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.addToCartButtonByName(slug));
  }

  async removeItemFromCart(productName) {
    const slug = toSlug(productName);
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.removeButtonByName(slug));
  }

  /** Cart badge count as a number (0 when the badge is absent). */
  async cartCount() {
    const badge = this.page.locator(inventoryPageLocators.cartBadge);
    if ((await badge.count()) === 0) return 0;
    return parseInt((await badge.textContent()).trim(), 10);
  }

  async openCart() {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.cartLink);
  }

  async openProduct(productName) {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.itemNameByText(productName));
  }

  async logout() {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.menuButton);
    await this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.logoutLink);
  }
}

/**
 * CartPage — the shopping-cart review screen.
 */
export class CartPage {
  constructor(page, actionHelper) {
    this.page = page;
    this.actionHelper = actionHelper;
  }

  async itemCount() {
    return this.page.locator(cartPageLocators.cartItem).count();
  }

  async getItemNames() {
    return this.page.locator(cartPageLocators.cartItemName).allTextContents();
  }

  async checkout() {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, cartPageLocators.checkoutButton);
  }
}

/**
 * CheckoutPage — the two-step checkout (your information -> overview -> finish).
 */
export class CheckoutPage {
  constructor(page, actionHelper) {
    this.page = page;
    this.actionHelper = actionHelper;
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.firstNameField, firstName);
    await this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.lastNameField, lastName);
    await this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.postalCodeField, postalCode);
  }

  async continue() {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, checkoutPageLocators.continueButton);
  }

  async finish() {
    await this.actionHelper.actionMethod(ActionTypes.CLICK, checkoutPageLocators.finishButton);
  }

  async getErrorMessage() {
    return (await this.page.locator(checkoutPageLocators.errorMessage).textContent())?.trim();
  }
}
