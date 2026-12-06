# Playwright Toolshop

![Playwright Tests](https://github.com/Jose-silvaa/playwright-toolshop/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation for the [Toolshop](https://practicesoftwaretesting.com) demo e-commerce, built with **Playwright** and **TypeScript** using the **Page Object Model** and **GitHub Actions** CI.

## Tech stack

- [Playwright](https://playwright.dev) – browser automation and test runner
- TypeScript
- Node.js
- GitHub Actions – continuous integration

## Project structure

```
├── .github/workflows/
│   └── playwright.yml      # CI pipeline (runs on push and pull requests)
├── pages/                  # Page Objects: locators and actions for each screen
│   └── SearchPage.ts
├── tests/                  # Test specs, one file per feature
│   └── product-search.spec.ts
├── playwright.config.js    # Playwright configuration (base URL, browsers, reporter)
└── package.json
```

`playwright-report/` and `test-results/` are generated when the tests run and are not committed.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- [Git](https://git-scm.com)

### Installation

```bash
git clone https://github.com/Jose-silvaa/playwright-toolshop.git
cd playwright-toolshop
npm install
npx playwright install
```

## Running the tests

| Command | What it does |
|---|---|
| `npx playwright test` | Runs all tests in all browsers |
| `npx playwright test --project=chromium` | Runs all tests in Chromium only |
| `npx playwright test tests/product-search.spec.ts` | Runs a single test file |
| `npx playwright test --ui` | Opens UI Mode to run and watch tests step by step |
| `npx playwright test --headed` | Runs tests with the browser visible |
| `npx playwright test --debug` | Runs tests in debug mode |
| `npx playwright show-report` | Opens the HTML report of the last run |

## Test coverage

| Feature | Status |
|---|---|
| Product search | In progress |
| Product filters and sorting | Planned |
| Login and registration | Planned |
| Cart | Planned |
| Checkout and payment methods | Planned |
| Customer account | Planned |

Scenarios are prioritized by business impact: smoke tests first, then the purchase flow, then product discovery, account features and secondary features.

## Continuous integration

Every push and pull request to `main` triggers the GitHub Actions workflow, which installs the dependencies and browsers, runs the full test suite and uploads the HTML report as a build artifact (kept for 30 days). Open the **Actions** tab of the repository to see the results.

## Conventions

- One Page Object class per screen, with the `Page` suffix (`SearchPage`)
- Test titles describe the expected behavior (`should display products when searching by a valid name`)
- Prefer `data-test` attributes and role-based locators
- Never use fixed waits (`waitForTimeout`); rely on Playwright's auto-waiting assertions
