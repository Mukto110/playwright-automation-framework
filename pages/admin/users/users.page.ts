import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base.page";

export class UsersPage extends BasePage {
  private readonly pageHeader: Locator;
  private readonly addButton: Locator;
  private readonly usersTable: Locator;
  private readonly tableBody: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeader = page.getByRole("heading", { name: "System Users" });
    this.addButton = page.getByRole("button", { name: "Add" });
    this.usersTable = page.locator(".oxd-table");
    this.tableBody = page.locator(".oxd-table-body");
  }

  get userPageHeader(): Locator {
    return this.pageHeader;
  }
  async clickAddButton(): Promise<void> {
    await this.addButton.click();
  }

  getUserRow(username: string): Locator {
    return this.tableBody.locator(".oxd-table-row", {
      has: this.page.getByText(username),
    });
  }
}
