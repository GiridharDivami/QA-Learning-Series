import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly browseButton: Locator;
  readonly saleBanner: Locator;
  readonly popularHeading: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.browseButton = page.getByRole("link", { name: /Browse sweets/i });
    this.saleBanner = page.getByAltText("Sale now on");
    this.popularHeading = page.getByRole("heading", {
      name: /Most Popular/i,
    });
    this.productCards = page.locator(".col-lg-3");
  }

  async goto() {
    await this.page.goto("/");
  }

  async clickBrowseSweets() {
    await this.browseButton.click();
  }

  addToBasketButton(productName: string): Locator {
    return this.page
      .locator(".col-lg-3")
      .filter({ hasText: productName })
      .locator("a.addItem");
  }
}
