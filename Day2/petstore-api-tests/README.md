# Petstore API Testing Challenge (Day 2)

API testing challenge using the Swagger Petstore API, built with Postman collections and Newman CLI.

## What's Included

- **12 endpoints** across 3 modules (User/Auth, Pet, Store)
- **24 test requests** (1 positive + 1 negative per endpoint)
- **JSON Schema validation** using tv4 for response structure verification
- **Data-driven testing** with CSV files for parameterized runs
- **Auto-login pre-request script** (collection-level)
- **HTML reports** via newman-reporter-htmlextra

## Quick Start

```bash
# Install dependencies
npm install

# Run all 24 tests
npm test

# Open the HTML report
open reports/petstore-report.html
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run all 24 tests with CLI output + HTML report |
| `npm run test:data-pets` | Data-driven pet creation (4 iterations from CSV) |
| `npm run test:data-users` | Data-driven user creation (3 iterations from CSV) |

## Project Structure

```
petstore-api-tests/
  package.json                  # Newman dependencies and scripts
  petstore-collection.json      # Postman Collection (import into Postman)
  petstore-environment.json     # Environment variables
  schemas/                      # JSON Schema files
    pet-schema.json
    order-schema.json
    user-schema.json
    api-response-schema.json
  data/                         # CSV files for data-driven tests
    pets.csv
    users.csv
  reports/                      # Generated HTML reports (after running tests)
```

## Import into Postman GUI

1. Open Postman
2. Click **Import** (top-left)
3. Drag in `petstore-collection.json` and `petstore-environment.json`
4. Select **Petstore Environment** from the environment dropdown (top-right)
5. Run via **Collection Runner** or test individual requests

## Test Execution Order

Tests are ordered for variable chaining:
1. Create User -> sets `username`
2. Login -> sets `authToken`
3. Get/Update User -> uses `username`
4. Add Pet -> sets `petId`
5. Get/Search/Update Pet -> uses `petId`
6. Delete Pet -> uses `petId` (runs last in Pet group)
7. Get Inventory
8. Place Order -> sets `orderId`
9. Get Order -> uses `orderId`

## API Base URL

```
https://petstore.swagger.io/v2
```

Swagger UI: https://petstore.swagger.io/

## Petstore API Notes

- Returns **200** (not 201) for resource creation
- Login token format: `"logged in user session:<timestamp>"`
- Auth uses `api_key` header (not Bearer)
- The API is permissive — some negative tests document lax validation rather than error responses
