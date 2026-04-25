# Phase 3: Test Scenarios — Sweet Shop Web Application

## Purpose

Test Scenarios define **what to test** at a high level. Each scenario maps to a user story and describes a user situation or feature area to be validated. Detailed **how to test** steps are in the [Test_Cases/](Test_Cases/) folder.

> **Naming Convention:** `TS-USXXX-XX` — links to user story ID
> Example: `TS-US001-01` is the 1st test scenario for `US-REQ01-001`

---

## REQ-01: Navigation & Home Page

### US-REQ01-001 — View Home Page

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US001-01 | Verify home page loads with correct title containing "Sweet Shop" | Positive | P1 |
| TS-US001-02 | Verify "Sale now on" promotional banner is displayed | Positive | P1 |
| TS-US001-03 | Verify exactly 4 popular product cards are displayed with name, price, and Add to Basket button | Positive | P1 |
| TS-US001-04 | Verify "Browse sweets" call-to-action button is visible and links to /sweets | Positive | P1 |
| TS-US001-05 | Verify basket badge shows "0" on initial page load | Positive | P1 |

### US-REQ01-002 — Navigate Between Pages

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US002-01 | Verify clicking "Sweets" nav link navigates to /sweets | Positive | P1 |
| TS-US002-02 | Verify clicking "About" nav link navigates to /about | Positive | P1 |
| TS-US002-03 | Verify clicking "Login" nav link navigates to /login | Positive | P1 |
| TS-US002-04 | Verify clicking "Basket" nav link navigates to /basket | Positive | P1 |
| TS-US002-05 | Verify clicking the "Sweet Shop" logo navigates to the home page | Positive | P1 |
| TS-US002-06 | Verify all navigation links are visible on every page | Positive | P1 |

---

## REQ-02: Product Browsing & Catalogue

### US-REQ02-001 — Browse All Products

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US004-01 | Verify Sweets page loads with "Browse Sweets" heading | Positive | P1 |
| TS-US004-02 | Verify exactly 16 product cards are displayed on the Sweets page | Positive | P1 |
| TS-US004-03 | Verify each product card shows name, description, price, and Add to Basket button | Positive | P1 |
| TS-US004-04 | Verify "Chocolate Cups" is listed with price "£1.00" | Positive | P1 |
| TS-US004-05 | Verify "Sherbert Straws" is listed with price "£0.75" | Positive | P1 |
| TS-US004-06 | Verify "Wham Bars" is listed with price "£0.15" (lowest price product) | Positive | P2 |
| TS-US004-07 | Verify "Swansea Mixture" is listed with price "£1.50" (highest price product) | Positive | P2 |

### US-REQ02-002 — Navigate to Catalogue from Home

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US003-01 | Verify clicking "Browse sweets" button on home page navigates to /sweets | Positive | P2 |
| TS-US003-02 | Verify all 16 products are visible after navigating from the home page CTA | Positive | P2 |

---

## REQ-03: Shopping Basket Management

### US-REQ03-001 — Add Product to Basket

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US005-01 | Verify clicking Add to Basket on Sweets page increments badge by 1 | Positive | P1 |
| TS-US005-02 | Verify clicking Add to Basket on Home page popular section increments badge by 1 | Positive | P1 |
| TS-US005-03 | Verify basket badge changes from "0" to "1" when first item is added | Positive | P1 |
| TS-US005-04 | Verify adding multiple different products increments badge correctly | Positive | P1 |
| TS-US005-05 | Verify adding the same product twice increments badge to "2" | Positive | P2 |

### US-REQ03-002 — View Basket Contents

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US006-01 | Verify Basket page displays "Your Basket" heading | Positive | P1 |
| TS-US006-02 | Verify basket badge reflects correct item count after adding items | Positive | P1 |
| TS-US006-03 | Verify empty basket shows badge count "0" | Positive | P1 |

### US-REQ03-003 — Empty the Basket

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US007-01 | Verify "Empty Basket" link is visible on Basket page | Positive | P2 |
| TS-US007-02 | Verify clicking "Empty Basket" resets badge to "0" | Positive | P2 |
| TS-US007-03 | Verify basket remains empty after navigating away and returning | Positive | P2 |

---

## REQ-04: User Authentication

### US-REQ04-001 — Login with Email and Password

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US008-01 | Verify Login page displays email field, password field, and Login button | Positive | P1 |
| TS-US008-02 | Verify form accepts valid email and password input | Positive | P1 |
| TS-US008-03 | Verify form submission with empty fields triggers validation | Negative | P1 |
| TS-US008-04 | Verify Login page is accessible via navigation link | Positive | P1 |

### US-REQ04-002 — Login Form Validation

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US009-01 | Verify submitting empty form applies `was-validated` class | Negative | P1 |
| TS-US009-02 | Verify invalid email format triggers email field validation error | Negative | P1 |
| TS-US009-03 | Verify empty password with valid email triggers password validation only | Negative | P1 |

---

## REQ-05: Checkout Process

### US-REQ05-001 — Select Delivery Option

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US010-01 | Verify "Collect (FREE)" radio option is visible | Positive | P1 |
| TS-US010-02 | Verify "Standard Shipping (£1.99)" radio option is visible | Positive | P1 |
| TS-US010-03 | Verify selecting Collect checks the collect radio and unchecks shipping | Positive | P1 |

### US-REQ05-002 — Apply Promo Code

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US010A-01 | Verify promo code input field and Redeem button are visible | Positive | P3 |

### US-REQ05-003 — Fill Billing Address

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US011-01 | Verify all billing address fields are visible (first name, last name, email, address, country, city, zip) | Positive | P1 |
| TS-US011-02 | Verify billing fields accept valid test data and retain values | Positive | P1 |
| TS-US011-03 | Verify Country dropdown contains "United Kingdom" | Positive | P1 |
| TS-US011-04 | Verify City dropdown contains "Bristol", "Cardiff", "Swansow" | Positive | P1 |
| TS-US011-05 | Verify empty required billing fields trigger validation on submit | Negative | P1 |

### US-REQ05-004 — Enter Payment Details

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US012-01 | Verify all payment fields are visible (name on card, card number, expiration, CVV) | Positive | P1 |
| TS-US012-02 | Verify payment fields accept valid test data and retain values | Positive | P1 |
| TS-US012-03 | Verify empty required payment fields trigger validation on submit | Negative | P1 |

### US-REQ05-005 — Submit Checkout

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US013-01 | Verify "Continue to checkout" button is visible | Positive | P1 |
| TS-US013-02 | Verify submitting checkout with all valid data does not show validation errors | Positive | P1 |
| TS-US013-03 | Verify submitting checkout with missing fields shows validation errors | Negative | P1 |

---

## REQ-06: About Page

### US-REQ06-001 — View About Page

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US014-01 | Verify About page displays "Sweet Shop Project" heading | Positive | P3 |
| TS-US014-02 | Verify About page displays "20% Off" promotional banner | Positive | P3 |
| TS-US014-03 | Verify About page is accessible via navigation link | Positive | P3 |

---

## Scenario Summary

| Requirement | Stories | Scenarios | P1 | P2 | P3 |
|-------------|---------|-----------|----|----|-----|
| REQ-01: Navigation & Home | 2 | 11 | 10 | 0 | 1 |
| REQ-02: Product Catalogue | 2 | 9 | 5 | 4 | 0 |
| REQ-03: Basket Management | 3 | 11 | 6 | 5 | 0 |
| REQ-04: Authentication | 2 | 7 | 7 | 0 | 0 |
| REQ-05: Checkout | 5 | 13 | 11 | 0 | 2 |
| REQ-06: About | 1 | 3 | 0 | 0 | 3 |
| **Total** | **15** | **54** | **39** | **9** | **6** |
