import { Page, Locator, expect } from "@playwright/test";

export class BasePage {
  protected readonly page: Page;
  private readonly pageHeader: Locator;
  private readonly loaderSpinner: Locator;
  private readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader = page.locator(".oxd-topbar-header-breadcrumb-module");
    this.loaderSpinner = page.locator(".oxd-loading-spinner");
    this.toastMessage = page.locator(".oxd-toast");
  }

  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle, {timeout: 10000});
  }

  async verifyUrlContains(urlPart: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(urlPart));
  }

  async verifyPageHeader(name: string): Promise<void> {
    await expect(this.pageHeader).toHaveText(name);
  }

  async waitForLoader(): Promise<void> {
    if (await this.loaderSpinner.isVisible()) {
      await this.loaderSpinner.waitFor({ state: "hidden" });
    }
  }

  async verifyToastMessage(expectedText: string): Promise<void> {
    await expect(this.toastMessage).toBeVisible();
    await expect(this.toastMessage).toContainText(expectedText);
    await this.toastMessage.waitFor({ state: "hidden" });
  }
}
