import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SweetsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole("heading", { name: /Browse Sweets/i });
    this.productCards = page.locator(".col-lg-3");
  }

  async goto() {
    await this.page.goto("/sweets");
  }

  getProductCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
  }

  addToBasketButton(productName: string): Locator {
    return this.getProductCard(productName).locator("a.addItem");
  }

  async addProductToBasket(productName: string) {
    await this.addToBasketButton(productName).click();
  }

  async getProductPrice(productName: string): Promise<string> {
    const priceText = await this.getProductCard(productName)
      .locator(".text-muted")
      .textContent();
    return priceText?.trim() ?? "";
  }
}
