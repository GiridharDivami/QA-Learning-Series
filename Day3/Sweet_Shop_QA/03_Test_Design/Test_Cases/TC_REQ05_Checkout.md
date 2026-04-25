# Test Cases — REQ-05: Checkout Process

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-05 |
| **Requirement Title** | Checkout Process |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ05-001 — Select Delivery Option

### TC-US010-001: Delivery options are visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-001 |
| **Linked Scenario** | TS-US010-01, TS-US010-02 |
| **Title** | Verify both delivery options are displayed |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Look for "Collect (FREE)" radio option. | — | Radio button with label "Collect" or "FREE" is visible. |
| 3 | Look for "Standard Shipping (£1.99)" radio option. | — | Radio button with label "Standard Shipping" or "£1.99" is visible. |

---

### TC-US010-002: Select Collect delivery option

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-002 |
| **Linked Scenario** | TS-US010-03 |
| **Title** | Verify selecting Collect checks the correct radio button |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Click the "Collect (FREE)" radio option. | — | Collect radio is checked. |
| 3 | Verify Standard Shipping is unchecked. | — | Standard Shipping radio is not checked. |

---

## 2. User Story: US-REQ05-002 — Apply Promo Code

### TC-US010A-001: Promo code field is visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010A-001 |
| **Linked Scenario** | TS-US010A-01 |
| **Title** | Verify promo code input and Redeem button are displayed |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Look for promo code input field. | — | Input field with placeholder "Promo code" is visible. |
| 3 | Look for "Redeem" button. | — | Button with text "Redeem" is visible. |

---

## 3. User Story: US-REQ05-003 — Fill Billing Address

### TC-US011-001: All billing fields are visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-001 |
| **Linked Scenario** | TS-US011-01 |
| **Title** | Verify all billing address fields are displayed |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Verify "First name" field. | — | Input field is visible. |
| 3 | Verify "Last name" field. | — | Input field is visible. |
| 4 | Verify "Email" field. | — | Input field is visible. |
| 5 | Verify "Address" field. | — | Input field is visible. |
| 6 | Verify "Country" dropdown. | — | Dropdown is visible. |
| 7 | Verify "City" dropdown. | — | Dropdown is visible. |
| 8 | Verify "Zip" field. | — | Input field is visible. |

---

### TC-US011-002: Fill billing fields with valid data

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-002 |
| **Linked Scenario** | TS-US011-02 |
| **Title** | Verify billing fields accept and retain valid test data |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Enter first name. | `John` | Field displays "John". |
| 3 | Enter last name. | `Doe` | Field displays "Doe". |
| 4 | Enter email. | `john.doe@example.com` | Field displays email. |
| 5 | Enter address. | `123 Sweet Street` | Field displays address. |
| 6 | Select country. | `United Kingdom` | Dropdown shows "United Kingdom". |
| 7 | Select city. | `Bristol` | Dropdown shows "Bristol". |
| 8 | Enter zip code. | `BS1 1AA` | Field displays "BS1 1AA". |

---

### TC-US011-003: City dropdown options

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-003 |
| **Linked Scenario** | TS-US011-04 |
| **Title** | Verify City dropdown contains Bristol, Cardiff, and Swansow |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Select "Bristol" from City dropdown. | — | "Bristol" is selectable. |
| 3 | Select "Cardiff" from City dropdown. | — | "Cardiff" is selectable. |
| 4 | Select "Swansow" from City dropdown. | — | "Swansow" is selectable. **Note:** suspected intentional typo (should be "Swansea"). |

---

## 4. User Story: US-REQ05-004 — Enter Payment Details

### TC-US012-001: All payment fields are visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US012-001 |
| **Linked Scenario** | TS-US012-01 |
| **Title** | Verify all payment fields are displayed |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Verify "Name on card" field. | — | Input field is visible. |
| 3 | Verify "Credit card number" field. | — | Input field is visible. |
| 4 | Verify "Expiration" field. | — | Input field is visible. |
| 5 | Verify "CVV" field. | — | Input field is visible. |

---

### TC-US012-002: Fill payment fields with valid data

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US012-002 |
| **Linked Scenario** | TS-US012-02 |
| **Title** | Verify payment fields accept and retain valid test data |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Enter name on card. | `John Doe` | Field displays "John Doe". |
| 3 | Enter credit card number. | `4111111111111111` | Field displays card number. |
| 4 | Enter expiration. | `12/28` | Field displays "12/28". |
| 5 | Enter CVV. | `123` | Field displays "123". |

---

## 5. User Story: US-REQ05-005 — Submit Checkout

### TC-US013-001: Continue to checkout button visible

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US013-001 |
| **Linked Scenario** | TS-US013-01 |
| **Title** | Verify "Continue to checkout" button is displayed |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Basket page. | URL: `/basket` | Page loads. |
| 2 | Verify checkout button. | — | Button with text "Continue to checkout" is visible. |

---

### TC-US013-002: Submit checkout with valid data

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US013-002 |
| **Linked Scenario** | TS-US013-02 |
| **Title** | Verify checkout submission with all valid data |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Basket page. | URL: `/basket` | Page loads. |
| 2 | Select delivery option. | `Standard Shipping` | Option is checked. |
| 3 | Fill billing: first name. | `John` | Field accepts. |
| 4 | Fill billing: last name. | `Doe` | Field accepts. |
| 5 | Fill billing: email. | `john.doe@example.com` | Field accepts. |
| 6 | Fill billing: address. | `123 Sweet Street` | Field accepts. |
| 7 | Select billing: country. | `United Kingdom` | Dropdown set. |
| 8 | Select billing: city. | `Bristol` | Dropdown set. |
| 9 | Fill billing: zip. | `BS1 1AA` | Field accepts. |
| 10 | Fill payment: name on card. | `John Doe` | Field accepts. |
| 11 | Fill payment: card number. | `4111111111111111` | Field accepts. |
| 12 | Fill payment: expiration. | `12/28` | Field accepts. |
| 13 | Fill payment: CVV. | `123` | Field accepts. |
| 14 | Click "Continue to checkout". | — | Form submits without validation errors. |

---

### TC-US013-003: Submit checkout with missing fields

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US013-003 |
| **Linked Scenario** | TS-US013-03 |
| **Title** | Verify checkout validation prevents submission with empty fields |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Basket page is loaded. 2. All form fields are empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to Basket page. | URL: `/basket` | Page loads. |
| 2 | Leave all fields empty. | — | All fields are blank. |
| 3 | Click "Continue to checkout". | — | Form validation triggers. Required fields show validation errors. Form does not submit. |

---

## Traceability

| Story | Test Cases | Count |
|-------|-----------|-------|
| US-REQ05-001 | TC-US010-001 to TC-US010-002 | 2 |
| US-REQ05-002 | TC-US010A-001 | 1 |
| US-REQ05-003 | TC-US011-001 to TC-US011-003 | 3 |
| US-REQ05-004 | TC-US012-001 to TC-US012-002 | 2 |
| US-REQ05-005 | TC-US013-001 to TC-US013-003 | 3 |
| **REQ-05 Total** | | **11** |
