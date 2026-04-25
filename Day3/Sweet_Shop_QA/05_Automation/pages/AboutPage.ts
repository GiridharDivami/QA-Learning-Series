import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AboutPage extends BasePage {
  readonly pageHeading: Locator;
  readonly promoBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole("heading", {
      name: /Sweet Shop Project/i,
    });
    this.promoBanner = page.locator("text=20% Off").first();
  }

  async goto() {
    await this.page.goto("/about");
  }
}
