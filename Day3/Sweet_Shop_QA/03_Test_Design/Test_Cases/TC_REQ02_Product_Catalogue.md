# Test Cases — REQ-02: Product Browsing & Catalogue

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-02 |
| **Requirement Title** | Product Browsing & Catalogue |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ02-001 — Browse All Products

### TC-US004-001: Sweets page loads with heading

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-001 |
| **Linked Scenario** | TS-US004-01 |
| **Title** | Verify Sweets page displays "Browse Sweets" heading |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Application is accessible. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Check for the page heading. | — | A heading containing "Browse Sweets" is visible. |

---

### TC-US004-002: All 16 products are displayed

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-002 |
| **Linked Scenario** | TS-US004-02 |
| **Title** | Verify exactly 16 product cards are shown |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Count all product cards on the page. | Expected: `16` | Exactly 16 product cards are displayed. |

---

### TC-US004-003: Product cards show required information

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-003 |
| **Linked Scenario** | TS-US004-03 |
| **Title** | Verify each product card contains name, description, price, and Add to Basket button |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Inspect the "Chocolate Cups" product card. | — | Card displays product name "Chocolate Cups". |
| 3 | Check the product price. | — | Price "£1.00" is displayed. |
| 4 | Check for Add to Basket button. | — | "Add to Basket" button is present and visible. |

---

### TC-US004-004: Chocolate Cups listed at correct price

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-004 |
| **Linked Scenario** | TS-US004-04 |
| **Title** | Verify "Chocolate Cups" displays price "£1.00" |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Locate the "Chocolate Cups" product card. | — | Card is visible. |
| 3 | Check the displayed price. | Expected: `£1.00` | Price text contains "£1.00". |

---

### TC-US004-005: Sherbert Straws listed at correct price

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-005 |
| **Linked Scenario** | TS-US004-05 |
| **Title** | Verify "Sherbert Straws" displays price "£0.75" |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Locate the "Sherbert Straws" product card. | — | Card is visible. |
| 3 | Check the displayed price. | Expected: `£0.75` | Price text contains "£0.75". |

---

### TC-US004-006: Add to Basket button exists for each product

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US004-006 |
| **Linked Scenario** | TS-US004-03 |
| **Title** | Verify all product cards have an Add to Basket button |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Verify "Chocolate Cups" has Add to Basket button. | — | Button visible. |
| 3 | Verify "Bon Bons" has Add to Basket button. | — | Button visible. |

---

## 2. User Story: US-REQ02-002 — Navigate to Catalogue from Home

### TC-US003-001: Browse Sweets button navigates to catalogue

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-001 |
| **Linked Scenario** | TS-US003-01 |
| **Title** | Verify "Browse sweets" home page button navigates to /sweets |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Home page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the home page. | URL: `/` | Home page loads. |
| 2 | Click the "Browse sweets" button. | — | Browser navigates to URL containing `/sweets`. |
| 3 | Verify all products are visible. | Expected count: `16` | 16 product cards are displayed. |

---

## Traceability

| Story | Test Cases | Count |
|-------|-----------|-------|
| US-REQ02-001 | TC-US004-001 to TC-US004-006 | 6 |
| US-REQ02-002 | TC-US003-001 | 1 |
| **REQ-02 Total** | | **7** |
