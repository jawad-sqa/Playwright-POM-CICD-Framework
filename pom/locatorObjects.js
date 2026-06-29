/**
 * Locator objects, grouped by page.
 *
 * Keeping every selector in one place is the heart of the Page Object Model:
 * when the application's markup changes, you update the selector HERE once
 * instead of hunting through dozens of test files.
 *
 * SauceDemo exposes stable `data-test` attributes, which we prefer over
 * brittle CSS/XPath wherever possible.
 */

export const loginPageLocators = {
  usernameField: "[data-test='username']",
  passwordField: "[data-test='password']",
  loginButton: "[data-test='login-button']",
  errorMessage: "[data-test='error']",
};

export const inventoryPageLocators = {
  appLogo: ".app_logo",
  inventoryContainer: "[data-test='inventory-container']",
  inventoryItem: ".inventory_item",
  itemName: ".inventory_item_name",
  itemPrice: ".inventory_item_price",
  sortDropdown: "[data-test='product-sort-container']",
  cartBadge: ".shopping_cart_badge",
  cartLink: ".shopping_cart_link",
  detailsName: ".inventory_details_name",
  menuButton: "#react-burger-menu-btn",
  logoutLink: "#logout_sidebar_link",
  // Built dynamically by InventoryPage using the product slug:
  //   add button   -> [data-test='add-to-cart-<slug>']
  //   remove button-> [data-test='remove-<slug>']
  addToCartButtonByName: (slug) => `[data-test='add-to-cart-${slug}']`,
  removeButtonByName: (slug) => `[data-test='remove-${slug}']`,
  itemNameByText: (name) =>
    `//div[contains(@class,'inventory_item_name')][normalize-space()="${name}"]`,
};

export const cartPageLocators = {
  cartItem: ".cart_item",
  cartItemName: ".inventory_item_name",
  checkoutButton: "[data-test='checkout']",
  continueShoppingButton: "[data-test='continue-shopping']",
  removeButtonByName: (slug) => `[data-test='remove-${slug}']`,
};

export const checkoutPageLocators = {
  firstNameField: "[data-test='firstName']",
  lastNameField: "[data-test='lastName']",
  postalCodeField: "[data-test='postalCode']",
  continueButton: "[data-test='continue']",
  finishButton: "[data-test='finish']",
  cancelButton: "[data-test='cancel']",
  errorMessage: "[data-test='error']",
  summaryTotalLabel: ".summary_total_label",
  completeHeader: "[data-test='complete-header']",
};
