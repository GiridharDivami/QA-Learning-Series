# Edge Cases: REQ-07 -- Authorization and Role-Based Access Control (RBAC)

**Requirement:** REQ-07 -- Authorization & RBAC
**Module:** Vendor Invoice Management Portal
**Author:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## Linked User Stories

| User Story ID | Description |
|---|---|
| US-REQ07-001 | Role-based access enforcement across portal features |
| US-REQ07-002 | API-level authorization and token validation |
| US-REQ07-003 | Audit logging for privileged and security-sensitive actions |

---

## Edge Cases for US-REQ07-001 (Role-Based Access Enforcement)

| Field | EC-US018-001 |
|---|---|
| **Edge Case ID** | EC-US018-001 |
| **Linked Story** | US-REQ07-001 |
| **Title** | User role downgraded mid-session -- stale privileges until token refresh |
| **Description** | An admin downgrades a logged-in user from "Approver" to "Viewer" while the user has an active session. The user continues to operate with the old role until their JWT/session token expires or they refresh. This tests whether the system enforces role changes in real time or only at token renewal. |
| **Preconditions** | 1. User `vendor_user_42` is logged in with role `Approver` and holds a valid JWT (expires in 30 min). 2. Admin `admin_01` has permission to manage roles. |
| **Steps** | 1. `vendor_user_42` logs in and navigates to the invoice approval queue. 2. `admin_01` changes `vendor_user_42` role from `Approver` to `Viewer` via the admin panel. 3. Without refreshing or re-authenticating, `vendor_user_42` attempts to approve invoice `INV-2026-0451`. 4. `vendor_user_42` refreshes the page or the token expires and is renewed. 5. `vendor_user_42` again attempts to approve invoice `INV-2026-0452`. |
| **Expected Behavior** | Step 3: The system should either (a) reject the action immediately by checking roles server-side on every request, returning HTTP 403, or (b) if cached, the approval succeeds but is flagged for review. Step 5: After token refresh, the action is denied with HTTP 403 and a clear message: "Insufficient permissions." The UI reflects the `Viewer` role. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US018-002 |
|---|---|
| **Edge Case ID** | EC-US018-002 |
| **Linked Story** | US-REQ07-001 |
| **Title** | Admin deletes a user who is currently logged in |
| **Description** | A system admin deletes (or deactivates) user account `vendor_user_88` while that user has an active authenticated session. This tests whether the system immediately invalidates the session or allows continued access until natural expiry. |
| **Preconditions** | 1. `vendor_user_88` is logged in with role `Vendor` and has a valid session. 2. `admin_01` has user management privileges. |
| **Steps** | 1. `vendor_user_88` logs in and views their dashboard. 2. `admin_01` deletes or deactivates `vendor_user_88` from the user management screen. 3. `vendor_user_88` (without refreshing) attempts to navigate to `/invoices/create`. 4. `vendor_user_88` attempts to call `GET /api/v1/invoices`. 5. `vendor_user_88` attempts to log in again with original credentials. |
| **Expected Behavior** | Step 3: The system should terminate the session and redirect to the login page with the message "Your account has been deactivated. Contact your administrator." Step 4: API returns HTTP 401 Unauthorized. Step 5: Login fails with "Account not found or deactivated." |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US018-003 |
|---|---|
| **Edge Case ID** | EC-US018-003 |
| **Linked Story** | US-REQ07-001 |
| **Title** | User with no role assigned attempts to log in |
| **Description** | A user account `new_user_99` exists in the identity provider but has not been assigned any role in the portal. This tests the system's behavior when role mapping is absent. |
| **Preconditions** | 1. `new_user_99` has valid authentication credentials. 2. No role record exists for `new_user_99` in the `user_roles` table. |
| **Steps** | 1. `new_user_99` navigates to the login page and enters valid credentials (`new_user_99` / `P@ssw0rd!2026`). 2. Authentication succeeds at the identity provider level. 3. The system attempts to load role-based permissions for the session. |
| **Expected Behavior** | The system should deny portal access after successful authentication. The user sees a message: "Your account has no assigned role. Please contact your administrator." No session token with elevated or default privileges is issued. An audit log entry is created: "Login denied -- no role assigned for user new_user_99." |
| **Priority** | High |
| **Severity** | Major |

---

| Field | EC-US018-004 |
|---|---|
| **Edge Case ID** | EC-US018-004 |
| **Linked Story** | US-REQ07-001 |
| **Title** | System admin attempts to delete their own account |
| **Description** | The sole system administrator (`admin_01`) attempts to delete or deactivate their own account through the admin panel. This tests self-deletion safeguards. |
| **Preconditions** | 1. `admin_01` is logged in with role `System Admin`. 2. `admin_01` is the only user with the `System Admin` role. |
| **Steps** | 1. `admin_01` navigates to User Management and searches for their own account. 2. `admin_01` clicks "Delete Account" or "Deactivate" on their own record. 3. The system prompts for confirmation. 4. `admin_01` confirms the action. |
| **Expected Behavior** | The system prevents the operation and displays: "Cannot delete the last System Admin account. Assign another System Admin before proceeding." The account remains active. An audit log entry is recorded: "Self-deletion attempt blocked for admin_01 -- sole System Admin." |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US018-005 |
|---|---|
| **Edge Case ID** | EC-US018-005 |
| **Linked Story** | US-REQ07-001 |
| **Title** | Two admins change the same user's role simultaneously |
| **Description** | `admin_01` and `admin_02` both open the role-editing form for `vendor_user_50` at the same time. `admin_01` changes the role from `Viewer` to `Approver`, and `admin_02` changes it from `Viewer` to `Vendor`. Both submit within milliseconds of each other. This tests concurrency control on role updates. |
| **Preconditions** | 1. `vendor_user_50` currently has the `Viewer` role. 2. Both `admin_01` and `admin_02` have loaded the edit form showing the current role as `Viewer`. |
| **Steps** | 1. `admin_01` opens the role edit page for `vendor_user_50` (sees `Viewer`). 2. `admin_02` opens the same page (sees `Viewer`). 3. `admin_01` selects `Approver` and clicks Save at timestamp `T`. 4. `admin_02` selects `Vendor` and clicks Save at timestamp `T + 200ms`. |
| **Expected Behavior** | Exactly one update succeeds. The second request receives HTTP 409 Conflict or a message: "This user's role has been modified by another administrator. Please reload and try again." The final role in the database is deterministic (first-write-wins or last-write-wins with optimistic locking). Both actions are recorded in the audit log with timestamps and the acting admin. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Edge Cases for US-REQ07-002 (API-Level Authorization and Token Validation)

| Field | EC-US019-001 |
|---|---|
| **Edge Case ID** | EC-US019-001 |
| **Linked Story** | US-REQ07-002 |
| **Title** | Vendor manipulates API request to access admin-only endpoints |
| **Description** | A user with the `Vendor` role crafts a direct API request to an admin-only endpoint (`GET /api/v1/admin/users`) by copying the endpoint URL and injecting their valid Vendor-scoped JWT token. This tests horizontal privilege escalation prevention. |
| **Preconditions** | 1. `vendor_user_10` is logged in with role `Vendor` and holds a valid JWT. 2. The endpoint `GET /api/v1/admin/users` requires the `System Admin` role. |
| **Steps** | 1. `vendor_user_10` authenticates and receives JWT token `eyJhbGciOiJSUzI1NiIs...vendor_token`. 2. Using curl or Postman, `vendor_user_10` sends: `GET /api/v1/admin/users` with header `Authorization: Bearer eyJhbGciOiJSUzI1NiIs...vendor_token`. 3. `vendor_user_10` also attempts `DELETE /api/v1/admin/users/admin_01`. 4. `vendor_user_10` attempts `PUT /api/v1/admin/settings` with body `{"approval_threshold": 0}`. |
| **Expected Behavior** | All three requests return HTTP 403 Forbidden with body `{"error": "Access denied. Insufficient role privileges."}`. No data is returned or modified. Each attempt is logged in the security audit log with the user ID, attempted endpoint, timestamp, and source IP. A security alert is optionally triggered after 3+ forbidden attempts within 5 minutes. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US019-002 |
|---|---|
| **Edge Case ID** | EC-US019-002 |
| **Linked Story** | US-REQ07-002 |
| **Title** | IDOR -- vendor changes invoice ID in URL to access another vendor's invoice |
| **Description** | `vendor_user_10` (Vendor ID: `V-1001`) modifies the invoice ID parameter in the URL or API call to view an invoice (`INV-2026-0999`) belonging to `vendor_user_20` (Vendor ID: `V-2002`). This tests Insecure Direct Object Reference (IDOR) protection. |
| **Preconditions** | 1. `vendor_user_10` is authenticated and associated with Vendor ID `V-1001`. 2. Invoice `INV-2026-0999` belongs to Vendor ID `V-2002`. 3. `vendor_user_10` knows or guesses the invoice ID. |
| **Steps** | 1. `vendor_user_10` views their own invoice at `GET /api/v1/invoices/INV-2026-0100` -- succeeds with HTTP 200. 2. `vendor_user_10` changes the URL to `GET /api/v1/invoices/INV-2026-0999`. 3. `vendor_user_10` attempts `PUT /api/v1/invoices/INV-2026-0999` with body `{"status": "approved"}`. 4. `vendor_user_10` attempts `DELETE /api/v1/invoices/INV-2026-0999`. |
| **Expected Behavior** | Steps 2-4: All requests return HTTP 403 Forbidden with body `{"error": "You do not have permission to access this resource."}`. The response must not leak any data about the target invoice (no partial data, no confirmation that the ID exists). Each unauthorized access attempt is recorded in the audit log. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US019-003 |
|---|---|
| **Edge Case ID** | EC-US019-003 |
| **Linked Story** | US-REQ07-002 |
| **Title** | API call with an expired authentication token |
| **Description** | A user's JWT token has expired (past the `exp` claim) but the user's client still sends it in API requests. This tests proper token expiration enforcement. |
| **Preconditions** | 1. `vendor_user_10` previously authenticated and received a JWT with `exp: 1744300800` (expired 2 hours ago). 2. No refresh token flow is in progress. |
| **Steps** | 1. Send `GET /api/v1/invoices` with header `Authorization: Bearer <expired_token>`. 2. Send `POST /api/v1/invoices` with the same expired token and a valid invoice payload. 3. Send `GET /api/v1/profile` with the same expired token. |
| **Expected Behavior** | All requests return HTTP 401 Unauthorized with body `{"error": "Token expired. Please re-authenticate.", "code": "TOKEN_EXPIRED"}`. No data is returned. The response includes a `WWW-Authenticate` header. The system does not fall back to any cached session state. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US019-004 |
|---|---|
| **Edge Case ID** | EC-US019-004 |
| **Linked Story** | US-REQ07-002 |
| **Title** | API call with no authentication token |
| **Description** | An unauthenticated client sends requests to protected API endpoints without any `Authorization` header. This tests that all protected routes enforce authentication. |
| **Preconditions** | 1. No user session or token is present. 2. The API endpoints are protected resources. |
| **Steps** | 1. Send `GET /api/v1/invoices` with no `Authorization` header. 2. Send `POST /api/v1/invoices` with no `Authorization` header and body `{"vendor_id": "V-1001", "amount": 5000}`. 3. Send `GET /api/v1/admin/users` with no `Authorization` header. 4. Send `DELETE /api/v1/invoices/INV-2026-0100` with no `Authorization` header. |
| **Expected Behavior** | All requests return HTTP 401 Unauthorized with body `{"error": "Authentication required.", "code": "NO_TOKEN"}`. No data is returned, created, or deleted. The response must not reveal whether the referenced resources exist. Response headers include `WWW-Authenticate: Bearer`. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US019-005 |
|---|---|
| **Edge Case ID** | EC-US019-005 |
| **Linked Story** | US-REQ07-002 |
| **Title** | Brute force on login endpoint -- rate limiting enforcement |
| **Description** | An attacker sends rapid repeated login attempts with invalid credentials for a known username to test whether rate limiting and account lockout mechanisms are enforced. |
| **Preconditions** | 1. User `vendor_user_10` exists with a valid account. 2. Rate limit policy: max 5 failed attempts per 15-minute window. 3. Account lockout policy: lock after 10 consecutive failures for 30 minutes. |
| **Steps** | 1. Send `POST /api/v1/auth/login` with `{"username": "vendor_user_10", "password": "wrong1"}` -- repeat 5 times in 10 seconds. 2. Send attempt 6 with `{"username": "vendor_user_10", "password": "wrong6"}`. 3. Wait 1 second and send attempts 7-10 with different wrong passwords. 4. Send attempt 11 with the correct password `P@ssw0rd!2026`. 5. Wait 30 minutes and attempt login with the correct password. |
| **Expected Behavior** | Attempts 1-5: HTTP 401 with "Invalid credentials." Attempt 6: HTTP 429 Too Many Requests with `Retry-After: 900` header and body `{"error": "Too many login attempts. Try again in 15 minutes."}`. Attempts 7-10: HTTP 429 continues. Attempt 11 (correct password, account locked): HTTP 423 Locked with "Account temporarily locked due to multiple failed attempts." Step 5: Login succeeds with HTTP 200 after the lockout period. All failed attempts are logged with IP address `192.168.1.55` and timestamps. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US019-006 |
|---|---|
| **Edge Case ID** | EC-US019-006 |
| **Linked Story** | US-REQ07-002 |
| **Title** | Vendor accesses system from a new IP while IP restriction is enabled |
| **Description** | The portal has IP-based access restrictions enabled for vendor accounts. `vendor_user_10` (Vendor ID: `V-1001`) is whitelisted for IP range `10.0.1.0/24` but attempts to access the system from an unknown IP `203.0.113.55`. |
| **Preconditions** | 1. IP restriction feature is enabled globally. 2. `V-1001` has whitelisted IPs: `10.0.1.0/24`. 3. `vendor_user_10` has valid credentials and a valid JWT. |
| **Steps** | 1. `vendor_user_10` sends `POST /api/v1/auth/login` from IP `203.0.113.55` with valid credentials. 2. `vendor_user_10` sends `GET /api/v1/invoices` from IP `203.0.113.55` with a previously issued valid JWT (obtained from whitelisted IP). 3. `vendor_user_10` sends `GET /api/v1/invoices` from IP `10.0.1.50` (whitelisted). |
| **Expected Behavior** | Step 1: HTTP 403 Forbidden with body `{"error": "Access denied. Your IP address is not authorized."}`. Step 2: HTTP 403 Forbidden -- the system checks the source IP on every request, not just at login. Step 3: HTTP 200 OK with invoice data. All blocked requests are logged with the source IP and user identity. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Edge Cases for US-REQ07-003 (Audit Logging)

| Field | EC-US020-001 |
|---|---|
| **Edge Case ID** | EC-US020-001 |
| **Linked Story** | US-REQ07-003 |
| **Title** | Audit log search performance with 1M+ entries |
| **Description** | The audit log table contains over 1,000,000 entries accumulated over 18 months of system operation. An admin performs a filtered search on audit logs. This tests query performance and pagination under high data volume. |
| **Preconditions** | 1. The `audit_log` table contains 1,200,000 records. 2. Records span from 2024-10-01 to 2026-04-11. 3. The search is performed by `admin_01` via `GET /api/v1/admin/audit-logs`. |
| **Steps** | 1. `admin_01` requests `GET /api/v1/admin/audit-logs?page=1&per_page=50` (unfiltered). 2. `admin_01` requests `GET /api/v1/admin/audit-logs?user=vendor_user_10&action=LOGIN_FAILED&from=2026-03-01&to=2026-04-11&page=1&per_page=50`. 3. `admin_01` requests `GET /api/v1/admin/audit-logs?page=24000&per_page=50` (deep pagination). 4. `admin_01` exports all audit logs for Q1 2026 via `GET /api/v1/admin/audit-logs/export?from=2026-01-01&to=2026-03-31&format=csv`. |
| **Expected Behavior** | Step 1: Response returns within 2 seconds with 50 records and pagination metadata (`total_count`, `total_pages`, `current_page`). Step 2: Filtered query returns within 1 second. Step 3: Deep pagination returns within 3 seconds (cursor-based pagination preferred over offset). Step 4: Export initiates as an async job, returns HTTP 202 Accepted with a job ID, and the file is available for download within 60 seconds. No query causes a timeout or full table scan. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | EC-US020-002 |
|---|---|
| **Edge Case ID** | EC-US020-002 |
| **Linked Story** | US-REQ07-003 |
| **Title** | Audit log timestamp accuracy during system clock drift or timezone change |
| **Description** | The server undergoes a timezone configuration change (from UTC-5 to UTC) or experiences NTP clock synchronization that shifts the system clock by several minutes. Actions performed around this transition must still have accurate and consistent audit log timestamps. |
| **Preconditions** | 1. Server timezone is initially set to `America/New_York` (UTC-5). 2. At 14:00:00 local time, the server timezone is changed to `UTC`. 3. An NTP sync corrects the clock forward by 3 minutes at 14:05 UTC. |
| **Steps** | 1. `admin_01` performs a role change at 13:59:50 local time (server tz = UTC-5). 2. Server timezone changes to UTC at 14:00:00 local (now reported as 19:00:00 UTC). 3. `admin_01` performs another role change at 19:00:30 UTC. 4. NTP sync shifts clock from 19:05:00 to 19:08:00 UTC. 5. `vendor_user_10` submits an invoice at 19:08:15 UTC. 6. `admin_01` queries the audit log for actions between 18:55:00 UTC and 19:10:00 UTC. |
| **Expected Behavior** | All audit log entries store timestamps in UTC regardless of server-local timezone. Step 1 is recorded as `2026-04-11T18:59:50Z`. Step 3 is recorded as `2026-04-11T19:00:30Z`. Step 5 is recorded as `2026-04-11T19:08:15Z`. No duplicate timestamps, no entries with timestamps that go backward. Step 6 returns all three entries in correct chronological order. The audit log includes a monotonic sequence ID in addition to the timestamp for ordering integrity. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Summary

| Edge Case ID | Linked Story | Title | Priority | Severity |
|---|---|---|---|---|
| EC-US018-001 | US-REQ07-001 | User role downgraded mid-session | High | Critical |
| EC-US018-002 | US-REQ07-001 | Admin deletes a currently logged-in user | High | Critical |
| EC-US018-003 | US-REQ07-001 | User with no role assigned tries to log in | High | Major |
| EC-US018-004 | US-REQ07-001 | System admin tries to delete their own account | High | Critical |
| EC-US018-005 | US-REQ07-001 | Two admins change same user's role simultaneously | Medium | Major |
| EC-US019-001 | US-REQ07-002 | Vendor accesses admin-only API endpoints | High | Critical |
| EC-US019-002 | US-REQ07-002 | IDOR -- vendor accesses another vendor's invoice | High | Critical |
| EC-US019-003 | US-REQ07-002 | API call with expired auth token | High | Critical |
| EC-US019-004 | US-REQ07-002 | API call with no auth token | High | Critical |
| EC-US019-005 | US-REQ07-002 | Brute force on login endpoint | High | Critical |
| EC-US019-006 | US-REQ07-002 | Vendor access from non-whitelisted IP | Medium | Major |
| EC-US020-001 | US-REQ07-003 | Audit log search with 1M+ entries | Medium | Major |
| EC-US020-002 | US-REQ07-003 | Audit log during clock drift / timezone change | Medium | Major |
