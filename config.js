/**
 * Central application configuration.
 *
 * The framework is environment-aware: set the `EnvName` environment variable
 * (e.g. `qa`, `prod`) and the getters below return the matching values.
 * Credentials here are the PUBLIC demo credentials for https://www.saucedemo.com,
 * so the repo is runnable by anyone who clones it — no secrets required.
 */
export const AppConfig = {
  EnvName: process.env.EnvName || 'qa',

  /** Base URL of the application under test, per environment. */
  get BaseURL() {
    switch (this.EnvName.toLowerCase()) {
      case 'qa':
        return 'https://www.saucedemo.com/';
      case 'prod':
        return 'https://www.saucedemo.com/';
      default:
        return 'https://www.saucedemo.com/';
    }
  },

  /** Default login user, per environment. */
  get UserName() {
    return process.env.APP_USERNAME || 'standard_user';
  },

  /** Default login password, per environment. */
  get Password() {
    return process.env.APP_PASSWORD || 'secret_sauce';
  },
};

/**
 * Named test users available on the demo site. Useful for negative/behavioural
 * tests (locked-out user, problem user, etc.).
 */
export const TestUsers = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  invalid: { username: 'no_such_user', password: 'wrong_password' },
};
