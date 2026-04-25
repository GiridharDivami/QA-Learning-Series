# Phase 1: Clarifying Questions Log

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |
| **Total Questions** | 40 |

## Status Legend

| Status | Meaning |
|--------|---------|
| Open | Awaiting stakeholder response |
| Answered | Stakeholder has responded |
| Assumed | No response, proceeding with assumption |
| Deferred | Not needed for current release |

---

## REQ-01: Authentication & Registration

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-01 | Should there be minimum password length/complexity requirements? | US-REQ01-001 | P1 | Assumed | Assumed: No validation in v1.0 |
| Q-02 | Should registration be rate-limited to prevent abuse? | US-REQ01-001 | P2 | Open | |
| Q-03 | Should there be account lockout after N failed login attempts? | US-REQ01-002 | P1 | Assumed | Assumed: No lockout in v1.0 |
| Q-04 | Should tokens have an expiration time (TTL)? | US-REQ01-002 | P1 | Assumed | Assumed: No expiry, valid until restart |
| Q-05 | Should concurrent sessions be allowed for the same user? | US-REQ01-002 | P2 | Assumed | Assumed: Yes, multiple tokens allowed |
| Q-06 | Should there be a logout endpoint to invalidate tokens? | US-REQ01-002 | P2 | Open | |
| Q-07 | Should email format be validated (RFC 5322 compliance)? | US-REQ01-001 | P1 | Assumed | Assumed: No format validation in v1.0 |
| Q-08 | Should the API return different errors for "email not found" vs "wrong password"? | US-REQ01-002 | P2 | Assumed | Assumed: Generic "Invalid credentials" |

---

## REQ-02: Product Catalog

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-09 | Should products support sorting (by price, name, stock)? | US-REQ02-001 | P2 | Deferred | Deferred to v2.0 |
| Q-10 | Should there be a search endpoint for product name? | US-REQ02-001 | P2 | Deferred | Deferred to v2.0 |
| Q-11 | Should out-of-stock products be hidden from catalog? | US-REQ02-001 | P2 | Assumed | Assumed: Shown with stock=0 |
| Q-12 | Should the response include product images or descriptions? | US-REQ02-002 | P3 | Deferred | Deferred to v2.0 |
| Q-13 | Should stock level be visible to customers? | US-REQ02-002 | P2 | Assumed | Assumed: Yes, stock field is public |
| Q-14 | Is the pagination bug on page > 1 a known issue? | US-REQ02-001 | P1 | Open | |
| Q-15 | What is the maximum value for `limit` query parameter? | US-REQ02-001 | P2 | Assumed | Assumed: No upper limit enforced |

---

## REQ-03: Shopping Cart Management

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-16 | Should there be a maximum quantity per cart item? | US-REQ03-001 | P2 | Assumed | Assumed: No limit in v1.0 |
| Q-17 | Should stock availability be validated when adding to cart? | US-REQ03-001 | P1 | Assumed | Assumed: No stock check in v1.0 |
| Q-18 | Should there be a maximum number of distinct items in cart? | US-REQ03-001 | P3 | Assumed | Assumed: No limit |
| Q-19 | Should there be a PATCH endpoint to update cart item quantity? | US-REQ03-003 | P2 | Deferred | Deferred to v2.0 |
| Q-20 | What happens if a product is removed from catalog while in a user's cart? | US-REQ03-001 | P2 | Open | |
| Q-21 | Should the cart show individual item subtotals (price × quantity)? | US-REQ03-002 | P3 | Assumed | Assumed: Not in v1.0 |
| Q-22 | Should adding quantity=0 be treated as removal or rejected? | US-REQ03-001 | P2 | Open | |
| Q-23 | Does the cart persist across user sessions (same token)? | US-REQ03-002 | P1 | Assumed | Assumed: Yes, persists in memory |

---

## REQ-04: Order Management

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-24 | Should there be a GET /orders endpoint to list all user orders? | US-REQ04-002 | P2 | Deferred | Deferred to v2.0 |
| Q-25 | Should orders have a time limit for payment before auto-cancellation? | US-REQ04-001 | P2 | Assumed | Assumed: No auto-cancel in v1.0 |
| Q-26 | Should stock be decremented when order is placed or when payment succeeds? | US-REQ04-001 | P1 | Assumed | Assumed: No stock management in v1.0 |
| Q-27 | How do orders reach "shipped" or "delivered" status (no API endpoint)? | US-REQ04-002 | P1 | Open | |
| Q-28 | Should cancelled orders trigger a refund if already paid? | US-REQ04-003 | P1 | Open | |
| Q-29 | Should there be a cancellation reason field? | US-REQ04-003 | P3 | Deferred | Deferred to v2.0 |
| Q-30 | Can an order be re-placed after cancellation? | US-REQ04-003 | P2 | Open | |
| Q-31 | Should order history include cancelled orders? | US-REQ04-002 | P2 | Assumed | Assumed: Yes, all statuses visible |

---

## REQ-05: Payment Processing

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-32 | Should payment failures be simulated for testing? | US-REQ05-001 | P2 | Deferred | Deferred to v2.0 |
| Q-33 | Should there be a payment refund endpoint? | US-REQ05-001 | P1 | Open | |
| Q-34 | Should the payment method value be validated against allowed list? | US-REQ05-001 | P1 | Open | |
| Q-35 | Should there be a list-all-payments endpoint for a user? | US-REQ05-002 | P2 | Deferred | Deferred to v2.0 |
| Q-36 | Should payment details include order item breakdown? | US-REQ05-002 | P3 | Deferred | Deferred to v2.0 |
| Q-37 | Can a "paid" order be re-paid (idempotency)? | US-REQ05-001 | P1 | Assumed | Assumed: Returns 409 Conflict |
| Q-38 | Should payment processing have a timeout? | US-REQ05-001 | P2 | Assumed | Assumed: Synchronous, instant in v1.0 |
| Q-39 | Is there a minimum order amount for payment? | US-REQ05-001 | P2 | Assumed | Assumed: No minimum |
| Q-40 | Should cancelled order payments be automatically refunded? | US-REQ05-001 | P1 | Open | |

---

## Summary

| Requirement | Questions | P1 | P2 | P3 | Open | Assumed | Deferred |
|-------------|-----------|----|----|-----|------|---------|----------|
| REQ-01 | 8 | 3 | 4 | 1 | 2 | 5 | 0 |
| REQ-02 | 7 | 1 | 4 | 2 | 1 | 2 | 3 |
| REQ-03 | 8 | 2 | 4 | 2 | 2 | 4 | 1 |
| REQ-04 | 8 | 3 | 3 | 2 | 3 | 2 | 2 |
| REQ-05 | 9 | 3 | 3 | 3 | 2 | 3 | 3 |
| **TOTAL** | **40** | **12** | **18** | **10** | **10** | **16** | **9** |

## Next Steps

1. **Immediate:** Send 12 P1 questions to stakeholders — these block test planning
2. **Before test design:** Get answers to 18 P2 questions
3. **Can proceed with assumptions:** 10 P3 questions — document and validate later
4. **10 questions deferred** to v2.0 — no action needed now
5. **16 questions assumed** — document assumptions and validate during UAT
