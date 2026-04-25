# Test Data Strategy — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |

---

## 1. Principles

1. **Self-contained** — All test data is defined within the test project (no external dependencies)
2. **Deterministic** — Same data produces same results every time
3. **Traceable** — Every data value links back to a user story and test case
4. **Isolated** — Each test starts with a clean state (no basket items carried over)
5. **Realistic** — Data mirrors what a real customer would enter

---

## 2. Product Data (From Live Application)

These are the expected product values observed from the application. Used in assertions.

### Home Page — Popular Products (4)

| Product Name | Price | Description |
|-------------|-------|-------------|
| Chocolate Cups | £1.00 | Candy Chocolate Cups |
| Sherbert Straws | £0.75 | Rainbow Dust Straws |
| Sherbert Discs | £0.95 | UFO's Sherbert Filled Flying Saucers |
| Bon Bons | £1.00 | Pink Strawberry Bonbons |

### Sweets Page — Full Catalogue (16)

| Product Name | Price |
|-------------|-------|
| Chocolate Cups | £1.00 |
| Sherbert Straws | £0.75 |
| Sherbert Discs | £0.95 |
| Bon Bons | £1.00 |
| Jellies | £0.75 |
| Fruit Salads | £0.50 |
| Bubble Gums | £0.25 |
| Wham Bars | £0.15 |
| Whistles | £0.25 |
| Sherbert Fountains | £0.35 |
| Swansea Mixture | £1.50 |
| Chocolate Beans | £0.80 |
| Nerds | £0.60 |
| Drumsticks | £0.20 |
| Bubbly | £0.10 |
| Dolly Mixture | £0.90 |

---

## 3. Login Test Data

| Scenario | Email | Password | Expected Result |
|----------|-------|----------|----------------|
| Valid format | `test@sweetshop.com` | `Password123!` | Form accepts input (no server validation) |
| Invalid email format | `not-an-email` | `Password123!` | Validation error on email |
| Empty email | *(empty)* | `Password123!` | Validation error on email |
| Empty password | `test@sweetshop.com` | *(empty)* | Validation error on password |
| Both empty | *(empty)* | *(empty)* | Validation errors on both fields |

---

## 4. Billing Address Test Data

| Field | Valid Value | Notes |
|-------|-----------|-------|
| First name | `John` | Standard name |
| Last name | `Doe` | Standard name |
| Email | `john.doe@example.com` | Valid email format |
| Address | `123 Sweet Street` | Standard address |
| Country | `United Kingdom` | Default/only option |
| City | `Bristol` | One of: Bristol, Cardiff, Swansow |
| Zip | `BS1 1AA` | UK postcode format |

### Boundary Data for Billing

| Field | Test Value | Purpose |
|-------|-----------|---------|
| First name | *(empty)* | Required field validation |
| Last name | *(empty)* | Required field validation |
| Email | `invalid-email` | Format validation |
| Zip | *(empty)* | Required field validation |
| City | `Swansow` | Suspected intentional typo (should be "Swansea") |

---

## 5. Payment Test Data

| Field | Valid Value | Notes |
|-------|-----------|-------|
| Name on card | `John Doe` | Matches billing name |
| Credit card number | `4111111111111111` | Standard Visa test number |
| Expiration | `12/28` | Future date |
| CVV | `123` | 3-digit CVV |

### Boundary Data for Payment

| Field | Test Value | Purpose |
|-------|-----------|---------|
| Name on card | *(empty)* | Required field validation |
| Card number | *(empty)* | Required field validation |
| Card number | `1234` | Too short — validation check |
| Expiration | *(empty)* | Required field validation |
| CVV | *(empty)* | Required field validation |

---

## 6. Delivery Option Data

| Option | Label | Price | Radio Value |
|--------|-------|-------|-------------|
| Collect | Collect (FREE) | £0.00 | collect |
| Standard Shipping | Standard Shipping (£1.99) | £1.99 | standard |

---

## 7. Basket State Data

| Scenario | Products to Add | Expected Badge Count |
|----------|----------------|---------------------|
| Empty basket | None | 0 |
| Single item | Chocolate Cups | 1 |
| Multiple items | Chocolate Cups, Bon Bons | 2 |
| Three items (E2E) | Chocolate Cups, Sherbert Straws, Bon Bons | 3 |
| After empty | Any items → Empty Basket | 0 |

---

## 8. Test Data Constants

These values are stored in the Playwright test fixtures file (`fixtures/test-data.ts`) for use across all test specs.

```
TOTAL_SWEETS_PAGE_PRODUCTS = 16
HOME_POPULAR_PRODUCTS = 4
BASKET_INITIAL_COUNT = "0"
DELIVERY_COLLECT_PRICE = "FREE"
DELIVERY_SHIPPING_PRICE = "£1.99"
```

---

## 9. Data Reset Procedure

Since the Sweet Shop is a client-side application:

1. **Before each test:** Navigate to a fresh page (Playwright `page.goto()` resets the context)
2. **Basket reset:** Navigate to `/basket` and click "Empty Basket" if tests require an empty state
3. **Session isolation:** Each Playwright test runs in its own browser context (isolated cookies/storage)

---

## 10. Data Traceability

| Data Category | Used By Stories | Used By Test Cases |
|--------------|----------------|-------------------|
| Product data | US-REQ01-001, US-REQ02-001 | TC-US001-*, TC-US004-* |
| Login data | US-REQ04-001, US-REQ04-002 | TC-US008-*, TC-US009-* |
| Billing data | US-REQ05-003 | TC-US011-* |
| Payment data | US-REQ05-004 | TC-US012-* |
| Basket state data | US-REQ03-001, US-REQ03-002, US-REQ03-003 | TC-US005-*, TC-US006-*, TC-US007-* |
| Delivery data | US-REQ05-001 | TC-US010-* |
