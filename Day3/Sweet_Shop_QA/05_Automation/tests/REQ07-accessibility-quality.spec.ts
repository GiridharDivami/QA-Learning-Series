/**
 * REQ-07: Accessibility, Keyboard Navigation, Image Validation,
 *         404 Handling, Payment Validation, Responsive Design
 * @see 01_Requirements_Analysis/User_Stories.md (US-REQ07-001)
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { BasketPage } from "../pages/BasketPage";
import { DELIVERY_DETAILS, PAYMENT_DETAILS } from "../fixtures/test-data";

// --- Keyboard Navigation ---

test.describe("REQ-07: Keyboard Navigation", () => {
  test("TC-US018-001: Tab through login form fields in logical order", async ({
    page,
  }) => {
    await page.goto("/login");

    // Focus on email field first
    await page.locator("input").first().focus();
    const firstFocused = await page.evaluate(() => document.activeElement?.getAttribute("type") || document.activeElement?.tagName);

    await page.keyboard.press("Tab");
    const secondFocused = await page.evaluate(() => document.activeElement?.getAttribute("type") || document.activeElement?.tagName);

    await page.keyboard.press("Tab");
    const thirdFocused = await page.evaluate(() => document.activeElement?.tagName);

    // Should go: email → password → button
    expect(firstFocused).toBe("email");
    expect(secondFocused).toBe("password");
    expect(thirdFocused?.toLowerCase()).toBe("button");
  });

  test("TC-US018-002: Tab through checkout form fields", async ({ page }) => {
    await page.goto("/basket");

    // Focus first input and tab through — all fields should be reachable
    await page.locator("input").first().focus();

    const focusedElements: string[] = [];
    for (let i = 0; i < 15; i++) {
      const tag = await page.evaluate(
        () => document.activeElement?.tagName?.toLowerCase() || ""
      );
      const type = await page.evaluate(
        () => (document.activeElement as HTMLInputElement)?.type || ""
      );
      focusedElements.push(`${tag}:${type}`);
      await page.keyboard.press("Tab");
    }

    // Should include text inputs, selects, and the submit button
    const hasInputs = focusedElements.some((e) => e.includes("input"));
    const hasSelects = focusedElements.some((e) => e.includes("select"));
    expect(hasInputs).toBe(true);
    expect(hasSelects).toBe(true);
  });
});

// --- 404 Handling ---

test.describe("REQ-07: 404 Error Handling", () => {
  test("TC-US018-003: Non-existent URL should show error or redirect", async ({
    page,
  }) => {
    const response = await page.goto("/this-page-does-not-exist");

    // Should either show a 404 page with navigation, or redirect to home
    const hasNav = await page.locator("nav").isVisible().catch(() => false);
    const is404 = response?.status() === 404;
    const redirectedHome = page.url().endsWith(".app/") || page.url().endsWith(".app");

    // At minimum, user should not see a blank page
    expect(hasNav || is404 || redirectedHome).toBe(true);
  });
});

// --- Product Images ---

test.describe("REQ-07: Product Image Validation", () => {
  test("TC-US018-004: All product images on Sweets page should load", async ({
    page,
  }) => {
    await page.goto("/sweets");

    const images = page.locator(".col-lg-3 img");
    const count = await images.count();
    expect(count).toBe(16);

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const naturalWidth = await img.evaluate(
        (el: HTMLImageElement) => el.naturalWidth
      );
      const src = await img.getAttribute("src");
      // Every image should have loaded (naturalWidth > 0 means not broken)
      expect(naturalWidth, `Image ${src} should load`).toBeGreaterThan(0);
    }
  });

  test("TC-US018-005: All product images should have alt attributes", async ({
    page,
  }) => {
    await page.goto("/sweets");

    const images = page.locator(".col-lg-3 img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt, `Image ${i} should have alt text`).toBeTruthy();
    }
  });
});

// --- Payment Validation ---

test.describe("REQ-07: Payment Field Validation", () => {
  let basketPage: BasketPage;

  test.beforeEach(async ({ page }) => {
    basketPage = new BasketPage(page);
    await basketPage.goto();
  });

  test("TC-US018-006: Non-numeric characters in card number field", async ({
    page,
  }) => {
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.nameOnCardInput.fill("John Doe");
    await basketPage.cardNumberInput.fill("abcd-efgh-ijkl-mnop");
    await basketPage.expirationInput.fill("12/28");
    await basketPage.cvvInput.fill("123");
    await basketPage.selectCollect();
    await basketPage.submitCheckout();

    // Card number with letters should trigger validation error
    const cardInput = basketPage.cardNumberInput;
    const isInvalid = await cardInput.evaluate((el: HTMLInputElement) => !el.validity.valid);
    expect(isInvalid).toBe(true);
  });

  test("TC-US018-007: Short card number should be rejected", async ({
    page,
  }) => {
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.nameOnCardInput.fill("John Doe");
    await basketPage.cardNumberInput.fill("4111");
    await basketPage.expirationInput.fill("12/28");
    await basketPage.cvvInput.fill("123");
    await basketPage.selectCollect();
    await basketPage.submitCheckout();

    // 4-digit card number should be invalid
    const isInvalid = await basketPage.cardNumberInput.evaluate(
      (el: HTMLInputElement) => !el.validity.valid
    );
    expect(isInvalid).toBe(true);
  });

  test("TC-US018-008: Letters in CVV field should be rejected", async ({
    page,
  }) => {
    await basketPage.fillDeliveryDetails(DELIVERY_DETAILS);
    await basketPage.nameOnCardInput.fill("John Doe");
    await basketPage.cardNumberInput.fill("4111111111111111");
    await basketPage.expirationInput.fill("12/28");
    await basketPage.cvvInput.fill("abc");
    await basketPage.selectCollect();
    await basketPage.submitCheckout();

    // CVV with letters should be invalid
    const isInvalid = await basketPage.cvvInput.evaluate(
      (el: HTMLInputElement) => !el.validity.valid
    );
    expect(isInvalid).toBe(true);
  });

  test("TC-US018-009: Partial billing form — only some fields filled", async ({
    page,
  }) => {
    // Fill some fields, leave others empty
    await basketPage.firstNameInput.fill("John");
    await basketPage.emailInput.fill("john@test.com");
    // Leave last name, address, zip empty
    await basketPage.submitCheckout();

    // The empty required fields should show validation errors
    const lastNameInvalid = await basketPage.lastNameInput.evaluate(
      (el: HTMLInputElement) => !el.validity.valid
    );
    expect(lastNameInvalid).toBe(true);
  });
});

// --- Responsive Design ---

test.describe("REQ-07: Responsive Design", () => {
  test("TC-US018-010: Navigation collapses on mobile viewport", async ({
    page,
  }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    // On mobile, the hamburger toggler should be visible
    const toggler = page.locator(".navbar-toggler");
    await expect(toggler).toBeVisible();
  });

  test("TC-US018-011: Nav links hidden by default on mobile, visible after toggle", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    // Nav links should be collapsed (not visible) by default
    const sweetsLink = page.locator("a.nav-link", { hasText: "Sweets" });
    await expect(sweetsLink).not.toBeVisible();

    // Click hamburger to expand
    await page.locator(".navbar-toggler").click();

    // Now nav links should be visible
    await expect(sweetsLink).toBeVisible();
  });

  test("TC-US018-012: Products display correctly on mobile viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/sweets");

    // Products should still be visible on mobile
    const firstCard = page.locator(".col-lg-3").first();
    await expect(firstCard).toBeVisible();
  });
});
