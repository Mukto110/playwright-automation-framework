import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";
import { AddUserPage } from "../pages/admin/users/add-user.page";
import { UsersPage } from "../pages/admin/users/users.page";

type BaseFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  usersPage: UsersPage;
  addUserPage: AddUserPage;
};

export const test = base.extend<BaseFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  usersPage: async ({page}, use) => {
    await use(new UsersPage(page));
  },

  addUserPage: async ({ page }, use) => {
    await use(new AddUserPage(page));
  },
});

export { expect } from "@playwright/test";