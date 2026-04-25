# Phase 3: Edge Cases — REQ-01: Authentication & Registration

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Requirement** | REQ-01 |
| **Date** | 2026-04-25 |

---

## EC-US001-001: Register with Empty String Email

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-001 |
| **User Story Link** | US-REQ01-001 |
| **Title** | Registration with empty string email |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. POST `/auth/register` with `{"email":"","password":"pass","name":"Test"}`
2. Verify response

### Expected Behavior
- Status 400 — email is present but empty
- Error message indicates invalid email

---

## EC-US001-002: Register with Whitespace-Only Fields

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-002 |
| **User Story Link** | US-REQ01-001 |
| **Title** | Registration with whitespace-only name |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/auth/register` with `{"email":"ws@test.com","password":"pass","name":"   "}`
2. Verify response

### Expected Behavior
- Should be rejected (400) — name is only whitespace
- If accepted (201): document as potential bug — user created with invisible name

---

## EC-US001-003: Register with Unicode/Emoji in Name

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-003 |
| **User Story Link** | US-REQ01-001 |
| **Title** | Registration with unicode characters in name |
| **Category** | Data Edge Case |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. POST `/auth/register` with name: `"Tëst Üsér 日本語"`
2. Verify response

### Expected Behavior
- Should accept unicode names (201)
- Name stored and returned correctly

---

## EC-US001-004: Register with XSS Payload in Name

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-004 |
| **User Story Link** | US-REQ01-001 |
| **Title** | XSS payload in name field |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. POST `/auth/register` with name: `"<script>alert('xss')</script>"`
2. Verify response — no 500 error
3. If user created, verify name is stored as literal text

### Expected Behavior
- No server error (not 500)
- If accepted: name stored as escaped text, not executable
- Script does NOT execute in any response

---

## EC-US001-005: Register Concurrently with Same Email

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-005 |
| **User Story Link** | US-REQ01-001 |
| **Title** | Concurrent registration with identical email |
| **Category** | Concurrency |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. Send two simultaneous POST `/auth/register` requests with identical email
2. Verify responses

### Expected Behavior
- One returns 201 (created)
- Other returns 409 (already registered)
- Only ONE account created in system (no duplicates)

---

## EC-US001-006: Register with Null Values in Body

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US001-006 |
| **User Story Link** | US-REQ01-001 |
| **Title** | Registration with null field values |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | High |

### Steps
1. POST `/auth/register` with `{"email":null,"password":null,"name":null}`
2. Verify response

### Expected Behavior
- Status 400 — null values not accepted
- No server crash

---

## EC-US002-001: Login with Case-Different Email

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-001 |
| **User Story Link** | US-REQ01-002 |
| **Title** | Login with different email case |
| **Category** | Data Edge Case |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/auth/login` with `{"email":"ADMIN@SHOPEASY.COM","password":"password123"}`
2. Verify response

### Expected Behavior
- Document actual behavior:
  - If 200: email matching is case-insensitive (expected for email)
  - If 401: email matching is case-sensitive (potential bug)

---

## EC-US002-002: Login with Extra Fields in Body

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-002 |
| **User Story Link** | US-REQ01-002 |
| **Title** | Login with extra unexpected fields |
| **Category** | Data Edge Case |
| **Priority** | P3 |
| **Severity** | Low |

### Steps
1. POST `/auth/login` with `{"email":"admin@shopeasy.com","password":"password123","admin":true,"role":"superadmin"}`
2. Verify response

### Expected Behavior
- Extra fields ignored
- Normal login response (200 + token)
- Extra fields do NOT elevate privileges

---

## EC-US002-003: Login with Extremely Long Password

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-003 |
| **User Story Link** | US-REQ01-002 |
| **Title** | Login with 100,000 character password |
| **Category** | Boundary Value |
| **Priority** | P2 |
| **Severity** | Medium |

### Steps
1. POST `/auth/login` with password = "A" × 100,000 characters
2. Measure response time
3. Verify response

### Expected Behavior
- Status 401 (wrong password) or 413 (payload too large)
- Server does NOT hang or crash
- Response time < 5 seconds (no ReDoS)

---

## EC-US002-004: Use Token After Re-registration

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-004 |
| **User Story Link** | US-REQ01-002 |
| **Title** | Token validity after email re-registration attempt |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Login → get token A
2. Attempt to register same email (gets 409)
3. Use token A on protected endpoint

### Expected Behavior
- Token A still valid (409 does not invalidate existing tokens)
- Protected endpoint returns 200

---

## EC-US002-005: Rapid-Fire Login Attempts (Brute Force)

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-005 |
| **User Story Link** | US-REQ01-002 |
| **Title** | 100 rapid login attempts with wrong password |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | Critical |

### Steps
1. Send 100 POST `/auth/login` requests in rapid succession with wrong password
2. Measure responses

### Expected Behavior
- **Current (v1.0):** All return 401 (no rate limiting — document as security gap)
- **Expected (production):** After 5 failures, account locked for 15 minutes
- No server degradation or crash

---

## EC-US002-006: Token Reuse After Multiple Logins

| Field | Value |
|-------|-------|
| **Edge Case ID** | EC-US002-006 |
| **User Story Link** | US-REQ01-002 |
| **Title** | Multiple tokens from multiple logins |
| **Category** | Security |
| **Priority** | P1 |
| **Severity** | High |

### Steps
1. Login → token A
2. Login again → token B
3. Use token A on protected endpoint
4. Use token B on protected endpoint

### Expected Behavior
- Both tokens are valid (concurrent sessions allowed)
- Document: this means token theft cannot be detected by user

---

## Edge Case Summary

| EC ID | Title | Category | Priority | Severity | Status |
|-------|-------|----------|----------|----------|--------|
| EC-US001-001 | Empty string email | Boundary | P2 | High | Not Executed |
| EC-US001-002 | Whitespace-only name | Data | P2 | Medium | Not Executed |
| EC-US001-003 | Unicode in name | Data | P3 | Low | Not Executed |
| EC-US001-004 | XSS in name | Security | P1 | Critical | Not Executed |
| EC-US001-005 | Concurrent same-email registration | Concurrency | P2 | High | Not Executed |
| EC-US001-006 | Null values in body | Data | P2 | High | Not Executed |
| EC-US002-001 | Case-different email login | Data | P2 | Medium | Not Executed |
| EC-US002-002 | Extra fields in login | Data | P3 | Low | Not Executed |
| EC-US002-003 | 100K character password | Boundary | P2 | Medium | Not Executed |
| EC-US002-004 | Token after re-register attempt | Security | P1 | High | Not Executed |
| EC-US002-005 | Brute-force login attempts | Security | P1 | Critical | Not Executed |
| EC-US002-006 | Multiple tokens from multiple logins | Security | P1 | High | Not Executed |

**Total: 12 edge cases**
