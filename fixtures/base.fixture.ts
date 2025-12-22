import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { AuthFlow } from "../flows/auth.flow";
import { ENV } from '../config/env.config';


type MyFixtures = {
  loginPage: LoginPage;
  adminUserPage: Page;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  adminUserPage: async ({ page }, use) => {
    const authFlow = new AuthFlow(page);
    await authFlow.loginAsAdmin(ENV.ADMIN_USER, ENV.ADMIN_PASS);
    await use(page);
  },
});

export { expect } from '@playwright/test';