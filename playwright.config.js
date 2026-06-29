// @ts-check
const { devices } = require('@playwright/test');
import { AppConfig } from './config.js';

/**
 * @see https://playwright.dev/docs/test-configuration
 * @type {import('@playwright/test').PlaywrightTestConfig}
 */
const config = {
  testDir: './tests',

  /* Maximum time one test can run for. */
  timeout: 60 * 1000,
  expect: {
    /* Maximum time expect() should wait for a condition to be met. */
    timeout: 10 * 1000,
  },

  /* Fail the CI build if test.only is left in the source. */
  forbidOnly: !!process.env.CI,
  /* Retry failed tests once on CI to absorb transient flakiness. */
  retries: process.env.CI ? 1 : 0,
  /* Limit workers on CI for stable, comparable runs. */
  workers: process.env.CI ? 2 : undefined,

  /* On CI: custom summary + JUnit (for ADO) + HTML. Locally: HTML report. */
  reporter: process.env.CI
    ? [
        ['./Utils/yourReporter.js'],
        ['junit', { outputFile: 'results.xml' }],
        ['html', { open: 'never' }],
      ]
    : [['html', { open: 'never' }], ['list']],

  /* Shared settings for all projects. */
  use: {
    baseURL: AppConfig.BaseURL,
    /* Capture trace, screenshot and video only when something goes wrong. */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: !!process.env.CI,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1530, height: 800 },
        // Defaults to Playwright's bundled Chromium. Set PW_CHANNEL=chrome to
        // run against a locally installed Google Chrome instead.
        channel: process.env.PW_CHANNEL || undefined,
      },
    },

    // Uncomment to also run against Firefox / WebKit.
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
};

module.exports = config;
