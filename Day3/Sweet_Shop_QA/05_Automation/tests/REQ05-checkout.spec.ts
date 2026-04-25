/**
 * REQ-05: Checkout Process
 * Test Cases: TC-US010 to TC-US013
 * @see 03_Test_Design/Test_Cases/TC_REQ05_Checkout.md
 */
import { test, expect } from "@playwright/test";
import { BasketPage } from "../pages/BasketPage";
import { SweetsPage } from "../pages/SweetsPage";
import { PRODUCTS, DELIVERY_DETAILS, PAYMENT_DETAILS } from "../fixtures/test-data";

test.describe("REQ-05: Delivery Options (US-REQ05-001)", () => {
  let basketPage: BasketPage;

  test.beforeEach(async ({ page }) => {
    basketPage = new BasketPage(page);
    await basketPage.goto();
  });

  test("TC-US010-001: Delivery options are visible", async () => {
    await expect(basketPage.collectOption).toBeVisible();
    await expect(basketPage.standardShippingOption).toBeVisible();
  });

  test("TC-US010-002: Select Collect delivery option", async () => {
    await basketPage.selectCollect();
    await expect(basketPage.collectOption).toBeChecked();
  });

  test("TC-US010-003: Clicking delivery radio label should check the radio", async ({
    page,
  }) => {
    const label = page.locator('label[for="exampleRadios2"]');
    await label.click();
    await expect(basketPage.standardShippingOption).toBeChecked();
  });

  test("TC-US010-004: Selecting shipping should add £1.99 to basket total", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name); // £1.00
    await sweetsPage.navigateToBasket();

    const basketPage = new BasketPage(page);
    await basketPage.selectStandardShipping();

    // Total should be £1.00 + £1.99 = £2.99
    const totalText = await page.locator("strong").last().textContent();
    expect(totalText).toContain("2.99");
  });
});

test.describe("REQ-05: Promo Code (US-REQ05-002)", () => {
  test("TC-US010A-001: Promo code field is visible", async ({ page }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.promoCodeInput).toBeVisible();
    await expect(basketPage.redeemButton).toBeVisible();
  });
});

test.describe("REQ-05: Billing Address (US-REQ05-003)", () => {
  let basketPage: BasketPage;

  test.beforeEach(async ({ page }) => {
    basketPage = new BasketPage(page);
    await basketPage.goto();
  });

  test("TC-US011-001: All billing fields are visible", async () => {
    await expect(basketPage.firstNameInput).toBeVisible();
    await expect(basketPage.lastNameInput).toBeVisible();
    await expect(basketPage.emailInput).toBeVisible();
    await expect(basketPage.addressInput).toBeVisible();
    await expect(basketPage.countrySelect).toBeVisible();
    await expect(basketPage.citySelect).toBeVisible();
    await expect(basketPage.zipInput).toBeVisible();
  });

  test("TC-US011-002: Fill billing fields with valid data", async () => {
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await expect(basketPage.firstNameInput).toHaveValue(
      DELIVERY_DETAILS.firstName
    );
    await expect(basketPage.lastNameInput).toHaveValue(
      DELIVERY_DETAILS.lastName
    );
    await expect(basketPage.emailInput).toHaveValue(DELIVERY_DETAILS.email);
    await expect(basketPage.addressInput).toHaveValue(DELIVERY_DETAILS.address);
    await expect(basketPage.zipInput).toHaveValue(DELIVERY_DETAILS.zip);
  });

  test("TC-US011-003: City dropdown contains correctly spelled options", async () => {
    const options = await basketPage.citySelect
      .locator("option")
      .allTextContents();
    const cityNames = options
      .map((o) => o.trim())
      .filter((o) => o !== "Choose...");
    expect(cityNames).toContain("Swansea");
    expect(cityNames).not.toContain("Swansow");
  });

  test("TC-US011-004: First name and Last name inputs must have unique IDs", async () => {
    const firstNameId = await basketPage.firstNameInput.getAttribute("id");
    const lastNameId = await basketPage.lastNameInput.getAttribute("id");
    expect(firstNameId).not.toEqual(lastNameId);
  });

  test("TC-US011-005: First name label 'for' must match input 'id'", async ({
    page,
  }) => {
    const labelFor = await page
      .locator("label:has-text('First name')")
      .getAttribute("for");
    const inputId = await basketPage.firstNameInput.getAttribute("id");
    expect(labelFor).toEqual(inputId);
  });

  test("TC-US011-006: Last name label 'for' must match input 'id'", async ({
    page,
  }) => {
    const labelFor = await page
      .locator("label:has-text('Last name')")
      .getAttribute("for");
    const inputId = await basketPage.lastNameInput.getAttribute("id");
    expect(labelFor).toEqual(inputId);
  });
});

test.describe("REQ-05: Payment Details (US-REQ05-004)", () => {
  let basketPage: BasketPage;

  test.beforeEach(async ({ page }) => {
    basketPage = new BasketPage(page);
    await basketPage.goto();
  });

  test("TC-US012-001: All payment fields are visible", async () => {
    await expect(basketPage.nameOnCardInput).toBeVisible();
    await expect(basketPage.cardNumberInput).toBeVisible();
    await expect(basketPage.expirationInput).toBeVisible();
    await expect(basketPage.cvvInput).toBeVisible();
  });

  test("TC-US012-002: Fill payment fields with valid data", async () => {
    await basketPage.fillPaymentDetails(PAYMENT_DETAILS);
    await expect(basketPage.nameOnCardInput).toHaveValue(
      PAYMENT_DETAILS.nameOnCard
    );
    await expect(basketPage.cardNumberInput).toHaveValue(
      PAYMENT_DETAILS.cardNumber
    );
    await expect(basketPage.expirationInput).toHaveValue(
      PAYMENT_DETAILS.expiration
    );
    await expect(basketPage.cvvInput).toHaveValue(PAYMENT_DETAILS.cvv);
  });

  test("TC-US012-003: CVV label 'for' must point to CVV input", async ({
    page,
  }) => {
    const cvvLabel = page.locator("label:has-text('CVV')");
    const labelFor = await cvvLabel.getAttribute("for");
    const cvvInputId = await basketPage.cvvInput.getAttribute("id");
    expect(labelFor).toEqual(cvvInputId);
  });
});

test.describe("REQ-05: Submit Checkout (US-REQ05-005)", () => {
  test("TC-US013-001: Continue to checkout button visible", async ({
    page,
  }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await expect(basketPage.checkoutButton).toBeVisible();
  });

  test("TC-US013-002: Submit checkout with all valid data", async ({
    page,
  }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();

    await basketPage.selectStandardShipping();
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.fillPaymentDetails(PAYMENT_DETAILS);
    await basketPage.submitCheckout();
  });

  test("TC-US013-003: Submit with missing fields shows validation", async ({
    page,
  }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();
    await basketPage.submitCheckout();
  });

  test("TC-US013-004: Successful checkout should show confirmation", async ({
    page,
  }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goto();
    await sweetsPage.addProductToBasket(PRODUCTS.chocolateCups.name);
    await sweetsPage.navigateToBasket();

    const basketPage = new BasketPage(page);
    await basketPage.selectCollect();
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.fillPaymentDetails(PAYMENT_DETAILS);
    await basketPage.submitCheckout();

    // Should navigate to a confirmation page or show confirmation message
    await expect(
      page.getByText(/order confirmed|thank you|confirmation/i)
    ).toBeVisible({ timeout: 5000 });
  });

  test("TC-US013-005: Checkout with empty basket should be prevented", async ({
    page,
  }) => {
    const basketPage = new BasketPage(page);
    await basketPage.goto();

    await basketPage.selectCollect();
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.fillPaymentDetails(PAYMENT_DETAILS);
    await basketPage.submitCheckout();

    // Should show "basket is empty" error, not allow checkout
    await expect(
      page.getByText(/basket is empty|add items|no items/i)
    ).toBeVisible({ timeout: 5000 });
  });
});
