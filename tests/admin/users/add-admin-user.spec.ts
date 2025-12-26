import { test, expect } from "../../../fixtures/base.fixture";

test.describe("Admin > Users > Add User", () => {
  test("Admin should add a new user successfully", async ({ dashboardPage, usersPage, addUserPage }) => {
    await dashboardPage.navigate();
    await expect(dashboardPage.header).toBeVisible();
    await dashboardPage.sidebarComponent.clickMenu("Admin");
    await expect(usersPage.userPageHeader).toBeVisible();
    await usersPage.clickAddButton();
    await expect(addUserPage.addUserPageHeaderLocator).toBeVisible();
    await addUserPage.fillEmployeNameField("a");
    await addUserPage.fillUsername("charliebhai3");
    await addUserPage.selectUserRole("Admin");
    await addUserPage.selectStatusDropdown("Enabled");
    await addUserPage.setPassword("1234567a");
    await addUserPage.submit();
    await expect(addUserPage.toast).toBeVisible();
    await expect(addUserPage.toast).toHaveText(/successfully saved/i);
    await addUserPage.waitForToastToDisappear();
    const userRow = usersPage.getUserRow("charliebhai3");
    await expect(userRow).toBeVisible();
  });
});