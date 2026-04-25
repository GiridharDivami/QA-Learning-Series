# Test Cases — REQ-03: Shopping Basket Management

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-03 |
| **Requirement Title** | Shopping Basket Management |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ03-001 — Add Product to Basket

### TC-US005-001: Add product from Sweets page

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US005-001 |
| **Linked Scenario** | TS-US005-01 |
| **Title** | Verify Add to Basket on Sweets page increments badge by 1 |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page loaded. 2. Basket is empty (badge shows "0"). |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Sweets page. | URL: `/sweets` | Page loads, badge shows "0". |
| 2 | Click "Add to Basket" on "Jellies". | Product: `Jellies` | Basket badge changes to "1". |

---

### TC-US005-002: Add product from Home page

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US005-002 |
| **Linked Scenario** | TS-US005-02 |
| **Title** | Verify Add to Basket on Home page popular section increments badge |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Home page loaded. 2. Basket is empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the home page. | URL: `/` | Page loads, badge shows "0". |
| 2 | Click "Add to Basket" on "Chocolate Cups". | Product: `Chocolate Cups` | Basket badge changes to "1". |

---

### TC-US005-003: First item changes badge from 0 to 1

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US005-003 |
| **Linked Scenario** | TS-US005-03 |
| **Title** | Verify badge changes from "0" to "1" when first item is added |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Fresh browser session. 2. No items in basket. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Sweets page in fresh session. | URL: `/sweets` | Badge shows "0". |
| 2 | Verify badge is "0". | — | Badge text is "0". |
| 3 | Click "Add to Basket" on any product. | Product: `Bon Bons` | Badge changes from "0" to "1". |

---

### TC-US005-004: Adding multiple different products

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US005-004 |
| **Linked Scenario** | TS-US005-04 |
| **Title** | Verify adding multiple different products increments badge correctly |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page loaded. 2. Basket is empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Sweets page. | URL: `/sweets` | Badge shows "0". |
| 2 | Click "Add to Basket" on "Chocolate Cups". | — | Badge shows "1". |
| 3 | Click "Add to Basket" on "Bon Bons". | — | Badge shows "2". |

---

### TC-US005-005: Adding same product twice

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US005-005 |
| **Linked Scenario** | TS-US005-05 |
| **Title** | Verify adding same product twice increments badge to 2 |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Sweets page loaded. 2. Basket is empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Sweets page. | URL: `/sweets` | Badge shows "0". |
| 2 | Click "Add to Basket" on "Chocolate Cups". | — | Badge shows "1". |
| 3 | Click "Add to Basket" on "Chocolate Cups" again. | — | Badge shows "2". |

---

## 2. User Story: US-REQ03-002 — View Basket Contents

### TC-US006-001: Basket page heading

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US006-001 |
| **Linked Scenario** | TS-US006-01 |
| **Title** | Verify Basket page displays "Your Basket" heading |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Application is accessible. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Check for the page heading. | — | Heading containing "Your Basket" is visible. |

---

### TC-US006-002: Badge reflects added items on basket page

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US006-002 |
| **Linked Scenario** | TS-US006-02 |
| **Title** | Verify basket badge shows correct count after adding items |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket is empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Sweets page. | URL: `/sweets` | Page loads. |
| 2 | Add "Chocolate Cups" to basket. | — | Badge shows "1". |
| 3 | Add "Bon Bons" to basket. | — | Badge shows "2". |
| 4 | Navigate to Basket page via nav link. | — | Basket page loads, badge shows "2". |

---

### TC-US006-003: Empty basket shows 0

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US006-003 |
| **Linked Scenario** | TS-US006-03 |
| **Title** | Verify empty basket badge shows "0" |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Fresh browser session. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Basket page in fresh session. | URL: `/basket` | Page loads. |
| 2 | Check badge count. | — | Badge displays "0". |

---

## 3. User Story: US-REQ03-003 — Empty the Basket

### TC-US007-001: Empty Basket link visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US007-001 |
| **Linked Scenario** | TS-US007-01 |
| **Title** | Verify "Empty Basket" link is visible on Basket page |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Look for the "Empty Basket" link. | — | Link containing "Empty Basket" is visible. |

---

### TC-US007-002: Clicking Empty Basket resets badge to 0

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US007-002 |
| **Linked Scenario** | TS-US007-02 |
| **Title** | Verify Empty Basket clears all items and resets badge |
| **Priority** | P2 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket has items added. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Sweets page and add 2 items. | `Fruit Salads`, `Bubble Gums` | Badge shows "2". |
| 2 | Navigate to Basket page. | URL: `/basket` | Badge shows "2". |
| 3 | Click "Empty Basket". | — | Badge resets to "0". |

---

### TC-US007-003: Basket remains empty after navigation

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US007-003 |
| **Linked Scenario** | TS-US007-03 |
| **Title** | Verify basket stays empty after navigating away and returning |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket was just emptied. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Add items and empty the basket (badge shows "0"). | — | Badge shows "0". |
| 2 | Navigate to Sweets page. | URL: `/sweets` | Badge still shows "0". |
| 3 | Navigate back to Basket page. | URL: `/basket` | Badge still shows "0". |

---

## Traceability

| Story | Test Cases | Count |
|-------|-----------|-------|
| US-REQ03-001 | TC-US005-001 to TC-US005-005 | 5 |
| US-REQ03-002 | TC-US006-001 to TC-US006-003 | 3 |
| US-REQ03-003 | TC-US007-001 to TC-US007-003 | 3 |
| **REQ-03 Total** | | **11** |
