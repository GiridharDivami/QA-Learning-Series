# Phase 3: Edge Cases — REQ-03: Shopping Cart Management

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-03 |
| **Date** | 2026-04-25 |

---

## EC-US005-001: Add to Cart with Quantity = 0

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-001 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. POST `/cart/items` with `{"productId":1,"quantity":0}`

### Expected Behavior
- Should reject (400) — zero quantity is meaningless
- If accepted: document as bug (item with qty=0 in cart)

---

## EC-US005-002: Add to Cart with Negative Quantity

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-002 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. POST `/cart/items` with `{"productId":1,"quantity":-5}`

### Expected Behavior
- Should reject (400) — negative quantity invalid
- If accepted: cart total becomes negative (critical bug)

---

## EC-US005-003: Add Quantity Exceeding Product Stock

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-003 |
| **Category** | Boundary Value |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Product 1 has stock=50
2. POST `/cart/items` with `{"productId":1,"quantity":1000}`

### Expected Behavior
- **Current (v1.0):** Accepted (201) — no stock validation (known gap)
- **Expected (production):** Rejected with "Insufficient stock" error
- Document actual behavior

---

## EC-US005-004: Add to Cart with Float Quantity

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-004 |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/cart/items` with `{"productId":1,"quantity":1.5}`

### Expected Behavior
- Should reject (400) — quantity must be integer
- If accepted: document behavior (truncated or stored as float?)

---

## EC-US005-005: Add to Cart with String Quantity

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-005 |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/cart/items` with `{"productId":1,"quantity":"abc"}`

### Expected Behavior
- Should reject (400) — quantity is not a number
- No server error (not 500)

---

## EC-US005-006: Add All 5 Products to Cart

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US005-006 |
| **Category** | Integration |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Add products 1, 2, 3, 4, 5 to cart (one at a time)
2. GET `/cart`

### Expected Behavior
- Cart contains 5 distinct items
- subtotal = sum of all (price × quantity)
- itemCount = 5

---

## EC-US006-001: View Cart When Empty

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US006-001 |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Fresh login (no items added)
2. GET `/cart`

### Expected Behavior
- Status 200
- `items` = empty array
- `subtotal` = 0
- `itemCount` = 0

---

## EC-US006-002: View Cart with Expired/Invalid Token

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US006-002 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. GET `/cart` with `Authorization: Bearer expired_or_fake_token`

### Expected Behavior
- Status 401
- Error message about invalid token
- No cart data leaked

---

## EC-US006-003: View Cart After Server Restart

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US006-003 |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. Add items to cart
2. Restart API (`docker compose restart api`)
3. Login again (get new token)
4. GET `/cart`

### Expected Behavior
- Cart is empty (in-memory data lost)
- Status 200 with empty items array
- Document: data persistence limitation

---

## EC-US007-001: Remove Same Item Twice

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US007-001 |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. Add product 1 to cart
2. DELETE `/cart/items/1` → success
3. DELETE `/cart/items/1` again

### Expected Behavior
- First delete: 200 (success)
- Second delete: 404 (item no longer in cart)

---

## EC-US007-002: Remove Item from Another User's Cart (IDOR)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US007-002 |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. User A adds product 1 to cart
2. User B sends DELETE `/cart/items/1` with User B's token

### Expected Behavior
- User B gets 404 (product 1 not in User B's cart)
- User A's cart is NOT affected
- No cross-user cart manipulation possible

---

## EC-US007-003: Remove Item with Invalid Product ID Format

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US007-003 |
| **Category** | Boundary Value |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. DELETE `/cart/items/abc`

### Expected Behavior
- Status 404 (no item with ID "abc")
- No server error

---

## Edge Case Summary

| EC ID | Title | Category | Priority | Severity | Status |
|-------|-------|----------|----------|----------|--------|
| EC-US005-001 | Quantity=0 | Boundary | P2 | High | Not Executed |
| EC-US005-002 | Negative quantity | Boundary | P2 | High | Not Executed |
| EC-US005-003 | Quantity > stock | Boundary | P1 | High | Not Executed |
| EC-US005-004 | Float quantity | Data | P2 | Medium | Not Executed |
| EC-US005-005 | String quantity | Data | P2 | Medium | Not Executed |
| EC-US005-006 | All 5 products in cart | Integration | P2 | Medium | Not Executed |
| EC-US006-001 | Empty cart view | Data | P2 | Medium | Not Executed |
| EC-US006-002 | Invalid token on cart | Security | P1 | Critical | Not Executed |
| EC-US006-003 | Cart after restart | Data | P2 | High | Not Executed |
| EC-US007-001 | Double remove | Boundary | P2 | Medium | Not Executed |
| EC-US007-002 | IDOR cart removal | Security | P1 | Critical | Not Executed |
| EC-US007-003 | Invalid item ID format | Boundary | P3 | Low | Not Executed |

**Total: 12 edge cases**
