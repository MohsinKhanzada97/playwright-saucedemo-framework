# Playwright Sauce Demo Framework

A test automation framework built with **Playwright (JavaScript)** and the **Page Object Model (POM)**, run against the public practice site [Sauce Demo](https://www.saucedemo.com).

> Built with Claude's help. I reviewed and ran every test myself.

## What it covers
| Area | Examples |
|---|---|
| Login | valid login, locked-out user, invalid credentials, empty fields, logout |
| Inventory | product count, sorting by price and name |
| Cart | add, remove, badge count, cart contents |
| Checkout | full order, required-field validation |

Tests tagged `@smoke` are the quick critical-path checks.

## Project structure
```
pages/        Page Objects (one class per page: locators + actions)
fixtures/     Custom fixtures (page objects and a logged-in state for every test)
test-data/    Users and checkout data kept out of the tests
tests/        Test specs (login, inventory, cart, checkout)
.github/      GitHub Actions workflow (runs tests on every push)
playwright.config.js   Browsers, retries, reports, screenshots/video on failure
```

## Setup
```bash
npm install
npx playwright install
cp .env.example .env     # optional; defaults to https://www.saucedemo.com
```

## Run
```bash
npm test                 # all tests, headless
npm run test:headed      # watch the browser
npm run test:smoke       # only @smoke tests
npm run report           # open the HTML report
```

## Design choices
- **Page Object Model:** locators live in one place, so a UI change means one fix, not many.
- **Fixtures:** each test receives page objects and a ready-logged-in session, so tests stay short.
- **Stable locators:** `data-test` attributes instead of fragile CSS paths.
- **Evidence on failure:** screenshot, video and trace are saved automatically.
- **CI:** GitHub Actions runs the suite on every push and uploads the HTML report.

## Note
Sauce Demo's credentials are public demo accounts published on the site. No real secrets are used, and `.env` is git-ignored.
