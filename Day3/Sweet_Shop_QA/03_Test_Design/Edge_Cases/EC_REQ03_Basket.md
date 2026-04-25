# Edge Cases — REQ-03: Shopping Basket Management

**Module:** Sweet Shop Web Application
**Requirement:** REQ-03 — Shopping Basket Management
**Document ID:** EC-REQ03
**Last Updated:** 2026-04-25

---

## 1. Add to Basket Edge Cases (US-REQ03-001)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US005-001 | US-REQ03-001 | Add all 16 products to basket | Customer adds every single product from the Sweets page to the basket. | 1. Sweets page loaded. 2. Basket is empty. | 1. Click "Add to Basket" on each of the 16 products sequentially. 2. Check badge after each click. | Badge increments correctly from 0 to 16. No missed increments. | High | Critical |
| EC-US005-002 | US-REQ03-001 | Add product immediately after page load | Customer clicks "Add to Basket" within 100ms of page load before JavaScript may have fully initialized. | 1. Sweets page loading. | 1. Navigate to Sweets page. 2. Click "Add to Basket" on the first visible product as soon as possible. | Either the click registers and badge updates to "1", or the button is not yet interactive (acceptable during load). No JavaScript errors. | Medium | Major |
| EC-US005-003 | US-REQ03-001 | Basket badge with large number | Customer adds the same product 50 times to test badge display with a large count. | 1. Sweets page loaded. 2. Basket empty. | 1. Click "Add to Basket" on "Chocolate Cups" 50 times. 2. Check badge displays "50". | Badge correctly shows "50" without layout overflow or truncation. | Low | Minor |

---

## 2. View Basket Edge Cases (US-REQ03-002)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US006-001 | US-REQ03-002 | Navigate to basket page directly via URL | Customer goes directly to /basket without visiting any other page first. | 1. Fresh browser session. | 1. Type `https://sweetshop.netlify.app/basket` directly in the browser. | Basket page loads with badge showing "0". No errors. Form fields are all present and empty. | Medium | Major |
| EC-US006-002 | US-REQ03-002 | Basket state after page refresh | Customer adds items and then refreshes the basket page. | 1. 2 items added to basket. 2. User is on basket page. | 1. Add 2 items from Sweets page. 2. Navigate to basket page. 3. Press F5 (page refresh). 4. Check badge count. | Badge either retains "2" (if state is persisted) or resets to "0" (if session-only). Document observed behaviour. | High | Critical |

---

## 3. Empty Basket Edge Cases (US-REQ03-003)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US007-001 | US-REQ03-003 | Empty basket when basket is already empty | Customer clicks "Empty Basket" when there are 0 items. | 1. Basket page loaded. 2. Badge shows "0". | 1. Navigate to basket page. 2. Click "Empty Basket" link. | No error occurs. Badge remains "0". Page does not break. | Medium | Major |
| EC-US007-002 | US-REQ03-003 | Double-click Empty Basket | Customer double-clicks the "Empty Basket" link rapidly. | 1. Basket has 3 items. 2. User is on basket page. | 1. Add 3 items to basket. 2. Navigate to basket page. 3. Double-click "Empty Basket" rapidly. | Basket empties cleanly to "0". No JavaScript errors. No negative count. | Medium | Major |
| EC-US007-003 | US-REQ03-003 | Add items after emptying basket | Customer empties basket and then adds new items. | 1. Basket was just emptied. | 1. Empty the basket (badge "0"). 2. Navigate to Sweets page. 3. Add "Bon Bons" to basket. | Badge increments from "0" to "1" correctly. Basket reset does not break future add operations. | High | Critical |

---

## Summary

| Category | Edge Case IDs | Count |
|----------|--------------|-------|
| Boundary Values | EC-US005-001, EC-US005-003 | 2 |
| Race Conditions | EC-US005-002, EC-US007-002 | 2 |
| State Persistence | EC-US006-001, EC-US006-002 | 2 |
| Error Recovery | EC-US007-001, EC-US007-003 | 2 |
| **Total** | | **8** |
