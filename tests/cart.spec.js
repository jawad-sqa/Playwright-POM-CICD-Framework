import { expect } from '@playwright/test';
import test from '../Basic/baseTest.js';
import { productNames } from '../Helper/verifyHelper.js';

test.describe('Cart', () => {
  test('TC10 - adding one item updates the cart badge @smoke', async ({ logIn: page, inventoryPage }) => {
    await inventoryPage.addItemToCart(productNames[0]);
    expect(await inventoryPage.cartCount()).toBe(1);
  });

  // Data-driven: add several items and assert the running badge count.
  test('TC11 - adding multiple items counts them all @regression', async ({ logIn: page, inventoryPage }) => {
    const toAdd = productNames.slice(0, 3);
    for (const name of toAdd) {
      await inventoryPage.addItemToCart(name);
    }
    expect(await inventoryPage.cartCount()).toBe(toAdd.length);
  });

  test('TC12 - removing an item clears the badge @regression', async ({ logIn: page, inventoryPage }) => {
    await inventoryPage.addItemToCart(productNames[0]);
    expect(await inventoryPage.cartCount()).toBe(1);
    await inventoryPage.removeItemFromCart(productNames[0]);
    expect(await inventoryPage.cartCount()).toBe(0);
  });

  test('TC13 - added items persist on the cart page @regression', async ({ logIn: page, inventoryPage, cartPage }) => {
    const toAdd = productNames.slice(0, 2);
    for (const name of toAdd) {
      await inventoryPage.addItemToCart(name);
    }
    await inventoryPage.openCart();
    expect(await cartPage.itemCount()).toBe(toAdd.length);
    expect(await cartPage.getItemNames()).toEqual(expect.arrayContaining(toAdd));
  });
});
