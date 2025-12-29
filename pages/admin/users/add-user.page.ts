import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base.page";

export class AddUserPage extends BasePage {
  private readonly addUserPageHeader: Locator;
  private readonly employeeNameField: Locator;
  private readonly userRoleDropdown: Locator;
  private readonly statusDropdown: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly saveButton: Locator;

  private readonly roleOption = (name: string) =>
    this.page.getByRole("option", { name, exact: true });

  constructor(page: Page) {
    super(page);
    this.addUserPageHeader = page.locator("h6", { hasText: "Add User" });
    this.employeeNameField = page.getByRole("textbox", {
      name: "Type for hints...",
    });
    this.userRoleDropdown = page
      .locator(".oxd-input-group", { hasText: "User Role" })
      .locator(".oxd-select-wrapper");
    this.statusDropdown = page
      .locator(".oxd-input-group", { hasText: "Status" })
      .locator(".oxd-select-wrapper");
    this.usernameInput = page.locator("div[class='oxd-form-row'] div[class='oxd-grid-2 orangehrm-full-width-grid'] div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']");
    this.passwordInput = page.locator("div[class='oxd-grid-item oxd-grid-item--gutters user-password-cell'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']");
    this.confirmPasswordInput = page.locator("div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']");
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  get addUserPageHeaderLocator() {
    return this.addUserPageHeader;
  }


  async fillEmployeNameField(value: string): Promise<void> {
    await this.employeeNameField.click();
    await this.employeeNameField.pressSequentially(value, { delay: 2000 });
    await this.employeeNameField
    const firstResult = this.page.locator(".oxd-autocomplete-option").first();
    await firstResult.waitFor({ state: "visible" });
    await firstResult.click();
  }

  async selectUserRole(text: string): Promise<void> {
    await this.userRoleDropdown.click();
    await this.roleOption(text).click();
  }

  async selectStatusDropdown(text: string): Promise<void> {
    await this.statusDropdown.click();
    await this.roleOption(text).click();
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async setPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.saveButton.click();
  }
}
