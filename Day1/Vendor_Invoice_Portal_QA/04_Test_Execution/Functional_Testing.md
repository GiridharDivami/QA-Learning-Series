# Functional Testing - B2B Vendor Invoice Management Portal

**Project:** B2B Vendor Invoice Management Portal
**Phase:** Test Execution - Functional Testing
**Prepared By:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## Table of Contents

1. [Overview](#1-overview)
2. [UI Testing](#2-ui-testing)
3. [API Testing](#3-api-testing)
4. [Database Testing](#4-database-testing)
5. [Smoke Test Suite](#5-smoke-test-suite)
6. [Execution Summary](#6-execution-summary)

---

## 1. Overview

This document serves as the functional test execution tracker for the Vendor Invoice Management Portal. It covers UI, API, and Database testing layers. All test cases are initially set to "Not Run" and will be updated during execution cycles.

### Status Definitions

| Status    | Description                                                  |
|-----------|--------------------------------------------------------------|
| Pass      | Test executed successfully; actual result matches expected    |
| Fail      | Test executed; actual result does not match expected          |
| Blocked   | Test cannot be executed due to a dependency or environment issue |
| Not Run   | Test has not yet been executed                                |

---

## 2. UI Testing

### 2.1 Objective

Validate all user-facing functionality of the Vendor Invoice Management Portal including page rendering, form submissions, navigation flows, input validations, and user interactions across all supported browsers.

### 2.2 Environment

- **Browser:** Chrome 124+, Firefox 126+, Edge 124+, Safari 17+
- **Resolution:** 1920x1080, 1366x768, 375x812 (mobile)
- **Test Data:** Pre-configured vendor accounts, sample invoices, and purchase orders

### 2.3 Test Execution Tracker

| TC ID          | Title                                          | Linked Story | Executed By | Date | Status  | Defects Found |
|----------------|------------------------------------------------|--------------|-------------|------|---------|---------------|
| TC-US001-001   | Verify vendor login with valid credentials     | TC_REQ01     |             |      | Not Run |               |
| TC-US001-002   | Verify vendor login with invalid credentials   | TC_REQ01     |             |      | Not Run |               |
| TC-US001-003   | Verify password reset flow                     | TC_REQ01     |             |      | Not Run |               |
| TC-US001-004   | Verify session timeout after inactivity        | TC_REQ01     |             |      | Not Run |               |
| TC-US001-005   | Verify MFA authentication flow                 | TC_REQ01     |             |      | Not Run |               |
| TC-US002-001   | Verify vendor registration form validation     | TC_REQ02     |             |      | Not Run |               |
| TC-US002-002   | Verify vendor profile update                   | TC_REQ02     |             |      | Not Run |               |
| TC-US002-003   | Verify vendor dashboard data display           | TC_REQ02     |             |      | Not Run |               |
| TC-US003-001   | Verify invoice creation form renders correctly | TC_REQ03     |             |      | Not Run |               |
| TC-US003-002   | Verify mandatory field validation on invoice   | TC_REQ03     |             |      | Not Run |               |
| TC-US003-003   | Verify invoice line item addition/removal      | TC_REQ03     |             |      | Not Run |               |
| TC-US003-004   | Verify file attachment upload on invoice        | TC_REQ03     |             |      | Not Run |               |
| TC-US004-001   | Verify invoice submission success message      | TC_REQ04     |             |      | Not Run |               |
| TC-US004-002   | Verify invoice status updates in real-time     | TC_REQ04     |             |      | Not Run |               |
| TC-US004-003   | Verify invoice search and filter functionality | TC_REQ04     |             |      | Not Run |               |
| TC-US005-001   | Verify approval workflow UI for approver role  | TC_REQ05     |             |      | Not Run |               |
| TC-US005-002   | Verify approve/reject buttons and confirmation | TC_REQ05     |             |      | Not Run |               |
| TC-US005-003   | Verify multi-level approval chain display      | TC_REQ05     |             |      | Not Run |               |
| TC-US006-001   | Verify payment status tracking page            | TC_REQ06     |             |      | Not Run |               |
| TC-US006-002   | Verify payment history and receipt download    | TC_REQ06     |             |      | Not Run |               |
| TC-US007-001   | Verify report generation UI                    | TC_REQ07     |             |      | Not Run |               |
| TC-US007-002   | Verify report export to CSV/PDF                | TC_REQ07     |             |      | Not Run |               |
| TC-US007-003   | Verify dashboard analytics charts              | TC_REQ07     |             |      | Not Run |               |

### 2.4 UI Testing Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 23    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 23    |
| Pass Rate      | 0%    |

---

## 3. API Testing

### 3.1 Objective

Validate all REST API endpoints for correct request/response handling, status codes, payload validation, error handling, authentication, and authorization mechanisms.

### 3.2 Tools

- **Postman** - Manual API testing and collection management
- **Newman** - Automated API test execution in CI/CD
- **Swagger/OpenAPI** - API contract validation

### 3.3 Test Execution Tracker

| TC ID          | Title                                              | Linked Story | Executed By | Date | Status  | Defects Found |
|----------------|----------------------------------------------------|--------------|-------------|------|---------|---------------|
| TC-US001-API01 | POST /auth/login - Valid credentials returns 200   | TC_REQ01     |             |      | Not Run |               |
| TC-US001-API02 | POST /auth/login - Invalid credentials returns 401 | TC_REQ01     |             |      | Not Run |               |
| TC-US001-API03 | POST /auth/logout - Session invalidation           | TC_REQ01     |             |      | Not Run |               |
| TC-US001-API04 | POST /auth/refresh - Token refresh flow            | TC_REQ01     |             |      | Not Run |               |
| TC-US002-API01 | GET /vendors/{id} - Retrieve vendor profile        | TC_REQ02     |             |      | Not Run |               |
| TC-US002-API02 | PUT /vendors/{id} - Update vendor profile          | TC_REQ02     |             |      | Not Run |               |
| TC-US002-API03 | GET /vendors/{id} - Unauthorized access returns 403| TC_REQ02     |             |      | Not Run |               |
| TC-US003-API01 | POST /invoices - Create invoice with valid data    | TC_REQ03     |             |      | Not Run |               |
| TC-US003-API02 | POST /invoices - Missing required fields returns 400| TC_REQ03    |             |      | Not Run |               |
| TC-US003-API03 | POST /invoices/upload - Attach file to invoice     | TC_REQ03     |             |      | Not Run |               |
| TC-US004-API01 | PUT /invoices/{id}/submit - Submit invoice         | TC_REQ04     |             |      | Not Run |               |
| TC-US004-API02 | GET /invoices - List invoices with pagination       | TC_REQ04     |             |      | Not Run |               |
| TC-US004-API03 | GET /invoices/{id} - Retrieve invoice details      | TC_REQ04     |             |      | Not Run |               |
| TC-US004-API04 | GET /invoices?status=pending - Filter by status    | TC_REQ04     |             |      | Not Run |               |
| TC-US005-API01 | PUT /invoices/{id}/approve - Approve invoice       | TC_REQ05     |             |      | Not Run |               |
| TC-US005-API02 | PUT /invoices/{id}/reject - Reject invoice         | TC_REQ05     |             |      | Not Run |               |
| TC-US005-API03 | GET /approvals/pending - List pending approvals    | TC_REQ05     |             |      | Not Run |               |
| TC-US006-API01 | GET /payments/{invoiceId} - Get payment status     | TC_REQ06     |             |      | Not Run |               |
| TC-US006-API02 | GET /payments/history - Payment history list       | TC_REQ06     |             |      | Not Run |               |
| TC-US007-API01 | GET /reports/invoices - Generate invoice report    | TC_REQ07     |             |      | Not Run |               |
| TC-US007-API02 | GET /reports/export?format=csv - Export report     | TC_REQ07     |             |      | Not Run |               |
| TC-US007-API03 | GET /reports/dashboard - Dashboard metrics         | TC_REQ07     |             |      | Not Run |               |

### 3.4 API Testing Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 22    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 22    |
| Pass Rate      | 0%    |

---

## 4. Database Testing

### 4.1 Objective

Validate data integrity, CRUD operations, stored procedures, triggers, referential integrity, and data consistency across all database tables supporting the Vendor Invoice Management Portal.

### 4.2 Tools

- **pgAdmin / DBeaver** - Database query execution
- **DbUnit** - Automated database test assertions
- **Custom SQL scripts** - Data validation queries

### 4.3 Test Execution Tracker

| TC ID          | Title                                                  | Linked Story | Executed By | Date | Status  | Defects Found |
|----------------|--------------------------------------------------------|--------------|-------------|------|---------|---------------|
| TC-US001-DB01  | Verify user credentials stored with hashed password    | TC_REQ01     |             |      | Not Run |               |
| TC-US001-DB02  | Verify login audit trail record creation               | TC_REQ01     |             |      | Not Run |               |
| TC-US002-DB01  | Verify vendor record insert on registration            | TC_REQ02     |             |      | Not Run |               |
| TC-US002-DB02  | Verify vendor profile update persists correctly        | TC_REQ02     |             |      | Not Run |               |
| TC-US003-DB01  | Verify invoice record created with correct FK refs     | TC_REQ03     |             |      | Not Run |               |
| TC-US003-DB02  | Verify invoice line items cascade insert               | TC_REQ03     |             |      | Not Run |               |
| TC-US003-DB03  | Verify file attachment metadata stored correctly       | TC_REQ03     |             |      | Not Run |               |
| TC-US004-DB01  | Verify invoice status updated to "Submitted"           | TC_REQ04     |             |      | Not Run |               |
| TC-US004-DB02  | Verify invoice status history audit log                | TC_REQ04     |             |      | Not Run |               |
| TC-US005-DB01  | Verify approval record created on approve action       | TC_REQ05     |             |      | Not Run |               |
| TC-US005-DB02  | Verify rejection reason stored in approval table       | TC_REQ05     |             |      | Not Run |               |
| TC-US005-DB03  | Verify cascade status update after final approval      | TC_REQ05     |             |      | Not Run |               |
| TC-US006-DB01  | Verify payment record created with correct amount      | TC_REQ06     |             |      | Not Run |               |
| TC-US006-DB02  | Verify payment status FK constraint to invoices        | TC_REQ06     |             |      | Not Run |               |
| TC-US007-DB01  | Verify report query returns accurate aggregated data   | TC_REQ07     |             |      | Not Run |               |
| TC-US007-DB02  | Verify data consistency between invoice and payment    | TC_REQ07     |             |      | Not Run |               |

### 4.4 Database Testing Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 16    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 16    |
| Pass Rate      | 0%    |

---

## 5. Smoke Test Suite

### 5.1 Objective

Execute a critical-path smoke test to validate core end-to-end functionality before proceeding to detailed test cycles. The smoke test covers the primary business flow: **Login -> Submit Invoice -> Approve Invoice -> Payment Processing**.

### 5.2 Critical Path Flow

```
[Login] --> [Submit Invoice] --> [Approval Workflow] --> [Payment Processing]
   |              |                     |                       |
   v              v                     v                       v
 Vendor       Invoice form          Approver               Payment
 authenticates  filled &            reviews &              initiated &
 successfully   submitted           approves               confirmed
```

### 5.3 Smoke Test Execution Tracker

| Step | TC ID          | Title                                        | Linked Story | Executed By | Date | Status  | Defects Found |
|------|----------------|----------------------------------------------|--------------|-------------|------|---------|---------------|
| 1    | TC-SMOKE-001   | Vendor login with valid credentials          | TC_REQ01     |             |      | Not Run |               |
| 2    | TC-SMOKE-002   | Navigate to invoice creation page            | TC_REQ03     |             |      | Not Run |               |
| 3    | TC-SMOKE-003   | Fill invoice form with valid data            | TC_REQ03     |             |      | Not Run |               |
| 4    | TC-SMOKE-004   | Attach supporting document to invoice        | TC_REQ03     |             |      | Not Run |               |
| 5    | TC-SMOKE-005   | Submit invoice successfully                  | TC_REQ04     |             |      | Not Run |               |
| 6    | TC-SMOKE-006   | Verify invoice appears in approver queue     | TC_REQ05     |             |      | Not Run |               |
| 7    | TC-SMOKE-007   | Approver reviews and approves invoice        | TC_REQ05     |             |      | Not Run |               |
| 8    | TC-SMOKE-008   | Verify invoice status updated to "Approved"  | TC_REQ05     |             |      | Not Run |               |
| 9    | TC-SMOKE-009   | Payment initiated for approved invoice       | TC_REQ06     |             |      | Not Run |               |
| 10   | TC-SMOKE-010   | Payment confirmed and receipt available      | TC_REQ06     |             |      | Not Run |               |

### 5.4 Smoke Test Entry/Exit Criteria

**Entry Criteria:**
- Application deployed to test environment
- Test data seeded (vendor accounts, PO data)
- All dependent services are available

**Exit Criteria:**
- All 10 smoke test cases executed
- No critical (P1) or high (P2) defects remain open
- Critical path validated end-to-end

### 5.5 Smoke Test Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 10    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 10    |
| Pass Rate      | 0%    |

---

## 6. Execution Summary

### 6.1 Overall Functional Testing Summary

| Test Area          | Total | Passed | Failed | Blocked | Not Run | Pass Rate |
|--------------------|-------|--------|--------|---------|---------|-----------|
| UI Testing         | 23    | 0      | 0      | 0       | 23      | 0%        |
| API Testing        | 22    | 0      | 0      | 0       | 22      | 0%        |
| Database Testing   | 16    | 0      | 0      | 0       | 16      | 0%        |
| Smoke Test Suite   | 10    | 0      | 0      | 0       | 10      | 0%        |
| **Grand Total**    | **71**| **0**  | **0**  | **0**   | **71**  | **0%**    |

### 6.2 Defect Summary

| Severity | Open | In Progress | Resolved | Closed | Total |
|----------|------|-------------|----------|--------|-------|
| Critical |  0   |      0      |    0     |   0    |   0   |
| High     |  0   |      0      |    0     |   0    |   0   |
| Medium   |  0   |      0      |    0     |   0    |   0   |
| Low      |  0   |      0      |    0     |   0    |   0   |

### 6.3 Sign-Off

| Role              | Name | Signature | Date |
|-------------------|------|-----------|------|
| QA Lead           |      |           |      |
| Test Manager      |      |           |      |
| Product Owner     |      |           |      |

---

*Document maintained by QA Team. Update after each test execution cycle.*
