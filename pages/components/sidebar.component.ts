import { Page, Locator } from "@playwright/test";

export class SidebarComponent {
  private readonly page: Page;
  private readonly sidebar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sidebar = page.locator("aside.oxd-sidepanel");
  }

  async clickMenu(menuName: string) {
    await this.sidebar.getByRole("link", { name: menuName, exact: false }).click();
  }
}