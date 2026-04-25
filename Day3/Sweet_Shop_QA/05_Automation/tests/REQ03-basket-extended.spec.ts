/**
 * REQ-03: Shopping Basket — Extended Tests
 * Basket persistence, item details, subtotals, edge cases
 * @see 03_Test_Design/Edge_Cases/EC_REQ03_Basket.md
 */
import { test, expect } from "@playwright/test";
import { SweetsPage } from "../pages/SweetsPage";
import { BasketPage } from "../pages/BasketPage";
import { HomePage } from "../pages/HomePage";
import { PRODUCTS } from "../fixtures/test-data";

test.describe("REQ-03: Basket Persistence", () => {
  test("TC-US005-006: Basket badge persists after page refresh", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await page.reload();
    await expect(sweetsPage.basketBadge).toHaveText("2");
  });

  test("TC-US005-007: Basket badge persists when navigating between pages", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await sweetsPage.navigateToAbout();
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await sweetsPage.navigateToLogin();
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await sweetsPage.navigateHome();
    await expect(sweetsPage.basketBadge).toHaveText("2");
  });

  test("TC-US005-008: Basket badge persists after browser back button", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.jellies.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");

    await sweetsPage.navigateToAbout();
    await page.goBack();
    await expect(sweetsPage.basketBadge).toHaveText("1");
  });
});

test.describe("REQ-03: Basket Item Details", () => {
  test("TC-US006-004: Basket page shows added item names", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.addProductToBasket(PRODUCTS.sherbertStraws.name);
    await sweetsPage.navigateToBasket();

    const basketItems = page.locator("#basketItems");
    await expect(basketItems).toContainText("Chocolate Cups");
    await expect(basketItems).toContainText("Sherbert Straws");
  });

  test("TC-US006-005: Basket page shows item prices", async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name); // £1.00
    await sweetsPage.navigateToBasket();

    const basketItems = page.locator("#basketItems");
    await expect(basketItems).toContainText("1.00");
  });

  test("TC-US006-006: Basket page shows correct subtotal", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name); // £1.00
    await sweetsPage.addProductToBasket(PRODUCTS.sherbertStraws.name); // £0.75
    await sweetsPage.navigateToBasket();

    // Total should be £1.75
    const totalText = await page
      .locator("#basketItems strong")
      .last()
      .textContent();
    expect(totalText).toContain("1.75");
  });
});

test.describe("REQ-03: Basket Edge Cases", () => {
  test("EC-US005-001: Add all 16 products to basket", async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();

    const allProducts = [
      "Chocolate Cups", "Sherbert Straws", "Sherbert Discs", "Bon Bons",
      "Jellies", "Fruit Salads", "Bubble Gums", "Wham Bars",
      "Whistles", "Sherbert Fountains", "Swansea Mixture", "Chocolate Beans",
      "Nerds", "Drumsticks", "Bubbly", "Dolly Mixture",
    ];

    for (const product of allProducts) {
      await sweetsPage.addProductToBasket(product);
    }

    await expect(sweetsPage.basketBadge).toHaveText("16");
  });

  test("EC-US005-002: Rapid clicking Add to Basket 10 times", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();

    for (let i = 0; i < 10; i++) {
      await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    }

    await expect(sweetsPage.basketBadge).toHaveText("10");
  });

  test("EC-US007-001: Empty basket when basket is already empty", async ({
    page,
  }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.basketBadge).toHaveText("0");

    // Click empty basket on an already empty basket — should not error
    page.once("dialog", (dialog) => dialog.accept());
    await basketPage.emptyBasketLink.click();

    // Page should not break, badge should stay 0
    await expect(basketPage.basketBadge).toHaveText("0");
  });

  test("EC-US007-003: Add items after emptying basket", async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.fruitSalads.name);
    await sweetsPage.addProductToBasket(PRODUCTS.bubbleGums.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");

    // Empty the basket
    await sweetsPage.navigateToBasket();
    const basketPage = new BasketPage(page);
    await basketPage.emptyBasket();
    await expect(basketPage.basketBadge).toHaveText("0");

    // Add new items — should work from 0 again
    await basketPage.navigateToSweets();
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");
  });
});
