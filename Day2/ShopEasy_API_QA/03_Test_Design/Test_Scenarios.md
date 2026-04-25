# Phase 3: Test Scenarios

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |
| **Total Scenarios** | 60 (P1: 38, P2: 16, P3: 6) |

## Purpose

Define "what to test" at a high level before writing detailed test cases. Each scenario maps to a user story and covers positive, negative, boundary, and security aspects.

---

## REQ-01: Authentication & Registration (12 Scenarios)

| ID | User Story | Title | Type | Priority | Severity |
|----|-----------|-------|------|----------|----------|
| TS-US001-01 | US-REQ01-001 | Register with valid email, password, and name | Positive | P1 | Critical |
| TS-US001-02 | US-REQ01-001 | Register with already-existing email rejected (409) | Negative | P1 | High |
| TS-US001-03 | US-REQ01-001 | Register with missing required fields rejected (400) | Negative | P1 | High |
| TS-US001-04 | US-REQ01-001 | Register with empty request body rejected | Negative | P1 | High |
| TS-US001-05 | US-REQ01-001 | Register with SQL injection payload in email | Security | P1 | Critical |
| TS-US001-06 | US-REQ01-001 | Register with extremely long name (10K chars) | Boundary | P3 | Medium |
| TS-US002-01 | US-REQ01-002 | Login with valid credentials returns token | Positive | P1 | Critical |
| TS-US002-02 | US-REQ01-002 | Login with wrong password rejected (401) | Negative | P1 | High |
| TS-US002-03 | US-REQ01-002 | Login with non-existent email rejected (401) | Negative | P1 | High |
| TS-US002-04 | US-REQ01-002 | Login with missing fields rejected (400) | Negative | P1 | High |
| TS-US002-05 | US-REQ01-002 | Token format starts with `tok_` prefix | Positive | P2 | Medium |
| TS-US002-06 | US-REQ01-002 | Invalid token rejected on protected endpoint | Security | P1 | Critical |

---

## REQ-02: Product Catalog (10 Scenarios)

| ID | User Story | Title | Type | Priority | Severity |
|----|-----------|-------|------|----------|----------|
| TS-US003-01 | US-REQ02-001 | List all products with default pagination | Positive | P1 | High |
| TS-US003-02 | US-REQ02-001 | Filter products by valid category | Positive | P1 | High |
| TS-US003-03 | US-REQ02-001 | Filter by non-existent category returns empty | Negative | P1 | Medium |
| TS-US003-04 | US-REQ02-001 | Paginate with custom page and limit | Positive | P2 | Medium |
| TS-US003-05 | US-REQ02-001 | Paginate beyond available products | Boundary | P2 | Medium |
| TS-US003-06 | US-REQ02-001 | Products endpoint accessible without auth | Positive | P1 | High |
| TS-US004-01 | US-REQ02-002 | Get product by valid ID | Positive | P1 | High |
| TS-US004-02 | US-REQ02-002 | Get product by non-existent ID (404) | Negative | P1 | High |
| TS-US004-03 | US-REQ02-002 | Get product with string ID (type mismatch) | Boundary | P2 | Medium |
| TS-US004-04 | US-REQ02-002 | Product response has all required fields | Positive | P1 | High |

---

## REQ-03: Shopping Cart Management (14 Scenarios)

| ID | User Story | Title | Type | Priority | Severity |
|----|-----------|-------|------|----------|----------|
| TS-US005-01 | US-REQ03-001 | Add valid product to cart | Positive | P1 | Critical |
| TS-US005-02 | US-REQ03-001 | Add same product increments quantity | Positive | P1 | High |
| TS-US005-03 | US-REQ03-001 | Add with missing productId rejected (400) | Negative | P1 | High |
| TS-US005-04 | US-REQ03-001 | Add non-existent product (404) | Negative | P1 | High |
| TS-US005-05 | US-REQ03-001 | Add to cart without auth (401) | Security | P1 | Critical |
| TS-US005-06 | US-REQ03-001 | Add with zero quantity | Boundary | P2 | Medium |
| TS-US005-07 | US-REQ03-001 | Add with negative quantity | Boundary | P2 | Medium |
| TS-US005-08 | US-REQ03-001 | Add quantity exceeding stock (no validation) | Boundary | P2 | Medium |
| TS-US006-01 | US-REQ03-002 | View cart with items | Positive | P1 | High |
| TS-US006-02 | US-REQ03-002 | View empty cart | Positive | P2 | Medium |
| TS-US006-03 | US-REQ03-002 | View cart without auth (401) | Security | P1 | Critical |
| TS-US007-01 | US-REQ03-003 | Remove item from cart | Positive | P1 | High |
| TS-US007-02 | US-REQ03-003 | Remove non-existent item (404) | Negative | P1 | High |
| TS-US007-03 | US-REQ03-003 | Remove item without auth (401) | Security | P1 | Critical |

---

## REQ-04: Order Management (14 Scenarios)

| ID | User Story | Title | Type | Priority | Severity |
|----|-----------|-------|------|----------|----------|
| TS-US008-01 | US-REQ04-001 | Place order with items in cart | Positive | P1 | Critical |
| TS-US008-02 | US-REQ04-001 | Place order clears cart | Positive | P1 | High |
| TS-US008-03 | US-REQ04-001 | Place order with empty cart (400) | Negative | P1 | High |
| TS-US008-04 | US-REQ04-001 | Place order without auth (401) | Security | P1 | Critical |
| TS-US008-05 | US-REQ04-001 | Order ID format is ORD-XXXX | Positive | P2 | Medium |
| TS-US009-01 | US-REQ04-002 | Get order by valid ID | Positive | P1 | High |
| TS-US009-02 | US-REQ04-002 | Get order by non-existent ID (404) | Negative | P1 | High |
| TS-US009-03 | US-REQ04-002 | Get another user's order (403) | Security | P1 | Critical |
| TS-US009-04 | US-REQ04-002 | Order response has all required fields | Positive | P2 | Medium |
| TS-US010-01 | US-REQ04-003 | Cancel pending order | Positive | P1 | High |
| TS-US010-02 | US-REQ04-003 | Cancel non-existent order (404) | Negative | P1 | High |
| TS-US010-03 | US-REQ04-003 | Cancel another user's order (403) | Security | P1 | Critical |
| TS-US010-04 | US-REQ04-003 | Cancel shipped order rejected (422) | Negative | P2 | High |
| TS-US010-05 | US-REQ04-003 | Cancel already-cancelled order | Boundary | P3 | Medium |

---

## REQ-05: Payment Processing (10 Scenarios)

| ID | User Story | Title | Type | Priority | Severity |
|----|-----------|-------|------|----------|----------|
| TS-US011-01 | US-REQ05-001 | Process payment with valid order and method | Positive | P1 | Critical |
| TS-US011-02 | US-REQ05-001 | Payment updates order status to "paid" | Positive | P1 | High |
| TS-US011-03 | US-REQ05-001 | Duplicate payment rejected (409) | Negative | P1 | High |
| TS-US011-04 | US-REQ05-001 | Payment with missing method (400) | Negative | P1 | High |
| TS-US011-05 | US-REQ05-001 | Payment for non-existent order (404) | Negative | P1 | High |
| TS-US011-06 | US-REQ05-001 | Payment without auth (401) | Security | P1 | Critical |
| TS-US011-07 | US-REQ05-001 | Payment ID format is PAY-XXXX | Positive | P2 | Medium |
| TS-US012-01 | US-REQ05-002 | Get payment by valid ID | Positive | P1 | High |
| TS-US012-02 | US-REQ05-002 | Get payment by non-existent ID (404) | Negative | P1 | High |
| TS-US012-03 | US-REQ05-002 | Payment response has all required fields | Positive | P2 | Medium |

---

## Scenario Summary

| Requirement | P1 | P2 | P3 | Total |
|-------------|----|----|-----|-------|
| REQ-01: Authentication | 10 | 1 | 1 | 12 |
| REQ-02: Products | 7 | 3 | 0 | 10 |
| REQ-03: Cart | 9 | 3 | 2 | 14 |
| REQ-04: Orders | 8 | 3 | 3 | 14 |
| REQ-05: Payments | 7 | 2 | 1 | 10 |
| **TOTAL** | **38** | **16** | **6** | **60** |

## Scenario Types Distribution

| Type | Count | Purpose |
|------|-------|---------|
| Positive | 22 | Happy path flows |
| Negative | 16 | Error handling and validation |
| Security | 10 | Auth bypass, IDOR, injection |
| Boundary | 12 | Edge values (zero, max, type mismatch) |
| **TOTAL** | **60** | |
