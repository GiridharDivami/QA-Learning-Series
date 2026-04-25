# ShopEasy API Tests

API automation test suite for the [ShopEasy E-Commerce API](https://github.com/varakumar-divami/shopeasy-api) using **Newman** (Postman CLI).

## Prerequisites

- **Node.js** (v18+)
- **Docker** (for running the ShopEasy API)

## Setup

### 1. Start the API

```bash
cd ../shopeasy-api
docker compose up -d
```

- API: http://localhost:3000
- Swagger UI: http://localhost:8080

### 2. Install test dependencies

```bash
npm install
```

## Running Tests

### Run all tests (24 tests)

```bash
npm test
```

### Run data-driven cart tests (5 iterations from CSV)

```bash
npm run test:data-cart
```

### Run data-driven user registration tests (3 iterations from CSV)

```bash
npm run test:data-users
```

## Test Coverage

| # | Endpoint | Method | Positive | Negative |
|---|----------|--------|----------|----------|
| 1 | `/auth/register` | POST | Register new user | Missing required fields (400) |
| 2 | `/auth/login` | POST | Login with valid credentials | Wrong password (401) |
| 3 | `/products` | GET | List all products | Non-existent category filter |
| 4 | `/products/:id` | GET | Get product by ID | Non-existent product (404) |
| 5 | `/cart/items` | POST | Add item to cart | Missing productId (400) |
| 6 | `/cart` | GET | View cart contents | No auth token (401) |
| 7 | `/cart/items/:id` | DELETE | Remove item from cart | Non-existent item (404) |
| 8 | `/orders` | POST | Place order from cart | Empty cart (400) |
| 9 | `/orders/:id` | GET | Get order details | Non-existent order (404) |
| 10 | `/orders/:id/cancel` | DELETE | Cancel pending order | Non-existent order (404) |
| 11 | `/payments` | POST | Process payment | Missing method (400) |
| 12 | `/payments/:id` | GET | Get payment details | Non-existent payment (404) |

## Test Features

- **24 core tests** (12 positive + 12 negative)
- **Schema validation** using tv4 (JSON Schema Draft 4)
- **Variable chaining** — auth token, IDs flow between tests
- **Auto-login** — collection-level pre-request script
- **Data-driven testing** — CSV-based parameterized tests
- **HTML reports** — generated in `reports/` directory
- **Response time assertions** — all requests under 3s

## Project Structure

```
shopeasy-api-tests/
├── shopeasy-collection.json     # Postman collection (24 tests)
├── shopeasy-environment.json    # Environment variables
├── package.json                 # Newman + reporter deps
├── schemas/                     # JSON Schema files
│   ├── product-schema.json
│   ├── product-list-schema.json
│   ├── cart-schema.json
│   ├── order-schema.json
│   ├── payment-schema.json
│   └── login-response-schema.json
├── data/                        # CSV data for data-driven tests
│   ├── cart-items.csv           # 5 products × quantities
│   └── users.csv                # 3 user registrations
├── reports/                     # HTML test reports (generated)
└── README.md
```

## Test Execution Order

Tests are ordered to leverage variable chaining:

1. **Register** → creates test user
2. **Login** → stores `authToken` for all subsequent requests
3. **Products** → browses catalog, stores `productId`
4. **Cart** → adds/views/removes items
5. **Orders** → places order (stores `orderId`), verifies, cancels
6. **Payments** → processes payment (stores `paymentId`), verifies
