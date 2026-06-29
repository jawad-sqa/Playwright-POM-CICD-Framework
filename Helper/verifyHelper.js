// Helper/verifyHelper.js
//
// Static test data used across specs. Keeping data out of the test bodies makes
// data-driven tests (loops over a dataset) clean and easy to extend.

/** The six products SauceDemo always shows on the inventory page. */
export const productNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

/** Sort options available in the inventory sort dropdown (visible labels). */
export const sortOptions = {
  nameAZ: 'Name (A to Z)',
  nameZA: 'Name (Z to A)',
  priceLowHigh: 'Price (low to high)',
  priceHighLow: 'Price (high to low)',
};

/** A valid set of checkout details. */
export const checkoutInfo = {
  firstName: 'Jane',
  lastName: 'Doe',
  postalCode: '75201',
};
