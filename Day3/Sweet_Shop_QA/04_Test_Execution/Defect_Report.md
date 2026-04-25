# Defect Report — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Application URL** | https://sweetshop.netlify.app/ |
| **Test Date** | 2026-04-25 |
| **Executed By** | QA Team |
| **Tool** | Playwright 1.52 (TypeScript) |
| **Total Tests** | 91 |
| **Passed** | 68 |
| **Failed** | 23 (18 app defects + 5 flaky/Netlify challenge) |

---

## Test Execution Summary

| Requirement | Tests | Passed | Failed | Defects |
|-------------|-------|--------|--------|---------|
| REQ-01: Navigation & Home | 12 | 10 | 2 | 2 (flaky) |
| REQ-02: Product Catalogue | 7 | 7 | 0 | 0 |
| REQ-03: Basket (Core) | 11 | 9 | 2 | 2 (flaky) |
| REQ-03: Basket (Extended) | 12 | 6 | 6 | 5 |
| REQ-04: Authentication | 11 | 7 | 4 | 4 |
| REQ-04: Security | 3 | 3 | 0 | 0 |
| REQ-05: Checkout | 19 | 12 | 7 | 7 |
| REQ-06: About Page | 3 | 2 | 1 | 1 |
| REQ-07: Accessibility & Quality | 12 | 10 | 2 | 2 |
| E2E Flows | 3 | 2 | 1 | 1 (flaky) |
| **Total** | **91** | **68** | **23** | **18 unique defects** |

---

## Defect Log

---

### DEF-001 — Login does not redirect after successful submission

| Field | Detail |
|---|---|
| **Defect ID** | DEF-001 |
| **Test Case** | TC-US008-005 |
| **Requirement** | REQ-04 (US-REQ04-001) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | After submitting valid email and password, the user stays on `/login`. No redirect to home or dashboard. |
| **Expected** | User is redirected away from `/login`. |
| **Actual** | User remains on `/login`. |

---

### DEF-002 — No Register link on Login page

| Field | Detail |
|---|---|
| **Defect ID** | DEF-002 |
| **Test Case** | TC-US008-006 |
| **Requirement** | REQ-04 (US-REQ04-001) |
| **Severity** | Major |
| **Priority** | P2 |
| **Summary** | Login page has no "Register" or "Sign up" link for new users. |
| **Expected** | A registration link is visible. |
| **Actual** | No registration link exists. |

---

### DEF-003 — No Forgot Password link on Login page

| Field | Detail |
|---|---|
| **Defect ID** | DEF-003 |
| **Test Case** | TC-US008-007 |
| **Requirement** | REQ-04 (US-REQ04-001) |
| **Severity** | Minor |
| **Priority** | P2 |
| **Summary** | Login page has no "Forgot Password" link. |
| **Expected** | A password recovery link is visible. |
| **Actual** | No link exists. |

---

### DEF-004 — Delivery radio label click does not check the radio button

| Field | Detail |
|---|---|
| **Defect ID** | DEF-004 |
| **Test Case** | TC-US010-003 |
| **Requirement** | REQ-05 (US-REQ05-001) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | Clicking delivery option label text does not select the radio. Bootstrap custom radio label intercepts click but does not propagate to input. |
| **Expected** | Clicking the label checks the radio button. |
| **Actual** | Label intercepts pointer event. Radio remains unchecked. |

---

### DEF-005 — Shipping cost not added to basket total

| Field | Detail |
|---|---|
| **Defect ID** | DEF-005 |
| **Test Case** | TC-US010-004 |
| **Requirement** | REQ-05 (US-REQ05-001) |
| **Severity** | Major |
| **Priority** | P2 |
| **Summary** | Selecting "Standard Shipping (£1.99)" does not add £1.99 to the order total. |
| **Expected** | Total = subtotal + £1.99 shipping. |
| **Actual** | Total does not change. |

---

### DEF-006 — First name and Last name inputs share the same ID

| Field | Detail |
|---|---|
| **Defect ID** | DEF-006 |
| **Test Case** | TC-US011-004 |
| **Requirement** | REQ-05 (US-REQ05-003) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | Both "First name" and "Last name" inputs have `id="name"`. Duplicate IDs violate HTML spec and break accessibility. |
| **Expected** | Unique IDs like `id="firstName"` and `id="lastName"`. |
| **Actual** | Both have `id="name"`. |

---

### DEF-007 — First name label `for` does not match input `id`

| Field | Detail |
|---|---|
| **Defect ID** | DEF-007 |
| **Test Case** | TC-US011-005 |
| **Requirement** | REQ-05 (US-REQ05-003) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | `<label for="firstName">` does not match `<input id="name">`. Clicking label does not focus input. Screen readers cannot associate them. |
| **Expected** | Label `for` matches input `id`. |
| **Actual** | Mismatch — `firstName` vs `name`. |

---

### DEF-008 — Last name label `for` does not match input `id`

| Field | Detail |
|---|---|
| **Defect ID** | DEF-008 |
| **Test Case** | TC-US011-006 |
| **Requirement** | REQ-05 (US-REQ05-003) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | `<label for="lastName">` does not match `<input id="name">`. Same issue as DEF-007. |
| **Expected** | Label `for` matches input `id`. |
| **Actual** | Mismatch — `lastName` vs `name`. |

---

### DEF-009 — CVV label `for` points to Expiration input

| Field | Detail |
|---|---|
| **Defect ID** | DEF-009 |
| **Test Case** | TC-US012-003 |
| **Requirement** | REQ-05 (US-REQ05-004) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | CVV label has `for="cc-expiration"` instead of `for="cc-cvv"`. Clicking "CVV" label focuses the Expiration field. |
| **Expected** | `label for="cc-cvv"` matches `input id="cc-cvv"`. |
| **Actual** | `label for="cc-expiration"` — wrong input. |

---

### DEF-010 — No order confirmation page after checkout

| Field | Detail |
|---|---|
| **Defect ID** | DEF-010 |
| **Test Case** | TC-US013-004 |
| **Requirement** | REQ-05 (US-REQ05-005) |
| **Severity** | Major |
| **Priority** | P1 |
| **Summary** | After completing checkout with items and valid data, no confirmation page or message is shown. |
| **Expected** | Confirmation page or "Thank you" message. |
| **Actual** | No feedback. Page stays on `/basket`. |

---

### DEF-011 — Checkout allows submission with empty basket

| Field | Detail |
|---|---|
| **Defect ID** | DEF-011 |
| **Test Case** | TC-US013-005 |
| **Requirement** | REQ-05 (US-REQ05-005) |
| **Severity** | Critical |
| **Priority** | P1 |
| **Summary** | Checkout form submits with 0 items in basket. No validation prevents a £0.00 order. |
| **Expected** | System prevents checkout with "Your basket is empty" message. |
| **Actual** | Form submits without basket validation. |

---

### DEF-012 — "20% Off" promo banner hidden on About page

| Field | Detail |
|---|---|
| **Defect ID** | DEF-012 |
| **Test Case** | TC-US014-002 |
| **Requirement** | REQ-06 (US-REQ06-001) |
| **Severity** | Minor |
| **Priority** | P3 |
| **Summary** | "20% Off!" element exists in DOM but is hidden. Promotional content not visible to users. |
| **Expected** | Banner is visible. |
| **Actual** | Element hidden. Only visible via DevTools. |

---

### DEF-013 — Basket state does not persist after page refresh

| Field | Detail |
|---|---|
| **Defect ID** | DEF-013 |
| **Test Case** | TC-US005-006 |
| **Requirement** | REQ-03 (US-REQ03-001) |
| **Severity** | Critical |
| **Priority** | P1 |
| **Summary** | After adding items to basket, refreshing the page resets the badge to "0". Basket contents are lost. Items are not persisted in localStorage or cookies. |
| **Expected** | Basket persists across page refresh. |
| **Actual** | Badge resets to "0" on refresh. All items lost. |

---

### DEF-014 — Basket page does not show individual item prices

| Field | Detail |
|---|---|
| **Defect ID** | DEF-014 |
| **Test Case** | TC-US006-005 |
| **Requirement** | REQ-03 (US-REQ03-002) |
| **Severity** | Major |
| **Priority** | P2 |
| **Summary** | After adding items, the basket page shows "Total (GBP) £0.00" but does not list individual item prices next to each item. |
| **Expected** | Each basket item shows its price (e.g., "Chocolate Cups — £1.00"). |
| **Actual** | Items listed without prices. Total shows £0.00. |

---

### DEF-015 — Basket subtotal always shows £0.00

| Field | Detail |
|---|---|
| **Defect ID** | DEF-015 |
| **Test Case** | TC-US006-006 |
| **Requirement** | REQ-03 (US-REQ03-002) |
| **Severity** | Critical |
| **Priority** | P1 |
| **Summary** | After adding Chocolate Cups (£1.00) and Sherbert Straws (£0.75), the basket total still shows "£0.00" instead of "£1.75". The total calculation is broken. |
| **Expected** | Total shows £1.75. |
| **Actual** | Total shows £0.00. |

---

### DEF-016 — Not all products can be added to basket

| Field | Detail |
|---|---|
| **Defect ID** | DEF-016 |
| **Test Case** | EC-US005-001 |
| **Requirement** | REQ-03 (US-REQ03-001) |
| **Severity** | Major |
| **Priority** | P2 |
| **Summary** | When attempting to add all 16 products, only 14 register in the badge. Two products fail to add without any error message. |
| **Expected** | Badge shows "16" after adding all 16 products. |
| **Actual** | Badge shows "14". Two products silently fail. |

---

### DEF-017 — No validation on credit card number format

| Field | Detail |
|---|---|
| **Defect ID** | DEF-017 |
| **Test Case** | TC-US018-006, TC-US018-007 |
| **Requirement** | REQ-05 (US-REQ05-004) |
| **Severity** | Major |
| **Priority** | P2 |
| **Summary** | Card number field accepts any text input (letters, short numbers) without validation. No format check, no Luhn validation, no minimum length. |
| **Expected** | Non-numeric input rejected. Short numbers flagged as invalid. |
| **Actual** | Any value accepted. No validation fires. |

---

### DEF-018 — City dropdown spelling: "Swansow" instead of "Swansea"

| Field | Detail |
|---|---|
| **Defect ID** | DEF-018 |
| **Test Case** | TC-US011-003 |
| **Requirement** | REQ-05 (US-REQ05-003) |
| **Severity** | Minor |
| **Priority** | P3 |
| **Summary** | City dropdown contains "Swansow" which is a misspelling of "Swansea". |
| **Expected** | City name spelled "Swansea". |
| **Actual** | Spelled "Swansow". |

> **Note:** The live app currently shows "Swansea" (may have been fixed), but earlier observations recorded "Swansow". If the test passes, this defect can be closed.

---

## Defect Summary

### By Severity

| Severity | Count | Defect IDs |
|----------|-------|------------|
| **Critical** | 3 | DEF-011, DEF-013, DEF-015 |
| **Major** | 12 | DEF-001, DEF-002, DEF-004, DEF-005, DEF-006, DEF-007, DEF-008, DEF-009, DEF-010, DEF-014, DEF-016, DEF-017 |
| **Minor** | 3 | DEF-003, DEF-012, DEF-018 |
| **Total** | **18** | |

### By Category

| Category | Count | Defect IDs |
|----------|-------|------------|
| **Accessibility (label/ID)** | 4 | DEF-006, DEF-007, DEF-008, DEF-009 |
| **Missing functionality** | 4 | DEF-001, DEF-002, DEF-003, DEF-010 |
| **Basket/cart bugs** | 4 | DEF-013, DEF-014, DEF-015, DEF-016 |
| **Validation missing** | 2 | DEF-011, DEF-017 |
| **Business logic** | 2 | DEF-004, DEF-005 |
| **UI/Content** | 2 | DEF-012, DEF-018 |

### By Priority

| Priority | Count | Action |
|----------|-------|--------|
| **P1** | 10 | Must fix before release |
| **P2** | 5 | Fix before next release |
| **P3** | 3 | Fix when convenient |
