# Phase 4: Test Execution — Automated API Testing

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Phase** | Automated API Testing (Newman/Postman) |
| **Date** | 2026-04-25 |
| **Automation Location** | `../shopeasy-api-tests/` |

## Approach

All API tests are fully automated using **Newman** (Postman CLI). No manual test execution is needed — the test suite runs via npm scripts against the live Docker API.

---

## Automation Suite Overview

| Script | Command | What It Covers |
|--------|---------|----------------|
| Full Suite | `npm test` | 24 core tests (12 endpoints × positive + negative) |
| Data-Driven Cart | `npm run test:data-cart` | 5 products added to cart via CSV iterations |
| Data-Driven Users | `npm run test:data-users` | 3 user registrations via CSV iterations |

---

## Test Execution Results

### Full Suite — `npm test`

| Metric | Value |
|--------|-------|
| **Requests** | 30 |
| **Test Scripts** | 26 |
| **Assertions** | 94 |
| **Failures** | 0 |
| **Pass Rate** | **100%** |
| **Duration** | 537ms |
| **Avg Response Time** | 5ms |
| **Report** | `reports/shopeasy-report.html` |

### Endpoint Coverage (24 Core Tests)

| # | Folder | Endpoint | Method | Positive Test | Negative Test |
|---|--------|----------|--------|---------------|---------------|
| 1 | Auth | /auth/register | POST | 201 — Valid registration | 400 — Missing fields |
| 2 | Auth | /auth/login | POST | 200 — Valid credentials + token | 401 — Wrong password |
| 3 | Products | /products | GET | 200 — List with pagination + schema | 200 — Empty for invalid category |
| 4 | Products | /products/:id | GET | 200 — Product details + schema | 404 — Non-existent ID |
| 5 | Cart | /cart/items | POST | 201 — Item added + cartTotal | 400 — Missing productId |
| 6 | Cart | /cart | GET | 200 — Cart contents + schema | 401 — No auth token |
| 7 | Cart | /cart/items/:id | DELETE | 200 — Item removed | 404 — Non-existent item |
| 8 | Orders | /orders | POST | 201 — Order placed (pre-req: add to cart) | 400 — Empty cart |
| 9 | Orders | /orders/:id | GET | 200 — Order details + schema | 404 — Non-existent order |
| 10 | Orders | /orders/:id/cancel | DELETE | 200 — Order cancelled (pre-req: new order) | 404 — Non-existent order |
| 11 | Payments | /payments | POST | 201 — Payment processed | 400 — Missing method |
| 12 | Payments | /payments/:id | GET | 200 — Payment details + schema | 404 — Non-existent payment |

### Data-Driven Cart Tests — `npm run test:data-cart`

| Metric | Value |
|--------|-------|
| **Iterations** | 5 |
| **Assertions** | 25 |
| **Failures** | 0 |
| **Pass Rate** | **100%** |
| **Report** | `reports/data-driven-cart-report.html` |

| Iteration | Product | Quantity | Status |
|-----------|---------|----------|--------|
| 1 | Wireless Headphones | 2 | PASS (201) |
| 2 | Running Shoes | 1 | PASS (201) |
| 3 | Coffee Maker | 3 | PASS (201) |
| 4 | Yoga Mat | 1 | PASS (201) |
| 5 | Laptop Stand | 2 | PASS (201) |

### Data-Driven User Tests — `npm run test:data-users`

| Metric | Value |
|--------|-------|
| **Iterations** | 3 |
| **Assertions** | 15 |
| **Failures** | 0 |
| **Pass Rate** | **100%** |
| **Report** | `reports/data-driven-users-report.html` |

| Iteration | User | Email | Status |
|-----------|------|-------|--------|
| 1 | John Doe | testuser1_*@shopeasy.com | PASS (201) |
| 2 | Jane Smith | testuser2_*@shopeasy.com | PASS (201) |
| 3 | Bob Wilson | testuser3_*@shopeasy.com | PASS (201) |

---

## Automated Test Features

### Variable Chaining Flow

```
Register User ──→ Login ──→ Get Products ──→ Add to Cart ──→ Place Order ──→ Pay ──→ Verify
                    │                           │                │               │
                    └── sets authToken           └── sets         └── sets        └── sets
                        (used by all              productId       orderId         paymentId
                         protected endpoints)
```

### Schema Validation (tv4)

| Schema | Validated On | Fields Checked |
|--------|-------------|----------------|
| Login Response | POST /auth/login | token, userId, message |
| Product List | GET /products | total, page, limit, data[] |
| Product | GET /products/:id | id, name, price, category, stock |
| Cart | GET /cart | items[], subtotal, itemCount |
| Order | GET /orders/:id | orderId, userId, items[], total, status, createdAt |
| Payment | GET /payments/:id | paymentId, orderId, method, amount, status, processedAt |

### Assertions Per Test (Typical)

- **Status code** — correct HTTP status
- **Response body** — required fields present and typed correctly
- **Business logic** — values match expected (e.g., orderId starts with "ORD-")
- **Schema validation** — response matches JSON Schema
- **Response time** — under 3000ms threshold

---

## Pre-Requisites to Run

```bash
# 1. Start API
cd ../shopeasy-api
docker compose up -d

# 2. Wait for API
curl --retry 5 --retry-delay 2 --retry-connrefused http://localhost:3000/health

# 3. Install dependencies (first time only)
cd ../shopeasy-api-tests
npm install

# 4. Run tests
npm test                  # Full suite (24 tests)
npm run test:data-cart    # Data-driven cart (5 iterations)
npm run test:data-users   # Data-driven users (3 iterations)
```

### Before Re-Running (Clean State)

```bash
cd ../shopeasy-api
docker compose restart api
# Wait for health check, then run tests
```

---

## Defects Found During Automation

| Defect ID | Found In | Title | Severity | Status |
|-----------|----------|-------|----------|--------|
| BUG-001 | Risk Assessment | No stock validation on add-to-cart | Medium | Open — Documented |
| BUG-002 | Risk Assessment | Passwords stored in plain text | Critical | Open — v1.0 accepted |
| BUG-003 | Risk Assessment | No token expiration | Critical | Open — v1.0 accepted |
| BUG-004 | Risk Assessment | Pagination bug (page > 1) | Medium | Open — Documented |
| BUG-005 | Edge Case Review | Payment method not validated | Medium | Open — Documented |
| BUG-006 | Edge Case Review | No rate limiting on login | High | Open — v1.0 accepted |

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Automated Assertions** | 134 |
| **Pass Rate** | **100%** |
| **Endpoints Covered** | 12/12 |
| **Test Types** | Positive, Negative, Schema, Data-Driven |
| **HTML Reports** | 3 reports in `reports/` |
| **Known Defects** | 6 (2 Critical, 1 High, 3 Medium) |
