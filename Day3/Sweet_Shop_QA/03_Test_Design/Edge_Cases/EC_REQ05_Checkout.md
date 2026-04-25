# Edge Cases — REQ-05: Checkout Process

**Module:** Sweet Shop Web Application
**Requirement:** REQ-05 — Checkout Process
**Document ID:** EC-REQ05
**Last Updated:** 2026-04-25

---

## 1. Delivery Option Edge Cases (US-REQ05-001)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US010-001 | US-REQ05-001 | Toggle between delivery options multiple times | Customer switches between Collect and Standard Shipping 5 times rapidly. | 1. Basket page loaded. | 1. Click "Collect". 2. Click "Standard Shipping". 3. Repeat 3 more times. 4. Verify final state. | The last selected option is correctly checked. No broken radio button state. Only one option is selected at a time. | Medium | Major |

---

## 2. Billing Address Edge Cases (US-REQ05-003)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US011-001 | US-REQ05-003 | "Swansow" city selection (suspected intentional bug) | The City dropdown contains "Swansow" which appears to be a misspelling of "Swansea". | 1. Basket page loaded. | 1. Open City dropdown. 2. Select "Swansow". | "Swansow" is selectable and retained. **Suspected intentional defect.** File as defect: DEF-001 (Minor severity — typo). | High | Minor |
| EC-US011-002 | US-REQ05-003 | Special characters in name fields | Customer enters special characters in first/last name fields. | 1. Basket page loaded. | 1. Enter first name: `Jean-Pierre`. 2. Enter last name: `O'Brien`. | Both fields accept the input including hyphens and apostrophes without stripping or escaping. | Medium | Major |
| EC-US011-003 | US-REQ05-003 | Very long address input | Customer enters a very long address string (200+ characters). | 1. Basket page loaded. | 1. Enter address: 200-character string. 2. Verify field displays full input. | Field accepts the full address without truncation. If there is a max-length attribute, the input is truncated at that boundary. | Low | Minor |
| EC-US011-004 | US-REQ05-003 | Partial form submission — some billing fields filled, some empty | Customer fills some billing fields but leaves others empty. | 1. Basket page loaded. | 1. Enter first name: `John`. 2. Leave last name empty. 3. Enter email: `john@test.com`. 4. Leave address empty. 5. Click "Continue to checkout". | Validation highlights only the empty required fields. Filled fields retain their values. | High | Major |

---

## 3. Payment Edge Cases (US-REQ05-004)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US012-001 | US-REQ05-004 | Non-numeric characters in card number field | Customer enters letters in the credit card number field. | 1. Basket page loaded. | 1. Enter card number: `abcd-efgh-ijkl-mnop`. 2. Fill other fields. 3. Submit. | Either the field rejects non-numeric input during typing, or validation catches it on submit. | High | Major |
| EC-US012-002 | US-REQ05-004 | Short card number | Customer enters a card number that is too short. | 1. Basket page loaded. | 1. Enter card number: `4111`. 2. Fill other fields. 3. Submit. | Validation catches the short card number and shows an error message. | Medium | Major |
| EC-US012-003 | US-REQ05-004 | CVV with letters | Customer enters letters in the CVV field. | 1. Basket page loaded. | 1. Enter CVV: `abc`. 2. Fill other fields. 3. Submit. | Either the field rejects non-numeric input during typing, or validation catches it on submit. | Medium | Major |

---

## 4. Checkout Submission Edge Cases (US-REQ05-005)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US013-001 | US-REQ05-005 | Double-click checkout button | Customer double-clicks "Continue to checkout" rapidly. | 1. All form fields filled with valid data. | 1. Fill all fields with valid data. 2. Double-click "Continue to checkout" within 100ms. | Form submits only once. No duplicate submission or JavaScript error. | High | Major |
| EC-US013-002 | US-REQ05-005 | Checkout with empty basket | Customer attempts checkout with no items in the basket. | 1. Basket is empty (badge "0"). | 1. Navigate to basket page. 2. Fill all billing and payment fields. 3. Click "Continue to checkout". | Form either submits (no items validation missing — potential defect) or prevents submission with "basket is empty" message. Document observed behaviour. | High | Major |

---

## Summary

| Category | Edge Case IDs | Count |
|----------|--------------|-------|
| Intentional Bugs | EC-US011-001 | 1 |
| Data Edge Cases | EC-US011-002, EC-US011-003, EC-US012-001, EC-US012-002, EC-US012-003 | 5 |
| Boundary Values | EC-US011-004 | 1 |
| Race Conditions | EC-US010-001, EC-US013-001 | 2 |
| Business Logic | EC-US013-002 | 1 |
| **Total** | | **10** |
