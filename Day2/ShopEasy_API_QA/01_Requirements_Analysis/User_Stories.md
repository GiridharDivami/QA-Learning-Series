# Phase 1: User Stories

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |
| **Total Stories** | 12 |
| **P1 Stories** | 10 |
| **P2 Stories** | 2 |

---

## REQ-01: Authentication & Registration

### User Story: US-REQ01-001
**Requirement Link:** REQ-01
**Priority:** P1
**Severity:** Critical

#### Story
As a **new customer**,
I want to **register an account with my email, password, and name**,
so that **I can access the shopping platform and make purchases**.

#### Acceptance Criteria
**AC-1:**
Given the registration endpoint is available,
When I send a POST request to `/auth/register` with valid email, password, and name,
Then the system returns 201 with a userId and success message.

**AC-2:**
Given an email is already registered,
When I attempt to register with the same email,
Then the system returns 409 Conflict with "Email already registered" error.

**AC-3:**
Given the request body is missing required fields (email, password, or name),
When I send a POST request to `/auth/register`,
Then the system returns 400 Bad Request with an error message.

#### Assumptions
- Email uniqueness is enforced at the application level
- No email verification flow is required for v1.0
- Password is stored as-is (no hashing in v1.0 — security concern noted)

#### Open Questions
- Q-01: Should there be minimum password length/complexity requirements?
- Q-02: Should registration be rate-limited to prevent abuse?

---

### User Story: US-REQ01-002
**Requirement Link:** REQ-01
**Priority:** P1
**Severity:** Critical

#### Story
As a **registered customer**,
I want to **log in with my email and password**,
so that **I receive an authentication token to access protected endpoints**.

#### Acceptance Criteria
**AC-1:**
Given I have a registered account,
When I send a POST request to `/auth/login` with correct email and password,
Then the system returns 200 with a Bearer token, userId, and "Login successful" message.

**AC-2:**
Given I provide an incorrect password,
When I send a POST request to `/auth/login`,
Then the system returns 401 Unauthorized with an error message.

**AC-3:**
Given the request body is missing email or password,
When I send a POST request to `/auth/login`,
Then the system returns 400 Bad Request with an error message.

**AC-4:**
Given I receive a valid token,
When I include the token in the Authorization header as `Bearer <token>`,
Then I can access all protected endpoints (cart, orders, payments).

#### Assumptions
- Token format: `tok_` prefix + random string + timestamp
- Tokens are valid until server restart (in-memory storage)
- No token expiration or refresh mechanism in v1.0

#### Open Questions
- Q-03: Should there be account lockout after N failed login attempts?
- Q-04: Should tokens have an expiration time?
- Q-05: Should concurrent sessions be allowed?

---

## REQ-02: Product Catalog

### User Story: US-REQ02-001
**Requirement Link:** REQ-02
**Priority:** P1
**Severity:** High

#### Story
As a **customer**,
I want to **browse the product catalog with optional category filtering and pagination**,
so that **I can find products I want to purchase**.

#### Acceptance Criteria
**AC-1:**
Given the product catalog has items,
When I send a GET request to `/products`,
Then the system returns 200 with total count, page, limit, and a data array of products.

**AC-2:**
Given I provide a `category` query parameter,
When I send a GET request to `/products?category=Electronics`,
Then only products matching that category are returned.

**AC-3:**
Given I provide `page` and `limit` query parameters,
When I send a GET request to `/products?page=1&limit=5`,
Then the response contains at most 5 products for page 1.

**AC-4:**
Given I filter by a category that has no products,
When I send a GET request to `/products?category=nonexistent`,
Then the system returns 200 with total=0 and an empty data array.

#### Assumptions
- Product catalog is pre-seeded with 5 products
- No authentication required to browse products
- Default pagination: page=1, limit=10

#### Open Questions
- Q-06: Should products support sorting (by price, name)?
- Q-07: Should there be a search endpoint for product name?
- Q-08: Should out-of-stock products be hidden or shown with a flag?

---

### User Story: US-REQ02-002
**Requirement Link:** REQ-02
**Priority:** P1
**Severity:** High

#### Story
As a **customer**,
I want to **view detailed information about a specific product**,
so that **I can decide whether to add it to my cart**.

#### Acceptance Criteria
**AC-1:**
Given a product with ID 1 exists,
When I send a GET request to `/products/1`,
Then the system returns 200 with the product's id, name, price, category, and stock.

**AC-2:**
Given no product exists with ID 99999,
When I send a GET request to `/products/99999`,
Then the system returns 404 with an error message.

#### Assumptions
- No authentication required for product details
- Product IDs are integers starting at 1

#### Open Questions
- Q-09: Should the response include product images or descriptions?
- Q-10: Should stock level be visible to customers?

---

## REQ-03: Shopping Cart Management

### User Story: US-REQ03-001
**Requirement Link:** REQ-03
**Priority:** P1
**Severity:** Critical

#### Story
As an **authenticated customer**,
I want to **add products to my shopping cart with a specified quantity**,
so that **I can collect items before placing an order**.

#### Acceptance Criteria
**AC-1:**
Given I am authenticated and product 1 exists,
When I send a POST request to `/cart/items` with productId=1 and quantity=2,
Then the system returns 201 with "Item added to cart" message and the updated cartTotal.

**AC-2:**
Given product 1 is already in my cart,
When I add product 1 again with quantity=1,
Then the existing quantity is incremented (not duplicated).

**AC-3:**
Given I send a request without a productId,
When I send a POST request to `/cart/items`,
Then the system returns 400 Bad Request.

**AC-4:**
Given the product ID does not exist,
When I send a POST request to `/cart/items` with productId=99999,
Then the system returns 404 Product not found.

**AC-5:**
Given I am not authenticated (no Bearer token),
When I send a POST request to `/cart/items`,
Then the system returns 401 Unauthorized.

#### Assumptions
- Each user has their own isolated cart
- Cart persists in memory until order is placed or server restarts
- No stock validation on add-to-cart (stock field exists but is not checked)

#### Open Questions
- Q-11: Should there be a maximum quantity per cart item?
- Q-12: Should stock availability be validated when adding to cart?
- Q-13: Should there be a maximum number of distinct items in cart?

---

### User Story: US-REQ03-002
**Requirement Link:** REQ-03
**Priority:** P1
**Severity:** High

#### Story
As an **authenticated customer**,
I want to **view my shopping cart contents**,
so that **I can review items, quantities, and subtotal before ordering**.

#### Acceptance Criteria
**AC-1:**
Given I have items in my cart,
When I send a GET request to `/cart`,
Then the system returns 200 with items array, subtotal, and itemCount.

**AC-2:**
Given each cart item,
Then it includes productId, name, price, and quantity.

**AC-3:**
Given I am not authenticated,
When I send a GET request to `/cart`,
Then the system returns 401 Unauthorized.

#### Assumptions
- subtotal = sum of (price × quantity) for all items
- itemCount = number of distinct items in cart

#### Open Questions
- Q-14: Should the cart show product availability/stock status?

---

### User Story: US-REQ03-003
**Requirement Link:** REQ-03
**Priority:** P1
**Severity:** High

#### Story
As an **authenticated customer**,
I want to **remove a specific item from my cart**,
so that **I can adjust my order before checkout**.

#### Acceptance Criteria
**AC-1:**
Given product 1 is in my cart,
When I send a DELETE request to `/cart/items/1`,
Then the system returns 200 with "Item removed from cart" message and updated cartTotal.

**AC-2:**
Given product 99999 is NOT in my cart,
When I send a DELETE request to `/cart/items/99999`,
Then the system returns 404.

**AC-3:**
Given I am not authenticated,
When I send a DELETE request to `/cart/items/1`,
Then the system returns 401 Unauthorized.

#### Assumptions
- Removing an item removes it entirely (all quantity), not decrement by 1

#### Open Questions
- Q-15: Should there be an option to update quantity instead of full removal?

---

## REQ-04: Order Management

### User Story: US-REQ04-001
**Requirement Link:** REQ-04
**Priority:** P1
**Severity:** Critical

#### Story
As an **authenticated customer**,
I want to **place an order from my cart contents**,
so that **my selected products are reserved for purchase**.

#### Acceptance Criteria
**AC-1:**
Given I have items in my cart,
When I send a POST request to `/orders`,
Then the system returns 201 with orderId (ORD-XXXX format), total, status="pending", and success message.

**AC-2:**
Given I place an order successfully,
Then my cart is cleared (empty for next shopping session).

**AC-3:**
Given my cart is empty,
When I send a POST request to `/orders`,
Then the system returns 400 "Cart is empty".

**AC-4:**
Given I am not authenticated,
When I send a POST request to `/orders`,
Then the system returns 401 Unauthorized.

#### Assumptions
- Order total = sum of cart items at time of order placement
- Order ID format: `ORD-` + auto-incrementing counter starting at 1001
- Cart is cleared after successful order placement

#### Open Questions
- Q-16: Should orders have a time limit for payment before auto-cancellation?
- Q-17: Should stock be decremented when order is placed or when payment succeeds?

---

### User Story: US-REQ04-002
**Requirement Link:** REQ-04
**Priority:** P1
**Severity:** High

#### Story
As an **authenticated customer**,
I want to **view the details of a specific order**,
so that **I can track my order status and review what I purchased**.

#### Acceptance Criteria
**AC-1:**
Given I placed an order with orderId ORD-1001,
When I send a GET request to `/orders/ORD-1001`,
Then the system returns 200 with orderId, userId, items, total, status, and createdAt.

**AC-2:**
Given order ORD-1001 belongs to user 1,
When user 2 sends a GET request to `/orders/ORD-1001`,
Then the system returns 403 Forbidden.

**AC-3:**
Given order ORD-99999 does not exist,
When I send a GET request to `/orders/ORD-99999`,
Then the system returns 404.

#### Assumptions
- Users can only view their own orders
- Order status values: pending, paid, shipped, delivered, cancelled

#### Open Questions
- Q-18: Should there be an endpoint to list all orders for a user?

---

### User Story: US-REQ04-003
**Requirement Link:** REQ-04
**Priority:** P2
**Severity:** High

#### Story
As an **authenticated customer**,
I want to **cancel a pending or paid order**,
so that **I can change my mind before the order ships**.

#### Acceptance Criteria
**AC-1:**
Given I have an order with status "pending",
When I send a DELETE request to `/orders/ORD-1001/cancel`,
Then the system returns 200 with status="cancelled" and success message.

**AC-2:**
Given I have an order with status "shipped" or "delivered",
When I send a DELETE request to `/orders/ORD-1001/cancel`,
Then the system returns 422 "Cannot cancel shipped/delivered order".

**AC-3:**
Given the order does not exist,
When I send a DELETE request to `/orders/ORD-99999/cancel`,
Then the system returns 404.

**AC-4:**
Given the order belongs to another user,
When I attempt to cancel it,
Then the system returns 403 Forbidden.

#### Assumptions
- Orders can be cancelled in "pending" or "paid" status
- Orders cannot be cancelled in "shipped" or "delivered" status
- Cancellation is irreversible

#### Open Questions
- Q-19: Should cancelled orders trigger a refund if already paid?
- Q-20: Should there be a cancellation reason field?

---

## REQ-05: Payment Processing

### User Story: US-REQ05-001
**Requirement Link:** REQ-05
**Priority:** P1
**Severity:** Critical

#### Story
As an **authenticated customer**,
I want to **process a payment for my order using a supported payment method**,
so that **my order moves from pending to paid status**.

#### Acceptance Criteria
**AC-1:**
Given I have a pending order ORD-1001,
When I send a POST request to `/payments` with orderId and method="credit_card",
Then the system returns 201 with paymentId (PAY-XXXX), status="success", amount, and message.

**AC-2:**
Given the payment is successful,
Then the order status changes from "pending" to "paid".

**AC-3:**
Given I already paid for order ORD-1001,
When I attempt to pay again,
Then the system returns 409 "Payment already processed".

**AC-4:**
Given the request is missing orderId or method,
When I send a POST request to `/payments`,
Then the system returns 400 Bad Request.

**AC-5:**
Given the order does not exist,
When I send a POST to `/payments` with orderId="ORD-99999",
Then the system returns 404.

#### Assumptions
- Supported methods: credit_card, debit_card, upi, net_banking
- Payment is always successful (no failure simulation in v1.0)
- Payment ID format: `PAY-` + auto-incrementing counter starting at 5001

#### Open Questions
- Q-21: Should payment failures be simulated for testing?
- Q-22: Should there be a payment refund endpoint?

---

### User Story: US-REQ05-002
**Requirement Link:** REQ-05
**Priority:** P2
**Severity:** Medium

#### Story
As an **authenticated customer**,
I want to **view the details of a specific payment**,
so that **I can confirm payment was processed successfully**.

#### Acceptance Criteria
**AC-1:**
Given payment PAY-5001 exists,
When I send a GET request to `/payments/PAY-5001`,
Then the system returns 200 with paymentId, orderId, method, amount, status, and processedAt.

**AC-2:**
Given payment PAY-99999 does not exist,
When I send a GET request to `/payments/PAY-99999`,
Then the system returns 404.

#### Assumptions
- Payment status is always "success" in v1.0
- processedAt is an ISO date string

#### Open Questions
- Q-23: Should there be a list-all-payments endpoint?
- Q-24: Should payment details include order item breakdown?

---

## User Story Summary

| ID | Story | Requirement | Priority | Severity | ACs |
|----|-------|-------------|----------|----------|-----|
| US-REQ01-001 | User Registration | REQ-01 | P1 | Critical | 3 |
| US-REQ01-002 | User Login | REQ-01 | P1 | Critical | 4 |
| US-REQ02-001 | Browse Product Catalog | REQ-02 | P1 | High | 4 |
| US-REQ02-002 | View Product Details | REQ-02 | P1 | High | 2 |
| US-REQ03-001 | Add Items to Cart | REQ-03 | P1 | Critical | 5 |
| US-REQ03-002 | View Cart Contents | REQ-03 | P1 | High | 3 |
| US-REQ03-003 | Remove Items from Cart | REQ-03 | P1 | High | 3 |
| US-REQ04-001 | Place Order | REQ-04 | P1 | Critical | 4 |
| US-REQ04-002 | View Order Details | REQ-04 | P1 | High | 3 |
| US-REQ04-003 | Cancel Order | REQ-04 | P2 | High | 4 |
| US-REQ05-001 | Process Payment | REQ-05 | P1 | Critical | 5 |
| US-REQ05-002 | View Payment Details | REQ-05 | P2 | Medium | 2 |
| **TOTAL** | **12 Stories** | **5 Reqs** | **10 P1, 2 P2** | | **42 ACs** |
