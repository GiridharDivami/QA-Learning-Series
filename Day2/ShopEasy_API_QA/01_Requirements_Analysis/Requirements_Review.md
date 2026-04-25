# Phase 1: Requirements Review

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |
| **Reviewer** | QA Team |

## Purpose

Assess completeness, clarity, and testability of each requirement against the OpenAPI specification and server implementation.

## Review Criteria

| Criterion | Definition |
|-----------|------------|
| **Completeness** | Are all aspects covered by acceptance criteria? |
| **Clarity** | Is the requirement unambiguous and testable? |
| **Consistency** | Does it align with other requirements? |
| **Feasibility** | Can it be implemented and tested? |
| **Security** | Are authentication and authorization properly defined? |

---

## REQ-01: Authentication & Registration

**Status:** Mostly Complete — Security Gaps
**Clarity Score:** 3/5
**Ambiguities Found:** 6
**Linked Stories:** US-REQ01-001, US-REQ01-002

### Ambiguity 1: No Password Policy
The API accepts any string as a password. No minimum length, complexity rules, or validation. This is a security concern — attackers could register accounts with single-character passwords.

### Ambiguity 2: Plain-Text Password Storage
Passwords are stored in plain text in memory. While the API is for QA assessment, this should be flagged as a Critical security defect in a production review.

### Ambiguity 3: No Token Expiration
Bearer tokens have no TTL (time-to-live). Tokens remain valid until server restart. No refresh token mechanism exists.

### Ambiguity 4: No Account Lockout
No rate limiting or account lockout after failed login attempts. Brute-force attacks are possible.

### Ambiguity 5: No Email Validation Format
The API does not validate email format — only checks if email field is present. `"email": "notanemail"` would be accepted.

### Ambiguity 6: No Logout Endpoint
There is no way to invalidate a token. Once issued, a token remains valid indefinitely.

---

## REQ-02: Product Catalog

**Status:** Complete — Minor Gaps
**Clarity Score:** 4/5
**Ambiguities Found:** 3
**Linked Stories:** US-REQ02-001, US-REQ02-002

### Ambiguity 1: Pagination Bug
The pagination implementation has a potential bug: `products.slice(start * 1 + limit * 1)` uses string concatenation instead of numeric addition for page > 1. Pages beyond page 1 may return incorrect results.

### Ambiguity 2: No Sorting Support
The product list endpoint does not support sorting by price, name, or stock. This limits the usefulness of the catalog.

### Ambiguity 3: No Search Capability
No text search endpoint exists for product names. Category filter is the only filtering mechanism.

---

## REQ-03: Shopping Cart Management

**Status:** Mostly Complete — Stock Validation Gap
**Clarity Score:** 4/5
**Ambiguities Found:** 3
**Linked Stories:** US-REQ03-001, US-REQ03-002, US-REQ03-003

### Ambiguity 1: No Stock Validation
Products have a `stock` field but the API does not validate stock availability when adding to cart. A customer could add 1000 units of a product with stock=50.

### Ambiguity 2: No Quantity Update Endpoint
There is no way to update the quantity of an existing cart item. The only options are add (increments) or delete (removes entirely). No PATCH/PUT endpoint for cart items.

### Ambiguity 3: Cart Isolation Not Verified
Each user has a separate cart, but there's no documented behavior for what happens when two sessions (same user) modify the cart simultaneously.

---

## REQ-04: Order Management

**Status:** Complete
**Clarity Score:** 4/5
**Ambiguities Found:** 3
**Linked Stories:** US-REQ04-001, US-REQ04-002, US-REQ04-003

### Ambiguity 1: No Order List Endpoint
There is no endpoint to list all orders for a user (`GET /orders`). Users can only retrieve orders if they know the orderId.

### Ambiguity 2: Order Status Transitions Unclear
The status transitions are: pending → paid → shipped → delivered (and pending/paid → cancelled). But there's no endpoint to move an order to "shipped" or "delivered" status. These states exist in the schema but cannot be reached through the API.

### Ambiguity 3: No Auto-Cancellation
No TTL on pending orders. An unpaid order remains "pending" forever (until server restart).

---

## REQ-05: Payment Processing

**Status:** Mostly Complete — Limited Scope
**Clarity Score:** 4/5
**Ambiguities Found:** 3
**Linked Stories:** US-REQ05-001, US-REQ05-002

### Ambiguity 1: No Payment Failure Simulation
Payments always succeed. There's no way to test payment failure scenarios (declined card, insufficient funds, gateway timeout).

### Ambiguity 2: No Refund Mechanism
If an order is cancelled after payment, there's no refund endpoint or process.

### Ambiguity 3: Payment Method Not Validated
The API accepts any string as a payment method. While the documentation lists credit_card, debit_card, upi, net_banking, the server does not validate the method value.

---

## Summary

| Req | Status | Clarity | Ambiguities | Stories | Risk |
|-----|--------|---------|-------------|---------|------|
| REQ-01 | Mostly Complete | 3/5 | 6 | 2 | High (security) |
| REQ-02 | Complete | 4/5 | 3 | 2 | Medium (pagination bug) |
| REQ-03 | Mostly Complete | 4/5 | 3 | 3 | Medium (stock gap) |
| REQ-04 | Complete | 4/5 | 3 | 3 | Low |
| REQ-05 | Mostly Complete | 4/5 | 3 | 2 | Medium (no failure sim) |
| **TOTAL** | — | **3.8 avg** | **18** | **12** | — |

## Recommendations

1. **Immediate (P1):** Flag plain-text passwords and missing token expiration as security defects
2. **Before Test Design:** Confirm pagination behavior for page > 1
3. **Before Release:** Add stock validation on add-to-cart, add password policy
4. **Future Release:** Add order listing, product search, payment failures, refunds
