import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";
import { env } from "../../config/env.config";
import { Routes } from "../../config/routes";

setup("authenticate as admin", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(env.USERNAME, env.PASSWORD);

  await expect(page).toHaveURL(new RegExp(Routes.DASHBOARD));

  await page.context().storageState({
    path: ".storage/admin.json",
  });
});

