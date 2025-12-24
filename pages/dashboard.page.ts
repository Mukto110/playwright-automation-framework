import { BasePage } from "./base.page";
import { Routes } from "../config/routes";

export class DashboardPage extends BasePage {
  async isOnDashboard(): Promise<boolean> {
    return this.page.url().includes(Routes.DASHBOARD);
  }
}