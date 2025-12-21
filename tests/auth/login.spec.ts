import { ENV } from "../../config/env.config";
import { test, expect } from "../../fixtures/base.fixture";

test.describe("Login Functionality", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });

  test("TC_Login_001: Successfull Login with valid credentials", async ({
    loginPage,
  }) => {
    await test.step("Attempt login with valid credentials", async () => {
      await loginPage.submitLoginForm(ENV.ADMIN_USER, ENV.ADMIN_PASS);
    });
    await test.step("Verify redirection to the Dashboard page", async () => {
      await loginPage.verifyPageHeader("Dashboard");
      await loginPage.verifyUrlContains("/dashboard");
    });
  });

  test("TC_Login_002: Error message shown with invalid credentials", async ({
    loginPage,
  }) => {
    await test.step("Attempt login with invalid credentials", async () => {
      await loginPage.submitLoginForm('InvalidUser', 'wrong123');
    });
    await test.step('Verify error message visibility and text', async () => {
        await expect(loginPage.errorMessageLocator).toBeVisible();
        await expect(loginPage.errorMessageLocator).toHaveText('Invalid credentials');
    });
  });

  test("TC_Login_003: Error message shown with empty credential login attempt", async ({loginPage}) => {
    await test.step("Attempt login with empty credentials", async () => {
      await loginPage.submitLoginForm("", "");
    })
    await test.step('Verify username field error message visibility and text', async () => {
        await expect(loginPage.emptyUserNameFieldErrorLocator).toBeVisible();
        await expect(loginPage.emptyUserNameFieldErrorLocator).toHaveText('Required');
    });
    await test.step('Verify password field error message visibility and text', async () => {
        await expect(loginPage.emptyUserNameFieldErrorLocator).toBeVisible();
        await expect(loginPage.emptyUserNameFieldErrorLocator).toHaveText('Required');
    });
  })
});
