import { test, expect } from "../../../fixtures/base.fixture";

test.describe("Admin > Users > Add User", () => {
  test("Admin should add a new user successfully", async ({ dashboardPage, usersPage, addUserPage }) => {
    await test.step("Navigate to Admin > Users page", async () => {
      await dashboardPage.navigate();
      await expect(dashboardPage.header).toBeVisible();

      await dashboardPage.sidebarComponent.clickMenu("Admin");
      await expect(usersPage.userPageHeader).toBeVisible();
    });

    await test.step("Open Add User page", async () => {
      await usersPage.clickAddButton();
      await expect(addUserPage.addUserPageHeaderLocator).toBeVisible();
    });

    await test.step("Fill Add User form with valid data", async () => {
      await addUserPage.fillEmployeNameField("a");
      await addUserPage.fillUsername("charliebhai4");
      await addUserPage.selectUserRole("Admin");
      await addUserPage.selectStatusDropdown("Enabled");
      await addUserPage.setPassword("1234567a");
    });

    await test.step("Submit the Add User form", async () => {
      await addUserPage.submit();
      await expect(addUserPage.toastMessage).toHaveText(/successfully saved/i);
      await addUserPage.waitForToastToDisappear();
    });

    await test.step("Verify newly created user appears in the user list", async () => {
      const userRow = usersPage.getUserRow("charliebhai4");
      await expect(userRow).toBeVisible();
    });
  });
});