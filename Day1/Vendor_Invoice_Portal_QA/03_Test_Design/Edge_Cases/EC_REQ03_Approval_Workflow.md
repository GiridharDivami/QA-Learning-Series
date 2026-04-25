# Edge Cases - REQ-03: Approval Workflow

**Module:** Approval Workflow
**Requirement:** REQ-03
**Linked User Stories:** US-REQ03-001, US-REQ03-002, US-REQ03-003, US-REQ03-004
**Author:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## 1. Concurrency and Race Conditions

### EC-US008-001 - Simultaneous Approval by Two AP Users

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US008-001 |
| **Linked Story** | US-REQ03-001 |
| **Title** | Two AP users approve the same invoice at the exact same moment |
| **Description** | Two AP clerks (User A and User B) both have invoice INV-2026-00451 open in their approval queues. Both click "Approve" within milliseconds of each other, creating a race condition on the approval state transition. |
| **Preconditions** | 1. Invoice INV-2026-00451 exists with status "Pending Approval". 2. User A (ap.clerk1@company.com) and User B (ap.clerk2@company.com) both have the invoice loaded in their browsers. 3. Both users have AP Approver role permissions. |
| **Steps** | 1. User A clicks "Approve" on INV-2026-00451 at timestamp T. 2. User B clicks "Approve" on INV-2026-00451 at timestamp T+50ms. 3. Both requests reach the server concurrently. |
| **Expected Behavior** | Exactly one approval succeeds and is recorded in the audit trail. The second request returns an error indicating the invoice has already been approved. The invoice status changes to "Approved" exactly once. No duplicate payment records are created. The user whose request failed sees a notification such as "This invoice has already been approved by another user." |
| **Priority** | Critical |
| **Severity** | Critical |

### EC-US008-002 - AP Approves Invoice That Vendor Just Withdrew

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US008-002 |
| **Linked Story** | US-REQ03-001 |
| **Title** | AP user approves an invoice that the vendor withdrew moments before |
| **Description** | Vendor withdraws invoice INV-2026-00782 while the AP approver already has the approval form open and has not refreshed. The AP user submits the approval after the withdrawal has been processed. |
| **Preconditions** | 1. Invoice INV-2026-00782 is in "Pending Approval" status. 2. AP user has the invoice detail/approval page open. 3. Vendor user has access to withdraw the invoice. |
| **Steps** | 1. AP user opens invoice INV-2026-00782 for review. 2. Vendor navigates to the invoice and clicks "Withdraw Invoice." 3. System processes withdrawal; status changes to "Withdrawn." 4. AP user (still on the stale page) clicks "Approve." |
| **Expected Behavior** | The approval request is rejected by the server with an optimistic concurrency check. The AP user receives an error message: "Action failed: Invoice INV-2026-00782 has been withdrawn by the vendor and can no longer be approved." The invoice remains in "Withdrawn" status. The audit log records the failed approval attempt with reason "state conflict." |
| **Priority** | Critical |
| **Severity** | Critical |

### EC-US011-001 - Vendor Resubmits Invoice While AP Is Mid-Review

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US011-001 |
| **Linked Story** | US-REQ03-004 |
| **Title** | Vendor resubmits a corrected invoice while AP user is actively reviewing the same invoice |
| **Description** | Invoice INV-2026-01100 was previously rejected. The vendor clicks "Resubmit" with updated line items while an AP user has the old version open in their review screen. The AP user then attempts to take action on the now-stale version. |
| **Preconditions** | 1. Invoice INV-2026-01100 was rejected and is in "Rejected" status. 2. Vendor has corrected the invoice and is about to resubmit. 3. AP user has navigated to the invoice detail page (showing the rejected version). |
| **Steps** | 1. AP user opens invoice INV-2026-01100 detail page (version 1). 2. Vendor clicks "Resubmit" with corrected amount (changed from $12,500.00 to $11,750.00). 3. System creates version 2 and sets status to "Pending Approval." 4. AP user (still viewing version 1) clicks "Approve." |
| **Expected Behavior** | The system detects a version mismatch via optimistic locking (e.g., ETag or version number). The AP user receives an error: "This invoice has been updated since you last loaded it. Please refresh to see the latest version." The approval is not applied to either version. After refresh, the AP user sees version 2 with the corrected amount of $11,750.00. |
| **Priority** | High |
| **Severity** | Critical |

---

## 2. State Conflicts

### EC-US008-003 - Approve Invoice Then Linked PO Gets Cancelled

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US008-003 |
| **Linked Story** | US-REQ03-001 |
| **Title** | Linked purchase order is cancelled after invoice approval but before payment processing |
| **Description** | Invoice INV-2026-00910 references PO-2026-00340. The invoice is approved by AP. Immediately after approval, the procurement team cancels PO-2026-00340 in the ERP system. The system must handle the orphaned approved invoice. |
| **Preconditions** | 1. Invoice INV-2026-00910 is linked to PO-2026-00340 (amount: $45,000.00, Vendor: Acme Industrial Supplies). 2. PO-2026-00340 is in "Active" status. 3. Invoice is in "Pending Approval" status. 4. ERP integration is active and syncing PO statuses. |
| **Steps** | 1. AP user approves invoice INV-2026-00910 at 10:05:00 AM. 2. Invoice status changes to "Approved." 3. Procurement cancels PO-2026-00340 in the ERP at 10:05:30 AM. 4. ERP sync runs and updates PO status to "Cancelled" in the portal. 5. System attempts to proceed with payment workflow for the approved invoice. |
| **Expected Behavior** | The system flags the invoice with a "PO Cancelled" alert and automatically moves it to a "Requires Review" or "On Hold" status. An automated notification is sent to the AP manager and the original approver. The payment workflow is halted. The audit trail records: "Invoice hold triggered: linked PO-2026-00340 cancelled post-approval." The invoice cannot proceed to payment until a senior AP manager explicitly overrides or rejects it. |
| **Priority** | High |
| **Severity** | Major |

### EC-US011-002 - Resubmitted Invoice After Original Approver Is Deactivated

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US011-002 |
| **Linked Story** | US-REQ03-004 |
| **Title** | Invoice is resubmitted but the original assigned approver has been deactivated |
| **Description** | Invoice INV-2026-01250 was rejected by AP user john.smith@company.com. The vendor corrects and resubmits. Between rejection and resubmission, john.smith@company.com's account was deactivated (employee termination). The workflow must reassign the invoice. |
| **Preconditions** | 1. Invoice INV-2026-01250 was rejected by john.smith@company.com on 2026-04-05. 2. john.smith@company.com's account is deactivated on 2026-04-08. 3. Vendor resubmits the corrected invoice on 2026-04-10. 4. The AP department has at least one other active approver. |
| **Steps** | 1. Vendor clicks "Resubmit" on INV-2026-01250 with corrections. 2. System attempts to route the invoice to the original approver (john.smith@company.com). 3. System detects that john.smith@company.com is deactivated. |
| **Expected Behavior** | The system does not fail silently or leave the invoice unassigned. The invoice is automatically reassigned to the next available AP approver based on the configured routing rules (e.g., round-robin, department-based, or manager fallback). An audit entry records: "Original approver john.smith@company.com inactive; reassigned to jane.doe@company.com." The vendor sees status "Pending Approval" without exposure to internal routing details. If no active approver exists, the system escalates to the AP Manager role and generates a system alert. |
| **Priority** | High |
| **Severity** | Major |

---

## 3. Security and Authorization

### EC-US008-004 - AP User Approves Their Own Submitted Invoice

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US008-004 |
| **Linked Story** | US-REQ03-001 |
| **Title** | AP user attempts to approve an invoice they personally submitted (conflict of interest / segregation of duties violation) |
| **Description** | User sarah.jones@company.com has both "Invoice Submitter" and "AP Approver" roles. She submits invoice INV-2026-00666 on behalf of a vendor and then attempts to approve the same invoice from her approval queue. This violates segregation of duties controls. |
| **Preconditions** | 1. sarah.jones@company.com holds dual roles: Invoice Submitter and AP Approver. 2. Invoice INV-2026-00666 (amount: $8,200.00, Vendor: Delta Office Solutions) was submitted by sarah.jones@company.com. 3. Invoice is in "Pending Approval" status. |
| **Steps** | 1. sarah.jones@company.com navigates to the approval queue. 2. She locates invoice INV-2026-00666. 3. She clicks "Approve." |
| **Expected Behavior** | The system blocks the approval with error: "Segregation of duties violation: You cannot approve an invoice that you submitted." The invoice remains in "Pending Approval" status. The "Approve" and "Reject" buttons are either hidden or disabled for this user on this specific invoice. The audit log records the blocked attempt with reason "SOD_VIOLATION." A notification is optionally sent to the AP Manager for awareness. The invoice must be approved by a different AP approver. |
| **Priority** | Critical |
| **Severity** | Critical |

### EC-US009-001 - Reject With Empty Reason Bypassing UI Validation via Direct API Call

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US009-001 |
| **Linked Story** | US-REQ03-002 |
| **Title** | API call to reject invoice with empty or null rejection reason, bypassing front-end validation |
| **Description** | A user (or automated script) sends a direct POST request to the rejection API endpoint with an empty string or null value for the "reason" field, bypassing the UI's mandatory field validation. |
| **Preconditions** | 1. Invoice INV-2026-00520 is in "Pending Approval" status. 2. The tester has a valid API authentication token for an AP Approver account. 3. API endpoint: POST /api/v1/invoices/INV-2026-00520/reject. |
| **Steps** | 1. Send API request: `POST /api/v1/invoices/INV-2026-00520/reject` with body `{"reason": ""}`. 2. Send API request with body `{"reason": null}`. 3. Send API request with body `{}` (reason field omitted entirely). 4. Send API request with body `{"reason": "   "}` (whitespace only). |
| **Expected Behavior** | All four requests are rejected by the server with HTTP 400 (Bad Request). Response body includes: `{"error": "VALIDATION_ERROR", "message": "Rejection reason is required and must contain at least 1 non-whitespace character."}` The invoice remains in "Pending Approval" status. No audit trail entries are created for failed rejection attempts with invalid data. Server-side validation mirrors UI validation and cannot be bypassed. |
| **Priority** | Critical |
| **Severity** | Critical |

### EC-US009-002 - Unauthorized User Attempts to Reject Invoice via API

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US009-002 |
| **Linked Story** | US-REQ03-002 |
| **Title** | Vendor-role user attempts to reject an invoice by calling the rejection API directly |
| **Description** | A user with only the "Vendor" role crafts a direct API request to the reject endpoint. This tests that authorization is enforced server-side, not just through UI element visibility. |
| **Preconditions** | 1. Invoice INV-2026-00520 is in "Pending Approval" status. 2. The tester has a valid API token for vendor.user@acme.com (Vendor role only). 3. API endpoint: POST /api/v1/invoices/INV-2026-00520/reject. |
| **Steps** | 1. Using the vendor's auth token, send: `POST /api/v1/invoices/INV-2026-00520/reject` with body `{"reason": "Testing unauthorized access"}`. |
| **Expected Behavior** | The server returns HTTP 403 (Forbidden) with body: `{"error": "AUTHORIZATION_ERROR", "message": "You do not have permission to perform this action."}` The invoice status remains unchanged. A security audit log entry is created: "Unauthorized rejection attempt by vendor.user@acme.com on INV-2026-00520." |
| **Priority** | Critical |
| **Severity** | Critical |

---

## 4. Boundary and Input Limits

### EC-US009-003 - Reject With Maximum Length Reason Text (5000 Characters)

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US009-003 |
| **Linked Story** | US-REQ03-002 |
| **Title** | Rejection reason at exact maximum boundary of 5000 characters |
| **Description** | AP user rejects an invoice with a rejection reason that is exactly 5000 characters long, testing the upper boundary of the reason text field. Also tests with 5001 characters to verify the boundary is enforced. |
| **Preconditions** | 1. Invoice INV-2026-00888 is in "Pending Approval" status. 2. AP user has Approver role. 3. Test data: String A = 5000-character rejection reason (e.g., "Invoice rejected due to discrepancy in line item pricing..." repeated/padded to exactly 5000 chars). String B = String A + "X" (5001 characters). |
| **Steps** | 1. AP user opens INV-2026-00888 and clicks "Reject." 2. Paste String A (5000 chars) into the reason field. 3. Click "Submit Rejection." 4. Verify rejection is saved successfully. 5. Repeat with a new invoice INV-2026-00889 using String B (5001 chars). 6. Click "Submit Rejection." |
| **Expected Behavior** | **String A (5000 chars):** Rejection succeeds. The full 5000-character reason is stored and retrievable. The vendor notification email contains the complete reason without truncation. The reason displays correctly in the UI with scrolling or expansion. **String B (5001 chars):** The UI prevents submission (character counter shows 5001/5000, submit button disabled). If submitted via API, the server returns HTTP 400: `{"error": "VALIDATION_ERROR", "message": "Rejection reason must not exceed 5000 characters."}` |
| **Priority** | Medium |
| **Severity** | Minor |

### EC-US009-004 - Reject Reason With Special Characters and Script Injection

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US009-004 |
| **Linked Story** | US-REQ03-002 |
| **Title** | Rejection reason containing HTML tags, script injection, and Unicode special characters |
| **Description** | AP user enters a rejection reason containing potentially malicious content including `<script>alert('XSS')</script>`, SQL injection fragments, and multi-byte Unicode characters to verify input sanitization. |
| **Preconditions** | 1. Invoice INV-2026-00920 is in "Pending Approval" status. 2. Test data for reason field: `Line items don't match PO <script>alert('XSS')</script> -- Amount: $1,200 vs $1,500. Unicode test: ... SELECT * FROM users; --` |
| **Steps** | 1. AP user opens INV-2026-00920 and clicks "Reject." 2. Enter the test data string as the rejection reason. 3. Click "Submit Rejection." 4. View the rejection reason in the invoice detail page. 5. View the rejection reason in the vendor's notification email. |
| **Expected Behavior** | The rejection is processed successfully. The script tags and SQL fragments are stored as plain text (not executed). When displayed in the UI, HTML entities are escaped (e.g., `&lt;script&gt;`). No JavaScript executes when the reason is rendered. The Unicode characters display correctly. The email notification renders the reason as plain text without executing any embedded code. |
| **Priority** | Critical |
| **Severity** | Critical |

---

## 5. Performance and Scale

### EC-US010-001 - Approval Queue With 1000+ Invoices

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US010-001 |
| **Linked Story** | US-REQ03-003 |
| **Title** | AP user loads approval queue containing 1000+ pending invoices |
| **Description** | An AP approver's queue has accumulated 1,250 invoices in "Pending Approval" status due to a backlog. The system must handle rendering, pagination, filtering, and sorting without degraded performance. |
| **Preconditions** | 1. AP user ap.manager@company.com has 1,250 invoices assigned in "Pending Approval" status. 2. Invoices span 45 different vendors. 3. Invoice amounts range from $50.00 to $500,000.00. 4. Submission dates range from 2026-01-01 to 2026-04-10. 5. Performance baseline: page load under 3 seconds on standard network. |
| **Steps** | 1. AP user logs in and navigates to the Approval Queue page. 2. Measure initial page load time. 3. Apply filter: Vendor = "Acme Industrial Supplies" (expected: ~80 invoices). 4. Measure filter response time. 5. Sort by amount descending. 6. Measure sort response time. 7. Navigate to page 5 of paginated results (assuming 25 per page). 8. Select an invoice and approve it. 9. Verify the queue count updates to 1,249. |
| **Expected Behavior** | Initial page load completes in under 3 seconds with server-side pagination (first 25 results displayed). Total count "1,250 invoices" is shown. Filtering completes in under 2 seconds. Sorting completes in under 2 seconds. Pagination navigation is under 1 second per page. Approving a single invoice completes in under 2 seconds and the count decrements correctly. The browser does not freeze or consume excessive memory (under 500 MB). Scrolling remains smooth. |
| **Priority** | High |
| **Severity** | Major |

### EC-US010-002 - Bulk Approval of 50 Invoices Simultaneously

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US010-002 |
| **Linked Story** | US-REQ03-003 |
| **Title** | AP user selects and approves 50 invoices in a single bulk action |
| **Description** | Using the bulk approval feature, an AP user selects 50 invoices and submits them all for approval in one action. The system must process all 50 atomically or with clear partial-success reporting. |
| **Preconditions** | 1. AP user has at least 50 invoices in "Pending Approval" status. 2. Invoices INV-2026-02001 through INV-2026-02050 are all valid and approvable. 3. One invoice (INV-2026-02025) has a linked PO that was cancelled 5 minutes ago (to test partial failure). |
| **Steps** | 1. AP user selects all 50 invoices using the "Select All" checkbox. 2. Clicks "Bulk Approve." 3. Confirms the bulk action in the confirmation dialog. 4. Waits for processing to complete. |
| **Expected Behavior** | 49 invoices are approved successfully. INV-2026-02025 fails due to the cancelled PO and is flagged with an error. The UI displays a summary: "49 of 50 invoices approved. 1 invoice failed - see details." The failed invoice is listed with the specific reason. All 49 successful approvals have individual audit trail entries. A single bulk action audit entry is also created referencing all 50 invoice IDs. Processing completes in under 15 seconds. |
| **Priority** | High |
| **Severity** | Major |

---

## 6. Workflow Integrity

### EC-US011-003 - Resubmission Count Exceeds System Limit

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US011-003 |
| **Linked Story** | US-REQ03-004 |
| **Title** | Vendor resubmits an invoice that has already been rejected and resubmitted the maximum allowed number of times |
| **Description** | The system allows a maximum of 3 resubmissions per invoice. Vendor attempts a 4th resubmission on invoice INV-2026-01400, which has already been rejected 3 times and resubmitted 3 times (current version: v4, status: "Rejected"). |
| **Preconditions** | 1. Invoice INV-2026-01400 has the following history: v1 submitted and rejected, v2 resubmitted and rejected, v3 resubmitted and rejected, v4 resubmitted and rejected. 2. System configuration: max_resubmissions = 3. 3. Invoice is in "Rejected" status (final). |
| **Steps** | 1. Vendor navigates to invoice INV-2026-01400. 2. Vendor looks for the "Resubmit" button. 3. If the button is visible, vendor clicks "Resubmit." 4. Alternatively, vendor sends API request: `POST /api/v1/invoices/INV-2026-01400/resubmit`. |
| **Expected Behavior** | The "Resubmit" button is either hidden or disabled with a tooltip: "Maximum resubmission limit (3) reached. Please create a new invoice." If attempted via API, the server returns HTTP 422: `{"error": "RESUBMISSION_LIMIT_EXCEEDED", "message": "Invoice INV-2026-01400 has reached the maximum of 3 resubmissions. Please create a new invoice."}` The invoice status remains "Rejected (Final)." The vendor can still create a brand-new invoice referencing the same PO. |
| **Priority** | Medium |
| **Severity** | Minor |

### EC-US008-005 - Invoice Approval During Scheduled System Maintenance Window

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US008-005 |
| **Linked Story** | US-REQ03-001 |
| **Title** | AP user submits approval during a database maintenance window causing a transient connection failure |
| **Description** | The AP user clicks "Approve" on an invoice at the exact moment a scheduled database failover occurs (maintenance window: 2:00 AM - 2:15 AM). The approval request encounters a transient database connection error mid-transaction. |
| **Preconditions** | 1. Invoice INV-2026-01500 is in "Pending Approval" status. 2. A scheduled database maintenance/failover is occurring. 3. The application is configured with retry logic for transient failures. |
| **Steps** | 1. AP user clicks "Approve" on INV-2026-01500 at 2:02 AM during maintenance. 2. The API request reaches the server. 3. The server attempts to write to the database but encounters a connection timeout. |
| **Expected Behavior** | The system retries the transaction up to 3 times with exponential backoff (1s, 2s, 4s). If all retries fail, the user sees: "Your approval could not be processed due to a temporary system issue. Please try again in a few minutes." The invoice remains in "Pending Approval" status (no partial state change). No phantom approval record exists in the database. Once the maintenance window ends, the user can successfully approve. The system logs the transient failure with correlation ID for troubleshooting. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Summary

| Edge Case ID | Category | Priority | Severity |
|---|---|---|---|
| EC-US008-001 | Race Condition | Critical | Critical |
| EC-US008-002 | State Conflict | Critical | Critical |
| EC-US008-003 | State Conflict | High | Major |
| EC-US008-004 | Security (SOD) | Critical | Critical |
| EC-US008-005 | Transient Failure | Medium | Major |
| EC-US009-001 | Security (API Bypass) | Critical | Critical |
| EC-US009-002 | Security (AuthZ) | Critical | Critical |
| EC-US009-003 | Boundary | Medium | Minor |
| EC-US009-004 | Security (XSS/SQLi) | Critical | Critical |
| EC-US010-001 | Performance | High | Major |
| EC-US010-002 | Performance (Bulk) | High | Major |
| EC-US011-001 | Race Condition | High | Critical |
| EC-US011-002 | State Conflict | High | Major |
| EC-US011-003 | Boundary (Limit) | Medium | Minor |
