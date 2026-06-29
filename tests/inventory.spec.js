import { expect } from '@playwright/test';
import test from '../Basic/baseTest.js';
import { inventoryPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../Utils/actions.js';
import { productNames, sortOptions } from '../Helper/verifyHelper.js';

test.describe('Inventory', () => {
  test('TC05 - inventory page shows all six products @smoke', async ({ logIn: page, inventoryPage }) => {
    expect(await inventoryPage.productCount()).toBe(6);
  });

  // Data-driven: every expected product name is present on the page.
  test('TC06 - every expected product is listed @regression', async ({ logIn: page, verification }) => {
    for (const name of productNames) {
      await verification.verifyActions(inventoryPageLocators.itemNameByText(name), AssertionType.DISPLAYED);
    }
  });

  test('TC07 - sorting by Name (Z to A) reverses the order @regression', async ({ logIn: page, inventoryPage }) => {
    await inventoryPage.sortBy(sortOptions.nameZA);
    const names = await inventoryPage.getProductNames();
    const expected = [...names].sort().reverse();
    expect(names).toEqual(expected);
  });

  test('TC08 - sorting by Price (low to high) orders ascending @regression', async ({ logIn: page, inventoryPage }) => {
    await inventoryPage.sortBy(sortOptions.priceLowHigh);
    const prices = await inventoryPage.getProductPrices();
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
  });

  test('TC09 - opening a product shows its detail page @regression', async ({ logIn: page, inventoryPage, verification }) => {
    const target = productNames[0];
    await inventoryPage.openProduct(target);
    await verification.verifyActions(inventoryPageLocators.detailsName, AssertionType.DISPLAYED);
    await verification.verifyActions(inventoryPageLocators.detailsName, AssertionType.CONTAINTEXT, target);
  });
});
