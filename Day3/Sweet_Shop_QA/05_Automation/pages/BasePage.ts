import { type Page, type Locator } from "@playwright/test";

/**
 * BasePage — shared navigation and common elements across all pages.
 * Every page object extends this class.
 */
export class BasePage {
  readonly page: Page;
  readonly navSweets: Locator;
  readonly navAbout: Locator;
  readonly navLogin: Locator;
  readonly navBasket: Locator;
  readonly basketBadge: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole("link", { name: "Sweet Shop" });
    this.navSweets = page.locator("a.nav-link", { hasText: "Sweets" });
    this.navAbout = page.getByRole("link", { name: "About" });
    this.navLogin = page.getByRole("link", { name: "Login" });
    this.navBasket = page.locator("a.nav-link", { hasText: "Basket" });
    this.basketBadge = page.locator("nav .badge");
  }

  async navigateToSweets() {
    await this.navSweets.click();
  }

  async navigateToAbout() {
    await this.navAbout.click();
  }

  async navigateToLogin() {
    await this.navLogin.click();
  }

  async navigateToBasket() {
    await this.navBasket.click();
  }

  async navigateHome() {
    await this.logo.click();
  }

  async getBasketCount(): Promise<string> {
    return (await this.basketBadge.textContent()) ?? "0";
  }
}
