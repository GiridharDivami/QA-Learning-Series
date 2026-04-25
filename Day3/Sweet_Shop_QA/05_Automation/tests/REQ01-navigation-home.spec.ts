/**
 * REQ-01: Navigation & Home Page
 * Test Cases: TC-US001-001 to TC-US001-006, TC-US002-001 to TC-US002-006
 * @see 03_Test_Design/Test_Cases/TC_REQ01_Navigation_Home.md
 */
import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { BasePage } from "../pages/BasePage";
import { PRODUCTS, HOME_POPULAR_PRODUCTS } from "../fixtures/test-data";

test.describe("REQ-01: Home Page (US-REQ01-001)", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test("TC-US001-001: Home page loads with correct title", async ({
    page,
  }) => {
    await expect(page).toHaveTitle(/Sweet Shop/i);
  });

  test("TC-US001-002: Sale banner is displayed", async () => {
    await expect(homePage.saleBanner).toBeVisible();
  });

  test("TC-US001-003: Four popular products are displayed", async () => {
    await expect(homePage.popularHeading).toBeVisible();
    await expect(homePage.productCards).toHaveCount(HOME_POPULAR_PRODUCTS);
  });

  test("TC-US001-004: Browse sweets button is visible and functional", async ({
    page,
  }) => {
    await expect(homePage.browseButton).toBeVisible();
    await homePage.clickBrowseSweets();
    await expect(page).toHaveURL(/\/sweets/);
  });

  test("TC-US001-005: Basket badge shows 0 initially", async () => {
    await expect(homePage.basketBadge).toHaveText("0");
  });

  test("TC-US001-006: Add product to basket from home page", async () => {
    await homePage.addToBasketButton(PRODUCTS.chocolateCups.name).click();
    await expect(homePage.basketBadge).toHaveText("1");
  });
});

test.describe("REQ-01: Navigation (US-REQ01-002)", () => {
  test("TC-US002-001: Navigate to Sweets page", async ({ page }) => {
    await page.goto("/");
    const basePage = new BasePage(page);
    await basePage.navigateToSweets();
    await expect(page).toHaveURL(/\/sweets/);
  });

  test("TC-US002-002: Navigate to About page", async ({ page }) => {
    await page.goto("/");
    const basePage = new BasePage(page);
    await basePage.navigateToAbout();
    await expect(page).toHaveURL(/\/about/);
  });

  test("TC-US002-003: Navigate to Login page", async ({ page }) => {
    await page.goto("/");
    const basePage = new BasePage(page);
    await basePage.navigateToLogin();
    await expect(page).toHaveURL(/\/login/);
  });

  test("TC-US002-004: Navigate to Basket page", async ({ page }) => {
    await page.goto("/");
    const basePage = new BasePage(page);
    await basePage.navigateToBasket();
    await expect(page).toHaveURL(/\/basket/);
  });

  test("TC-US002-005: Navigate home via logo", async ({ page }) => {
    await page.goto("/sweets");
    const basePage = new BasePage(page);
    await basePage.navigateHome();
    await expect(page).toHaveURL(/sweetshop\.netlify\.app\/?$/);
  });

  test("TC-US002-006: All nav links visible on every page", async ({
    page,
  }) => {
    const basePage = new BasePage(page);

    for (const url of ["/", "/sweets", "/about", "/login", "/basket"]) {
      await page.goto(url);
      await expect(basePage.navSweets).toBeVisible();
      await expect(basePage.navAbout).toBeVisible();
      await expect(basePage.navLogin).toBeVisible();
      await expect(basePage.navBasket).toBeVisible();
    }
  });
});
