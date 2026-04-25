# TC-REQ07: Authorization & RBAC Test Cases

**Requirement:** REQ-07 -- Authorization & Role-Based Access Control
**Module:** Authorization, Data Isolation, Audit Trail
**Created:** 2026-04-11
**Status:** Draft

---

## Role-Permission Matrix (Reference)

| Permission | Vendor | AP Clerk | AP Manager | System Admin |
|---|---|---|---|---|
| Register | Yes | No | No | No |
| Login | Yes | Yes | Yes | Yes |
| Submit Invoice | Yes | No | No | No |
| View Own Invoices | Yes | No | No | No |
| View All Invoices | No | Yes | Yes | Yes |
| Approve/Reject Invoice | No | Yes | Yes | No |
| View Own Reports | Yes | No | No | No |
| View All Reports | No | Yes | Yes | Yes |
| Manage Users | No | No | No | Yes |
| Manage Settings | No | No | No | Yes |
| View Audit Logs | No | No | No | Yes |
| Export Audit Logs | No | No | No | Yes |

---

## 1. US-REQ07-001: Role-Based Access Control

### Test Cases

| ID | Linked Scenario | Title | Preconditions | Steps | Test Data | Expected Result | Priority | Severity | Status |
|---|---|---|---|---|---|---|---|---|---|
| TC-US018-001 | SC-US018-001 | Vendor can access only permitted menu items after login | 1. Vendor user `vendor01@acme.com` exists with role `Vendor`. 2. User is logged in. | 1. Log in as `vendor01@acme.com`. 2. Observe the navigation menu. 3. Verify menu items displayed. | Username: `vendor01@acme.com`, Password: `Vendor@123`, Role: `Vendor` | Only the following menu items are visible: Dashboard, Submit Invoice, My Invoices, My Reports, Profile. No links for User Management, Settings, Audit Logs, or All Invoices are displayed. | P1 | Critical | Not Executed |
| TC-US018-002 | SC-US018-002 | AP Clerk can access all invoices and approve/reject | 1. AP Clerk user `clerk01@portal.com` exists with role `AP Clerk`. 2. At least one invoice exists in `Pending` status. | 1. Log in as `clerk01@portal.com`. 2. Navigate to All Invoices. 3. Open a pending invoice. 4. Click Approve. | Username: `clerk01@portal.com`, Password: `Clerk@123`, Role: `AP Clerk`, Invoice ID: `INV-2026-0050` | AP Clerk sees All Invoices menu, can view invoice `INV-2026-0050`, and successfully approves it. Invoice status changes to `Approved`. | P1 | Critical | Not Executed |
| TC-US018-003 | SC-US018-003 | Vendor blocked from accessing All Invoices via API | 1. Vendor user `vendor01@acme.com` is authenticated with a valid JWT token. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send GET request to `/api/v1/invoices?all=true`. 3. Observe the HTTP response code and body. | Token: valid Vendor JWT, Endpoint: `GET /api/v1/invoices?all=true` | API returns HTTP 403 Forbidden with body `{"error": "Access denied. Insufficient permissions."}`. The attempt is logged in the audit trail. | P1 | Critical | Not Executed |
| TC-US018-004 | SC-US018-004 | Vendor blocked from accessing User Management page via direct URL | 1. Vendor user `vendor01@acme.com` is logged in. | 1. Log in as `vendor01@acme.com`. 2. Manually enter URL `/admin/users` in the browser address bar. 3. Press Enter. 4. Observe the result. | Username: `vendor01@acme.com`, URL: `/admin/users` | User is redirected to a 403 Forbidden page or the Dashboard. The User Management page is not rendered. Unauthorized access attempt is logged. | P1 | Critical | Not Executed |
| TC-US018-005 | SC-US018-005 | AP Clerk blocked from accessing Audit Logs via API | 1. AP Clerk user `clerk01@portal.com` is authenticated with a valid JWT token. | 1. Obtain JWT token for `clerk01@portal.com`. 2. Send GET request to `/api/v1/audit-logs`. 3. Observe the HTTP response code. | Token: valid AP Clerk JWT, Endpoint: `GET /api/v1/audit-logs` | API returns HTTP 403 Forbidden. Response body contains `{"error": "Access denied. Insufficient permissions."}`. The attempt is logged. | P1 | Critical | Not Executed |
| TC-US018-006 | SC-US018-006 | System Admin can access User Management and Audit Logs | 1. System Admin user `admin@portal.com` exists with role `System Admin`. | 1. Log in as `admin@portal.com`. 2. Navigate to User Management. 3. Verify user list loads. 4. Navigate to Audit Logs. 5. Verify audit log entries load. | Username: `admin@portal.com`, Password: `Admin@Secure1`, Role: `System Admin` | System Admin can access both User Management (sees list of users) and Audit Logs (sees log entries with columns: User ID, Action, Target, Timestamp, IP Address). | P1 | Critical | Not Executed |
| TC-US018-007 | SC-US018-007 | Vendor cannot approve or reject invoices via API | 1. Vendor user `vendor01@acme.com` is authenticated. 2. Invoice `INV-2026-0050` exists in `Pending` status. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send PUT request to `/api/v1/invoices/INV-2026-0050/approve`. 3. Observe HTTP response. 4. Verify invoice status unchanged. | Token: valid Vendor JWT, Endpoint: `PUT /api/v1/invoices/INV-2026-0050/approve` | API returns HTTP 403 Forbidden. Invoice `INV-2026-0050` remains in `Pending` status. Unauthorized action is logged in the audit trail. | P1 | Critical | Not Executed |
| TC-US018-008 | SC-US018-008 | AP Clerk blocked from managing system settings via API | 1. AP Clerk user `clerk01@portal.com` is authenticated. | 1. Obtain JWT token for `clerk01@portal.com`. 2. Send PUT request to `/api/v1/settings` with body `{"invoice_prefix": "NEW"}`. 3. Observe HTTP response. | Token: valid AP Clerk JWT, Endpoint: `PUT /api/v1/settings`, Body: `{"invoice_prefix": "NEW"}` | API returns HTTP 403 Forbidden. System settings remain unchanged. Unauthorized attempt is logged. | P2 | Major | Not Executed |
| TC-US018-009 | SC-US018-009 | Role change takes effect on next login | 1. User `clerk01@portal.com` currently has role `AP Clerk`. 2. System Admin is logged in. | 1. System Admin changes role of `clerk01@portal.com` from `AP Clerk` to `Vendor`. 2. `clerk01@portal.com` logs out. 3. `clerk01@portal.com` logs back in. 4. Observe available menu items and permissions. | Username: `clerk01@portal.com`, New Role: `Vendor` | After re-login, user sees only Vendor menu items. Accessing `/api/v1/invoices?all=true` with the new session token returns 403. | P2 | Major | Not Executed |
| TC-US018-010 | SC-US018-010 | Expired or tampered JWT token returns 401 and blocks access | 1. A previously valid JWT token for `vendor01@acme.com` has been captured. | 1. Modify the JWT payload (change role from `Vendor` to `System Admin`). 2. Send GET request to `/api/v1/audit-logs` with the tampered token. 3. Observe HTTP response. | Token: tampered JWT (role changed in payload), Endpoint: `GET /api/v1/audit-logs` | API returns HTTP 401 Unauthorized (signature validation fails). Access is denied. The tampered token attempt is logged. | P1 | Critical | Not Executed |

---

## 2. US-REQ07-002: Vendor Data Isolation

### Test Cases

| ID | Linked Scenario | Title | Preconditions | Steps | Test Data | Expected Result | Priority | Severity | Status |
|---|---|---|---|---|---|---|---|---|---|
| TC-US019-001 | SC-US019-001 | Vendor can view only their own invoices | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) has 3 invoices. 2. Vendor `vendor02@globex.com` (Vendor ID: `V-1002`) has 5 invoices. 3. `vendor01@acme.com` is logged in. | 1. Log in as `vendor01@acme.com`. 2. Navigate to My Invoices. 3. Count the invoices listed. 4. Verify all listed invoices belong to Vendor ID `V-1001`. | Username: `vendor01@acme.com`, Vendor ID: `V-1001`, Expected Invoice Count: 3 | Only 3 invoices are displayed, all belonging to Vendor ID `V-1001`. No invoices from `V-1002` or any other vendor are visible. | P1 | Critical | Not Executed |
| TC-US019-002 | SC-US019-002 | IDOR attack: Vendor attempts to access another vendor's invoice via API | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Invoice `INV-2026-0080` belongs to Vendor `V-1002`. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send GET request to `/api/v1/invoices/INV-2026-0080`. 3. Observe HTTP response code and body. | Token: valid Vendor JWT for `V-1001`, Endpoint: `GET /api/v1/invoices/INV-2026-0080` (belongs to `V-1002`) | API returns HTTP 403 Forbidden with body `{"error": "Access denied. You do not have permission to view this resource."}`. The IDOR attempt is logged in the audit trail with the requesting user ID and target invoice ID. | P1 | Critical | Not Executed |
| TC-US019-003 | SC-US019-003 | IDOR attack: Vendor attempts to modify another vendor's invoice via API | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Invoice `INV-2026-0080` belongs to Vendor `V-1002` and is in `Draft` status. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send PUT request to `/api/v1/invoices/INV-2026-0080` with body `{"amount": 99999.99}`. 3. Observe HTTP response. 4. Verify invoice `INV-2026-0080` data is unchanged. | Token: valid Vendor JWT for `V-1001`, Endpoint: `PUT /api/v1/invoices/INV-2026-0080`, Body: `{"amount": 99999.99}` | API returns HTTP 403 Forbidden. Invoice `INV-2026-0080` retains its original amount. The IDOR modification attempt is logged with user ID, action, and target resource. | P1 | Critical | Not Executed |
| TC-US019-004 | SC-US019-004 | Vendor cannot view another vendor's reports via API | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Reports exist for Vendor `V-1002`. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send GET request to `/api/v1/reports?vendor_id=V-1002`. 3. Observe HTTP response. | Token: valid Vendor JWT for `V-1001`, Endpoint: `GET /api/v1/reports?vendor_id=V-1002` | API returns HTTP 403 Forbidden or returns an empty result set filtered to `V-1001` only. No data belonging to `V-1002` is returned. Attempt is logged. | P1 | Critical | Not Executed |
| TC-US019-005 | SC-US019-005 | IDOR attack: Vendor attempts to delete another vendor's invoice via API | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Invoice `INV-2026-0080` belongs to Vendor `V-1002`. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send DELETE request to `/api/v1/invoices/INV-2026-0080`. 3. Observe HTTP response. 4. Verify invoice `INV-2026-0080` still exists. | Token: valid Vendor JWT for `V-1001`, Endpoint: `DELETE /api/v1/invoices/INV-2026-0080` | API returns HTTP 403 Forbidden. Invoice `INV-2026-0080` is not deleted and remains accessible to `V-1002`. IDOR deletion attempt is logged. | P1 | Critical | Not Executed |
| TC-US019-006 | SC-US019-006 | Vendor data isolation at DB query level -- SQL injection via vendor_id parameter | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send GET request to `/api/v1/invoices?vendor_id=V-1001' OR '1'='1`. 3. Observe HTTP response. | Token: valid Vendor JWT for `V-1001`, Endpoint: `GET /api/v1/invoices?vendor_id=V-1001' OR '1'='1` | API returns HTTP 400 Bad Request or returns only invoices for `V-1001` (parameterized query prevents injection). No cross-vendor data is leaked. Suspicious request is logged. | P1 | Critical | Not Executed |
| TC-US019-007 | SC-US019-007 | AP Clerk can view invoices from all vendors | 1. AP Clerk `clerk01@portal.com` is logged in. 2. Invoices exist for Vendor `V-1001` and Vendor `V-1002`. | 1. Log in as `clerk01@portal.com`. 2. Navigate to All Invoices. 3. Verify invoices from multiple vendors are displayed. | Username: `clerk01@portal.com`, Role: `AP Clerk` | AP Clerk sees invoices from both `V-1001` and `V-1002` (and all other vendors). Filters and search work across all vendor data. | P1 | Critical | Not Executed |
| TC-US019-008 | SC-US019-008 | IDOR attack: Vendor enumerates invoice IDs sequentially | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Invoices `INV-2026-0078` through `INV-2026-0082` exist, only `INV-2026-0079` belongs to `V-1001`. | 1. Obtain JWT token for `vendor01@acme.com`. 2. Send GET requests sequentially: `/api/v1/invoices/INV-2026-0078`, `/api/v1/invoices/INV-2026-0079`, `/api/v1/invoices/INV-2026-0080`, `/api/v1/invoices/INV-2026-0081`, `/api/v1/invoices/INV-2026-0082`. 3. Observe responses. | Token: valid Vendor JWT for `V-1001`, Endpoints: sequential invoice IDs `INV-2026-0078` to `INV-2026-0082` | Only `INV-2026-0079` returns HTTP 200 with invoice data. All other IDs return HTTP 403 Forbidden. Each unauthorized access attempt is individually logged. No information leakage (e.g., response does not differentiate between "not found" and "not authorized" for non-owned invoices). | P1 | Critical | Not Executed |

---

## 3. US-REQ07-003: Audit Trail

### Test Cases

| ID | Linked Scenario | Title | Preconditions | Steps | Test Data | Expected Result | Priority | Severity | Status |
|---|---|---|---|---|---|---|---|---|---|
| TC-US020-001 | SC-US020-001 | Successful login is recorded in audit log | 1. System Admin `admin@portal.com` is logged in. 2. Vendor `vendor01@acme.com` exists and can log in. | 1. `vendor01@acme.com` logs in successfully from IP `192.168.1.50`. 2. System Admin navigates to Audit Logs. 3. Search/filter for user `vendor01@acme.com`. 4. Verify the login entry. | Username: `vendor01@acme.com`, IP: `192.168.1.50`, Action: `LOGIN_SUCCESS` | Audit log contains an entry with: User ID: `vendor01@acme.com`, Action: `LOGIN_SUCCESS`, Target: `auth/session`, Timestamp: current date/time (ISO 8601), IP Address: `192.168.1.50`. | P1 | Critical | Not Executed |
| TC-US020-002 | SC-US020-002 | Failed login attempt is recorded in audit log | 1. System Admin `admin@portal.com` is logged in. 2. User `vendor01@acme.com` exists. | 1. Attempt login as `vendor01@acme.com` with incorrect password `WrongPass!1`. 2. System Admin navigates to Audit Logs. 3. Search for user `vendor01@acme.com` with action `LOGIN_FAILED`. | Username: `vendor01@acme.com`, Password: `WrongPass!1`, IP: `192.168.1.55` | Audit log contains an entry with: User ID: `vendor01@acme.com`, Action: `LOGIN_FAILED`, Target: `auth/session`, Timestamp: current date/time, IP Address: `192.168.1.55`. | P1 | Critical | Not Executed |
| TC-US020-003 | SC-US020-003 | Unauthorized access attempt (403) is recorded in audit log | 1. Vendor `vendor01@acme.com` is authenticated. 2. System Admin `admin@portal.com` is logged in. | 1. `vendor01@acme.com` sends GET to `/api/v1/audit-logs` (unauthorized). 2. System Admin navigates to Audit Logs. 3. Filter for action `ACCESS_DENIED`. | Username: `vendor01@acme.com`, Endpoint: `GET /api/v1/audit-logs`, Expected Action: `ACCESS_DENIED` | Audit log entry exists with: User ID: `vendor01@acme.com`, Action: `ACCESS_DENIED`, Target: `/api/v1/audit-logs`, Timestamp: current date/time, IP Address of the requesting user. | P1 | Critical | Not Executed |
| TC-US020-004 | SC-US020-004 | Invoice approval is recorded in audit log with all required fields | 1. AP Clerk `clerk01@portal.com` is logged in. 2. Invoice `INV-2026-0050` is in `Pending` status. 3. System Admin can access audit logs. | 1. `clerk01@portal.com` approves invoice `INV-2026-0050`. 2. System Admin navigates to Audit Logs. 3. Filter for target `INV-2026-0050`. | Username: `clerk01@portal.com`, Invoice: `INV-2026-0050`, Action: `INVOICE_APPROVED` | Audit log entry contains: User ID: `clerk01@portal.com`, Action: `INVOICE_APPROVED`, Target: `INV-2026-0050`, Timestamp: current date/time (ISO 8601), IP Address: IP of the AP Clerk's session. | P1 | Critical | Not Executed |
| TC-US020-005 | SC-US020-005 | Audit logs are immutable -- cannot be deleted via API | 1. System Admin `admin@portal.com` is authenticated. 2. Audit log entries exist. | 1. Obtain JWT token for `admin@portal.com`. 2. Send DELETE request to `/api/v1/audit-logs/LOG-00001`. 3. Observe HTTP response. 4. Verify the log entry still exists. | Token: valid System Admin JWT, Endpoint: `DELETE /api/v1/audit-logs/LOG-00001` | API returns HTTP 403 Forbidden or HTTP 405 Method Not Allowed. The audit log entry `LOG-00001` is not deleted and remains intact. No DELETE endpoint exists for audit logs. | P1 | Critical | Not Executed |
| TC-US020-006 | SC-US020-006 | Audit logs are immutable -- cannot be modified via API | 1. System Admin `admin@portal.com` is authenticated. 2. Audit log entry `LOG-00001` exists. | 1. Obtain JWT token for `admin@portal.com`. 2. Send PUT request to `/api/v1/audit-logs/LOG-00001` with body `{"action": "LOGIN_SUCCESS"}`. 3. Observe HTTP response. 4. Verify log entry is unchanged. | Token: valid System Admin JWT, Endpoint: `PUT /api/v1/audit-logs/LOG-00001`, Body: `{"action": "LOGIN_SUCCESS"}` | API returns HTTP 403 Forbidden or HTTP 405 Method Not Allowed. The original audit log entry remains unchanged. Audit logs are strictly append-only. | P1 | Critical | Not Executed |
| TC-US020-007 | SC-US020-007 | Vendor cannot access audit logs via UI or API | 1. Vendor `vendor01@acme.com` is logged in. | 1. Log in as `vendor01@acme.com`. 2. Verify no Audit Logs menu item is visible. 3. Manually navigate to `/admin/audit-logs`. 4. Send GET request to `/api/v1/audit-logs` with Vendor JWT. | Username: `vendor01@acme.com`, URL: `/admin/audit-logs`, API: `GET /api/v1/audit-logs` | Audit Logs menu item is not visible in the navigation. Direct URL access redirects to 403 page or Dashboard. API call returns HTTP 403 Forbidden. All unauthorized access attempts are logged. | P1 | Critical | Not Executed |
| TC-US020-008 | SC-US020-008 | System Admin can export audit logs | 1. System Admin `admin@portal.com` is logged in. 2. Audit log entries exist for the date range 2026-04-01 to 2026-04-11. | 1. Log in as `admin@portal.com`. 2. Navigate to Audit Logs. 3. Set date filter from `2026-04-01` to `2026-04-11`. 4. Click Export (CSV). 5. Open the downloaded file. | Username: `admin@portal.com`, Date Range: `2026-04-01` to `2026-04-11`, Format: CSV | A CSV file is downloaded containing audit log entries within the specified date range. Each row contains: User ID, Action, Target, Timestamp, IP Address. File is non-empty and data matches the UI display. | P2 | Major | Not Executed |
| TC-US020-009 | SC-US020-009 | AP Clerk cannot export audit logs | 1. AP Clerk `clerk01@portal.com` is authenticated. | 1. Obtain JWT token for `clerk01@portal.com`. 2. Send GET request to `/api/v1/audit-logs/export?from=2026-04-01&to=2026-04-11`. 3. Observe HTTP response. | Token: valid AP Clerk JWT, Endpoint: `GET /api/v1/audit-logs/export?from=2026-04-01&to=2026-04-11` | API returns HTTP 403 Forbidden. No file is generated or returned. Unauthorized export attempt is logged in the audit trail. | P2 | Major | Not Executed |
| TC-US020-010 | SC-US020-010 | Audit log captures IDOR attempt with full context | 1. Vendor `vendor01@acme.com` (Vendor ID: `V-1001`) is authenticated. 2. Invoice `INV-2026-0080` belongs to Vendor `V-1002`. 3. System Admin can view audit logs. | 1. `vendor01@acme.com` sends GET to `/api/v1/invoices/INV-2026-0080`. 2. System Admin views audit logs. 3. Filter for action `IDOR_ATTEMPT` or `ACCESS_DENIED`. | Username: `vendor01@acme.com`, Target Invoice: `INV-2026-0080`, Owner: `V-1002` | Audit log contains an entry with: User ID: `vendor01@acme.com`, Action: `ACCESS_DENIED` (or `IDOR_ATTEMPT`), Target: `INV-2026-0080`, Timestamp: current date/time, IP Address of the requester. The log clearly indicates a cross-vendor access attempt. | P1 | Critical | Not Executed |

---

## Test Summary

| User Story | Total Test Cases | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|
| US-REQ07-001: Role-Based Access Control | 10 | 8 | 2 | 0 | 0 |
| US-REQ07-002: Vendor Data Isolation | 8 | 8 | 0 | 0 | 0 |
| US-REQ07-003: Audit Trail | 10 | 8 | 2 | 0 | 0 |
| **Total** | **28** | **24** | **4** | **0** | **0** |

---

## Notes and Assumptions

1. **Roles:** Four roles are defined -- Vendor, AP Clerk, AP Manager, System Admin. AP Manager permissions are assumed equivalent to AP Clerk pending confirmation.
2. **Enforcement:** RBAC is enforced at both UI level (menu items hidden) and API level (requests return 403).
3. **Unauthorized Response:** All unauthorized access attempts return HTTP 403 Forbidden and are logged in the audit trail.
4. **Vendor Isolation:** Vendor data isolation is enforced at both the API layer and the database query layer. IDOR attacks are blocked and logged.
5. **Audit Log Fields:** Every audit log entry contains: User ID, Action, Target Resource, Timestamp (ISO 8601), IP Address.
6. **Immutability:** Audit logs are append-only. No update or delete operations are permitted, even by System Admin.
7. **Audit Log Access:** Only System Admin can view and export audit logs.
8. **IDOR Response:** To prevent information leakage, responses for non-owned resources should not differentiate between "resource not found" and "access denied" from the Vendor's perspective.
9. **JWT Security:** Tampered tokens must be rejected with HTTP 401. Role escalation via token manipulation must be prevented through signature verification.
