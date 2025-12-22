import { Page, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";

export class AuthFlow {
  constructor(private readonly page: Page) {}

  async loginAsAdmin(username: string, password: string): Promise<void> {
    const loginPage = new LoginPage(this.page);
    await loginPage.navigate();
    await loginPage.submitLoginForm(username, password);
    await expect(this.page).toHaveURL(/dashboard/);
  }
}