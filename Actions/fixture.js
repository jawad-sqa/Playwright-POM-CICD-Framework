import { test as base } from '@playwright/test';
import ActionsHelper from './actionHelper.js';
import VerifyActions from './verifyActions.js';
import WebActions from '../Utils/WebActions.js';
import Screenshot from '../Utils/Screenshot.js';
import { AppConfig } from '../config.js';

/**
 * Extend Playwright's base `test` with the framework's shared helpers so every
 * test can request them by name (dependency injection):
 *
 *   test('...', async ({ actionHelper, verification, webAction }) => { ... })
 */
const test = base.extend({
  /** Action dispatcher — performs clicks, typing, selects, etc. */
  actionHelper: async ({ page }, use) => {
    await use(new ActionsHelper(page));
  },

  /** Assertion dispatcher — visibility, text, counts, attributes, etc. */
  verification: async ({ page }, use) => {
    await use(new VerifyActions(page));
  },

  /** Low-level web helper for the occasional direct call. */
  webAction: async ({ page }, use) => {
    await use(new WebActions(page));
  },
});

/** Navigate to the application's base URL before every test. */
test.beforeEach(async ({ webAction }) => {
  await webAction.navigateToURL(AppConfig.BaseURL);
});

/** Capture a screenshot of every open page after each test, tagged with status. */
test.afterEach(async ({ context }, testInfo) => {
  for (const page of context.pages()) {
    await Screenshot.takeScreenshot(
      page,
      `${testInfo.title} ${context.pages().indexOf(page)}`,
      testInfo.status,
      AppConfig.EnvName,
    );
  }
});

export default test;
