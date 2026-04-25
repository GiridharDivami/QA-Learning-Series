/**
 * REQ-02: Product Browsing & Catalogue
 * Test Cases: TC-US004-001 to TC-US004-006, TC-US003-001
 * @see 03_Test_Design/Test_Cases/TC_REQ02_Product_Catalogue.md
 */
import { test, expect } from "@playwright/test";
import { SweetsPage } from "../pages/SweetsPage";
import { HomePage } from "../pages/HomePage";
import { PRODUCTS, TOTAL_SWEETS_PAGE_PRODUCTS } from "../fixtures/test-data";

test.describe("REQ-02: Browse All Products (US-REQ02-001)", () => {
  let sweetsPage: SweetsPage;

  test.beforeEach(async ({ page }) => {
    sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
  });

  test("TC-US004-001: Sweets page loads with heading", async () => {
    await expect(sweetsPage.pageHeading).toBeVisible();
  });

  test("TC-US004-002: All 16 products are displayed", async () => {
    await expect(sweetsPage.productCards).toHaveCount(
      TOTAL_SWEETS_PAGE_PRODUCTS
    );
  });

  test("TC-US004-003: Product cards show required information", async () => {
    const card = sweetsPage.getProductCard(PRODUCTS.chocolateCups.name);
    await expect(card).toBeVisible();
    await expect(
      sweetsPage.addToBasketButton(PRODUCTS.chocolateCups.name)
    ).toBeVisible();
  });

  test("TC-US004-004: Chocolate Cups listed at correct price", async () => {
    const price = await sweetsPage.getProductPrice(
      PRODUCTS.chocolateCups.name
    );
    expect(price).toContain(PRODUCTS.chocolateCups.price);
  });

  test("TC-US004-005: Sherbert Straws listed at correct price", async () => {
    const price = await sweetsPage.getProductPrice(
      PRODUCTS.sherbertStraws.name
    );
    expect(price).toContain(PRODUCTS.sherbertStraws.price);
  });

  test("TC-US004-006: Add to Basket button exists for products", async () => {
    await expect(
      sweetsPage.addToBasketButton(PRODUCTS.chocolateCups.name)
    ).toBeVisible();
    await expect(
      sweetsPage.addToBasketButton(PRODUCTS.bonBons.name)
    ).toBeVisible();
  });
});

test.describe("REQ-02: Navigate to Catalogue from Home (US-REQ02-002)", () => {
  test("TC-US003-001: Browse Sweets button navigates to catalogue", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickBrowseSweets();
    await expect(page).toHaveURL(/\/sweets/);

    const sweetsPage = new SweetsPage(page);
    await expect(sweetsPage.productCards).toHaveCount(
      TOTAL_SWEETS_PAGE_PRODUCTS
    );
  });
});
