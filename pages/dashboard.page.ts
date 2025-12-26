import { BasePage } from "./base.page";
import { Routes } from "../config/routes";
import { env } from "../config/env.config";
import { SidebarComponent } from "./components/sidebar.component";

export class DashboardPage extends BasePage {
  readonly sidebarComponent: SidebarComponent;

  constructor(page: any) {
    super(page);
    this.sidebarComponent = new SidebarComponent(page);
  }

  async navigate(): Promise<void> {
      await this.page.goto(env.BASE_URL);
      await this.page.waitForURL(new RegExp(Routes.DASHBOARD));
    }
}