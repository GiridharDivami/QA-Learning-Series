# Phase 3: Test Scenarios

## Purpose

Test Scenarios define **what to test** at a high level. Each scenario maps to a user story and describes a user situation or feature area to be validated. Detailed **how to test** steps are in the [Test_Cases/](Test_Cases/) folder.

> **Naming Convention:** `TS-USXXX-XX` — links to user story ID
> Example: `TS-US001-01` is the 1st test scenario for `US-REQ01-001`

---

## REQ-01: Vendor Registration & Login

### US-REQ01-001 — Vendor Self-Registration

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US001-01 | Verify vendor can register with valid details and receive confirmation email | Positive | P1 |
| TS-US001-02 | Verify registration fails with duplicate email | Negative | P1 |
| TS-US001-03 | Verify registration fails when required fields are empty | Negative | P1 |
| TS-US001-04 | Verify email verification link activates the account | Positive | P1 |
| TS-US001-05 | Verify expired verification link shows error and offers resend | Negative | P2 |

### US-REQ01-002 — Vendor Login

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US002-01 | Verify vendor can log in with valid credentials | Positive | P1 |
| TS-US002-02 | Verify login fails with invalid credentials | Negative | P1 |
| TS-US002-03 | Verify account locks after 5 consecutive failed login attempts | Negative | P1 |
| TS-US002-04 | Verify session expires after 30 minutes of inactivity | Boundary | P2 |
| TS-US002-05 | Verify concurrent session is invalidated on new login | Negative | P2 |

### US-REQ01-003 — Password Recovery

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US003-01 | Verify password reset email is sent for registered email | Positive | P2 |
| TS-US003-02 | Verify password can be changed via reset link | Positive | P2 |
| TS-US003-03 | Verify expired reset link shows error | Negative | P2 |
| TS-US003-04 | Verify same response for registered and unregistered email (no enumeration) | Security | P2 |
| TS-US003-05 | Verify new password must meet complexity requirements | Negative | P2 |

---

## REQ-02: Invoice Submission Against Purchase Orders

### US-REQ02-001 — Submit Invoice Against a PO

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US004-01 | Verify vendor can submit invoice with valid data against an active PO | Positive | P1 |
| TS-US004-02 | Verify submission fails when invoice amount exceeds remaining PO balance | Negative | P1 |
| TS-US004-03 | Verify submission fails against cancelled/expired PO | Negative | P1 |
| TS-US004-04 | Verify duplicate invoice number is rejected | Negative | P1 |
| TS-US004-05 | Verify submission fails when required fields are missing | Negative | P1 |
| TS-US004-06 | Verify vendor can only see POs assigned to them | Security | P1 |
| TS-US004-07 | Verify invoice status becomes "Submitted" after successful submission | Positive | P1 |

### US-REQ02-002 — Upload Invoice Attachment

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US005-01 | Verify successful upload of PDF/PNG/JPG file under 10 MB | Positive | P1 |
| TS-US005-02 | Verify upload rejects unsupported file formats (.exe, .zip, .js) | Negative | P1 |
| TS-US005-03 | Verify upload rejects files exceeding 10 MB | Boundary | P1 |
| TS-US005-04 | Verify invoice can be submitted without attachment (optional) | Positive | P2 |
| TS-US005-05 | Verify upload recovery after network interruption | Error | P3 |

### US-REQ02-003 — Save Invoice as Draft

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US006-01 | Verify vendor can save incomplete invoice as draft | Positive | P3 |
| TS-US006-02 | Verify draft data is pre-populated when reopened | Positive | P3 |
| TS-US006-03 | Verify submitting a draft applies all required field validations | Positive | P3 |
| TS-US006-04 | Verify vendor can delete a draft with confirmation | Positive | P3 |

### US-REQ02-004 — View Invoice History

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US007-01 | Verify vendor sees list of all their invoices with correct columns | Positive | P2 |
| TS-US007-02 | Verify clicking an invoice shows full detail with status history | Positive | P2 |
| TS-US007-03 | Verify search/filter by status, date range, and PO number works | Positive | P2 |
| TS-US007-04 | Verify vendor cannot see other vendor's invoices | Security | P1 |

---

## REQ-03: AP Team — View, Approve, or Reject Invoices

### US-REQ03-001 — View Pending Invoices

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US008-01 | Verify AP user sees all "Submitted" invoices in the queue sorted by date | Positive | P1 |
| TS-US008-02 | Verify AP user can view full invoice details from the queue | Positive | P1 |
| TS-US008-03 | Verify AP user can filter invoices by vendor, date range, amount | Positive | P2 |
| TS-US008-04 | Verify AP user sees invoices from all vendors (not limited) | Positive | P1 |

### US-REQ03-002 — Approve an Invoice

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US009-01 | Verify AP user can approve a "Submitted" invoice | Positive | P1 |
| TS-US009-02 | Verify approval records user ID, timestamp in audit trail | Positive | P1 |
| TS-US009-03 | Verify approval triggers email notification (REQ-05) | Integration | P1 |
| TS-US009-04 | Verify approval triggers payment forwarding (REQ-04) | Integration | P1 |
| TS-US009-05 | Verify approving an already-processed invoice shows error | Negative | P1 |
| TS-US009-06 | Verify two AP users cannot approve the same invoice simultaneously | Concurrency | P2 |

### US-REQ03-003 — Reject an Invoice

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US010-01 | Verify AP user can reject a "Submitted" invoice with a reason | Positive | P1 |
| TS-US010-02 | Verify rejection fails without providing a reason | Negative | P1 |
| TS-US010-03 | Verify rejection records user ID, timestamp, reason in audit trail | Positive | P1 |
| TS-US010-04 | Verify rejection triggers email notification with reason to vendor | Integration | P1 |
| TS-US010-05 | Verify rejected invoice shows rejection reason to vendor | Positive | P1 |

### US-REQ03-004 — Resubmit a Rejected Invoice

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US011-01 | Verify vendor can resubmit a corrected invoice after rejection | Positive | P2 |
| TS-US011-02 | Verify resubmitted invoice enters AP queue with "Submitted" status | Positive | P2 |
| TS-US011-03 | Verify resubmitted invoice links to original for audit trail | Positive | P2 |
| TS-US011-04 | Verify AP user can see original rejection reason on resubmission | Positive | P2 |

---

## REQ-04: Payment Forwarding for Approved Invoices

### US-REQ04-001 — Automatic Payment Forwarding

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US012-01 | Verify approved invoice is forwarded to payment gateway within 5 minutes | Positive | P1 |
| TS-US012-02 | Verify successful payment response updates status to "Payment Initiated" | Positive | P1 |
| TS-US012-03 | Verify failed payment response updates status to "Payment Failed" and notifies AP | Negative | P1 |
| TS-US012-04 | Verify system retries 3 times on gateway timeout with exponential backoff | Error | P1 |
| TS-US012-05 | Verify payment completion updates status to "Paid" | Positive | P1 |
| TS-US012-06 | Verify duplicate payment is not sent for the same invoice | Negative | P1 |

### US-REQ04-002 — Vendor Views Payment Status

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US013-01 | Verify vendor sees payment status on approved invoice detail | Positive | P2 |
| TS-US013-02 | Verify "Paid" status shows payment date and transaction reference | Positive | P2 |
| TS-US013-03 | Verify "Payment Failed" shows appropriate message to vendor | Positive | P2 |

---

## REQ-05: Email Notifications on Status Changes

### US-REQ05-001 — Vendor Receives Status Notifications

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US014-01 | Verify vendor receives email when invoice moves to "Under Review" | Positive | P2 |
| TS-US014-02 | Verify vendor receives email when invoice is "Approved" | Positive | P2 |
| TS-US014-03 | Verify vendor receives email with rejection reason when "Rejected" | Positive | P2 |
| TS-US014-04 | Verify vendor receives email when invoice is "Paid" | Positive | P2 |
| TS-US014-05 | Verify email deep link redirects to correct invoice detail page | Positive | P2 |

### US-REQ05-002 — AP Team Receives Notifications

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US015-01 | Verify AP team receives email when a new invoice is submitted | Positive | P2 |
| TS-US015-02 | Verify AP team receives email when payment processing fails | Positive | P2 |
| TS-US015-03 | Verify AP team receives email when a rejected invoice is resubmitted | Positive | P2 |

---

## REQ-06: Monthly Invoice Activity Reports

### US-REQ06-001 — AP Team Generates Monthly Report

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US016-01 | Verify AP user can generate report for a selected month | Positive | P2 |
| TS-US016-02 | Verify report contains correct metrics (submitted, approved, rejected, paid, amounts) | Positive | P2 |
| TS-US016-03 | Verify report can be downloaded in PDF and CSV formats | Positive | P2 |
| TS-US016-04 | Verify report for a month with no activity shows zero values (not error) | Boundary | P2 |
| TS-US016-05 | Verify custom date range report generation works | Positive | P3 |

### US-REQ06-002 — Vendor Views Own Activity Report

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US017-01 | Verify vendor can generate their own monthly report | Positive | P3 |
| TS-US017-02 | Verify vendor report contains only their data (data isolation) | Security | P1 |
| TS-US017-03 | Verify vendor report can be downloaded in PDF/CSV | Positive | P3 |

---

## REQ-07: Authorization — Authorized Users Only

### US-REQ07-001 — Role-Based Access Control

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US018-01 | Verify each role sees only permitted menus and pages after login | Positive | P1 |
| TS-US018-02 | Verify vendor cannot access AP approval page via direct URL | Security | P1 |
| TS-US018-03 | Verify AP Clerk cannot access System Admin settings | Security | P1 |
| TS-US018-04 | Verify System Admin can manage users — view, assign roles, activate/deactivate | Positive | P1 |
| TS-US018-05 | Verify role change takes effect on next session/refresh | Positive | P2 |

### US-REQ07-002 — Vendor Data Isolation

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US019-01 | Verify vendor API call with another vendor's invoice ID returns 403 | Security | P1 |
| TS-US019-02 | Verify vendor invoice list contains zero records from other vendors | Security | P1 |
| TS-US019-03 | Verify vendor report contains zero data from other vendors | Security | P1 |
| TS-US019-04 | Verify IDOR attack via manipulated API parameters is blocked and logged | Security | P1 |

### US-REQ07-003 — Audit Trail

| Scenario ID | Scenario Description | Type | Priority |
|-------------|---------------------|------|----------|
| TS-US020-01 | Verify critical actions create audit log entries with correct fields | Positive | P2 |
| TS-US020-02 | Verify System Admin can search and filter audit logs | Positive | P2 |
| TS-US020-03 | Verify audit logs are immutable (cannot be modified or deleted) | Security | P2 |
| TS-US020-04 | Verify audit log can be exported to CSV | Positive | P3 |

---

## Scenario Summary

| Requirement | Stories | Scenarios | P1 | P2 | P3 |
|-------------|---------|-----------|----|----|-----|
| REQ-01: Registration & Login | 3 | 15 | 6 | 9 | 0 |
| REQ-02: Invoice Submission | 4 | 20 | 10 | 5 | 5 |
| REQ-03: Approval Workflow | 4 | 19 | 12 | 7 | 0 |
| REQ-04: Payment Forwarding | 2 | 9 | 6 | 3 | 0 |
| REQ-05: Notifications | 2 | 8 | 0 | 8 | 0 |
| REQ-06: Reports | 2 | 8 | 1 | 5 | 2 |
| REQ-07: Authorization | 3 | 13 | 8 | 4 | 1 |
| **Total** | **20** | **92** | **43** | **41** | **8** |
