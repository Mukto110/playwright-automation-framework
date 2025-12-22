import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  protected readonly page: Page;
  private readonly loginHeader: Locator;
  private readonly userNameInputField: Locator;
  private readonly passwordInputField: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly emptyUserNameFieldError: Locator;
  private readonly emptyPasswordFieldError: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.loginHeader = page.getByRole("heading", { name: "Login" });
    this.userNameInputField = page.getByRole("textbox", { name: "Username" });
    this.passwordInputField = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.getByText("Invalid credentials");
    this.emptyUserNameFieldError = page
      .locator(".oxd-input-group", {
        has: page.getByRole("textbox", { name: "Username" }),
      })
      .locator(".oxd-input-field-error-message");
    this.emptyPasswordFieldError = page
      .locator(".oxd-input-group", {
        has: page.getByRole("textbox", { name: "Password" }),
      })
      .locator(".oxd-input-field-error-message");
  }

  async navigate(): Promise<void> {
    await this.page.goto("auth/login");
    await expect(this.loginHeader).toBeVisible();
  }

  async submitLoginForm(username: string, password: string): Promise<void> {
    await this.userNameInputField.fill(username);
    await this.passwordInputField.fill(password);
    await this.loginButton.click();
  }

  get errorMessageLocator() {
    return this.errorMessage;
  }

  get emptyUserNameFieldErrorLocator() {
    return this.emptyUserNameFieldError;
  }

  get emptyPasswordFieldErrorLocator() {
    return this.emptyPasswordFieldError;
  }
}
