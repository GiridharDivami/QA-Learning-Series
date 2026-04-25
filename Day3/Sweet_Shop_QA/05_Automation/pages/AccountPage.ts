import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountPage extends BasePage {
  readonly welcomeMessage: Locator;
  readonly ordersPlacedCount: Locator;
  readonly favouriteSweet: Locator;
  readonly totalSpent: Locator;
  readonly ordersTable: Locator;
  readonly orderRows: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeMessage = page.locator("text=Welcome back");
    this.ordersPlacedCount = page.locator("text=Orders placed").locator("..").locator("h2, .display-4, strong").first();
    this.favouriteSweet = page.locator("text=Favourite sweet").locator("..").locator("h2, .display-4, strong").first();
    this.totalSpent = page.locator("text=Total spent").locator("..").locator("h2, .display-4, strong").first();
    this.ordersTable = page.locator("table");
    this.orderRows = page.locator("table tbody tr");
  }
}
