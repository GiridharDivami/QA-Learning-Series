# User Stories — Sweet Shop Web Application

> This document is the **source of truth** for all downstream QA artifacts.
> Every test scenario, test case, edge case, and bug report traces back to a user story ID defined here.
>
> **IMPORTANT:** These stories describe **expected behaviour** for a production-quality e-commerce application. When the app deviates from these criteria, it is a **defect**.

---

## How to Read This Document

Each user story follows this format:

| Field | Description |
|-------|-------------|
| **Story ID** | Unique identifier: `US-REQXX-XXX` |
| **Requirement** | Parent requirement ID |
| **User Story** | As a [role], I want to [action], so that [goal] |
| **Acceptance Criteria** | Given/When/Then (testable conditions) |
| **Priority** | P1 (release blocker) to P4 (nice-to-have) |

---

## Application Overview

**Sweet Shop** is an e-commerce web application (https://sweetshop.netlify.app/) where customers can browse confectionery products, add them to a basket, and complete a purchase through checkout.

**Pages:** Home, Sweets Catalogue, Login, Basket & Checkout, About

**Roles:** Customer (anonymous), Registered User (authenticated)

---

## REQ-01: Navigation & Home Page

---

### US-REQ01-001 — View Home Page

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ01-001` |
| **Requirement** | `REQ-01` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **see the Sweet Shop home page with a promotional banner and popular products**, so that **I can discover the shop's offerings and current promotions**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I navigate to the Sweet Shop URL, **When** the page loads, **Then** the page title contains "Sweet Shop". |
| AC-2 | **Given** I am on the home page, **When** I look at the banner area, **Then** I see a clearly **visible** promotional banner (not hidden in the DOM). |
| AC-3 | **Given** I am on the home page, **When** I scroll to the product section, **Then** I see a "Most Popular" heading with exactly 4 product cards, each showing: product image, name, description, price in £, and an "Add to Basket" button. |
| AC-4 | **Given** I am on the home page, **When** I look at the call-to-action area, **Then** I see a "Browse sweets" button that links to the sweets catalogue. |
| AC-5 | **Given** I am on the home page, **When** I click "Add to Basket" on a product, **Then** I receive a **visual confirmation** (toast, animation, or badge highlight) that the item was added. |

---

### US-REQ01-002 — Navigate Between Pages

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ01-002` |
| **Requirement** | `REQ-01` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **navigate between all pages using the navigation bar**, so that **I can access any section of the site from any page**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on any page, **When** I look at the navigation bar, **Then** I see links for "Sweets", "About", "Login", and "Basket" with an item count badge showing the current basket count. |
| AC-2 | **Given** I am on any page, **When** I click any navigation link, **Then** I am taken to the correct page (`/sweets`, `/about`, `/login`, `/basket`). |
| AC-3 | **Given** I am on any non-home page, **When** I click the "Sweet Shop" logo, **Then** I am taken back to the home page. |
| AC-4 | **Given** I am on any page, **When** I look at the navigation, **Then** the **currently active page** is visually highlighted/distinguished from other links. |
| AC-5 | **Given** I navigate to a **non-existent URL** (e.g., `/nonexistent`), **When** the page loads, **Then** I see a user-friendly 404 error page with navigation back to the home page. |
| AC-6 | **Given** I am viewing on a **mobile device** (< 768px), **When** I look at the navigation, **Then** it collapses into a hamburger menu that expands on click. |

---

## REQ-02: Product Browsing & Catalogue

---

### US-REQ02-001 — Browse All Products

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-001` |
| **Requirement** | `REQ-02` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **browse the full catalogue of sweets**, so that **I can see all available products with their prices and descriptions**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I navigate to the Sweets page, **When** the page loads, **Then** I see a clear page heading identifying the catalogue. |
| AC-2 | **Given** I am on the Sweets page, **When** I count the product cards, **Then** all products are displayed (currently 16). |
| AC-3 | **Given** I am on the Sweets page, **When** I look at any product card, **Then** it shows: a **loaded product image** (no broken images), product name, description, price in £, and an "Add to Basket" button. |
| AC-4 | **Given** I am on the Sweets page, **When** I check product prices, **Then** "Chocolate Cups" shows "£1.00" and "Sherbert Straws" shows "£0.75". |
| AC-5 | **Given** I am on the Sweets page, **When** I look at the "Add to Basket" buttons, **Then** each button is a **proper interactive element** (a `<button>` or an `<a>` with a valid `href` or `role="button"`) — not a non-semantic element. |

---

### US-REQ02-002 — Navigate to Catalogue from Home

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-002` |
| **Requirement** | `REQ-02` |
| **Priority** | `P2` |

**User Story:**
As a **customer**, I want to **click "Browse sweets" on the home page**, so that **I can access the full product catalogue**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the home page, **When** I click "Browse sweets", **Then** I am navigated to `/sweets` with all products visible. |

---

## REQ-03: Shopping Basket Management

---

### US-REQ03-001 — Add Product to Basket

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-001` |
| **Requirement** | `REQ-03` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **add products to my basket**, so that **I can collect items I wish to purchase**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on any page with products, **When** I click "Add to Basket", **Then** the nav basket badge increments by 1. |
| AC-2 | **Given** my basket is empty (badge "0"), **When** I add my first item, **Then** the badge changes to "1". |
| AC-3 | **Given** I add multiple different products, **When** I check the badge, **Then** it reflects the total number of items added. |
| AC-4 | **Given** I add the same product twice, **When** I check the badge, **Then** the count reflects 2 (each click = 1 item). |
| AC-5 | **Given** I add items to my basket, **When** I **refresh the page**, **Then** the basket state **persists** (items are not lost). |

---

### US-REQ03-002 — View Basket Contents

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-002` |
| **Requirement** | `REQ-03` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **view my basket with all added items and their details**, so that **I can review my order before checkout**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I navigate to the Basket page, **When** the page loads, **Then** I see the heading "Your Basket". |
| AC-2 | **Given** I have added items, **When** I view the basket, **Then** I see each item's **name, price, and quantity**. |
| AC-3 | **Given** I have added items, **When** I view the basket, **Then** I see a correct **subtotal** calculated from item prices. |
| AC-4 | **Given** I have no items, **When** I view the basket, **Then** the badge shows "0" and the total shows "£0.00". |

---

### US-REQ03-003 — Empty the Basket

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-003` |
| **Requirement** | `REQ-03` |
| **Priority** | `P2` |

**User Story:**
As a **customer**, I want to **empty my entire basket with a confirmation step**, so that **I don't accidentally lose my selections**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look for basket actions, **Then** I see an "Empty Basket" option. |
| AC-2 | **Given** I click "Empty Basket", **When** the confirmation dialog appears, **Then** I can confirm or cancel the action. |
| AC-3 | **Given** I confirm emptying, **When** the basket clears, **Then** all items are removed, the item list is empty, the total shows "£0.00", **and** the nav badge resets to "0". |
| AC-4 | **Given** I cancel the confirmation, **When** I return to the basket, **Then** all items remain unchanged. |
| AC-5 | **Given** I emptied my basket, **When** I navigate to other pages and return, **Then** the basket remains empty (badge "0"). |

---

## REQ-04: User Authentication

---

### US-REQ04-001 — Login with Email and Password

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ04-001` |
| **Requirement** | `REQ-04` |
| **Priority** | `P1` |

**User Story:**
As a **registered user**, I want to **log in with my email and password**, so that **I can access my account and personalised features**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Login page, **When** the page loads, **Then** I see an email field with label, a password field with label, and a "Login" button. |
| AC-2 | **Given** I enter valid credentials, **When** I click "Login", **Then** I am **redirected** to my account dashboard or the home page with a logged-in state. |
| AC-3 | **Given** I enter invalid credentials, **When** I click "Login", **Then** I see a **meaningful error message** (e.g., "Invalid email or password") without revealing which field is wrong. |
| AC-4 | **Given** I am on the Login page, **When** I look for account links, **Then** I see a **"Register"** link and a **"Forgot Password"** link. |

---

### US-REQ04-002 — Login Form Validation

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ04-002` |
| **Requirement** | `REQ-04` |
| **Priority** | `P1` |

**User Story:**
As a **user**, I want to **see clear validation messages on invalid form submission**, so that **I know exactly what to correct**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I click "Login" with both fields empty, **When** validation fires, **Then** both fields show clear error messages. |
| AC-2 | **Given** I enter an invalid email format, **When** I submit, **Then** the email field shows an error state with a descriptive message. |
| AC-3 | **Given** I enter a valid email but empty password, **When** I submit, **Then** only the password field shows an error. |
| AC-4 | **Given** I look at the form fields, **When** I inspect the HTML, **Then** every `<label>` element's `for` attribute correctly matches its associated `<input>` element's `id`. |
| AC-5 | **Given** I am on the Login page, **When** I press Tab, **Then** focus moves through email → password → Login button in logical order (keyboard accessible). |

---

## REQ-05: Checkout Process

---

### US-REQ05-001 — Select Delivery Option

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-001` |
| **Requirement** | `REQ-05` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **choose a delivery method**, so that **I can decide how to receive my order and see the cost reflected**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look at delivery options, **Then** I see "Collect (FREE)" and "Standard Shipping (£1.99)" as selectable radio buttons. |
| AC-2 | **Given** I click on a delivery radio button **or its label**, **When** the selection registers, **Then** the correct option is checked (the label click should not be intercepted/blocked). |
| AC-3 | **Given** I select "Standard Shipping", **When** I check the order total, **Then** £1.99 is **added to the basket subtotal**. |
| AC-4 | **Given** I switch from "Standard Shipping" to "Collect", **When** I check the total, **Then** the £1.99 shipping cost is **removed**. |

---

### US-REQ05-002 — Apply Promo Code

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-002` |
| **Requirement** | `REQ-05` |
| **Priority** | `P3` |

**User Story:**
As a **customer**, I want to **apply a promo code at checkout**, so that **I can receive a discount**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look at the promo section, **Then** I see a promo code input field and a "Redeem" button. |
| AC-2 | **Given** I enter an invalid promo code, **When** I click "Redeem", **Then** I see a clear error message (e.g., "Invalid promo code"). |
| AC-3 | **Given** I enter a valid promo code, **When** I click "Redeem", **Then** the discount is applied and reflected in the order total. |

---

### US-REQ05-003 — Fill Billing Address

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-003` |
| **Requirement** | `REQ-05` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **enter my billing address**, so that **my order can be processed correctly**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look at the billing section, **Then** I see properly labelled fields for: First name, Last name, Email, Address, Country, City, and Zip. |
| AC-2 | **Given** I inspect the billing form HTML, **When** I check the `<label>` elements, **Then** every label's `for` attribute matches its input's `id` (no mismatches). |
| AC-3 | **Given** I inspect the billing form, **When** I check input `id` attributes, **Then** each input has a **unique** `id` (no duplicates). |
| AC-4 | **Given** I fill all fields with valid data, **When** I check each field, **Then** each retains the entered value. |
| AC-5 | **Given** I open the City dropdown, **When** I review the options, **Then** all city names are **spelled correctly** (e.g., "Swansea" not "Swansow"). |
| AC-6 | **Given** I leave required fields empty, **When** I submit, **Then** validation messages appear for each empty required field. |

---

### US-REQ05-004 — Enter Payment Details

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-004` |
| **Requirement** | `REQ-05` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **enter my payment card details**, so that **I can pay for my order**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look at the payment section, **Then** I see properly labelled fields for: Name on card, Credit card number, Expiration, and CVV. |
| AC-2 | **Given** I inspect the payment form, **When** I check each `<label>` element's `for` attribute, **Then** it correctly points to the associated input's `id` (CVV label must point to the CVV input, not the Expiration input). |
| AC-3 | **Given** I fill all payment fields, **When** I check each, **Then** each retains the entered value. |
| AC-4 | **Given** I leave payment fields empty, **When** I submit, **Then** validation messages appear for each empty field. |

---

### US-REQ05-005 — Submit Checkout

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-005` |
| **Requirement** | `REQ-05` |
| **Priority** | `P1` |

**User Story:**
As a **customer**, I want to **submit my order**, so that **my purchase is confirmed**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Basket page, **When** I look at the form, **Then** I see a "Continue to checkout" button. |
| AC-2 | **Given** all fields are valid AND I have items in my basket, **When** I click "Continue to checkout", **Then** I am taken to an **order confirmation page** showing my order summary and a confirmation message. |
| AC-3 | **Given** required fields are empty, **When** I submit, **Then** validation prevents submission and highlights all invalid fields. |
| AC-4 | **Given** I have **no items** in my basket, **When** I try to checkout, **Then** the system **prevents submission** with a message like "Your basket is empty." |
| AC-5 | **Given** I have completed a successful checkout, **When** I return to the basket, **Then** the basket is **emptied** and the badge shows "0". |

---

## REQ-06: About Page

---

### US-REQ06-001 — View About Page

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ06-001` |
| **Requirement** | `REQ-06` |
| **Priority** | `P3` |

**User Story:**
As a **customer**, I want to **view information about the Sweet Shop**, so that **I understand the project**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I navigate to the About page, **When** the page loads, **Then** I see the heading "Sweet Shop Project". |
| AC-2 | **Given** I am on the About page, **When** I look at the promotional area, **Then** the "20% Off" banner is **visible to the user** (not hidden in the DOM). |
| AC-3 | **Given** I am on the About page, **When** I look at the content, **Then** the page describes the Sweet Shop project. |

---

## REQ-07: Accessibility & HTML Standards

---

### US-REQ07-001 — Accessible Form Controls

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ07-001` |
| **Requirement** | `REQ-07` |
| **Priority** | `P1` |

**User Story:**
As a **user with assistive technology**, I want **all form labels to be correctly associated with their inputs**, so that **screen readers can announce field names properly**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on any page with a form, **When** I inspect every `<label>` element, **Then** its `for` attribute matches the `id` of the associated `<input>`. |
| AC-2 | **Given** I am on any page with a form, **When** I check all `<input>` elements, **Then** no two inputs share the same `id`. |
| AC-3 | **Given** I am on any page, **When** I use only the keyboard (Tab / Shift+Tab / Enter), **Then** I can navigate through and submit all forms without a mouse. |
| AC-4 | **Given** I am on any page with images, **When** I check `<img>` tags, **Then** every image has a meaningful `alt` attribute. |

---

## Story Summary

| Requirement | Stories | P1 | P2 | P3 |
|-------------|---------|----|----|-----|
| REQ-01: Navigation & Home Page | 2 | 2 | 0 | 0 |
| REQ-02: Product Browsing & Catalogue | 2 | 1 | 1 | 0 |
| REQ-03: Shopping Basket Management | 3 | 2 | 1 | 0 |
| REQ-04: User Authentication | 2 | 2 | 0 | 0 |
| REQ-05: Checkout Process | 5 | 4 | 0 | 1 |
| REQ-06: About Page | 1 | 0 | 0 | 1 |
| REQ-07: Accessibility & HTML Standards | 1 | 1 | 0 | 0 |
| **Total** | **16** | **12** | **2** | **2** |
