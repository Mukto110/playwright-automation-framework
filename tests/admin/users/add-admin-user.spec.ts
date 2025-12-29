import { UI_CONSTANTS } from "../../../constants/ui-constants";
import { test, expect } from "../../../fixtures/base.fixture";
import { UserFactory } from "../../../test-data/factories/user.factory";

const addUserScenarios = [
  {
    testCase: "001",
    title: "Admin user",
    createUser: UserFactory.createAdminUser,
    expectedRole: UI_CONSTANTS.USER_ROLES.ADMIN,
    expectedStatus: UI_CONSTANTS.USER_STATUS.ENABLED,
  },
  {
    testCase: "002",
    title: "ESS user",
    createUser: UserFactory.createEssUser,
    expectedRole: UI_CONSTANTS.USER_ROLES.ESS,
    expectedStatus: UI_CONSTANTS.USER_STATUS.ENABLED,
  },
];

test.describe("Admin > Users > Add User", () => {
  for (const scenario of addUserScenarios) {
    test(`${scenario.testCase}: Admin should add a new ${scenario.title} successfully`, async ({
      dashboardPage,
      usersPage,
      addUserPage,
    }) => {
      const user = scenario.createUser();

      await test.step("Navigate to Admin > Users page", async () => {
        await dashboardPage.navigate();
        await expect(dashboardPage.header).toBeVisible();
        await dashboardPage.sidebarComponent.clickMenu(UI_CONSTANTS.MENU.ADMIN);
        await expect(usersPage.userPageHeader).toBeVisible();
      });

      await test.step("Open Add User page", async () => {
        await usersPage.clickAddButton();
        await expect(addUserPage.addUserPageHeaderLocator).toHaveText(
          UI_CONSTANTS.PAGE_HEADERS.ADD_USER
        );
      });

      await test.step("Fill Add User form with valid data", async () => {
        await addUserPage.fillEmployeNameField(user.employeeName);
        await addUserPage.fillUsername(user.username);
        await addUserPage.selectUserRole(user.userRole);
        await addUserPage.selectStatusDropdown(user.status);
        await addUserPage.setPassword(user.password);
      });

      await test.step("Submit the Add User form", async () => {
        await addUserPage.submit();
        await expect(addUserPage.toastMessage).toHaveText(
          UI_CONSTANTS.TOAST_MESSAGES.SUCCESS_SAVE
        );
        await addUserPage.waitForToastToDisappear();
      });

      await test.step("Verify newly created user details in user list", async () => {
        const userRow = usersPage.getUserRow(user.username);

        await expect(userRow).toBeVisible();
        await expect(userRow).toContainText(user.username);
        await expect(userRow).toContainText(scenario.expectedRole);
        await expect(userRow).toContainText(scenario.expectedStatus);
      });
    });
  }
});