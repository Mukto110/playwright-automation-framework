import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ENV } from '../config/env.config';


type MyFixtures = {
  loginPage: LoginPage;
  adminUserPage: Page;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  adminUserPage: async ({ page, loginPage }, use) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(ENV.ADMIN_USER, ENV.ADMIN_PASS);
    // Hand over the logged in page to the test as logged in state
    await use(page);
  },
});

export { expect } from '@playwright/test';