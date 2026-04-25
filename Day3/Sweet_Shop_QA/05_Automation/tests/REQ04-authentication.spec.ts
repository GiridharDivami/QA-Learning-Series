/**
 * REQ-04: User Authentication
 * Test Cases: TC-US008-001 to TC-US008-007, TC-US009-001 to TC-US009-004
 * @see 03_Test_Design/Test_Cases/TC_REQ04_Authentication.md
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { VALID_USER, INVALID_USER } from "../fixtures/test-data";

test.describe("REQ-04: Login (US-REQ04-001)", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("TC-US008-001: Login page displays required fields", async () => {
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("TC-US008-002: Form accepts valid email and password", async () => {
    await loginPage.emailInput.fill(VALID_USER.email);
    await loginPage.passwordInput.fill(VALID_USER.password);
    await expect(loginPage.emailInput).toHaveValue(VALID_USER.email);
    await expect(loginPage.passwordInput).toHaveValue(VALID_USER.password);
  });

  test("TC-US008-003: Empty form submission triggers validation", async () => {
    await loginPage.submitEmptyForm();
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);
  });

  test("TC-US008-004: Login accessible via navigation", async ({ page }) => {
    await page.goto("/");
    await loginPage.navigateToLogin();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test("TC-US008-005: Successful login should redirect away from login page", async ({
    page,
  }) => {
    await loginPage.login(VALID_USER.email, VALID_USER.password);
    // User should be redirected away from /login after successful auth
    await expect(page).not.toHaveURL(/\/login/, { timeout: 5000 });
  });

  test("TC-US008-006: Login page should have a Register link", async ({
    page,
  }) => {
    await expect(
      page.getByRole("link", { name: /register|sign up|create account/i })
    ).toBeVisible();
  });

  test("TC-US008-007: Login page should have a Forgot Password link", async ({
    page,
  }) => {
    await expect(
      page.getByRole("link", { name: /forgot|reset password/i })
    ).toBeVisible();
  });
});

test.describe("REQ-04: Login Form Validation (US-REQ04-002)", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("TC-US009-001: Empty form applies was-validated class", async () => {
    await loginPage.submitEmptyForm();
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);
  });

  test("TC-US009-002: Invalid email format triggers validation", async () => {
    await loginPage.login(INVALID_USER.email, "somepassword");
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);
  });

  test("TC-US009-003: Empty password with valid email triggers validation", async () => {
    await loginPage.emailInput.fill(VALID_USER.email);
    await loginPage.loginButton.click();
    const validated = await loginPage.isFormValidated();
    expect(validated).toBe(true);
  });

  test("TC-US009-004: Form labels must have correct 'for' attributes", async ({
    page,
  }) => {
    const emailLabelFor = await page
      .locator("label:has-text('Email')")
      .first()
      .getAttribute("for");
    const emailInputId = await loginPage.emailInput.getAttribute("id");
    expect(emailLabelFor).toEqual(emailInputId);

    const pwLabelFor = await page
      .locator("label:has-text('Password')")
      .getAttribute("for");
    const pwInputId = await loginPage.passwordInput.getAttribute("id");
    expect(pwLabelFor).toEqual(pwInputId);
  });
});
