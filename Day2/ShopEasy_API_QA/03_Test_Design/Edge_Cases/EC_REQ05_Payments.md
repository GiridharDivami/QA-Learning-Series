# Phase 3: Edge Cases — REQ-05: Payment Processing

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-05 |
| **Date** | 2026-04-25 |

---

## EC-US011-001: Pay with Invalid Method String

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-001 |
| **Category** | Boundary Value |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. POST `/payments` with `{"orderId":"ORD-1001","method":"bitcoin"}`

### Expected Behavior
- **Current (v1.0):** May accept (no method validation — document as bug)
- **Expected:** Status 400 "Invalid payment method"
- Valid methods: credit_card, debit_card, upi, net_banking

---

## EC-US011-002: Pay for Already-Paid Order (Idempotency)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-002 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. Create order → pay with credit_card → success
2. POST `/payments` with same orderId and debit_card

### Expected Behavior
- Status 409 "Payment already processed"
- Original payment unchanged
- No double charge

---

## EC-US011-003: Pay for Cancelled Order

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-003 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. Create order → cancel order
2. POST `/payments` with cancelled orderId

### Expected Behavior
- Should reject — cannot pay for cancelled order
- Status 400 or 422

---

## EC-US011-004: Pay for Another User's Order (IDOR)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-004 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. User A creates order ORD-1001
2. User B sends POST `/payments` with `{"orderId":"ORD-1001","method":"upi"}`

### Expected Behavior
- Status 403 Forbidden or 404
- Payment NOT processed on User A's behalf
- No cross-user payment possible

---

## EC-US011-005: Pay with Empty Method String

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-005 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/payments` with `{"orderId":"ORD-1001","method":""}`

### Expected Behavior
- Status 400 — empty method
- No payment processed

---

## EC-US011-006: Pay with Null Values

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-006 |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/payments` with `{"orderId":null,"method":null}`

### Expected Behavior
- Status 400
- No server crash

---

## EC-US011-007: Rapid Duplicate Payment Requests

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US011-007 |
| **Category** | Concurrency |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. Create a pending order
2. Send 5 simultaneous POST `/payments` requests for the same order

### Expected Behavior
- Exactly ONE payment succeeds (201)
- Remaining get 409 "Payment already processed"
- Only one PAY-XXXX record created
- Order charged exactly once

---

## EC-US012-001: Get Payment with Wrong Format ID

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US012-001 |
| **Category** | Boundary Value |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. GET `/payments/INVALID-FORMAT`

### Expected Behavior
- Status 404
- No server error

---

## EC-US012-002: Get Payment After Order Cancellation

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US012-002 |
| **Category** | Integration |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Create order → pay → get paymentId
2. Cancel order
3. GET `/payments/{paymentId}`

### Expected Behavior
- Payment record still accessible (200)
- Payment details unchanged (status still "success")
- Cancellation does not delete payment record

---

## EC-US012-003: Payment Amount Matches Order Total

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US012-003 |
| **Category** | Integration |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Add products to cart (known prices)
2. Place order → verify total
3. Process payment → verify amount
4. GET `/payments/{paymentId}` → verify amount

### Expected Behavior
- Payment amount EXACTLY equals order total
- No discrepancy between order total and payment amount

---

## Edge Case Summary

| EC ID | Title | Category | Priority | Severity | Status |
|-------|-------|----------|----------|----------|--------|
| EC-US011-001 | Invalid method string | Boundary | P1 | High | Not Executed |
| EC-US011-002 | Duplicate payment (409) | Integration | P1 | Critical | Not Executed |
| EC-US011-003 | Pay for cancelled order | Integration | P1 | Critical | Not Executed |
| EC-US011-004 | IDOR payment | Security | P1 | Critical | Not Executed |
| EC-US011-005 | Empty method string | Boundary | P2 | Medium | Not Executed |
| EC-US011-006 | Null values | Data | P2 | Medium | Not Executed |
| EC-US011-007 | Rapid duplicate payments | Concurrency | P1 | Critical | Not Executed |
| EC-US012-001 | Wrong format payment ID | Boundary | P3 | Low | Not Executed |
| EC-US012-002 | Payment after order cancel | Integration | P2 | Medium | Not Executed |
| EC-US012-003 | Amount matches order total | Integration | P1 | High | Not Executed |

**Total: 10 edge cases**
