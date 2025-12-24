import { test as base, Page } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard.page";
import { env } from "../config/env.config";
import { Routes } from "../config/routes";

type AuthFixtures = {
  authenticatedPage: Page;
  authenticatedDashboardPage: DashboardPage;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: ".storage/admin.json",
    });

    const page = await context.newPage();

    await page.goto(env.BASE_URL, {
      waitUntil: "domcontentloaded",
    });

    await page.waitForURL(new RegExp(Routes.DASHBOARD));

    await use(page);
    await context.close();
  },

  authenticatedDashboardPage: async ({ authenticatedPage }, use) => {
    await use(new DashboardPage(authenticatedPage));
  },
});

export { expect } from "@playwright/test";