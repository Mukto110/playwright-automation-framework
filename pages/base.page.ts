import { Page, Locator } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;

  protected readonly _header: Locator;
  protected readonly _loader: Locator;
  protected readonly _toast: Locator;
  protected readonly _toast_message: Locator;

  constructor(page: Page) {
    this.page = page;
    this._header = page.locator(".oxd-topbar-header-breadcrumb-module");
    this._loader = page.locator(".oxd-loading-spinner");
    this._toast = page.locator(".oxd-toast");
    this._toast_message = page.locator(".oxd-text--toast-message");
  }

  async waitForLoader(): Promise<void> {
    if (await this._loader.isVisible()) {
      await this._loader.waitFor({ state: "hidden" });
    }
  }

  async waitForToastToDisappear(): Promise<void> {
    await this._toast.waitFor({ state: "hidden" });
  }

  get header(): Locator {
    return this._header;
  }

  get toast(): Locator {
    return this._toast;
  }

  get toastMessage(): Locator {
    return this._toast_message
  }
}