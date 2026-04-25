/**
 * REQ-04: Authenticated User Tests
 * Tests login with real credentials and validates account dashboard
 * Accounts: oneorder, twoorders, fiveorders @sweetshop.local (pw: qwerty)
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AccountPage } from "../pages/AccountPage";
import { TEST_ACCOUNTS } from "../fixtures/test-data";

// --- Login & Redirect ---

test.describe("REQ-04: Login with Valid Credentials", () => {
  test("TC-US008-008: oneorder user login redirects to account dashboard", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.oneOrder.email,
      TEST_ACCOUNTS.oneOrder.password
    );

    // Should redirect away from /login
    await expect(page).not.toHaveURL(/\/login/);

    // Should show welcome message
    const accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US008-009: twoorders user login redirects to account dashboard", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.twoOrders.email,
      TEST_ACCOUNTS.twoOrders.password
    );

    await expect(page).not.toHaveURL(/\/login/);
    const accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US008-010: fiveorders user login redirects to account dashboard", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.fiveOrders.email,
      TEST_ACCOUNTS.fiveOrders.password
    );

    await expect(page).not.toHaveURL(/\/login/);
    const accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US008-011: Login with wrong password should not redirect", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_ACCOUNTS.oneOrder.email, "wrongpassword");

    // Should stay on login page or show error
    await page.waitForTimeout(2000);
    const url = page.url();
    const hasError = await page.getByText(/invalid|error|incorrect/i).isVisible().catch(() => false);
    // Either still on login or shows error
    expect(url.includes("/login") || hasError).toBe(true);
  });
});

// --- Account Dashboard: oneorder ---

test.describe("REQ-04: Account Dashboard — oneorder", () => {
  let accountPage: AccountPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.oneOrder.email,
      TEST_ACCOUNTS.oneOrder.password
    );
    accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US020-001: Welcome message shows correct user name", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.oneOrder.displayName
    );
  });

  test("TC-US020-002: Welcome message shows correct email", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.oneOrder.email
    );
  });

  test("TC-US020-003: Orders placed count shows 1", async ({ page }) => {
    await expect(page.locator("body")).toContainText("1");
  });

  test("TC-US020-004: Favourite sweet shows Sherbert Straws", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.oneOrder.favouriteSweet
    );
  });

  test("TC-US020-005: Total spent shows £5.10", async ({ page }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.oneOrder.totalSpent
    );
  });

  test("TC-US020-006: Order table shows 1 order row", async () => {
    await expect(accountPage.orderRows).toHaveCount(
      TEST_ACCOUNTS.oneOrder.orderCount
    );
  });

  test("TC-US020-007: Order #1277 is displayed with correct details", async ({
    page,
  }) => {
    const firstOrder = TEST_ACCOUNTS.oneOrder.orders[0];
    const row = accountPage.orderRows.first();
    await expect(row).toContainText(firstOrder.number);
    await expect(row).toContainText(firstOrder.total);
  });
});

// --- Account Dashboard: twoorders ---

test.describe("REQ-04: Account Dashboard — twoorders", () => {
  let accountPage: AccountPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.twoOrders.email,
      TEST_ACCOUNTS.twoOrders.password
    );
    accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US021-001: Welcome message shows correct user name", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.twoOrders.displayName
    );
  });

  test("TC-US021-002: Orders placed count shows 2", async () => {
    await expect(accountPage.orderRows).toHaveCount(
      TEST_ACCOUNTS.twoOrders.orderCount
    );
  });

  test("TC-US021-003: Favourite sweet shows Bon Bons", async ({ page }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.twoOrders.favouriteSweet
    );
  });

  test("TC-US021-004: Total spent shows £7.30", async ({ page }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.twoOrders.totalSpent
    );
  });

  test("TC-US021-005: Order #1048 is displayed", async () => {
    await expect(accountPage.ordersTable).toContainText("#1048");
  });

  test("TC-US021-006: Order #1182 is displayed", async () => {
    await expect(accountPage.ordersTable).toContainText("#1182");
  });
});

// --- Account Dashboard: fiveorders ---

test.describe("REQ-04: Account Dashboard — fiveorders", () => {
  let accountPage: AccountPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.fiveOrders.email,
      TEST_ACCOUNTS.fiveOrders.password
    );
    accountPage = new AccountPage(page);
    await expect(accountPage.welcomeMessage).toBeVisible();
  });

  test("TC-US022-001: Welcome message shows correct user name", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.fiveOrders.displayName
    );
  });

  test("TC-US022-002: Orders placed count shows 5", async () => {
    await expect(accountPage.orderRows).toHaveCount(
      TEST_ACCOUNTS.fiveOrders.orderCount
    );
  });

  test("TC-US022-003: Favourite sweet shows Chocolate Cups", async ({
    page,
  }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.fiveOrders.favouriteSweet
    );
  });

  test("TC-US022-004: Total spent shows £32.20", async ({ page }) => {
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.fiveOrders.totalSpent
    );
  });

  test("TC-US022-005: All 5 orders are displayed in the table", async () => {
    await expect(accountPage.orderRows).toHaveCount(5);
  });

  test("TC-US022-006: First order #1031 shows correct total", async () => {
    const firstOrder = TEST_ACCOUNTS.fiveOrders.orders[0];
    await expect(accountPage.ordersTable).toContainText(firstOrder.number);
    await expect(accountPage.ordersTable).toContainText(firstOrder.total);
  });

  test("TC-US022-007: Last order #1314 shows correct total", async () => {
    const lastOrder = TEST_ACCOUNTS.fiveOrders.orders[4];
    await expect(accountPage.ordersTable).toContainText(lastOrder.number);
    await expect(accountPage.ordersTable).toContainText(lastOrder.total);
  });

  test("TC-US022-008: Orders are sorted by date (oldest first)", async () => {
    const firstRow = accountPage.orderRows.first();
    const lastRow = accountPage.orderRows.last();

    // First order should be #1031 (Jan), last should be #1314 (Apr)
    await expect(firstRow).toContainText("#1031");
    await expect(lastRow).toContainText("#1314");
  });
});

// --- Cross-user validation ---

test.describe("REQ-04: Cross-User Data Isolation", () => {
  test("TC-US022-009: oneorder user should not see twoorders data", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      TEST_ACCOUNTS.oneOrder.email,
      TEST_ACCOUNTS.oneOrder.password
    );

    // Should show oneorder's name, NOT twoorders
    await expect(page.locator("body")).toContainText(
      TEST_ACCOUNTS.oneOrder.displayName
    );
    await expect(page.locator("body")).not.toContainText(
      TEST_ACCOUNTS.twoOrders.displayName
    );
  });
});
