# Phase 3: Test Cases — REQ-05: Payment Processing

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-05 |
| **Date** | 2026-04-25 |

## Global Assumptions
- API running on `http://localhost:3000`
- Default admin account: `admin@shopeasy.com` / `password123`
- Server freshly restarted (clean state)
- All requests use `Content-Type: application/json`
- Authenticated requests include `Authorization: Bearer {token}`

## Reference Data

| Entity | Value | Status |
|--------|-------|--------|
| Default Email | admin@shopeasy.com | Active |
| Default Password | password123 | --- |
| Valid Token | Obtained via POST /auth/login | --- |
| Payment Method Enum | credit_card, debit_card, upi, net_banking | --- |
| Payment ID Format | PAY-XXXX | --- |

---

## TC-US011-001: Process Payment with Valid Credit Card

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-001 |
| **Linked Scenario** | TS-US011-01 |
| **Title** | Process payment for a valid order using credit_card method |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in and has a valid Bearer token
2. An order exists with a known `orderId` and status is not "paid"

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with Bearer token | `{"orderId":1,"method":"credit_card"}` | Status 201 |
| 2 | Verify paymentId format | --- | `paymentId` matches pattern `PAY-XXXX` |
| 3 | Verify payment status | --- | `status` = "success" |
| 4 | Verify amount field present | --- | `amount` is a number > 0 |
| 5 | Verify success message | --- | `message` field is present and non-empty |
| 6 | Verify response time | --- | < 3000ms |

### Expected Outcomes
- Payment processed successfully with status "success"
- Response contains paymentId in PAY-XXXX format, status, amount, and message
- Order status updated to "paid"

---

## TC-US011-002: Process Payment for Already Paid Order (Duplicate Payment)

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-002 |
| **Linked Scenario** | TS-US011-02 |
| **Title** | Duplicate payment rejected for already paid order |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in and has a valid Bearer token
2. An order exists that has already been paid (payment processed in TC-US011-001)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with Bearer token | `{"orderId":1,"method":"credit_card"}` | Status 409 |
| 2 | Verify error response | --- | Error indicates order is already paid |
| 3 | Verify no new paymentId created | --- | No `paymentId` in response body |

### Expected Outcomes
- Server returns 409 Conflict
- No duplicate payment record is created
- Original payment remains unchanged

---

## TC-US011-003: Process Payment with Missing Required Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-003 |
| **Linked Scenario** | TS-US011-03 |
| **Title** | Payment rejected when required fields are missing |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in and has a valid Bearer token
2. A valid unpaid order exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with orderId only | `{"orderId":2}` | Status 400 |
| 2 | Verify error response | --- | Error indicates missing required fields |
| 3 | Send POST with missing orderId | `{"method":"credit_card"}` | Status 400 |
| 4 | Verify error response | --- | Error indicates missing required fields |
| 5 | Send POST with empty body | `{}` | Status 400 |
| 6 | Verify error response | --- | Error indicates missing required fields |

### Expected Outcomes
- Server returns 400 Bad Request for each incomplete payload
- No payment is processed

---

## TC-US011-004: Process Payment for Non-existent Order

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-004 |
| **Linked Scenario** | TS-US011-04 |
| **Title** | Payment rejected when order does not exist |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in and has a valid Bearer token
2. Order ID 99999 does not exist

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with Bearer token | `{"orderId":99999,"method":"credit_card"}` | Status 404 |
| 2 | Verify error response | --- | Error indicates order not found |
| 3 | Verify no payment created | --- | No `paymentId` in response |

### Expected Outcomes
- Server returns 404 Not Found
- No payment record is created for a non-existent order

---

## TC-US011-005: Process Payment Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-005 |
| **Linked Scenario** | TS-US011-05 |
| **Title** | Payment rejected when no auth token is provided |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. A valid unpaid order exists
2. No Authorization header is included in the request

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` without Authorization header | `{"orderId":1,"method":"credit_card"}` | Status 401 |
| 2 | Verify error response | --- | Error indicates authentication required |
| 3 | Send POST with invalid token | Header: `Authorization: Bearer invalid_token_xyz` | Status 401 |
| 4 | Verify error response | --- | Error indicates unauthorized |

### Expected Outcomes
- Server returns 401 Unauthorized for unauthenticated and invalid-token requests
- No payment is processed without valid authentication

---

## TC-US011-006: Payment ID Format Validation

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-006 |
| **Linked Scenario** | TS-US011-06 |
| **Title** | Payment ID follows PAY-XXXX format |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in and has a valid Bearer token
2. A valid unpaid order exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with Bearer token | `{"orderId":2,"method":"debit_card"}` | Status 201 |
| 2 | Extract paymentId from response | --- | `paymentId` is a string |
| 3 | Verify paymentId starts with "PAY-" | --- | `paymentId` starts with `PAY-` prefix |
| 4 | Verify paymentId suffix is numeric | --- | Characters after `PAY-` are alphanumeric/numeric |
| 5 | Verify paymentId is unique | Compare with previously generated IDs | No duplicate paymentId values |

### Expected Outcomes
- Payment ID strictly follows PAY-XXXX naming convention
- Each payment receives a unique identifier

---

## TC-US011-007: Order Status Changes to Paid After Payment

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-007 |
| **Linked Scenario** | TS-US011-07 |
| **Title** | Order status transitions to paid after successful payment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is logged in and has a valid Bearer token
2. A valid order exists with status not equal to "paid"

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Verify order status before payment | GET `/orders/{orderId}` with Bearer token | Order status is not "paid" |
| 2 | Send POST to `/payments` with Bearer token | `{"orderId":{orderId},"method":"credit_card"}` | Status 201, `status` = "success" |
| 3 | Verify order status after payment | GET `/orders/{orderId}` with Bearer token | Order status is now "paid" |
| 4 | Verify status transition is permanent | GET `/orders/{orderId}` again | Order status remains "paid" |

### Expected Outcomes
- Order status transitions from its previous state to "paid" after successful payment
- The status change is persistent and does not revert

---

## TC-US012-001: Get Payment Details for Valid Payment

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US012-001 |
| **Linked Scenario** | TS-US012-01 |
| **Title** | Retrieve payment details with a valid payment ID |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in and has a valid Bearer token
2. A payment has been processed and a valid `paymentId` is known (e.g., PAY-0001)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/payments/{paymentId}` with Bearer token | paymentId from prior payment | Status 200 |
| 2 | Verify paymentId in response | --- | `paymentId` matches the requested ID |
| 3 | Verify orderId in response | --- | `orderId` matches the original order |
| 4 | Verify method in response | --- | `method` is one of: credit_card, debit_card, upi, net_banking |
| 5 | Verify amount in response | --- | `amount` is a number > 0 |
| 6 | Verify status in response | --- | `status` is present (e.g., "success") |
| 7 | Verify processedAt in response | --- | `processedAt` is a valid date/time string |

### Expected Outcomes
- All payment detail fields are returned correctly
- Data matches what was submitted during payment processing

---

## TC-US012-002: Get Payment Details for Non-existent Payment

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US012-002 |
| **Linked Scenario** | TS-US012-02 |
| **Title** | 404 returned when payment ID does not exist |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in and has a valid Bearer token
2. Payment ID `PAY-9999` does not exist

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/payments/PAY-9999` with Bearer token | Non-existent paymentId | Status 404 |
| 2 | Verify error response | --- | Error indicates payment not found |
| 3 | Send GET to `/payments/INVALID-ID` with Bearer token | Malformed paymentId | Status 404 |
| 4 | Verify error response | --- | Error indicates payment not found |

### Expected Outcomes
- Server returns 404 for any payment ID that does not exist in the system
- No sensitive data is leaked in the error response

---

## TC-US012-003: Get Payment Without Authentication

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US012-003 |
| **Linked Scenario** | TS-US012-03 |
| **Title** | Payment details rejected without auth token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Preconditions
1. A valid payment exists with known paymentId

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send GET to `/payments/{paymentId}` without Authorization header | Valid paymentId, no auth header | Status 401 |
| 2 | Verify error response | --- | Error indicates authentication required |
| 3 | Send GET to `/payments/{paymentId}` with invalid token | Header: `Authorization: Bearer fake_token` | Status 401 |
| 4 | Verify no payment data leaked | --- | Response does not contain payment details |

### Expected Outcomes
- Server returns 401 Unauthorized when no valid auth token is present
- Payment details are not exposed to unauthenticated users

---

## TC-US011-008: Process Payment with Invalid Payment Method

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-008 |
| **Linked Scenario** | TS-US011-08 |
| **Title** | Payment rejected when method is not in the supported enum |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. User is logged in and has a valid Bearer token
2. A valid unpaid order exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with unsupported method | `{"orderId":{orderId},"method":"bitcoin"}` | Status 400 |
| 2 | Verify error response | --- | Error indicates invalid payment method |
| 3 | Send POST with empty method string | `{"orderId":{orderId},"method":""}` | Status 400 |
| 4 | Verify error response | --- | Error indicates invalid or missing method |
| 5 | Verify order status unchanged | GET `/orders/{orderId}` with Bearer token | Order status has not changed to "paid" |

### Expected Outcomes
- Server returns 400 Bad Request for unsupported payment methods
- Only credit_card, debit_card, upi, and net_banking are accepted
- No payment is processed for invalid method values

---

## TC-US011-009: Process Payment with Each Supported Method

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-009 |
| **Linked Scenario** | TS-US011-09 |
| **Title** | Payment succeeds with each supported payment method |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. User is logged in and has a valid Bearer token
2. Four separate unpaid orders exist (one for each payment method test)

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/payments` with credit_card | `{"orderId":{orderId_1},"method":"credit_card"}` | Status 201, `status` = "success" |
| 2 | Send POST to `/payments` with debit_card | `{"orderId":{orderId_2},"method":"debit_card"}` | Status 201, `status` = "success" |
| 3 | Send POST to `/payments` with upi | `{"orderId":{orderId_3},"method":"upi"}` | Status 201, `status` = "success" |
| 4 | Send POST to `/payments` with net_banking | `{"orderId":{orderId_4},"method":"net_banking"}` | Status 201, `status` = "success" |
| 5 | Verify each response has unique paymentId | --- | All four paymentId values are distinct |
| 6 | Verify each response has correct method echoed | --- | Each response reflects the method used |

### Expected Outcomes
- All four payment methods (credit_card, debit_card, upi, net_banking) are accepted
- Each payment produces a unique PAY-XXXX identifier
- Each order transitions to "paid" status

---

## TC-US011-010: Payment Amount Matches Order Total

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-010 |
| **Linked Scenario** | TS-US011-10 |
| **Title** | Payment amount matches the associated order total |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. User is logged in and has a valid Bearer token
2. An unpaid order exists with a known total amount

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Retrieve order details | GET `/orders/{orderId}` with Bearer token | Status 200, note `total` amount |
| 2 | Process payment for the order | POST `/payments` with `{"orderId":{orderId},"method":"upi"}` | Status 201 |
| 3 | Verify payment amount matches order total | Compare `amount` from payment response with `total` from order | Values are equal |
| 4 | Retrieve payment details | GET `/payments/{paymentId}` with Bearer token | Status 200 |
| 5 | Verify amount in payment details | Compare `amount` from GET response with order `total` | Values are equal |

### Expected Outcomes
- The payment amount is automatically derived from the order total
- Payment amount is consistent across POST response and GET response
- No manual amount specification is needed or accepted

---

## TC-US011-011: End-to-End Payment Workflow

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US011-011 |
| **Linked Scenario** | TS-US011-11 |
| **Title** | Complete workflow from login to payment verification |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Integration |

### Preconditions
1. API is running with clean state
2. Default admin account exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Login to obtain auth token | POST `/auth/login` with `{"email":"admin@shopeasy.com","password":"password123"}` | Status 200, `token` returned |
| 2 | Add item to cart | POST `/cart/items` with Bearer token and product data | Status 201 |
| 3 | Create an order | POST `/orders` with Bearer token | Status 201, `orderId` returned |
| 4 | Verify order status is not paid | GET `/orders/{orderId}` with Bearer token | Order status is not "paid" |
| 5 | Process payment | POST `/payments` with `{"orderId":{orderId},"method":"net_banking"}` | Status 201, `paymentId` in PAY-XXXX format |
| 6 | Verify payment details | GET `/payments/{paymentId}` with Bearer token | Status 200, all fields present |
| 7 | Verify order is now paid | GET `/orders/{orderId}` with Bearer token | Order status = "paid" |
| 8 | Attempt duplicate payment | POST `/payments` with same orderId | Status 409 |

### Expected Outcomes
- Complete payment lifecycle works end-to-end
- Order status transitions correctly after payment
- Duplicate payment is blocked
- All response structures match expected schemas

---

## Test Case Summary

| TC ID | Title | User Story | Type | P | Status |
|-------|-------|-----------|------|---|--------|
| TC-US011-001 | Process payment with credit_card | US-REQ05-011 | Positive | P1 | Not Executed |
| TC-US011-002 | Duplicate payment rejected (409) | US-REQ05-011 | Negative | P1 | Not Executed |
| TC-US011-003 | Missing required fields rejected (400) | US-REQ05-011 | Negative | P1 | Not Executed |
| TC-US011-004 | Non-existent order rejected (404) | US-REQ05-011 | Negative | P1 | Not Executed |
| TC-US011-005 | No auth token rejected (401) | US-REQ05-011 | Security | P1 | Not Executed |
| TC-US011-006 | Payment ID format PAY-XXXX | US-REQ05-011 | Positive | P2 | Not Executed |
| TC-US011-007 | Order status changes to paid | US-REQ05-011 | Integration | P1 | Not Executed |
| TC-US012-001 | Get valid payment details | US-REQ05-012 | Positive | P1 | Not Executed |
| TC-US012-002 | Get non-existent payment (404) | US-REQ05-012 | Negative | P1 | Not Executed |
| TC-US012-003 | Get payment without auth (401) | US-REQ05-012 | Security | P1 | Not Executed |
| TC-US011-008 | Invalid payment method rejected (400) | US-REQ05-011 | Negative | P2 | Not Executed |
| TC-US011-009 | All payment methods accepted | US-REQ05-011 | Positive | P1 | Not Executed |
| TC-US011-010 | Payment amount matches order total | US-REQ05-011 | Integration | P1 | Not Executed |
| TC-US011-011 | End-to-end payment workflow | US-REQ05-011 | Integration | P1 | Not Executed |

**Total: 14 test cases (11 P1, 2 P2, 1 Integration/E2E)**
