/**
 * REQ-04: Security Edge Cases
 * XSS, SQL injection, input sanitization
 * @see 03_Test_Design/Edge_Cases/EC_REQ04_Authentication.md
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("REQ-04: Security — Login Form", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("EC-US008-001: XSS attempt in email field", async ({ page }) => {
    await loginPage.emailInput.fill("<script>alert('XSS')</script>");
    await loginPage.passwordInput.fill("Test1234!");
    await loginPage.loginButton.click();

    // No JavaScript alert should execute
    // The input should be treated as plain text and rejected by email validation
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);

    // Verify no script executed by checking page is still functional
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("EC-US008-002: SQL injection in email field", async ({ page }) => {
    await loginPage.emailInput.fill("' OR 1=1; DROP TABLE users; --");
    await loginPage.passwordInput.fill("anything");
    await loginPage.loginButton.click();

    // Should be rejected by email format validation
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);

    // Page should remain functional
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("EC-US008-004: Spaces-only input in both fields", async ({ page }) => {
    await loginPage.emailInput.fill("   ");
    await loginPage.passwordInput.fill("   ");
    await loginPage.loginButton.click();

    // Whitespace-only should be treated as invalid
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);
  });
});
