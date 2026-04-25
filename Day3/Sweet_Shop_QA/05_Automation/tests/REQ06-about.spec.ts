/**
 * REQ-06: About Page
 * Test Cases: TC-US014-001 to TC-US014-003
 * @see 03_Test_Design/Test_Cases/TC_REQ06_About.md
 */
import { test, expect } from "@playwright/test";
import { AboutPage } from "../pages/AboutPage";

test.describe("REQ-06: About Page (US-REQ06-001)", () => {
  let aboutPage: AboutPage;

  test.beforeEach(async ({ page }) => {
    aboutPage = new AboutPage(page);
    await aboutPage.goto();
  });

  test("TC-US014-001: About page displays heading", async () => {
    await expect(aboutPage.pageHeading).toBeVisible();
  });

  test("TC-US014-002: 20% Off promo banner should be visible to user", async () => {
    // Promotional content should be visible, not hidden in the DOM
    await expect(aboutPage.promoBanner).toBeVisible();
  });

  test("TC-US014-003: About page accessible via navigation", async ({
    page,
  }) => {
    await page.goto("/");
    await aboutPage.navigateToAbout();
    await expect(page).toHaveURL(/\/about/);
    await expect(aboutPage.pageHeading).toBeVisible();
  });
});
