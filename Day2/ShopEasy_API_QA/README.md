# ShopEasy E-Commerce API — QA Assessment

## Project Overview

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Type** | REST API — Order Management System |
| **Version** | 1.0.0 |
| **Base URL** | `http://localhost:3000` |
| **Swagger UI** | `http://localhost:8080` |
| **Date** | 2026-04-25 |
| **QA Engineer** | QA Team |

## Business Context

ShopEasy is a RESTful e-commerce API that supports the complete online shopping workflow: user registration, product browsing, cart management, order placement, payment processing, and order cancellation. The API uses Bearer token authentication and in-memory data storage.

## Requirements Summary

| Req ID | Requirement | Endpoints | Priority |
|--------|-------------|-----------|----------|
| REQ-01 | Authentication & Registration | `POST /auth/register`, `POST /auth/login` | P1 |
| REQ-02 | Product Catalog | `GET /products`, `GET /products/:id` | P1 |
| REQ-03 | Shopping Cart Management | `POST /cart/items`, `GET /cart`, `DELETE /cart/items/:id` | P1 |
| REQ-04 | Order Management | `POST /orders`, `GET /orders/:id`, `DELETE /orders/:id/cancel` | P1 |
| REQ-05 | Payment Processing | `POST /payments`, `GET /payments/:id` | P1 |

## Document Index

### Phase 1: Requirements Analysis
| Document | Description |
|----------|-------------|
| [User Stories](01_Requirements_Analysis/User_Stories.md) | 12 user stories with acceptance criteria |
| [Requirements Review](01_Requirements_Analysis/Requirements_Review.md) | Completeness & clarity assessment |
| [Clarifying Questions](01_Requirements_Analysis/Clarifying_Questions.md) | 40 questions for stakeholders |

### Phase 2: Test Planning
| Document | Description |
|----------|-------------|
| [Test Strategy](02_Test_Planning/Test_Strategy.md) | QA approach, testing types, tools |
| [Test Plan](02_Test_Planning/Test_Plan.md) | Scope, timeline, entry/exit criteria |
| [Risk Assessment](02_Test_Planning/Risk_Assessment.md) | Risk register with mitigations |
| [Test Data Strategy](02_Test_Planning/Test_Data_Strategy.md) | Test accounts, seed data, reset procedures |

### Phase 3: Test Design
| Document | Description |
|----------|-------------|
| [Test Scenarios](03_Test_Design/Test_Scenarios.md) | 60 high-level test scenarios |
| [RTM](03_Test_Design/RTM.md) | Requirements Traceability Matrix |
| **Test Cases** | |
| [TC_REQ01_Authentication](03_Test_Design/Test_Cases/TC_REQ01_Authentication.md) | 16 test cases |
| [TC_REQ02_Products](03_Test_Design/Test_Cases/TC_REQ02_Products.md) | 14 test cases |
| [TC_REQ03_Cart](03_Test_Design/Test_Cases/TC_REQ03_Cart.md) | 18 test cases |
| [TC_REQ04_Orders](03_Test_Design/Test_Cases/TC_REQ04_Orders.md) | 18 test cases |
| [TC_REQ05_Payments](03_Test_Design/Test_Cases/TC_REQ05_Payments.md) | 14 test cases |
| **Edge Cases** | |
| [EC_REQ01_Authentication](03_Test_Design/Edge_Cases/EC_REQ01_Authentication.md) | 12 edge cases |
| [EC_REQ02_Products](03_Test_Design/Edge_Cases/EC_REQ02_Products.md) | 10 edge cases |
| [EC_REQ03_Cart](03_Test_Design/Edge_Cases/EC_REQ03_Cart.md) | 12 edge cases |
| [EC_REQ04_Orders](03_Test_Design/Edge_Cases/EC_REQ04_Orders.md) | 12 edge cases |
| [EC_REQ05_Payments](03_Test_Design/Edge_Cases/EC_REQ05_Payments.md) | 10 edge cases |

### Phase 4: Test Execution
| Document | Description |
|----------|-------------|
| [API Testing](04_Test_Execution/API_Testing.md) | Execution tracker with results |

### Phase 5: Deployment Verification
| Document | Description |
|----------|-------------|
| [Deployment Checklist](05_Deployment_Verification/Deployment_Checklist.md) | Pre/post deployment verification |

## Test Coverage Summary

| Metric | Count |
|--------|-------|
| Requirements | 5 |
| User Stories | 12 |
| Test Scenarios | 60 |
| Test Cases | 80 |
| Edge Cases | 56 |
| **Total Test Coverage** | **196** |

## Automation

API test automation is located in the sibling directory:
- **[shopeasy-api-tests/](../shopeasy-api-tests/)** — Newman/Postman collection with 24 automated tests + data-driven tests
