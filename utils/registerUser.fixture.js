const { test: base, expect } = require('@playwright/test');
const { testUser } = require('../data/login-data.json');

const BASE_URL = 'https://thinking-tester-contact-list.herokuapp.com';

const test = base.extend({
  registeredUser: [async ({ playwright }, use, workerInfo) => {
    const api = await playwright.request.newContext({ baseURL: BASE_URL });
    const registeredUser = {
      ...testUser,
      email: `${testUser.emailPrefix}.w${workerInfo.workerIndex}.${Date.now()}@${testUser.emailDomain}`,
    };
    let token;

    try {
      const response = await api.post('/users', {
        data: {
          firstName: registeredUser.firstName,
          lastName: registeredUser.lastName,
          email: registeredUser.email,
          password: registeredUser.password,
        },
      });
      expect(response.status(), 'test user should be created').toBe(201);
      token = (await response.json()).token;
      expect(token, 'created test user should include an auth token').toBeTruthy();

      await use(registeredUser);
    } finally {
      try {
        if (token) {
          const response = await api.delete('/users/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          expect(response.ok(), 'test user should be deleted').toBeTruthy();
        }
      } finally {
        await api.dispose();
      }
    }
  }, { scope: 'worker' }],
});

module.exports = { test };
