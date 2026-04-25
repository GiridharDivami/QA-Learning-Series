/**
 * E2E: Full Checkout Flow
 * Covers the complete user journey: Home → Browse → Add to Basket → Checkout
 * Maps to the Day 3 practice use case (Slide 18)
 */
import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SweetsPage } from "../pages/SweetsPage";
import { BasketPage } from "../pages/BasketPage";
import {
  PRODUCTS,
  DELIVERY_DETAILS,
  PAYMENT_DETAILS,
} from "../fixtures/test-data";

test.describe("E2E: Full Shopping Journey", () => {
  test("Complete checkout flow: browse → add to basket → checkout", async ({
    page,
  }) => {
    // Step 1: Start on home page
    const homePage = new HomePage(page);
    await homePage.goto();
    await expect(page).toHaveTitle(/Sweet Shop/i);
    await expect(homePage.saleBanner).toBeVisible();

    // Step 2: Navigate to sweets catalogue
    await homePage.clickBrowseSweets();
    await expect(page).toHaveURL(/\/sweets/);

    // Step 3: Add products to basket
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await expect(sweetsPage.basketBadge).toHaveText("1");

    await sweetsPage.addProductToBasket(PRODUCTS.sherbertStraws.name);
    await expect(sweetsPage.basketBadge).toHaveText("2");

    await sweetsPage.addProductToBasket(PRODUCTS.bonBons.name);
    await expect(sweetsPage.basketBadge).toHaveText("3");

    // Step 4: Navigate to basket
    await sweetsPage.navigateToBasket();
    await expect(page).toHaveURL(/\/basket/);

    const basketPage = new BasketPage(page);
    await expect(basketPage.pageHeading).toBeVisible();
    await expect(basketPage.basketBadge).toHaveText("3");

    // Step 5: Select delivery option
    await basketPage.selectStandardShipping();
    await expect(basketPage.standardShippingOption).toBeChecked();

    // Step 6: Fill billing address
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await expect(basketPage.firstNameInput).toHaveValue(
      DELIVERY_DETAILS.firstName
    );
    await expect(basketPage.lastNameInput).toHaveValue(
      DELIVERY_DETAILS.lastName
    );

    // Step 7: Fill payment details
    await basketPage.fillPaymentDetails(PAYMENT_DETAILS);
    await expect(basketPage.nameOnCardInput).toHaveValue(
      PAYMENT_DETAILS.nameOnCard
    );
    await expect(basketPage.cardNumberInput).toHaveValue(
      PAYMENT_DETAILS.cardNumber
    );

    // Step 8: Submit checkout
    await basketPage.submitCheckout();
  });

  test("Add from home popular section and proceed to basket", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await homePage.addToBasketButton(PRODUCTS.chocolateCups.name).click();
    await expect(homePage.basketBadge).toHaveText("1");

    await homePage.navigateToBasket();
    const basketPage = new BasketPage(page);
    await expect(basketPage.pageHeading).toBeVisible();
    await expect(basketPage.basketBadge).toHaveText("1");
  });

  test("Empty basket after adding items", async ({ page }) => {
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
});
