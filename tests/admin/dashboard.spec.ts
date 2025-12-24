import { test, expect } from "../../fixtures/auth.fixture";

test("Admin can see dashboard", async ({ authenticatedDashboardPage }) => {
  await test.step("Verify dashboard page loaded", async () => {
    expect(await authenticatedDashboardPage.isOnDashboard()).toBeTruthy();
    await expect(authenticatedDashboardPage.header).toBeVisible();
  });
});