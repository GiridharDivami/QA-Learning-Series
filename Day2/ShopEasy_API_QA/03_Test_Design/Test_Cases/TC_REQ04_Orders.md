# Phase 3: Test Cases — REQ-04: Order Management

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-04 |
| **Date** | 2026-04-25 |

## Global Assumptions
- API running on `http://localhost:3000`
- Default admin account: `admin@shopeasy.com` / `password123`
- Server freshly restarted (clean state)
- All requests use `Content-Type: application/json`
- Authenticated requests include `Authorization: Bearer <token>`
- Order statuses: `pending`, `paid`, `shipped`, `delivered`, `cancelled`
- Only orders with status `pending` or `paid` can be cancelled

## Reference Data

| Entity | Value | Status |
|--------|-------|--------|
| Default Email | admin@shopeasy.com | Active |
| Default Password | password123 | — |
| Default User ID | 1 | — |
| Order ID Format | ORD-XXXX | — |
| Sample Product ID | 1 | Available |

---

## TC-US008-001: Place Order with Items in Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US008-001 |
| **Linked Scenario** | TS-US008-01 |
| **Title** | Place order successfully when cart has items |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. Cart contains at least one item (e.g., product ID 1 added via POST /cart/items)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add item to cart | POST /cart/items `{"productId":1,"quantity":2}` with Bearer token | Status 200/201 |
| 2 | Send POST to `/orders` | `Authorization: Bearer <valid_token>` (no body required) | Status 201 |
| 3 | Verify orderId format | — | `orderId` matches pattern `ORD-XXXX` |
| 4 | Verify total | — | `total` is a number > 0 |
| 5 | Verify status | — | `status` = "pending" |
| 6 | Verify success message | — | `message` field present |
| 7 | Verify response time | — | < 3000ms |

### Expected Outcomes
- Order is created with a unique ORD-XXXX identifier
- Response includes orderId, total, status, and message
- Order status is set to "pending"

---

## TC-US008-002: Place Order with Empty Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US008-002 |
| **Linked Scenario** | TS-US008-02 |
| **Title** | Place order rejected when cart is empty |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token
2. Cart is empty (no items added, or all items removed)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Verify cart is empty | GET /cart with Bearer token | Cart items array is empty |
| 2 | Send POST to `/orders` | `Authorization: Bearer <valid_token>` | Status 400 |
| 3 | Verify error response | — | `error` field present indicating cart is empty |
| 4 | Verify no order created | — | No `orderId` in response |

---

## TC-US008-003: Place Order Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US008-003 |
| **Linked Scenario** | TS-US008-03 |
| **Title** | Place order rejected without Bearer token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. No authentication token provided

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/orders` without auth | No `Authorization` header | Status 401 |
| 2 | Verify error response | — | `error` field present |
| 3 | Send POST to `/orders` with invalid token | `Authorization: Bearer invalid_xyz` | Status 401 |
| 4 | Verify no order created | — | No `orderId` in response |

---

## TC-US008-004: Cart Cleared After Successful Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US008-004 |
| **Linked Scenario** | TS-US008-04 |
| **Title** | Cart is emptied after order is placed |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. Cart contains at least one item

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add item to cart | POST /cart/items `{"productId":1,"quantity":1}` with Bearer token | Status 200/201 |
| 2 | Verify cart has items | GET /cart with Bearer token | Cart items array is not empty |
| 3 | Place order | POST /orders with Bearer token | Status 201, `orderId` present |
| 4 | Check cart after order | GET /cart with Bearer token | Cart items array is empty |
| 5 | Verify cart total is zero | — | `total` = 0 or cart is empty |

### Expected Outcomes
- Cart is completely cleared after a successful order placement
- Subsequent GET /cart returns an empty items list

---

## TC-US008-005: Order ID Format Validation

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US008-005 |
| **Linked Scenario** | TS-US008-05 |
| **Title** | Order ID follows ORD-XXXX format |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. Cart contains at least one item

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add item to cart | POST /cart/items `{"productId":1,"quantity":1}` with Bearer token | Status 200/201 |
| 2 | Place first order | POST /orders with Bearer token | Status 201 |
| 3 | Verify orderId format | — | `orderId` matches regex `^ORD-\d{4}$` |
| 4 | Place second order (add item, then order) | Add item + POST /orders | Status 201 |
| 5 | Verify second orderId format | — | `orderId` matches `^ORD-\d{4}$` |
| 6 | Verify IDs are unique | — | First and second `orderId` are different |

---

## TC-US009-001: View Order by Valid Order ID

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US009-001 |
| **Linked Scenario** | TS-US009-01 |
| **Title** | Retrieve order details with valid order ID |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. User has placed at least one order (orderId known)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Place an order (setup) | Add item to cart + POST /orders | Status 201, capture `orderId` |
| 2 | Send GET to `/orders/{orderId}` | `Authorization: Bearer <valid_token>` | Status 200 |
| 3 | Verify orderId | — | `orderId` matches the created order |
| 4 | Verify userId | — | `userId` matches the authenticated user |
| 5 | Verify items array | — | `items` is an array with at least one item |
| 6 | Verify total | — | `total` is a number > 0 |
| 7 | Verify status | — | `status` is a valid order status |
| 8 | Verify createdAt | — | `createdAt` is a valid date/timestamp |

### Expected Outcomes
- Response contains complete order details including orderId, userId, items, total, status, and createdAt
- Items array reflects the products that were in the cart when the order was placed

---

## TC-US009-002: View Order That Does Not Exist

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US009-002 |
| **Linked Scenario** | TS-US009-02 |
| **Title** | Retrieve order returns 404 for non-existent order ID |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/orders/ORD-9999` | `Authorization: Bearer <valid_token>` | Status 404 |
| 2 | Verify error response | — | `error` field present indicating order not found |
| 3 | Send GET to `/orders/INVALID-ID` | `Authorization: Bearer <valid_token>` | Status 404 |
| 4 | Verify error response | — | `error` field present |

---

## TC-US009-003: View Another User's Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US009-003 |
| **Linked Scenario** | TS-US009-03 |
| **Title** | Retrieve order returns 403 when accessing another user's order |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. Two users exist: User A and User B, each with valid tokens
2. User A has placed an order (orderId known)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Register User A | POST /auth/register `{"email":"usera@shopeasy.com","password":"PassA123","name":"User A"}` | Status 201 |
| 2 | Login as User A | POST /auth/login `{"email":"usera@shopeasy.com","password":"PassA123"}` | Status 200, capture token_A |
| 3 | Add item to User A's cart | POST /cart/items with Bearer token_A | Status 200/201 |
| 4 | Place order as User A | POST /orders with Bearer token_A | Status 201, capture `orderId` |
| 5 | Register User B | POST /auth/register `{"email":"userb@shopeasy.com","password":"PassB123","name":"User B"}` | Status 201 |
| 6 | Login as User B | POST /auth/login `{"email":"userb@shopeasy.com","password":"PassB123"}` | Status 200, capture token_B |
| 7 | User B tries to view User A's order | GET /orders/{orderId} with Bearer token_B | Status 403 |
| 8 | Verify error response | — | `error` field present indicating access denied |

---

## TC-US009-004: View Order Contains Correct Items

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US009-004 |
| **Linked Scenario** | TS-US009-04 |
| **Title** | Order items match what was in the cart at time of order |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. Products are available in the catalog

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add product to cart | POST /cart/items `{"productId":1,"quantity":3}` with Bearer token | Status 200/201 |
| 2 | Verify cart contents | GET /cart with Bearer token | Cart contains product 1 with quantity 3 |
| 3 | Place order | POST /orders with Bearer token | Status 201, capture `orderId` |
| 4 | Retrieve order details | GET /orders/{orderId} with Bearer token | Status 200 |
| 5 | Verify items in order | — | `items` array contains product 1 with quantity 3 |
| 6 | Verify total matches | — | Order `total` matches expected price * quantity |

### Expected Outcomes
- Order items array accurately reflects the cart contents at the time of order placement
- Quantities and product details are preserved in the order record

---

## TC-US010-001: Cancel Pending Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-001 |
| **Linked Scenario** | TS-US010-01 |
| **Title** | Cancel an order with pending status |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is registered and logged in with a valid token
2. User has placed an order with status "pending"

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add item to cart and place order | POST /cart/items + POST /orders with Bearer token | Status 201, capture `orderId`, status = "pending" |
| 2 | Send DELETE to `/orders/{orderId}/cancel` | `Authorization: Bearer <valid_token>` | Status 200 |
| 3 | Verify orderId in response | — | `orderId` matches the cancelled order |
| 4 | Verify status | — | `status` = "cancelled" |
| 5 | Verify message | — | `message` field present confirming cancellation |
| 6 | Verify order is cancelled | GET /orders/{orderId} with Bearer token | `status` = "cancelled" |

### Expected Outcomes
- Order status transitions from "pending" to "cancelled"
- Subsequent GET on the order confirms the cancelled status

---

## TC-US010-002: Cancel Non-existent Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-002 |
| **Linked Scenario** | TS-US010-02 |
| **Title** | Cancel returns 404 for non-existent order ID |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send DELETE to `/orders/ORD-9999/cancel` | `Authorization: Bearer <valid_token>` | Status 404 |
| 2 | Verify error response | — | `error` field present indicating order not found |
| 3 | Send DELETE to `/orders/NONEXISTENT/cancel` | `Authorization: Bearer <valid_token>` | Status 404 |
| 4 | Verify error response | — | `error` field present |

---

## TC-US010-003: Cancel Another User's Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-003 |
| **Linked Scenario** | TS-US010-03 |
| **Title** | Cancel returns 403 when cancelling another user's order |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. Two users exist: User A and User B, each with valid tokens
2. User A has a pending order (orderId known)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Register and login as User A | POST /auth/register + POST /auth/login | Capture token_A |
| 2 | Add item and place order as User A | POST /cart/items + POST /orders with token_A | Status 201, capture `orderId` |
| 3 | Register and login as User B | POST /auth/register + POST /auth/login | Capture token_B |
| 4 | User B tries to cancel User A's order | DELETE /orders/{orderId}/cancel with Bearer token_B | Status 403 |
| 5 | Verify error response | — | `error` field present indicating access denied |
| 6 | Verify order unchanged | GET /orders/{orderId} with Bearer token_A | `status` is still "pending" |

### Expected Outcomes
- Users cannot cancel orders belonging to other users
- The original order remains unchanged after the forbidden attempt

---

## TC-US010-004: Cancel Shipped Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-004 |
| **Linked Scenario** | TS-US010-04 |
| **Title** | Cancel returns 422 for order with shipped status |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token
2. An order exists with status "shipped" (set via backend/seed data)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Identify or create an order with "shipped" status | Order with `status` = "shipped" | `orderId` captured |
| 2 | Send DELETE to `/orders/{orderId}/cancel` | `Authorization: Bearer <valid_token>` | Status 422 |
| 3 | Verify error response | — | `error` field present indicating order cannot be cancelled |
| 4 | Verify order status unchanged | GET /orders/{orderId} with Bearer token | `status` = "shipped" |

### Expected Outcomes
- Orders with "shipped" status cannot be cancelled
- API returns 422 Unprocessable Entity

---

## TC-US010-005: Cancel Delivered Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-005 |
| **Linked Scenario** | TS-US010-05 |
| **Title** | Cancel returns 422 for order with delivered status |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token
2. An order exists with status "delivered" (set via backend/seed data)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Identify or create an order with "delivered" status | Order with `status` = "delivered" | `orderId` captured |
| 2 | Send DELETE to `/orders/{orderId}/cancel` | `Authorization: Bearer <valid_token>` | Status 422 |
| 3 | Verify error response | — | `error` field present indicating order cannot be cancelled |
| 4 | Verify order status unchanged | GET /orders/{orderId} with Bearer token | `status` = "delivered" |

### Expected Outcomes
- Orders with "delivered" status cannot be cancelled
- API returns 422 Unprocessable Entity

---

## TC-US010-006: Place Order, Verify, and Cancel (End-to-End Workflow)

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-006 |
| **Linked Scenario** | TS-US010-06 |
| **Title** | Full order lifecycle: add to cart, place order, verify, cancel |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is registered and logged in with a valid token
2. Products are available in the catalog

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Login | POST /auth/login with valid credentials | Status 200, capture token |
| 2 | Add item to cart | POST /cart/items `{"productId":1,"quantity":2}` with Bearer token | Status 200/201 |
| 3 | Verify cart | GET /cart with Bearer token | Cart contains product 1 with quantity 2 |
| 4 | Place order | POST /orders with Bearer token | Status 201, `orderId` format ORD-XXXX, `status` = "pending" |
| 5 | Verify cart cleared | GET /cart with Bearer token | Cart is empty |
| 6 | View order details | GET /orders/{orderId} with Bearer token | Status 200, items match cart contents |
| 7 | Cancel the order | DELETE /orders/{orderId}/cancel with Bearer token | Status 200, `status` = "cancelled" |
| 8 | Verify cancelled status | GET /orders/{orderId} with Bearer token | `status` = "cancelled" |

### Expected Outcomes
- Complete order lifecycle works end-to-end
- Each step produces the correct status codes and response data
- State transitions are consistent across all endpoints

---

## TC-US010-007: Multiple Orders by Same User

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-007 |
| **Linked Scenario** | TS-US010-07 |
| **Title** | User can place multiple orders with unique order IDs |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is registered and logged in with a valid token
2. Products are available in the catalog

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Add item to cart | POST /cart/items `{"productId":1,"quantity":1}` with Bearer token | Status 200/201 |
| 2 | Place first order | POST /orders with Bearer token | Status 201, capture `orderId_1` |
| 3 | Add different item to cart | POST /cart/items `{"productId":2,"quantity":1}` with Bearer token | Status 200/201 |
| 4 | Place second order | POST /orders with Bearer token | Status 201, capture `orderId_2` |
| 5 | Verify unique order IDs | — | `orderId_1` != `orderId_2` |
| 6 | View first order | GET /orders/{orderId_1} with Bearer token | Status 200, correct items |
| 7 | View second order | GET /orders/{orderId_2} with Bearer token | Status 200, correct items |

### Expected Outcomes
- Each order receives a unique ORD-XXXX identifier
- Orders are independently retrievable and contain correct item data

---

## TC-US010-008: Cancel Order Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-008 |
| **Linked Scenario** | TS-US010-08 |
| **Title** | Cancel order rejected without Bearer token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. A valid order exists in the system

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Login and place an order | Standard flow with valid credentials | Capture `orderId` |
| 2 | Send DELETE to `/orders/{orderId}/cancel` without auth | No `Authorization` header | Status 401 |
| 3 | Verify error response | — | `error` field present |
| 4 | Send DELETE with invalid token | `Authorization: Bearer invalid_token` | Status 401 |
| 5 | Verify order unchanged | GET /orders/{orderId} with valid Bearer token | `status` is still "pending" |

### Expected Outcomes
- Unauthenticated requests cannot cancel orders
- The order status remains unchanged after the rejected attempt

---

## TC-US010-009: Cancel Already Cancelled Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US010-009 |
| **Linked Scenario** | TS-US010-09 |
| **Title** | Attempting to cancel an already cancelled order |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is registered and logged in with a valid token
2. User has an order that has already been cancelled

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Place an order | Add item + POST /orders with Bearer token | Status 201, capture `orderId` |
| 2 | Cancel the order | DELETE /orders/{orderId}/cancel with Bearer token | Status 200, `status` = "cancelled" |
| 3 | Attempt to cancel again | DELETE /orders/{orderId}/cancel with Bearer token | Status 422 or 400 |
| 4 | Verify error response | — | `error` field present indicating order cannot be cancelled |
| 5 | Verify status unchanged | GET /orders/{orderId} with Bearer token | `status` = "cancelled" |

### Expected Outcomes
- An already cancelled order cannot be cancelled again
- API returns an appropriate error status code

---

## Test Case Summary

| TC ID | Title | User Story | Type | P | Status |
|-------|-------|-----------|------|---|--------|
| TC-US008-001 | Place order with items in cart | US-REQ04-008 | Positive | P1 | Not Executed |
| TC-US008-002 | Place order with empty cart rejected | US-REQ04-008 | Negative | P1 | Not Executed |
| TC-US008-003 | Place order without auth rejected | US-REQ04-008 | Security | P1 | Not Executed |
| TC-US008-004 | Cart cleared after order | US-REQ04-008 | Positive | P1 | Not Executed |
| TC-US008-005 | Order ID format validation | US-REQ04-008 | Positive | P2 | Not Executed |
| TC-US009-001 | View order by valid ID | US-REQ04-009 | Positive | P1 | Not Executed |
| TC-US009-002 | View non-existent order returns 404 | US-REQ04-009 | Negative | P1 | Not Executed |
| TC-US009-003 | View another user's order returns 403 | US-REQ04-009 | Security | P1 | Not Executed |
| TC-US009-004 | Order contains correct items | US-REQ04-009 | Positive | P1 | Not Executed |
| TC-US010-001 | Cancel pending order | US-REQ04-010 | Positive | P1 | Not Executed |
| TC-US010-002 | Cancel non-existent order returns 404 | US-REQ04-010 | Negative | P1 | Not Executed |
| TC-US010-003 | Cancel another user's order returns 403 | US-REQ04-010 | Security | P1 | Not Executed |
| TC-US010-004 | Cancel shipped order returns 422 | US-REQ04-010 | Negative | P1 | Not Executed |
| TC-US010-005 | Cancel delivered order returns 422 | US-REQ04-010 | Negative | P1 | Not Executed |
| TC-US010-006 | End-to-end order lifecycle | US-REQ04-010 | Integration | P1 | Not Executed |
| TC-US010-007 | Multiple orders with unique IDs | US-REQ04-010 | Integration | P2 | Not Executed |
| TC-US010-008 | Cancel order without auth rejected | US-REQ04-010 | Security | P1 | Not Executed |
| TC-US010-009 | Cancel already cancelled order | US-REQ04-010 | Negative | P2 | Not Executed |

**Total: 18 test cases (15 P1, 3 P2)**
