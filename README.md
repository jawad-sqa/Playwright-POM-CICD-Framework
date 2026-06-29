# Playwright Web Automation Framework — POM · CI/CD (GitHub Actions & Azure DevOps)

A clean, layered end-to-end test automation framework built with **[Playwright](https://playwright.dev/)** and **JavaScript**, following the **Page Object Model (POM)**. It ships with tagged test suites, custom fixtures, a custom reporter, and ready-to-run **CI/CD** for both **GitHub Actions** and **Azure DevOps**.

To make the project **runnable by anyone**, the tests target the public demo store **[saucedemo.com](https://www.saucedemo.com/)** using its public credentials — clone it and the suite runs out of the box, no secrets required.

---

## ✨ Highlights

- **Page Object Model** — selectors and page behaviour are isolated from tests.
- **Custom fixtures** — helpers and page objects are dependency-injected into every test; a `logIn` fixture starts tests already authenticated.
- **Action / assertion dispatchers** — a single, consistent vocabulary (`actionMethod` / `verifyActions`) for all UI interactions and checks.
- **Built-in stability** — centralised waits and nested-iframe handling in one place.
- **Tagged suites** — run `@smoke` or `@regression` subsets, or everything.
- **Reporting** — Playwright HTML report, JUnit XML (for ADO), screenshots, and a compact custom console summary.
- **CI/CD** — GitHub Actions + Azure DevOps pipelines, including a scheduled run.

---

## 🧱 Architecture

The framework is layered like an onion. A test reads as plain English; each layer below translates it into lower-level browser commands.

```
 tests/*.spec.js          ← WHAT to test (readable scenarios)
        │
 Basic/baseTest.js        ← fixtures: page objects + logIn injected per test
        │
 Actions/                 ← dispatchers
   ├─ actionHelper.js     ← actionMethod(CLICK, locator, data)  → routes actions
   └─ verifyActions.js    ← verifyActions(locator, assertion)   → routes assertions
        │
 Utils/WebActions.js      ← the engine: real Playwright calls + waits + iframes
        │
 pom/                     ← Page Object Model
   ├─ pageObjects.js      ← LoginPage / InventoryPage / CartPage / CheckoutPage
   └─ locatorObjects.js   ← every selector, grouped by page
```

**Data flow in one line:** a test calls a page-object method → which calls the action dispatcher → which calls `WebActions` → which uses a locator from the POM to run the real Playwright command, with the reporter recording results.

---

## 📁 Project structure

```
.
├── Actions/
│   ├── actionHelper.js      # action dispatcher (click, type, select, upload, ...)
│   ├── verifyActions.js     # assertion dispatcher (displayed, contains text, count, ...)
│   └── fixture.js           # base fixtures (actionHelper/verification/webAction) + hooks
├── Basic/
│   └── baseTest.js          # extends fixtures with page objects + `logIn`
├── Helper/
│   └── verifyHelper.js       # static test data (product names, sort options, ...)
├── Utils/
│   ├── actions.js           # ActionTypes & AssertionType enums
│   ├── WebActions.js        # low-level Playwright wrapper (the engine)
│   ├── Screenshot.js        # timestamped screenshot helper
│   ├── yourReporter.js      # custom console summary reporter
│   └── clearDirectory.mjs   # clears artifacts before a run
├── pom/
│   ├── locatorObjects.js    # selectors grouped by page
│   └── pageObjects.js       # page object classes
├── tests/
│   ├── login.spec.js        # TC01–TC04
│   ├── inventory.spec.js    # TC05–TC09
│   ├── cart.spec.js         # TC10–TC13
│   └── checkout.spec.js     # TC14–TC15
├── .github/workflows/playwright.yml   # GitHub Actions CI
├── azure-pipelines.yml                # Azure DevOps CI
├── config.js                          # env-aware app config + test users
└── playwright.config.js               # Playwright configuration
```

---

## 🚀 Getting started

**Prerequisites:** Node.js 18+.

```bash
# 1. Install dependencies
npm install

# 2. Install the Playwright browser
npx playwright install chromium

# 3. Run the whole suite
npm test
```

### Available scripts

| Command | What it does |
| --- | --- |
| `npm test` | Run the full suite (Chromium) |
| `npm run test:headed` | Run the full suite with a visible browser |
| `npm run smoke` | Run only `@smoke`-tagged tests |
| `npm run regression` | Run only `@regression`-tagged tests |
| `npm run report` | Open the last HTML report |
| `npm run clear` | Clear screenshots / test-results |

> Tip: to run against a locally installed Google Chrome instead of the bundled Chromium, set `PW_CHANNEL=chrome`.

---

## 🧪 What the tests cover

15 scenarios chosen to demonstrate a **range of techniques**, not just volume:

| ID | Scenario | Technique shown |
| --- | --- | --- |
| TC01 | Valid login | Happy-path auth via fixture |
| TC02 | Invalid credentials | Negative test + error assertion |
| TC03 | Locked-out user | Data-from-config negative test |
| TC04 | Logout | Multi-step navigation |
| TC05 | Inventory shows 6 products | Count assertion |
| TC06 | Every product is listed | **Data-driven** loop over a dataset |
| TC07 | Sort Name Z→A | Dropdown + ordering assertion |
| TC08 | Sort Price low→high | Dropdown + numeric ordering |
| TC09 | Product detail page | Navigation + text assertion |
| TC10 | Add one item | Cart badge state |
| TC11 | Add multiple items | **Data-driven** add + count |
| TC12 | Remove item | State transition |
| TC13 | Cart persistence | Cross-page state |
| TC14 | Full checkout | Multi-page form flow |
| TC15 | Checkout missing field | Negative form validation |

---

## ⚙️ Configuration

`config.js` is **environment-aware**. Set `EnvName` (`qa` / `prod`) to switch the base URL and credentials; values can also be overridden via environment variables (`APP_USERNAME`, `APP_PASSWORD`).

`playwright.config.js` adapts to CI automatically: on CI it retries once, limits workers, runs headless, and emits the custom summary + JUnit + HTML reports; locally it runs headed-friendly with the HTML report.

---

## 🔄 CI/CD

- **GitHub Actions** (`.github/workflows/playwright.yml`) — runs on push / PR to `main`/`develop`, supports manual `workflow_dispatch` with a suite selector, and uploads the HTML report as an artifact.
- **Azure DevOps** (`azure-pipelines.yml`) — parameterised (environment + suite), runs on a schedule (Mon & Thu), and publishes JUnit results + the HTML report.

---

## 🛠️ Extending the framework

1. **New page?** Add its selectors to `pom/locatorObjects.js` and a class to `pom/pageObjects.js`.
2. **New page object?** Expose it as a fixture in `Basic/baseTest.js`.
3. **New action / assertion?** Add an enum value in `Utils/actions.js` and a case in the relevant dispatcher.
4. **New test?** Create a `*.spec.js` under `tests/`, import `../Basic/baseTest.js`, and tag it `@smoke` / `@regression`.
