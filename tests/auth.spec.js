const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://thinking-tester-contact-list.herokuapp.com';
const PASSWORD = 'Test@12345'; // the app requires at least 7 characters

// Locators on the login page
const sel = {
  email: '#email',
  password: '#password',
  submit: '#submit',
  error: '#error',
  logout: '#logout',
};

// The app has no shared demo user, so a fresh one is registered through its REST API.
let user; // { email, password }
let token; // used only for clean-up

test.use({ baseURL: BASE_URL });
test.setTimeout(60_000); // Heroku apps can be slow to wake up

test.beforeAll(async ({ playwright }, testInfo) => {
  const api = await playwright.request.newContext({ baseURL: BASE_URL });
  user = {
    email: `auth.w${testInfo.workerIndex}.${Date.now()}@example.com`,
    password: PASSWORD,
  };
  const res = await api.post('/users', {
    data: { firstName: 'Auth', lastName: 'Tester', email: user.email, password: user.password },
  });
  expect(res.status(), 'test user should be created').toBe(201);
  token = (await res.json()).token;
  await api.dispose();
});

test.afterAll(async ({ playwright }) => {
  if (!token) return;
  const api = await playwright.request.newContext({ baseURL: BASE_URL });
  await api.delete('/users/me', { headers: { Authorization: `Bearer ${token}` } });
  await api.dispose();
});

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator(sel.submit)).toBeVisible({ timeout: 30_000 });
});

// ---- helpers ----
async function login(page, email, password) {
  await page.locator(sel.email).fill(email);
  await page.locator(sel.password).fill(password);
  await page.locator(sel.submit).click();
}

// A rejected login keeps the user on the login page and never opens the contact list.
async function expectLoginRejected(page, { message } = {}) {
  await expect(page.locator(sel.error)).toBeVisible();
  if (message) await expect(page.locator(sel.error)).toContainText(message);
  await expect(page).not.toHaveURL(/contactList/);
  await expect(page.locator(sel.logout)).toHaveCount(0);
}

const INVALID_CREDENTIALS = /incorrect username or password/i;

test.describe('Authentication - Login', () => {
  test('TC_AUTH_01 - valid email and valid password', async ({ page }) => {
    await login(page, user.email, user.password);

    await expect(page).toHaveURL(/\/contactList$/);
    await expect(page.getByRole('heading', { name: 'Contact List' })).toBeVisible();
    await expect(page.locator(sel.logout)).toBeVisible();
  });

  test('TC_AUTH_02 - valid email and invalid password', async ({ page }) => {
    await login(page, user.email, 'WrongPass123');
    await expectLoginRejected(page, { message: INVALID_CREDENTIALS });
  });

  test('TC_AUTH_03 - valid email and empty password', async ({ page }) => {
    await login(page, user.email, '');
    await expectLoginRejected(page);
  });

  test('TC_AUTH_04 - invalid (unregistered) email and valid password', async ({ page }) => {
    await login(page, 'not.registered.user@example.com', user.password);
    await expectLoginRejected(page, { message: INVALID_CREDENTIALS });
  });

  test('TC_AUTH_05 - empty email and valid password', async ({ page }) => {
    await login(page, '', user.password);
    await expectLoginRejected(page);
  });

  test('TC_AUTH_06 - empty email and empty password', async ({ page }) => {
    await login(page, '', '');
    await expectLoginRejected(page);
  });

  test('TC_AUTH_07 - username-style value instead of email, valid password', async ({ page }) => {
    // The app logs in by email, so a plain username must not be accepted.
    await login(page, 'authtester', user.password);
    await expectLoginRejected(page);
  });
});