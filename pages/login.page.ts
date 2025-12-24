import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { Routes } from "../config/routes";
import { env } from "../config/env.config";

export class LoginPage extends BasePage {
  readonly loginHeader: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.loginHeader = page.getByRole("heading", { name: "Login" });
    this.usernameInput = page.locator("input[name='username']");
    this.passwordInput = page.getByRole("textbox", { name: "password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.getByText("Invalid credentials");
  }

  async navigate(): Promise<void> {
    await this.page.goto(env.BASE_URL);
    await this.page.waitForURL(new RegExp(Routes.LOGIN));
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}