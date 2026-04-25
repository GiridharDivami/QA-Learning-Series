# Test Cases — REQ-01: Navigation & Home Page

| **Document Info**     |                        |
| --------------------- | ---------------------- |
| **Requirement ID**    | REQ-01                 |
| **Requirement Title** | Navigation & Home Page |
| **Author**            | QA Team                |
| **Created Date**      | 2026-04-25             |
| **Version**           | 1.0                    |
| **Status**            | Draft                  |

---

## 1. User Story: US-REQ01-001 — View Home Page

### TC-US001-001: Home page loads with correct title

| Field               | Detail                                                   |
| ------------------- | -------------------------------------------------------- |
| **Test Case ID**    | TC-US001-001                                             |
| **Linked Scenario** | TS-US001-01                                              |
| **Title**           | Verify home page title contains "Sweet Shop"             |
| **Priority**        | P1                                                       |
| **Severity**        | Critical                                                 |
| **Status**          | Not Executed                                             |
| **Preconditions**   | 1. Browser is open. 2. Internet connection is available. |

| Step # | Action                                | Test Data                             | Expected Result              |
| ------ | ------------------------------------- | ------------------------------------- | ---------------------------- |
| 1      | Navigate to the Sweet Shop home page. | URL: `https://sweetshop.netlify.app/` | Page loads successfully.     |
| 2      | Check the browser tab title.          | —                                     | Title contains "Sweet Shop". |

---

### TC-US001-002: Sale banner is displayed

| Field               | Detail                                             |
| ------------------- | -------------------------------------------------- |
| **Test Case ID**    | TC-US001-002                                       |
| **Linked Scenario** | TS-US001-02                                        |
| **Title**           | Verify "Sale now on" promotional banner is visible |
| **Priority**        | P1                                                 |
| **Severity**        | Major                                              |
| **Status**          | Not Executed                                       |
| **Preconditions**   | 1. Home page is loaded.                            |

| Step # | Action                        | Test Data                             | Expected Result                            |
| ------ | ----------------------------- | ------------------------------------- | ------------------------------------------ |
| 1      | Navigate to the home page.    | URL: `https://sweetshop.netlify.app/` | Page loads.                                |
| 2      | Look at the banner/hero area. | —                                     | Text "Sale now on" is visible on the page. |

---

### TC-US001-003: Four popular products are displayed

| Field               | Detail                                                                               |
| ------------------- | ------------------------------------------------------------------------------------ |
| **Test Case ID**    | TC-US001-003                                                                         |
| **Linked Scenario** | TS-US001-03                                                                          |
| **Title**           | Verify exactly 4 popular product cards are shown with name, price, and Add to Basket |
| **Priority**        | P1                                                                                   |
| **Severity**        | Critical                                                                             |
| **Status**          | Not Executed                                                                         |
| **Preconditions**   | 1. Home page is loaded.                                                              |

| Step # | Action                                          | Test Data               | Expected Result                             |
| ------ | ----------------------------------------------- | ----------------------- | ------------------------------------------- |
| 1      | Navigate to the home page.                      | URL: `/`                | Page loads.                                 |
| 2      | Scroll to the "Most Popular" section.           | —                       | Heading "Most Popular" is visible.          |
| 3      | Count the product cards in the popular section. | —                       | Exactly 4 product cards are displayed.      |
| 4      | Verify first product.                           | `Chocolate Cups, £1.00` | Product name and price are visible.         |
| 5      | Verify each card has an "Add to Basket" button. | —                       | All 4 cards have an "Add to Basket" button. |

---

### TC-US001-004: Browse sweets button is visible and functional

| Field               | Detail                                                 |
| ------------------- | ------------------------------------------------------ |
| **Test Case ID**    | TC-US001-004                                           |
| **Linked Scenario** | TS-US001-04                                            |
| **Title**           | Verify "Browse sweets" CTA button navigates to /sweets |
| **Priority**        | P1                                                     |
| **Severity**        | Major                                                  |
| **Status**          | Not Executed                                           |
| **Preconditions**   | 1. Home page is loaded.                                |

| Step # | Action                                    | Test Data | Expected Result                                |
| ------ | ----------------------------------------- | --------- | ---------------------------------------------- |
| 1      | Navigate to the home page.                | URL: `/`  | Page loads.                                    |
| 2      | Verify "Browse sweets" button is visible. | —         | Button is displayed.                           |
| 3      | Click the "Browse sweets" button.         | —         | Browser navigates to URL containing `/sweets`. |

---

### TC-US001-005: Basket badge shows 0 initially

| Field               | Detail                                              |
| ------------------- | --------------------------------------------------- |
| **Test Case ID**    | TC-US001-005                                        |
| **Linked Scenario** | TS-US001-05                                         |
| **Title**           | Verify basket badge displays "0" on fresh page load |
| **Priority**        | P1                                                  |
| **Severity**        | Major                                               |
| **Status**          | Not Executed                                        |
| **Preconditions**   | 1. Fresh browser session (no prior items added).    |

| Step # | Action                                        | Test Data | Expected Result     |
| ------ | --------------------------------------------- | --------- | ------------------- |
| 1      | Navigate to the home page in a fresh session. | URL: `/`  | Page loads.         |
| 2      | Check the basket badge in the navigation bar. | —         | Badge displays "0". |

---

### TC-US001-006: Add product to basket from home page

| Field               | Detail                                                               |
| ------------------- | -------------------------------------------------------------------- |
| **Test Case ID**    | TC-US001-006                                                         |
| **Linked Scenario** | TS-US005-02                                                          |
| **Title**           | Verify Add to Basket from home page popular section increments badge |
| **Priority**        | P1                                                                   |
| **Severity**        | Critical                                                             |
| **Status**          | Not Executed                                                         |
| **Preconditions**   | 1. Home page loaded. 2. Basket badge shows "0".                      |

| Step # | Action                                                      | Test Data                 | Expected Result              |
| ------ | ----------------------------------------------------------- | ------------------------- | ---------------------------- |
| 1      | Navigate to the home page.                                  | URL: `/`                  | Page loads, badge shows "0". |
| 2      | Click "Add to Basket" on the "Chocolate Cups" product card. | Product: `Chocolate Cups` | Basket badge changes to "1". |

---

## 2. User Story: US-REQ01-002 — Navigate Between Pages

### TC-US002-001: Navigate to Sweets page

| Field               | Detail                                      |
| ------------------- | ------------------------------------------- |
| **Test Case ID**    | TC-US002-001                                |
| **Linked Scenario** | TS-US002-01                                 |
| **Title**           | Verify Sweets nav link navigates to /sweets |
| **Priority**        | P1                                          |
| **Severity**        | Critical                                    |
| **Status**          | Not Executed                                |
| **Preconditions**   | 1. Home page is loaded.                     |

| Step # | Action                                         | Test Data | Expected Result                   |
| ------ | ---------------------------------------------- | --------- | --------------------------------- |
| 1      | Navigate to the home page.                     | URL: `/`  | Page loads.                       |
| 2      | Click the "Sweets" link in the navigation bar. | —         | URL changes to contain `/sweets`. |

---

### TC-US002-002: Navigate to About page

| Field               | Detail                                    |
| ------------------- | ----------------------------------------- |
| **Test Case ID**    | TC-US002-002                              |
| **Linked Scenario** | TS-US002-02                               |
| **Title**           | Verify About nav link navigates to /about |
| **Priority**        | P1                                        |
| **Severity**        | Major                                     |
| **Status**          | Not Executed                              |
| **Preconditions**   | 1. Home page is loaded.                   |

| Step # | Action                                        | Test Data | Expected Result                  |
| ------ | --------------------------------------------- | --------- | -------------------------------- |
| 1      | Navigate to the home page.                    | URL: `/`  | Page loads.                      |
| 2      | Click the "About" link in the navigation bar. | —         | URL changes to contain `/about`. |

---

### TC-US002-003: Navigate to Login page

| Field               | Detail                                    |
| ------------------- | ----------------------------------------- |
| **Test Case ID**    | TC-US002-003                              |
| **Linked Scenario** | TS-US002-03                               |
| **Title**           | Verify Login nav link navigates to /login |
| **Priority**        | P1                                        |
| **Severity**        | Major                                     |
| **Status**          | Not Executed                              |
| **Preconditions**   | 1. Home page is loaded.                   |

| Step # | Action                                        | Test Data | Expected Result                  |
| ------ | --------------------------------------------- | --------- | -------------------------------- |
| 1      | Navigate to the home page.                    | URL: `/`  | Page loads.                      |
| 2      | Click the "Login" link in the navigation bar. | —         | URL changes to contain `/login`. |

---

### TC-US002-004: Navigate to Basket page

| Field               | Detail                                      |
| ------------------- | ------------------------------------------- |
| **Test Case ID**    | TC-US002-004                                |
| **Linked Scenario** | TS-US002-04                                 |
| **Title**           | Verify Basket nav link navigates to /basket |
| **Priority**        | P1                                          |
| **Severity**        | Major                                       |
| **Status**          | Not Executed                                |
| **Preconditions**   | 1. Home page is loaded.                     |

| Step # | Action                                         | Test Data | Expected Result                   |
| ------ | ---------------------------------------------- | --------- | --------------------------------- |
| 1      | Navigate to the home page.                     | URL: `/`  | Page loads.                       |
| 2      | Click the "Basket" link in the navigation bar. | —         | URL changes to contain `/basket`. |

---

### TC-US002-005: Navigate home via logo

| Field               | Detail                                            |
| ------------------- | ------------------------------------------------- |
| **Test Case ID**    | TC-US002-005                                      |
| **Linked Scenario** | TS-US002-05                                       |
| **Title**           | Verify clicking Sweet Shop logo navigates to home |
| **Priority**        | P1                                                |
| **Severity**        | Major                                             |
| **Status**          | Not Executed                                      |
| **Preconditions**   | 1. User is on a non-home page (e.g., /sweets).    |

| Step # | Action                                             | Test Data      | Expected Result                    |
| ------ | -------------------------------------------------- | -------------- | ---------------------------------- |
| 1      | Navigate to the Sweets page.                       | URL: `/sweets` | Sweets page loads.                 |
| 2      | Click the "Sweet Shop" logo in the navigation bar. | —              | URL changes to the home page root. |

---

### TC-US002-006: All nav links visible on every page

| Field               | Detail                                                  |
| ------------------- | ------------------------------------------------------- |
| **Test Case ID**    | TC-US002-006                                            |
| **Linked Scenario** | TS-US002-06                                             |
| **Title**           | Verify navigation links are consistent across all pages |
| **Priority**        | P1                                                      |
| **Severity**        | Critical                                                |
| **Status**          | Not Executed                                            |
| **Preconditions**   | 1. Application is accessible.                           |

| Step # | Action                   | Test Data      | Expected Result                                         |
| ------ | ------------------------ | -------------- | ------------------------------------------------------- |
| 1      | Navigate to home page.   | URL: `/`       | "Sweets", "About", "Login", "Basket" links are visible. |
| 2      | Navigate to Sweets page. | URL: `/sweets` | Same nav links are visible.                             |
| 3      | Navigate to About page.  | URL: `/about`  | Same nav links are visible.                             |
| 4      | Navigate to Login page.  | URL: `/login`  | Same nav links are visible.                             |
| 5      | Navigate to Basket page. | URL: `/basket` | Same nav links are visible.                             |

---

## Traceability

| Story            | Test Cases                   | Count  |
| ---------------- | ---------------------------- | ------ |
| US-REQ01-001     | TC-US001-001 to TC-US001-006 | 6      |
| US-REQ01-002     | TC-US002-001 to TC-US002-006 | 6      |
| **REQ-01 Total** |                              | **12** |
