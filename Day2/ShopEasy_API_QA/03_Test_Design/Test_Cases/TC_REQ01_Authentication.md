# Phase 3: Test Cases — REQ-01: Authentication & Registration

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-01 |
| **Date** | 2026-04-25 |

## Global Assumptions
- API running on `http://localhost:3000`
- Default admin account: `admin@shopeasy.com` / `password123`
- Server freshly restarted (clean state)
- All requests use `Content-Type: application/json`

## Reference Data

| Entity | Value | Status |
|--------|-------|--------|
| Default Email | admin@shopeasy.com | Active |
| Default Password | password123 | — |
| Default User ID | 1 | — |

---

## TC-US001-001: Register with Valid Data

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-001 |
| **Linked Scenario** | TS-US001-01 |
| **Title** | Register with valid email, password, and name |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. API is running
2. Email `testuser_{timestamp}@shopeasy.com` does not exist

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/register` | `{"email":"testuser_001@shopeasy.com","password":"TestPass123","name":"Test User"}` | Status 201 |
| 2 | Verify response has userId | — | `userId` is a number > 0 |
| 3 | Verify success message | — | `message` = "User registered successfully" |
| 4 | Verify response time | — | < 3000ms |

### Expected Outcomes
- New user created with auto-incremented ID
- Response contains userId and success message
- User can subsequently log in with these credentials

---

## TC-US001-002: Register with Existing Email

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-002 |
| **Linked Scenario** | TS-US001-02 |
| **Title** | Registration rejected when email already exists |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Preconditions
1. Account `admin@shopeasy.com` already exists

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/register` | `{"email":"admin@shopeasy.com","password":"NewPass123","name":"Duplicate"}` | Status 409 |
| 2 | Verify error message | — | `error` = "Email already registered" |
| 3 | Verify original account unchanged | Login with original password | Login succeeds |

---

## TC-US001-003: Register with Missing Required Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-003 |
| **Linked Scenario** | TS-US001-03 |
| **Title** | Registration rejected when required fields missing |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST with email only | `{"email":"test@shopeasy.com"}` | Status 400 |
| 2 | Verify error response | — | `error` field present |
| 3 | Send POST with empty body | `{}` | Status 400 |
| 4 | Verify error response | — | `error` field present |

---

## TC-US001-004: Register with Empty Request Body

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-004 |
| **Linked Scenario** | TS-US001-04 |
| **Title** | Registration rejected with empty body |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/register` | `{}` | Status 400 |
| 2 | Verify error message | — | Error indicates missing fields |

---

## TC-US001-005: Register with SQL Injection Payload

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-005 |
| **Linked Scenario** | TS-US001-05 |
| **Title** | SQL injection in email field does not cause server error |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/register` | `{"email":"admin' OR '1'='1","password":"pass","name":"Hacker"}` | Status 201 or 400 (NOT 500) |
| 2 | Verify no server error | — | No 500 Internal Server Error |
| 3 | Verify no data leak | — | Response does not contain other user data |

---

## TC-US001-006: Register with Extremely Long Name

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US001-006 |
| **Linked Scenario** | TS-US001-06 |
| **Title** | Registration with 10,000 character name |
| **Priority** | P3 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Boundary |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST with 10K char name | `{"email":"long@test.com","password":"pass","name":"A".repeat(10000)}` | Status 201 or 400 (NOT 500) |
| 2 | Verify server handles gracefully | — | No crash, no timeout |

---

## TC-US002-001: Login with Valid Credentials

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-001 |
| **Linked Scenario** | TS-US002-01 |
| **Title** | Login with correct email and password returns token |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Preconditions
1. Account `admin@shopeasy.com` exists with password `password123`

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/login` | `{"email":"admin@shopeasy.com","password":"password123"}` | Status 200 |
| 2 | Verify token present | — | `token` is a string starting with `tok_` |
| 3 | Verify userId present | — | `userId` = 1 |
| 4 | Verify success message | — | `message` = "Login successful" |
| 5 | Validate against login schema | — | Schema validation passes |
| 6 | Use token on protected endpoint | GET /cart with Bearer token | Status 200 (not 401) |

---

## TC-US002-002: Login with Wrong Password

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-002 |
| **Linked Scenario** | TS-US002-02 |
| **Title** | Login rejected with incorrect password |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/login` | `{"email":"admin@shopeasy.com","password":"wrongpassword"}` | Status 401 |
| 2 | Verify error response | — | `error` field present |
| 3 | Verify no token issued | — | No `token` field in response |

---

## TC-US002-003: Login with Non-existent Email

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-003 |
| **Linked Scenario** | TS-US002-03 |
| **Title** | Login rejected for non-existent user |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST to `/auth/login` | `{"email":"nobody@shopeasy.com","password":"password123"}` | Status 401 |
| 2 | Verify error response | — | `error` field present |

---

## TC-US002-004: Login with Missing Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-004 |
| **Linked Scenario** | TS-US002-04 |
| **Title** | Login rejected when email or password missing |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Test Type** | Negative |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Send POST with email only | `{"email":"admin@shopeasy.com"}` | Status 400 |
| 2 | Send POST with password only | `{"password":"password123"}` | Status 400 |
| 3 | Send POST with empty body | `{}` | Status 400 |

---

## TC-US002-005: Token Format Validation

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-005 |
| **Linked Scenario** | TS-US002-05 |
| **Title** | Token starts with tok_ prefix |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Test Type** | Positive |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | Login successfully | Valid credentials | Status 200 |
| 2 | Extract token | — | Token starts with `tok_` |
| 3 | Verify token length | — | Token length > 10 characters |

---

## TC-US002-006: Invalid Token Rejected on Protected Endpoint

| Field | Value |
|-------|-------|
| **Test Case ID** | TC-US002-006 |
| **Linked Scenario** | TS-US002-06 |
| **Title** | Invalid/expired token rejected on all protected endpoints |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Test Type** | Security |

### Test Steps

| Step | Action | Test Data | Expected Result |
|------|--------|-----------|-----------------|
| 1 | GET /cart with invalid token | `Authorization: Bearer invalid_xyz` | Status 401 |
| 2 | POST /cart/items with invalid token | `Authorization: Bearer fake_token` | Status 401 |
| 3 | POST /orders with invalid token | `Authorization: Bearer abc123` | Status 401 |
| 4 | POST /payments with invalid token | `Authorization: Bearer 000` | Status 401 |
| 5 | GET /cart with no Authorization header | (no header) | Status 401 |

---

## Test Case Summary

| TC ID | Title | User Story | Type | P | Status |
|-------|-------|-----------|------|---|--------|
| TC-US001-001 | Valid registration | US-REQ01-001 | Positive | P1 | Not Executed |
| TC-US001-002 | Existing email rejected | US-REQ01-001 | Negative | P1 | Not Executed |
| TC-US001-003 | Missing fields rejected | US-REQ01-001 | Negative | P1 | Not Executed |
| TC-US001-004 | Empty body rejected | US-REQ01-001 | Negative | P1 | Not Executed |
| TC-US001-005 | SQL injection handled | US-REQ01-001 | Security | P1 | Not Executed |
| TC-US001-006 | Extremely long name | US-REQ01-001 | Boundary | P3 | Not Executed |
| TC-US002-001 | Valid login | US-REQ01-002 | Positive | P1 | Not Executed |
| TC-US002-002 | Wrong password rejected | US-REQ01-002 | Negative | P1 | Not Executed |
| TC-US002-003 | Non-existent email rejected | US-REQ01-002 | Negative | P1 | Not Executed |
| TC-US002-004 | Missing fields rejected | US-REQ01-002 | Negative | P1 | Not Executed |
| TC-US002-005 | Token format validation | US-REQ01-002 | Positive | P2 | Not Executed |
| TC-US002-006 | Invalid token rejected | US-REQ01-002 | Security | P1 | Not Executed |

**Total: 16 test cases (12 P1, 1 P2, 1 P3)**
