# Phase 2: Test Data Strategy

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |

## 1. Test Data Principles

| Principle | Detail |
|-----------|--------|
| **Repeatable** | Restart API via `docker compose restart` before each test cycle |
| **Isolated** | Each user has their own cart and orders |
| **Realistic** | Data mirrors real e-commerce patterns |
| **Deterministic** | Pre-seeded data provides known starting state |
| **Self-documenting** | Naming conventions show purpose (e.g., `testuser_<timestamp>@shopeasy.com`) |

## 2. Pre-Seeded Data (Available on API Start)

### Default User Account

| Field | Value | Purpose |
|-------|-------|---------|
| ID | 1 | Default admin user |
| Email | `admin@shopeasy.com` | Login for all authenticated tests |
| Password | `password123` | Standard test credential |
| Name | Admin User | Display name |

### Default Product Catalog (5 Products)

| ID | Name | Price | Category | Stock | Purpose |
|----|------|-------|----------|-------|---------|
| 1 | Wireless Headphones | $79.99 | Electronics | 50 | Primary test product |
| 2 | Running Shoes | $129.99 | Sports | 30 | Cart & order tests |
| 3 | Coffee Maker | $49.99 | Kitchen | 25 | Data-driven tests |
| 4 | Yoga Mat | $29.99 | Sports | 100 | Cancel order setup |
| 5 | Laptop Stand | $39.99 | Electronics | 75 | Multi-item cart tests |

### ID Counters (Starting Values)

| Entity | Counter Start | Format | Example |
|--------|--------------|--------|---------|
| User | 2 | integer | 2, 3, 4, ... |
| Order | 1001 | ORD-{counter} | ORD-1001, ORD-1002 |
| Payment | 5001 | PAY-{counter} | PAY-5001, PAY-5002 |

## 3. Test Accounts

### Registration Test Data

| Test | Email | Password | Name | Expected |
|------|-------|----------|------|----------|
| Valid registration | `testuser_{timestamp}@shopeasy.com` | `TestPass123` | Test User | 201 Created |
| Duplicate email | `admin@shopeasy.com` | `AnyPass123` | Dup User | 409 Conflict |
| Missing fields | (email only) | — | — | 400 Bad Request |
| Empty body | — | — | — | 400 Bad Request |

### Login Test Data

| Test | Email | Password | Expected |
|------|-------|----------|----------|
| Valid login | `admin@shopeasy.com` | `password123` | 200 + token |
| Wrong password | `admin@shopeasy.com` | `wrongpassword` | 401 Unauthorized |
| Non-existent email | `nobody@shopeasy.com` | `password123` | 401 Unauthorized |
| Missing fields | (email only) | — | 400 Bad Request |

## 4. Cart Test Data

| Test | Product ID | Quantity | Expected |
|------|-----------|----------|----------|
| Valid add | 1 | 2 | 201 + cartTotal |
| Second product | 2 | 1 | 201 + updated total |
| Duplicate add (increment) | 1 | 1 | 201 + qty incremented |
| Missing productId | — | 1 | 400 Bad Request |
| Non-existent product | 99999 | 1 | 404 Not Found |
| Missing quantity | 1 | — | 400 Bad Request |

### Cart Item Removal

| Test | Item ID | Expected |
|------|---------|----------|
| Valid removal | 1 | 200 + updated total |
| Non-existent item | 99999 | 404 Not Found |
| Already removed item | 1 (after removal) | 404 Not Found |

## 5. Order Test Data

| Test | Prerequisites | Expected |
|------|--------------|----------|
| Valid order | Cart has items | 201 + orderId |
| Empty cart | Cart cleared after previous order | 400 Bad Request |
| Get existing order | orderId from placement | 200 + order details |
| Get non-existent | ORD-99999 | 404 Not Found |
| Cancel pending | New order in "pending" status | 200 + status=cancelled |
| Cancel non-existent | ORD-99999 | 404 Not Found |

### Order State Transitions

```
                    ┌──────────┐
                    │ (empty)  │
                    └────┬─────┘
                         │ POST /orders (cart has items)
                         ▼
                    ┌──────────┐
           ┌────── │ pending  │ ──────┐
           │       └────┬─────┘       │
           │            │             │
    DELETE cancel   POST /payments    │
           │            │             │
           ▼            ▼             │
    ┌──────────┐  ┌──────────┐       │
    │cancelled │  │   paid   │ ──────┤
    └──────────┘  └──────────┘       │
                        │      DELETE cancel
                   (no API)          │
                        │            ▼
                        ▼     ┌──────────┐
                  ┌──────────┐│cancelled │
                  │ shipped  │└──────────┘
                  └────┬─────┘
                       │ (no API)
                       ▼
                  ┌──────────┐
                  │delivered │ ← Cannot cancel (422)
                  └──────────┘
```

## 6. Payment Test Data

| Test | Order ID | Method | Expected |
|------|----------|--------|----------|
| Valid payment | (from order placement) | `credit_card` | 201 + paymentId |
| Duplicate payment | Same orderId again | `debit_card` | 409 Conflict |
| Missing method | (from order) | — | 400 Bad Request |
| Non-existent order | ORD-99999 | `upi` | 404 Not Found |
| Get payment | (from payment) | — | 200 + payment details |
| Get non-existent | PAY-99999 | — | 404 Not Found |

### Valid Payment Methods

| Method | Description |
|--------|-------------|
| `credit_card` | Credit card payment |
| `debit_card` | Debit card payment |
| `upi` | Unified Payments Interface |
| `net_banking` | Internet banking |

## 7. Data-Driven Test Data (CSV Files)

### cart-items.csv (5 iterations)

```csv
productId,quantity,productName,expectedStatus
1,2,Wireless Headphones,201
2,1,Running Shoes,201
3,3,Coffee Maker,201
4,1,Yoga Mat,201
5,2,Laptop Stand,201
```

### users.csv (3 iterations)

```csv
email,password,name,expectedStatus
testuser1@shopeasy.com,Pass1234,John Doe,201
testuser2@shopeasy.com,Pass5678,Jane Smith,201
testuser3@shopeasy.com,Pass9012,Bob Wilson,201
```

## 8. Invalid/Negative Test Data

| Category | Value | Purpose |
|----------|-------|---------|
| Non-existent product ID | 99999 | 404 tests |
| Non-existent order ID | ORD-99999 | 404 tests |
| Non-existent payment ID | PAY-99999 | 404 tests |
| Invalid token | `Bearer invalid_token_xyz` | 401 tests |
| Empty token | (no Authorization header) | 401 tests |
| Empty request body | `{}` | 400 tests |
| SQL injection | `admin@shopeasy.com' OR '1'='1` | Security tests |
| XSS payload | `<script>alert('xss')</script>` | Security tests |
| Very long string | 10,000 character name | Boundary tests |
| Negative quantity | -1 | Boundary tests |
| Zero quantity | 0 | Boundary tests |
| Float quantity | 1.5 | Type tests |
| String as number | "abc" as productId | Type tests |

## 9. Data Reset Procedure

### Before Each Full Test Cycle

```bash
# Restart API to reset all in-memory data
cd shopeasy-api
docker compose restart api

# Wait for API to be ready
curl --retry 5 --retry-delay 2 --retry-connrefused http://localhost:3000/health

# Verify clean state
curl http://localhost:3000/products  # Should show 5 default products
```

### Data Reset Ownership

| Context | Frequency | Owner | Method |
|---------|-----------|-------|--------|
| Before `npm test` | Each run | QA Engineer | `docker compose restart api` |
| Before data-driven tests | Each run | QA Engineer | `docker compose restart api` |
| CI pipeline | Each build | Automated | Fresh `docker compose up` |

## 10. Data Traceability

Every test case must reference specific test data from this document. If test data is missing, add it here before execution.

| Test Data | Referenced By |
|-----------|--------------|
| admin@shopeasy.com / password123 | TC-US001-*, TC-US002-* (login tests) |
| Product IDs 1-5 | TC-US003-*, TC-US004-* (product tests) |
| Cart items (product 1, 2) | TC-US005-*, TC-US006-*, TC-US007-* (cart tests) |
| Order IDs (ORD-1001+) | TC-US008-*, TC-US009-*, TC-US010-* (order tests) |
| Payment IDs (PAY-5001+) | TC-US011-*, TC-US012-* (payment tests) |
