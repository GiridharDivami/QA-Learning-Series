# Phase 3: Test Cases — REQ-02: Product Catalog

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-02 |
| **Date** | 2026-04-25 |

## Reference Data

| Entity | ID | Value | Category | Stock |
|--------|-----|-------|----------|-------|
| Product | 1 | Wireless Headphones | Electronics | 50 |
| Product | 2 | Running Shoes | Sports | 30 |
| Product | 3 | Coffee Maker | Kitchen | 25 |
| Product | 4 | Yoga Mat | Sports | 100 |
| Product | 5 | Laptop Stand | Electronics | 75 |

---

## TC-US003-001: List All Products with Default Pagination

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-001 |
| **Linked Scenario** | TS-US003-01 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products` | No params | Status 200 |
| 2 | Verify pagination fields | — | `total`, `page`, `limit` present |
| 3 | Verify data array | — | `data` is array with 5 products |
| 4 | Verify first product fields | — | Has id, name, price, category, stock |
| 5 | Validate against productList schema | — | Schema validation passes |

---

## TC-US003-002: Filter Products by Valid Category

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-002 |
| **Linked Scenario** | TS-US003-02 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products?category=Electronics` | category=Electronics | Status 200 |
| 2 | Verify only Electronics products | — | All items have category "Electronics" |
| 3 | Verify count | — | total = 2 (Headphones, Laptop Stand) |

---

## TC-US003-003: Filter by Non-existent Category

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-003 |
| **Linked Scenario** | TS-US003-03 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products?category=nonexistent_xyz` | Invalid category | Status 200 |
| 2 | Verify empty data | — | `data` is empty array |
| 3 | Verify total is 0 | — | `total` = 0 |

---

## TC-US003-004: Paginate with Custom Page and Limit

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-004 |
| **Linked Scenario** | TS-US003-04 |
| **Priority** | P2 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products?page=1&limit=2` | page=1, limit=2 | Status 200 |
| 2 | Verify data count | — | `data` array has 2 items |
| 3 | Verify page and limit | — | `page`=1, `limit`=2 |
| 4 | Verify total unchanged | — | `total` = 5 (all products) |

---

## TC-US003-005: Paginate Beyond Available Products

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-005 |
| **Linked Scenario** | TS-US003-05 |
| **Priority** | P2 |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products?page=100&limit=10` | page=100 | Status 200 |
| 2 | Verify empty data | — | `data` is empty array |
| 3 | Verify total still shows count | — | `total` = 5 |

---

## TC-US003-006: Products Accessible Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US003-006 |
| **Linked Scenario** | TS-US003-06 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products` without Authorization header | No auth | Status 200 |
| 2 | Verify products returned | — | `data` is non-empty |
| 3 | Send GET to `/products/1` without auth | No auth | Status 200 |

---

## TC-US004-001: Get Product by Valid ID

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US004-001 |
| **Linked Scenario** | TS-US004-01 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products/1` | productId=1 | Status 200 |
| 2 | Verify ID matches | — | `id` = 1 |
| 3 | Verify all fields | — | name, price, category, stock present |
| 4 | Verify price is positive | — | `price` > 0 |
| 5 | Validate against product schema | — | Schema passes |

---

## TC-US004-002: Get Product by Non-existent ID

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US004-002 |
| **Linked Scenario** | TS-US004-02 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products/99999` | productId=99999 | Status 404 |
| 2 | Verify error message | — | `error` field present |

---

## TC-US004-003: Get Product with String ID

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US004-003 |
| **Linked Scenario** | TS-US004-03 |
| **Priority** | P2 |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products/abc` | productId="abc" | Status 404 or 400 (NOT 500) |
| 2 | Verify no server error | — | No 500 status |

---

## TC-US004-004: Product Response Has All Required Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US004-004 |
| **Linked Scenario** | TS-US004-04 |
| **Priority** | P1 |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/products/1` | — | Status 200 |
| 2 | Verify `id` is integer | — | typeof id === "number" |
| 3 | Verify `name` is string | — | typeof name === "string" |
| 4 | Verify `price` is number | — | typeof price === "number" |
| 5 | Verify `category` is string | — | typeof category === "string" |
| 6 | Verify `stock` is integer | — | typeof stock === "number" |

---

## Test Case Summary

| TC ID | Title | User Story | Type | P | Status |
|-------|-------|-----------|------|---|--------|
| TC-US003-001 | List all products | US-REQ02-001 | Positive | P1 | Not Executed |
| TC-US003-002 | Filter by category | US-REQ02-001 | Positive | P1 | Not Executed |
| TC-US003-003 | Non-existent category | US-REQ02-001 | Negative | P1 | Not Executed |
| TC-US003-004 | Custom pagination | US-REQ02-001 | Positive | P2 | Not Executed |
| TC-US003-005 | Page beyond range | US-REQ02-001 | Boundary | P2 | Not Executed |
| TC-US003-006 | No auth required | US-REQ02-001 | Positive | P1 | Not Executed |
| TC-US004-001 | Get by valid ID | US-REQ02-002 | Positive | P1 | Not Executed |
| TC-US004-002 | Non-existent ID | US-REQ02-002 | Negative | P1 | Not Executed |
| TC-US004-003 | String ID | US-REQ02-002 | Boundary | P2 | Not Executed |
| TC-US004-004 | Field type validation | US-REQ02-002 | Positive | P1 | Not Executed |

**Total: 10 test cases (7 P1, 3 P2)**
