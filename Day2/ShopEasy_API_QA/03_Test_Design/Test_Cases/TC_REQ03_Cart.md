# Phase 3: Test Cases — REQ-03: Shopping Cart Management

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-03 |
| **Date** | 2026-04-25 |

## Global Assumptions
- API running on `http://localhost:3000`
- Default admin account: `admin@shopeasy.com` / `password123`
- Server freshly restarted (clean state)
- All requests use `Content-Type: application/json`
- Auth token obtained via POST `/auth/login` before each cart operation

## Reference Data

| Entity | ID | Value | Category | Stock |
|--------|-----|-------|----------|-------|
| Product | 1 | Wireless Headphones | Electronics | 50 |
| Product | 2 | Running Shoes | Sports | 30 |
| Product | 3 | Coffee Maker | Kitchen | 25 |
| Product | 4 | Yoga Mat | Sports | 100 |
| Product | 5 | Laptop Stand | Electronics | 75 |

---

## TC-US005-001: Add Valid Product to Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-001 |
| **Linked Scenario** | TS-US005-01 |
| **Title** | Add a valid product to the cart with quantity 1 |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. API is running
2. User is logged in and has a valid Bearer token
3. Cart is empty

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 1, "quantity": 1}` | Status 201 |
| 2 | Verify success message | -- | `message` field present with confirmation text |
| 3 | Verify cart total returned | -- | `cartTotal` is a number > 0 |
| 4 | Verify response time | -- | < 3000ms |

### Expected Outcomes
- Product added to the authenticated user's cart
- Response contains success message and updated cart total

---

## TC-US005-002: Add Product with Quantity Greater Than 1

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-002 |
| **Linked Scenario** | TS-US005-02 |
| **Title** | Add a product with quantity of 3 |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart is empty

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 2, "quantity": 3}` | Status 201 |
| 2 | Verify success message | -- | `message` field present |
| 3 | Verify cart total | -- | `cartTotal` reflects price x 3 |
| 4 | GET `/cart` to confirm | -- | Item with productId 2 has quantity 3 |

---

## TC-US005-003: Add Duplicate Product Increments Quantity

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-003 |
| **Linked Scenario** | TS-US005-03 |
| **Title** | Adding the same product again increments its quantity |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in with a valid Bearer token
2. Product 1 is already in the cart with quantity 1

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 1, "quantity": 2}` | Status 201 |
| 2 | Verify success message | -- | `message` field present |
| 3 | GET `/cart` to verify quantity | -- | Product 1 quantity is now 3 (1 + 2) |
| 4 | Verify cart total updated | -- | `cartTotal` reflects updated quantity |

---

## TC-US005-004: Add Product with Missing Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-004 |
| **Linked Scenario** | TS-US005-04 |
| **Title** | Add to cart rejected when required fields are missing |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in with a valid Bearer token

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST with productId only | `{"productId": 1}` | Status 400 |
| 2 | Verify error response | -- | `error` field present indicating missing quantity |
| 3 | Send POST with quantity only | `{"quantity": 2}` | Status 400 |
| 4 | Verify error response | -- | `error` field present indicating missing productId |
| 5 | Send POST with empty body | `{}` | Status 400 |
| 6 | Verify error response | -- | `error` field present |

---

## TC-US005-005: Add Non-existent Product to Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-005 |
| **Linked Scenario** | TS-US005-05 |
| **Title** | Add to cart rejected when product does not exist |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in with a valid Bearer token
2. No product with ID 999 exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 999, "quantity": 1}` | Status 404 |
| 2 | Verify error message | -- | `error` field indicates product not found |
| 3 | GET `/cart` to verify no change | -- | Cart unchanged, item not added |

---

## TC-US005-006: Add Product Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-006 |
| **Linked Scenario** | TS-US005-06 |
| **Title** | Add to cart rejected without Bearer token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. No Authorization header provided

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` without auth header | `{"productId": 1, "quantity": 1}` | Status 401 |
| 2 | Verify error response | -- | `error` field indicates authentication required |
| 3 | Send POST with invalid token | `Authorization: Bearer fake_token_xyz` | Status 401 |
| 4 | Verify error response | -- | `error` field present |

---

## TC-US005-007: Add Product with Zero Quantity

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-007 |
| **Linked Scenario** | TS-US005-07 |
| **Title** | Add to cart rejected when quantity is zero |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Preconditions
1. User is logged in with a valid Bearer token

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 1, "quantity": 0}` | Status 400 |
| 2 | Verify error response | -- | `error` field indicates invalid quantity |
| 3 | GET `/cart` to verify no change | -- | Item not added to cart |

---

## TC-US005-008: Add Product with Negative Quantity

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-008 |
| **Linked Scenario** | TS-US005-08 |
| **Title** | Add to cart rejected when quantity is negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Preconditions
1. User is logged in with a valid Bearer token

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 3, "quantity": -5}` | Status 400 |
| 2 | Verify error response | -- | `error` field indicates invalid quantity |
| 3 | GET `/cart` to verify no change | -- | Item not added to cart |

---

## TC-US006-001: View Cart with Items

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US006-001 |
| **Linked Scenario** | TS-US006-01 |
| **Title** | View cart returns all items with correct structure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart contains at least one item (e.g., product 1 with quantity 2)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add product to cart | POST `/cart/items` with `{"productId": 1, "quantity": 2}` | Status 201 |
| 2 | Send GET to `/cart` with valid auth | -- | Status 200 |
| 3 | Verify items array | -- | `items` is a non-empty array |
| 4 | Verify item fields | -- | Each item has `productId`, `name`, `price`, `quantity` |
| 5 | Verify subtotal | -- | `subtotal` is a number matching sum of (price x quantity) |
| 6 | Verify item count | -- | `itemCount` matches number of distinct items |
| 7 | Verify response time | -- | < 3000ms |

---

## TC-US006-002: View Empty Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US006-002 |
| **Linked Scenario** | TS-US006-02 |
| **Title** | View cart when cart is empty returns zero values |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart is empty (fresh state or all items removed)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/cart` with valid auth | -- | Status 200 |
| 2 | Verify items array | -- | `items` is an empty array |
| 3 | Verify subtotal | -- | `subtotal` = 0 |
| 4 | Verify item count | -- | `itemCount` = 0 |

---

## TC-US006-003: View Cart Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US006-003 |
| **Linked Scenario** | TS-US006-03 |
| **Title** | View cart rejected without Bearer token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. No Authorization header provided

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/cart` without auth header | -- | Status 401 |
| 2 | Verify error response | -- | `error` field indicates authentication required |
| 3 | Send GET to `/cart` with invalid token | `Authorization: Bearer bad_token` | Status 401 |
| 4 | Verify error response | -- | `error` field present |

---

## TC-US007-001: Remove Existing Item from Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US007-001 |
| **Linked Scenario** | TS-US007-01 |
| **Title** | Remove an item that exists in the cart |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart contains at least one item (e.g., product 1)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add product to cart | POST `/cart/items` with `{"productId": 1, "quantity": 1}` | Status 201 |
| 2 | Send DELETE to `/cart/items/1` with valid auth | -- | Status 200 |
| 3 | Verify success message | -- | `message` field present with confirmation text |
| 4 | Verify updated cart total | -- | `cartTotal` reflects removal |
| 5 | GET `/cart` to confirm removal | -- | Product 1 no longer in items array |

---

## TC-US007-002: Remove Item Not in Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US007-002 |
| **Linked Scenario** | TS-US007-02 |
| **Title** | Remove item rejected when item is not in cart |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in with a valid Bearer token
2. Item with ID 999 is not in the cart

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send DELETE to `/cart/items/999` with valid auth | -- | Status 404 |
| 2 | Verify error message | -- | `error` field indicates item not found in cart |
| 3 | GET `/cart` to verify no change | -- | Cart contents unchanged |

---

## TC-US007-003: Remove Item Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US007-003 |
| **Linked Scenario** | TS-US007-03 |
| **Title** | Remove item rejected without Bearer token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. No Authorization header provided

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send DELETE to `/cart/items/1` without auth header | -- | Status 401 |
| 2 | Verify error response | -- | `error` field indicates authentication required |
| 3 | Send DELETE with invalid token | `Authorization: Bearer invalid_xyz` | Status 401 |
| 4 | Verify error response | -- | `error` field present |

---

## TC-US005-INT-001: Add Multiple Different Products and Verify Cart Totals

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-INT-001 |
| **Linked Scenario** | TS-US005-09 |
| **Title** | Add multiple distinct products and verify cumulative cart state |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart is empty

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add first product | POST `/cart/items` with `{"productId": 1, "quantity": 1}` | Status 201 |
| 2 | Add second product | POST `/cart/items` with `{"productId": 3, "quantity": 2}` | Status 201 |
| 3 | Add third product | POST `/cart/items` with `{"productId": 5, "quantity": 1}` | Status 201 |
| 4 | GET `/cart` to verify | -- | Status 200 |
| 5 | Verify item count | -- | `itemCount` = 3 |
| 6 | Verify subtotal | -- | `subtotal` = sum of all (price x quantity) |
| 7 | Verify each item present | -- | Products 1, 3, 5 all in items array with correct quantities |

---

## TC-US005-INT-002: Add Product Exceeding Available Stock

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-INT-002 |
| **Linked Scenario** | TS-US005-10 |
| **Title** | Add to cart rejected or limited when quantity exceeds stock |
| **Priority** | P2 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Preconditions
1. User is logged in with a valid Bearer token
2. Product 3 (Coffee Maker) has stock of 25

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/cart/items` with valid auth | `{"productId": 3, "quantity": 9999}` | Status 400 or 201 with capped quantity |
| 2 | Verify response handling | -- | If 400: `error` indicates insufficient stock; If 201: quantity does not exceed available stock |
| 3 | GET `/cart` to verify | -- | Cart quantity does not exceed product stock |

---

## TC-US005-INT-003: Full Cart Workflow (Add, View, Remove, Verify)

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-INT-003 |
| **Linked Scenario** | TS-US005-11 |
| **Title** | End-to-end cart workflow: add items, view, remove, verify final state |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart is empty

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add product 1 to cart | POST `/cart/items` with `{"productId": 1, "quantity": 2}` | Status 201 |
| 2 | Add product 4 to cart | POST `/cart/items` with `{"productId": 4, "quantity": 1}` | Status 201 |
| 3 | View cart | GET `/cart` | Status 200, `itemCount` = 2 |
| 4 | Verify subtotal is correct | -- | `subtotal` matches sum of (product 1 price x 2) + (product 4 price x 1) |
| 5 | Remove product 1 | DELETE `/cart/items/1` | Status 200 |
| 6 | View cart after removal | GET `/cart` | Status 200, `itemCount` = 1 |
| 7 | Verify only product 4 remains | -- | `items` array contains only product 4 |
| 8 | Verify updated subtotal | -- | `subtotal` = product 4 price x 1 |

---

## TC-US005-INT-004: View Cart After Removing All Items

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US005-INT-004 |
| **Linked Scenario** | TS-US005-12 |
| **Title** | Cart returns empty state after all items are removed |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is logged in with a valid Bearer token
2. Cart is empty

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add product 2 to cart | POST `/cart/items` with `{"productId": 2, "quantity": 1}` | Status 201 |
| 2 | Verify cart has 1 item | GET `/cart` | `itemCount` = 1, `subtotal` > 0 |
| 3 | Remove product 2 | DELETE `/cart/items/2` | Status 200 |
| 4 | View cart after removal | GET `/cart` | Status 200 |
| 5 | Verify cart is empty | -- | `items` = [], `itemCount` = 0, `subtotal` = 0 |

---

## Test Case Summary

| TC ID | Title | User Story | Type | P | Status |
|-------|-------|-----------|------|---|--------|
| TC-US005-001 | Add valid product to cart | US-REQ03-005 | Positive | P1 | Not Executed |
| TC-US005-002 | Add product with quantity > 1 | US-REQ03-005 | Positive | P1 | Not Executed |
| TC-US005-003 | Duplicate add increments quantity | US-REQ03-005 | Positive | P1 | Not Executed |
| TC-US005-004 | Missing fields rejected | US-REQ03-005 | Negative | P1 | Not Executed |
| TC-US005-005 | Non-existent product rejected | US-REQ03-005 | Negative | P1 | Not Executed |
| TC-US005-006 | No auth rejected (add) | US-REQ03-005 | Security | P1 | Not Executed |
| TC-US005-007 | Zero quantity rejected | US-REQ03-005 | Boundary | P2 | Not Executed |
| TC-US005-008 | Negative quantity rejected | US-REQ03-005 | Boundary | P2 | Not Executed |
| TC-US006-001 | View cart with items | US-REQ03-006 | Positive | P1 | Not Executed |
| TC-US006-002 | View empty cart | US-REQ03-006 | Positive | P1 | Not Executed |
| TC-US006-003 | No auth rejected (view) | US-REQ03-006 | Security | P1 | Not Executed |
| TC-US007-001 | Remove existing item | US-REQ03-007 | Positive | P1 | Not Executed |
| TC-US007-002 | Remove item not in cart | US-REQ03-007 | Negative | P1 | Not Executed |
| TC-US007-003 | No auth rejected (remove) | US-REQ03-007 | Security | P1 | Not Executed |
| TC-US005-INT-001 | Add multiple products, verify totals | US-REQ03-005 | Integration | P1 | Not Executed |
| TC-US005-INT-002 | Quantity exceeding stock | US-REQ03-005 | Boundary | P2 | Not Executed |
| TC-US005-INT-003 | Full cart workflow (add/view/remove) | US-REQ03-005 | Integration | P1 | Not Executed |
| TC-US005-INT-004 | Cart empty after all items removed | US-REQ03-005 | Integration | P1 | Not Executed |

**Total: 18 test cases (15 P1, 3 P2)**
