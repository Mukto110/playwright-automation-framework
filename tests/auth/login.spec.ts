import { ENV } from '../../config/env.config';
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Login Functionality', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });

  test('TC001: Successfull Login with valid credentials', async ({ loginPage }) => {
    await test.step('Login with valid credentials', async () => {
        await loginPage.login(ENV.ADMIN_USER, ENV.ADMIN_PASS);
    });
    await test.step('Verify redirection to the Dashboard page', async () => {
        await loginPage.verifyUrlContains('/dashboard');
    });
  });

  test.skip('TC002: Error message shown with invalid credentials', async ({ loginPage }) => {
    // await loginPage.login('InvalidUser', 'wrong123');
  });
});