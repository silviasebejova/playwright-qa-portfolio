# Playwright QA Portfolio

Test automation portfolio by **Silvia Gladičová**, QA Engineer and ISTQB® Certified Tester (CTFL).

This project shows how I structure automated tests in **Playwright** with **TypeScript**: end-to-end UI tests built on the Page Object Model and REST API tests, running automatically in CI on every push.

All tests run against public demo applications made for practising test automation:

- **UI:** [Sauce Demo](https://www.saucedemo.com), a sample web shop
- **API:** [Restful Booker](https://restful-booker.herokuapp.com), a sample hotel booking API

## What is covered

| Area | Tests |
|------|-------|
| Login | successful login, locked out user, wrong credentials, required field validation (data-driven) |
| Product list | product count, sorting by price and name, adding and removing products from the cart |
| Checkout | full purchase end to end, subtotal calculation check, required field validation |
| Booking API | health check, list of bookings, authentication, full CRUD lifecycle, authorization (403 without token) |

## Techniques used

- **Page Object Model** in `pages/` keeps selectors and actions in one place, so tests stay readable
- **Custom fixtures** in `tests/ui/fixtures.ts`, including a ready logged-in session
- **Stable `data-test` selectors** set as the test id attribute in the config
- **Data-driven tests** for negative scenarios
- **API testing** with Playwright's `request` context: status codes, response bodies, auth tokens
- **CI with GitHub Actions**: type check, test run, HTML report saved as an artifact
- **Debugging support**: trace on retry, screenshot and video on failure

## Project structure

```
pages/            Page objects (Login, Inventory, Cart, Checkout)
test-data/        Test users and customer data
tests/ui/         End-to-end UI tests and fixtures
tests/api/        REST API tests
.github/workflows CI pipeline
```

## Running the tests locally

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npx playwright install chromium

npm test            # all tests
npm run test:ui     # UI tests only
npm run test:api    # API tests only
npm run test:headed # UI tests with a visible browser
npm run report      # open the HTML report
```

## Contact

- LinkedIn: https://www.linkedin.com/in/silvia-gladi%C4%8Dov%C3%A1-121077b8/
