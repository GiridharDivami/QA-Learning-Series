/**
 * REQ-03: Shopping Basket Management
 * Test Cases: TC-US005-001 to TC-US005-005, TC-US006-001 to TC-US006-003, TC-US007-001 to TC-US007-003
 * @see 03_Test_Design/Test_Cases/TC_REQ03_Basket.md
 */
import { test, expect } from "@playwright/test";
import { SweetsPage } from "../pages/SweetsPage";
import { HomePage } from "../pages/HomePage";
import { BasketPage } from "../pages/BasketPage";
import { PRODUCTS } from "../fixtures/test-data";

test.describe("REQ-03: Add Product to Basket (US-REQ03-001)", () => {
  test("TC-US005-001: Add product from Sweets page", async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.jellies.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");
  });

  test("TC-US005-002: Add product from Home page", async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addToBasketButton(PRODUCTS.chocolateCups.name).click();
    await expect(homePage.basketBadge).toHaveText("1");
  });

  test("TC-US005-003: First item changes badge from 0 to 1", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await expect(sweetsPage.basketBadge).toHaveText("0");
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");
  });

  test("TC-US005-004: Adding multiple different products", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");
  });

  test("TC-US005-005: Adding same product twice", async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");
  });
});

test.describe("REQ-03: View Basket Contents (US-REQ03-002)", () => {
  test("TC-US006-001: Basket page heading", async ({ page }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.pageHeading).toBeVisible();
  });

  test("TC-US006-002: Badge reflects added items on basket page", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await sweetsPage.navigateToBasket();

    const basketPage = new BasketPage(page);
    await expect(basketPage.basketBadge).toHaveText("2");
  });

  test("TC-US006-003: Empty basket shows 0", async ({ page }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.basketBadge).toHaveText("0");
  });
});

test.describe("REQ-03: Empty the Basket (US-REQ03-003)", () => {
  test("TC-US007-001: Empty Basket link visible", async ({ page }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.emptyBasketLink).toBeVisible();
  });

  test("TC-US007-002: Clicking Empty Basket resets badge to 0", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.fruitSalads.name);
    await sweetsPage.addProductToBasket(PRODUCTS.bubbleGums.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await sweetsPage.navigateToBasket();
    const basketPage = new BasketPage(page);
    await basketPage.emptyBasket();
    await expect(basketPage.basketBadge).toHaveText("0");
  });

  test("TC-US007-003: Basket remains empty after navigation", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.navigateToBasket();

    const basketPage = new BasketPage(page);
    await basketPage.emptyBasket();
    await expect(basketPage.basketBadge).toHaveText("0");

    await basketPage.navigateToSweets();
    await expect(sweetsPage.basketBadge).toHaveText("0");
    await sweetsPage.navigateToBasket();
    await expect(basketPage.basketBadge).toHaveText("0");
  });
});
