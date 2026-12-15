const { test } = require('../utils/registerUser.fixture');
const LoginPage = require('../pages/login.po');
const { getValidLoginData, getInvalidLoginData } = require('../utils/testData.utils');

test.describe('Valid Login', () => {
  for (const data of getValidLoginData()) {
    test(data.testDescription, async ({ page, registeredUser }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(registeredUser.email, registeredUser.password);
      await loginPage.verifySuccessfulLogin();
    });
  }
});

test.describe('Invalid Login', () => {
  for (const data of getInvalidLoginData()) {
    test(data.testDescription, async ({ page, registeredUser }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(
        data.useValidEmail ? registeredUser.email : data.email,
        data.useValidPassword ? registeredUser.password : data.password
      );
      await loginPage.verifyErrorMessage(data.expectedResult);
    });
  }
});