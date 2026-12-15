# Ecommerce QA Automation

Playwright end-to-end tests for the Thinking Tester Contact List demo application.

## Prerequisites

- Node.js
- npm

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npx playwright test
```

Run only the login tests in Firefox:

```bash
npx playwright test tests/login.spec.js --project=firefox
```

The login tests create a unique temporary user through the app API and delete it
after the worker finishes. The test-user profile and login scenarios are stored
in `data/login-data.json`. Its password is only for disposable test accounts;
do not put real account credentials or secrets in this file.

View the HTML report:

```bash
npx playwright show-report
```
