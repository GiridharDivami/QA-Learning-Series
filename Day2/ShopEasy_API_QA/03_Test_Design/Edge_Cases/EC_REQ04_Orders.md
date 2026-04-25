# Phase 3: Edge Cases — REQ-04: Order Management

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-04 |
| **Date** | 2026-04-25 |

---

## EC-US008-001: Place Order Immediately After Clearing Cart

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US008-001 |
| **Category** | Data Edge Case |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Add product to cart
2. Remove all items from cart
3. POST `/orders`

### Expected Behavior
- Status 400 — cart is empty
- No order created

---

## EC-US008-002: Place Two Orders Back-to-Back

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US008-002 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Add product 1 to cart
2. POST `/orders` → order A created, cart cleared
3. POST `/orders` immediately again

### Expected Behavior
- First order: 201 success
- Second order: 400 "Cart is empty" (cart was cleared)

---

## EC-US008-003: Concurrent Order Placement

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US008-003 |
| **Category** | Concurrency |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. Add items to cart
2. Send two simultaneous POST `/orders` requests

### Expected Behavior
- One succeeds (201), one fails (400 — cart cleared by first)
- Only ONE order created
- No duplicate orders

---

## EC-US008-004: Order Total Accuracy with Multiple Items

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US008-004 |
| **Category** | Data Edge Case |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Add product 1 (price $79.99) qty 2
2. Add product 2 (price $129.99) qty 1
3. POST `/orders`
4. Verify total = (79.99 × 2) + (129.99 × 1) = $289.97

### Expected Behavior
- Order total matches sum of (price × quantity) for all items
- No floating-point rounding errors

---

## EC-US008-005: Order Preserves Cart Items After Creation

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US008-005 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Add product 1 qty 2, product 3 qty 1 to cart
2. POST `/orders` → orderId
3. GET `/orders/{orderId}`
4. Verify order items match what was in cart

### Expected Behavior
- Order items exactly match cart contents at time of placement
- Product names, prices, quantities all correct

---

## EC-US009-001: Get Order with Mismatched Case in ID

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US009-001 |
| **Category** | Data Edge Case |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. Create order → ORD-1001
2. GET `/orders/ord-1001` (lowercase)

### Expected Behavior
- 404 (case-sensitive matching) or 200 (case-insensitive)
- Document actual behavior

---

## EC-US009-002: Get Order Belonging to Another User (IDOR)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US009-002 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. User A creates order ORD-1001
2. Register and login as User B
3. User B sends GET `/orders/ORD-1001`

### Expected Behavior
- Status 403 Forbidden
- Order details NOT returned to User B
- No data leak across users

---

## EC-US009-003: Get Order After Payment (Status Check)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US009-003 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Create order → status "pending"
2. Process payment → status should change to "paid"
3. GET `/orders/{orderId}`

### Expected Behavior
- Order status = "paid" (not "pending")
- Status correctly reflects payment

---

## EC-US009-004: Get Order After Cancellation

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US009-004 |
| **Category** | Integration |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Create order
2. Cancel order
3. GET `/orders/{orderId}`

### Expected Behavior
- Order status = "cancelled"
- All other fields still accessible

---

## EC-US010-001: Cancel Already-Cancelled Order

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US010-001 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Create order → cancel → status "cancelled"
2. DELETE `/orders/{orderId}/cancel` again

### Expected Behavior
- Should return error (already cancelled)
- Or idempotent 200 (already in cancelled state)
- Document actual behavior

---

## EC-US010-002: Cancel Order Belonging to Another User

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US010-002 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. User A creates order ORD-1001
2. User B sends DELETE `/orders/ORD-1001/cancel`

### Expected Behavior
- Status 403 Forbidden
- Order NOT cancelled
- User A's order unchanged

---

## EC-US010-003: Cancel Paid Order

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US010-003 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Create order → pay → status "paid"
2. DELETE `/orders/{orderId}/cancel`

### Expected Behavior
- API allows cancellation of "paid" orders (status becomes "cancelled")
- OR rejects with 422 if paid orders cannot be cancelled
- Document actual behavior and refund implications

---

## Edge Case Summary

| EC ID | Title | Category | Priority | Severity | Status |
|-------|-------|----------|----------|----------|--------|
| EC-US008-001 | Order after cart clear | Data | P1 | High | Not Executed |
| EC-US008-002 | Two orders back-to-back | Integration | P1 | High | Not Executed |
| EC-US008-003 | Concurrent order placement | Concurrency | P2 | High | Not Executed |
| EC-US008-004 | Order total accuracy | Data | P1 | High | Not Executed |
| EC-US008-005 | Order preserves cart items | Integration | P1 | High | Not Executed |
| EC-US009-001 | Case-different order ID | Data | P3 | Low | Not Executed |
| EC-US009-002 | IDOR on get order | Security | P1 | Critical | Not Executed |
| EC-US009-003 | Order status after payment | Integration | P1 | High | Not Executed |
| EC-US009-004 | Order status after cancel | Integration | P2 | Medium | Not Executed |
| EC-US010-001 | Cancel already-cancelled | Boundary | P2 | Medium | Not Executed |
| EC-US010-002 | IDOR on cancel order | Security | P1 | Critical | Not Executed |
| EC-US010-003 | Cancel paid order | Integration | P1 | High | Not Executed |

**Total: 12 edge cases**
