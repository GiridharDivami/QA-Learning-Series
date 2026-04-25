# Phase 3: Edge Cases — REQ-02: Product Catalog

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-02 |
| **Date** | 2026-04-25 |

---

## EC-US003-001: Pagination Page=0

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-001 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. GET `/products?page=0&limit=10`

### Expected Behavior
- Should return page 1 data (default) or 400 error
- Should NOT crash or return negative indices

---

## EC-US003-002: Pagination Limit=0

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-002 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. GET `/products?page=1&limit=0`

### Expected Behavior
- Should return empty data or use default limit (10)
- Should NOT crash

---

## EC-US003-003: Negative Page/Limit Values

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-003 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. GET `/products?page=-1&limit=-5`

### Expected Behavior
- Should return 400 or default to page=1, limit=10
- No server error (not 500)

---

## EC-US003-004: Very Large Limit Value

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-004 |
| **Category** | Boundary Value |
| **Priority** | P3 |
| **Severity** | Medium |

### Steps
1. GET `/products?page=1&limit=999999`

### Expected Behavior
- Returns all 5 products (limit exceeds total)
- No memory issues or timeout

---

## EC-US003-005: Category with Special Characters

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-005 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. GET `/products?category=<script>alert(1)</script>`
2. GET `/products?category='; DROP TABLE products; --`

### Expected Behavior
- Returns empty data array (no matching category)
- No XSS execution, no SQL injection
- Status 200 with total=0

---

## EC-US003-006: Category with URL-Encoded Characters

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US003-006 |
| **Category** | Data Edge Case |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. GET `/products?category=Home%20%26%20Kitchen`

### Expected Behavior
- Category decoded and used for filtering
- Returns matching products or empty array

---

## EC-US004-001: Product ID = 0

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US004-001 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. GET `/products/0`

### Expected Behavior
- Status 404 (no product with ID 0)

---

## EC-US004-002: Product ID = Negative Number

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US004-002 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. GET `/products/-1`

### Expected Behavior
- Status 404 (no product with negative ID)
- No server error

---

## EC-US004-003: Product ID = Float

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US004-003 |
| **Category** | Boundary Value |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. GET `/products/1.5`

### Expected Behavior
- Status 404 or treated as integer 1
- No server error

---

## EC-US004-004: Product ID = Very Large Number

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US004-004 |
| **Category** | Boundary Value |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. GET `/products/99999999999999999`

### Expected Behavior
- Status 404
- No integer overflow crash

---

## Edge Case Summary

| EC ID | Title | Category | Priority | Severity | Status |
|-------|-------|----------|----------|----------|--------|
| EC-US003-001 | Page=0 | Boundary | P2 | Medium | Not Executed |
| EC-US003-002 | Limit=0 | Boundary | P2 | Medium | Not Executed |
| EC-US003-003 | Negative page/limit | Boundary | P2 | High | Not Executed |
| EC-US003-004 | Very large limit | Boundary | P3 | Medium | Not Executed |
| EC-US003-005 | XSS/SQLi in category | Security | P1 | High | Not Executed |
| EC-US003-006 | URL-encoded category | Data | P3 | Low | Not Executed |
| EC-US004-001 | Product ID=0 | Boundary | P2 | Medium | Not Executed |
| EC-US004-002 | Negative product ID | Boundary | P2 | Medium | Not Executed |
| EC-US004-003 | Float product ID | Boundary | P3 | Low | Not Executed |
| EC-US004-004 | Very large product ID | Boundary | P3 | Low | Not Executed |

**Total: 10 edge cases**
