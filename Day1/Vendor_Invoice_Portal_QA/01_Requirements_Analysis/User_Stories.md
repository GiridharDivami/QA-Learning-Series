# User Stories — Vendor Invoice Management Portal

> This document is the **source of truth** for all downstream QA artifacts.
> Every test scenario, test case, edge case, and bug report traces back to a user story ID defined here.

---

## How to Read This Document

Each user story follows this format:

| Field | Description |
|-------|-------------|
| **Story ID** | Unique identifier: `US-REQXX-XXX` |
| **Requirement** | Parent requirement ID |
| **User Story** | As a [role], I want to [action], so that [goal] |
| **Acceptance Criteria** | Given/When/Then (testable conditions) |
| **Priority** | P1 (release blocker) to P4 (nice-to-have) |
| **Assumptions** | What we assume until client confirms |
| **Open Questions** | Unresolved items needing client input |

---

## REQ-01: Vendor Registration & Login

---

### US-REQ01-001 — Vendor Self-Registration

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ01-001` |
| **Requirement** | `REQ-01` |
| **Priority** | `P1` |

**User Story:**
As a **new vendor**, I want to **register an account on the portal**, so that **I can access the system and submit invoices**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the registration page, **When** I provide valid company name, contact name, email, phone, and password, **Then** my account is created and I receive a confirmation email. |
| AC-2 | **Given** I submit the registration form, **When** my email is already registered, **Then** the system displays an error: "An account with this email already exists." |
| AC-3 | **Given** I submit the registration form, **When** any required field is empty, **Then** the system highlights the missing fields and does not submit. |
| AC-4 | **Given** I receive a confirmation email, **When** I click the verification link, **Then** my account is activated and I can log in. |
| AC-5 | **Given** I receive a confirmation email, **When** the verification link has expired (24 hours), **Then** the system shows an error and offers to resend the verification email. |

**Assumptions:**
- Registration is self-service (no admin approval required)
- Email verification is required before first login
- One user account per email address

**Open Questions:**
- Does the client require admin approval for new vendor registrations?
- Is there a vendor company profile (multiple users per company)?
- Are there any geographic or business eligibility criteria for registration?

---

### US-REQ01-002 — Vendor Login

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ01-002` |
| **Requirement** | `REQ-01` |
| **Priority** | `P1` |

**User Story:**
As a **registered vendor**, I want to **log in to the portal with my credentials**, so that **I can access my dashboard and manage invoices**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the login page, **When** I enter a valid email and password, **Then** I am redirected to my vendor dashboard. |
| AC-2 | **Given** I enter an incorrect password, **When** I submit the login form, **Then** the system displays: "Invalid email or password." (generic message to prevent enumeration). |
| AC-3 | **Given** I have entered incorrect credentials 5 times, **When** I attempt a 6th login, **Then** my account is locked for 30 minutes and I receive a lockout notification email. |
| AC-4 | **Given** I am logged in, **When** I am inactive for 30 minutes, **Then** my session expires and I am redirected to the login page. |
| AC-5 | **Given** I am logged in on Device A, **When** I log in on Device B, **Then** the session on Device A is invalidated (single active session). |

**Assumptions:**
- Authentication is email + password based
- Account lockout after 5 failed attempts, 30-minute cooldown
- Session timeout is 30 minutes of inactivity
- Single concurrent session per user

**Open Questions:**
- Is MFA (multi-factor authentication) required?
- Should the system support SSO integration?
- What is the password complexity policy?

---

### US-REQ01-003 — Password Recovery

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ01-003` |
| **Requirement** | `REQ-01` |
| **Priority** | `P2` |

**User Story:**
As a **vendor who forgot my password**, I want to **reset my password via email**, so that **I can regain access to my account**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the login page, **When** I click "Forgot Password" and enter my registered email, **Then** I receive a password reset email within 2 minutes. |
| AC-2 | **Given** I receive the reset email, **When** I click the reset link and enter a new valid password, **Then** my password is updated and I can log in with it. |
| AC-3 | **Given** I receive the reset email, **When** the reset link has expired (1 hour), **Then** the system shows an error and offers to send a new reset link. |
| AC-4 | **Given** I enter a new password, **When** the password does not meet complexity requirements, **Then** the system displays specific validation errors. |
| AC-5 | **Given** I enter an unregistered email on the forgot password page, **When** I submit, **Then** the system shows the same success message (to prevent email enumeration). |

**Assumptions:**
- Password reset link expires after 1 hour
- Password complexity: minimum 8 characters, 1 uppercase, 1 number, 1 special character
- Same success message shown for registered and unregistered emails (security best practice)

**Open Questions:**
- Can admins force-reset a vendor's password?
- Should password history be enforced (cannot reuse last N passwords)?

---

## REQ-02: Invoice Submission Against Purchase Orders

---

### US-REQ02-001 — Submit Invoice Against a PO

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-001` |
| **Requirement** | `REQ-02` |
| **Priority** | `P1` |

**User Story:**
As a **vendor**, I want to **submit an invoice linked to an existing purchase order**, so that **I can request payment for goods or services delivered**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the invoice submission page, **When** I select a valid PO from my assigned POs, enter invoice number, date, line items, and total amount, and click Submit, **Then** the invoice is created with status "Submitted" and a confirmation is displayed. |
| AC-2 | **Given** I submit an invoice, **When** the invoice total exceeds the remaining PO balance, **Then** the system rejects submission with error: "Invoice amount exceeds remaining PO balance." |
| AC-3 | **Given** I submit an invoice, **When** the PO is cancelled or expired, **Then** the system rejects submission with error: "This purchase order is no longer active." |
| AC-4 | **Given** I submit an invoice, **When** a duplicate invoice number already exists for this vendor, **Then** the system rejects submission with error: "An invoice with this number already exists." |
| AC-5 | **Given** I am filling the invoice form, **When** any required field (invoice number, date, amount, at least one line item) is missing, **Then** the system highlights missing fields and blocks submission. |

**Assumptions:**
- POs are pre-loaded in the system (created by the client's procurement team)
- Vendors can only see POs assigned to them
- Invoice number must be unique per vendor
- Invoice total must not exceed remaining PO balance

**Open Questions:**
- Is partial invoicing allowed (multiple invoices against one PO)?
- Are tax and discount fields required or optional?
- Is there a PO line-item level matching requirement?

---

### US-REQ02-002 — Upload Invoice Attachment

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-002` |
| **Requirement** | `REQ-02` |
| **Priority** | `P1` |

**User Story:**
As a **vendor**, I want to **upload a supporting document with my invoice** (e.g., scanned invoice, delivery receipt), so that **the AP team has evidence for approval**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the invoice submission form, **When** I attach a file in PDF, PNG, or JPG format under 10 MB, **Then** the file is uploaded successfully and shown as an attachment. |
| AC-2 | **Given** I try to upload a file, **When** the file format is not PDF, PNG, or JPG (e.g., .exe, .zip), **Then** the system rejects it with error: "Unsupported file format. Accepted: PDF, PNG, JPG." |
| AC-3 | **Given** I try to upload a file, **When** the file exceeds 10 MB, **Then** the system rejects it with error: "File size exceeds the 10 MB limit." |
| AC-4 | **Given** I am submitting an invoice, **When** I do not attach any file, **Then** the system still allows submission (attachment is optional). |
| AC-5 | **Given** I am uploading a file, **When** the network connection drops mid-upload, **Then** the system shows an error and allows retry without losing form data. |

**Assumptions:**
- Accepted formats: PDF, PNG, JPG
- Maximum file size: 10 MB
- Attachment is optional, not mandatory
- Maximum 1 attachment per invoice

**Open Questions:**
- Can multiple files be attached per invoice?
- Is there a virus/malware scan on uploaded files?
- Should the system support drag-and-drop upload?

---

### US-REQ02-003 — Save Invoice as Draft

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-003` |
| **Requirement** | `REQ-02` |
| **Priority** | `P3` |

**User Story:**
As a **vendor**, I want to **save an incomplete invoice as a draft**, so that **I can complete and submit it later**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am filling the invoice form, **When** I click "Save as Draft," **Then** the invoice is saved with status "Draft" and appears in my invoice list. |
| AC-2 | **Given** I have a draft invoice, **When** I open it, **Then** all previously entered data is pre-populated and I can continue editing. |
| AC-3 | **Given** I have a draft invoice, **When** I click "Submit," **Then** all required field validations are applied before submission. |
| AC-4 | **Given** I have a draft invoice, **When** I click "Delete Draft," **Then** the draft is permanently removed after confirmation. |

**Assumptions:**
- Drafts are only visible to the vendor who created them
- Drafts are not visible to the AP team
- No limit on how long a draft can remain saved

**Open Questions:**
- Is there an auto-save feature while filling the form?
- Should drafts expire after a certain period?

---

### US-REQ02-004 — View Invoice History

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ02-004` |
| **Requirement** | `REQ-02` |
| **Priority** | `P2` |

**User Story:**
As a **vendor**, I want to **view a list of all my submitted invoices and their statuses**, so that **I can track the progress of my submissions**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on my dashboard, **When** I navigate to "My Invoices," **Then** I see a list of all my invoices with columns: Invoice #, PO #, Amount, Date Submitted, Status. |
| AC-2 | **Given** I am viewing the invoice list, **When** I click on an invoice row, **Then** I see the full invoice detail including line items, attachment, and status history. |
| AC-3 | **Given** I am viewing the invoice list, **When** I use the search/filter (by status, date range, PO number), **Then** the list updates to show matching results. |
| AC-4 | **Given** I am a vendor, **When** I view my invoices, **Then** I can only see invoices submitted by me — never another vendor's invoices. |

**Assumptions:**
- Invoice statuses: Draft, Submitted, Under Review, Approved, Rejected, Paid
- Default sort: most recent first
- Vendor can only see their own data

**Open Questions:**
- Is pagination required? What is the default page size?
- Can vendors export their invoice list to CSV?

---

## REQ-03: AP Team — View, Approve, or Reject Invoices

---

### US-REQ03-001 — View Pending Invoices

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-001` |
| **Requirement** | `REQ-03` |
| **Priority** | `P1` |

**User Story:**
As an **AP team member**, I want to **view a list of all submitted invoices pending review**, so that **I can prioritize and process them**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am logged in as an AP user, **When** I navigate to the "Invoice Queue," **Then** I see all invoices with status "Submitted" sorted by submission date (oldest first). |
| AC-2 | **Given** I am viewing the queue, **When** I click on an invoice, **Then** I see full details: vendor info, PO details, line items, amount, attachment, and submission date. |
| AC-3 | **Given** I am viewing the queue, **When** I filter by vendor, date range, or amount range, **Then** the list updates to show matching invoices. |
| AC-4 | **Given** I am an AP user, **When** I view the queue, **Then** I can see invoices from all vendors (not limited to one vendor). |

**Assumptions:**
- AP team sees invoices across all vendors
- Default queue shows "Submitted" status invoices
- AP users can also view invoices in other statuses via filter

**Open Questions:**
- Is there an assignment system (AP user "claims" an invoice to review)?
- Can multiple AP users review the same invoice simultaneously?

---

### US-REQ03-002 — Approve an Invoice

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-002` |
| **Requirement** | `REQ-03` |
| **Priority** | `P1` |

**User Story:**
As an **AP team member**, I want to **approve a submitted invoice**, so that **it is forwarded for payment processing**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am viewing an invoice with status "Submitted," **When** I click "Approve," **Then** the invoice status changes to "Approved" and a timestamp is recorded. |
| AC-2 | **Given** I approve an invoice, **When** the approval is saved, **Then** the system records my user ID, timestamp, and the action in the audit trail. |
| AC-3 | **Given** I approve an invoice, **When** the status changes, **Then** email notifications are triggered to the vendor and AP team (per REQ-05). |
| AC-4 | **Given** an invoice has already been approved or rejected, **When** I try to approve it, **Then** the system shows: "This invoice has already been processed." |
| AC-5 | **Given** I approve an invoice, **When** the approval is confirmed, **Then** the invoice is automatically forwarded for payment processing (per REQ-04). |

**Assumptions:**
- Single-level approval (one AP user can approve)
- Approval is a one-time action — cannot be undone without admin intervention
- Approval triggers payment forwarding automatically

**Open Questions:**
- Is multi-level approval needed for invoices above a certain amount?
- Can an approval be reversed/revoked?
- Is there an approval comment/notes field?

---

### US-REQ03-003 — Reject an Invoice

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-003` |
| **Requirement** | `REQ-03` |
| **Priority** | `P1` |

**User Story:**
As an **AP team member**, I want to **reject a submitted invoice with a reason**, so that **the vendor knows why and can take corrective action**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am viewing an invoice with status "Submitted," **When** I click "Reject" and provide a rejection reason, **Then** the invoice status changes to "Rejected." |
| AC-2 | **Given** I click "Reject," **When** I do not provide a rejection reason, **Then** the system blocks the action: "Please provide a reason for rejection." |
| AC-3 | **Given** I reject an invoice, **When** the rejection is saved, **Then** the system records my user ID, timestamp, reason, and the action in the audit trail. |
| AC-4 | **Given** I reject an invoice, **When** the status changes, **Then** the vendor receives an email notification with the rejection reason. |
| AC-5 | **Given** an invoice has been rejected, **When** the vendor views it, **Then** they see the rejection reason and have an option to resubmit a corrected invoice. |

**Assumptions:**
- Rejection reason is mandatory
- Rejected invoices can be resubmitted by the vendor (creates a new invoice version)
- Rejection notification includes the reason text

**Open Questions:**
- Is there a predefined list of rejection reasons, or is it free-text?
- Is there a limit on how many times a vendor can resubmit?
- Does resubmission link to the original invoice for audit trail?

---

### US-REQ03-004 — Resubmit a Rejected Invoice

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ03-004` |
| **Requirement** | `REQ-03` |
| **Priority** | `P2` |

**User Story:**
As a **vendor**, I want to **resubmit a corrected invoice after rejection**, so that **my invoice can be reviewed again for approval**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** my invoice has status "Rejected," **When** I click "Resubmit," **Then** I can edit the invoice details and submit a corrected version. |
| AC-2 | **Given** I resubmit an invoice, **When** the corrected version is submitted, **Then** it gets a new status "Submitted" and enters the AP review queue. |
| AC-3 | **Given** I resubmit an invoice, **When** the new version is created, **Then** it links back to the original invoice for audit trail purposes. |
| AC-4 | **Given** I resubmit an invoice, **When** the AP team views it, **Then** they can see the original rejection reason and the changes made. |

**Assumptions:**
- Resubmission creates a new version, not an edit of the original
- Original rejected invoice remains in the system for audit
- No limit on resubmissions (until client confirms)

**Open Questions:**
- Is there a maximum number of resubmission attempts?
- Does the resubmitted invoice go to the same AP reviewer?

---

## REQ-04: Payment Forwarding for Approved Invoices

---

### US-REQ04-001 — Automatic Payment Forwarding

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ04-001` |
| **Requirement** | `REQ-04` |
| **Priority** | `P1` |

**User Story:**
As the **system**, I want to **automatically forward approved invoices to the payment gateway**, so that **vendors receive payment without manual intervention**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** an invoice status changes to "Approved," **When** the approval is confirmed, **Then** the system sends the payment payload (invoice ID, vendor bank details, amount, currency) to the payment gateway within 5 minutes. |
| AC-2 | **Given** the payment gateway returns a success response, **When** the system receives it, **Then** the invoice status updates to "Payment Initiated" and a timestamp is recorded. |
| AC-3 | **Given** the payment gateway returns a failure response, **When** the system receives it, **Then** the invoice status updates to "Payment Failed," the error is logged, and the AP team is notified. |
| AC-4 | **Given** the payment gateway is unreachable, **When** the system attempts to forward, **Then** the system retries 3 times with exponential backoff (1 min, 5 min, 15 min) before marking as "Payment Failed." |
| AC-5 | **Given** a payment is initiated, **When** the gateway confirms payment completion, **Then** the invoice status updates to "Paid." |

**Assumptions:**
- Payment forwarding is automatic upon approval
- Integration is via API to an external payment gateway
- Retry mechanism: 3 attempts with exponential backoff
- Invoice lifecycle: Approved → Payment Initiated → Paid (or Payment Failed)

**Open Questions:**
- Which payment gateway/ERP system does the client use?
- What fields are required in the payment payload?
- Are there payment terms (Net 30/60) or is it immediate?
- Does the system handle multi-currency conversion?

---

### US-REQ04-002 — Vendor Views Payment Status

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ04-002` |
| **Requirement** | `REQ-04` |
| **Priority** | `P2` |

**User Story:**
As a **vendor**, I want to **see the payment status of my approved invoices**, so that **I know when to expect payment**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** my invoice is approved, **When** I view the invoice detail, **Then** I see the current payment status (Payment Initiated, Paid, or Payment Failed). |
| AC-2 | **Given** my invoice status is "Paid," **When** I view the invoice detail, **Then** I see the payment date and transaction reference. |
| AC-3 | **Given** my invoice status is "Payment Failed," **When** I view the invoice detail, **Then** I see a message: "Payment processing encountered an issue. The AP team has been notified." |

**Assumptions:**
- Vendors can see payment status but cannot take action on it
- Payment details (date, reference) are updated by the payment gateway callback

**Open Questions:**
- Should vendors see estimated payment date based on payment terms?
- Is there a payment receipt or remittance advice available for download?

---

## REQ-05: Email Notifications on Status Changes

---

### US-REQ05-001 — Vendor Receives Status Notifications

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-001` |
| **Requirement** | `REQ-05` |
| **Priority** | `P2` |

**User Story:**
As a **vendor**, I want to **receive email notifications when my invoice status changes**, so that **I stay informed without constantly checking the portal**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** my invoice status changes to "Under Review," **When** the status is updated, **Then** I receive an email: "Your invoice [#] is now under review." |
| AC-2 | **Given** my invoice is approved, **When** the status changes to "Approved," **Then** I receive an email: "Your invoice [#] has been approved and forwarded for payment." |
| AC-3 | **Given** my invoice is rejected, **When** the status changes to "Rejected," **Then** I receive an email containing the rejection reason and a link to view the invoice. |
| AC-4 | **Given** my invoice payment is completed, **When** the status changes to "Paid," **Then** I receive an email: "Payment for invoice [#] has been processed." |
| AC-5 | **Given** any notification email, **When** I click the link in the email, **Then** I am redirected to the specific invoice detail page in the portal (after login if session expired). |

**Assumptions:**
- Notifications sent on: Submitted (confirmation), Under Review, Approved, Rejected, Paid, Payment Failed
- Emails contain invoice number, PO number, amount, and a deep link to the portal
- Emails sent within 2 minutes of status change

**Open Questions:**
- Can vendors opt out of specific notification types?
- Should there also be in-app notifications?

---

### US-REQ05-002 — AP Team Receives Notifications

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ05-002` |
| **Requirement** | `REQ-05` |
| **Priority** | `P2` |

**User Story:**
As an **AP team member**, I want to **receive email notifications when new invoices are submitted or payment issues occur**, so that **I can act on them promptly**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** a vendor submits a new invoice, **When** the invoice is created with status "Submitted," **Then** the AP team receives an email: "New invoice [#] submitted by [Vendor] for PO [#]." |
| AC-2 | **Given** a payment forwarding fails, **When** the status changes to "Payment Failed," **Then** the AP team receives an email with error details and the affected invoice. |
| AC-3 | **Given** a vendor resubmits a corrected invoice, **When** the new version is submitted, **Then** the AP team receives an email: "Invoice [#] resubmitted by [Vendor] after rejection." |

**Assumptions:**
- AP notifications go to all active AP team members (not assigned individually)
- AP team receives notifications for: new submissions, resubmissions, payment failures

**Open Questions:**
- Should notifications go to all AP members or only assigned reviewers?
- Is there a daily digest option vs real-time individual emails?

---

## REQ-06: Monthly Invoice Activity Reports

---

### US-REQ06-001 — AP Team Generates Monthly Report

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ06-001` |
| **Requirement** | `REQ-06` |
| **Priority** | `P2` |

**User Story:**
As an **AP team member**, I want to **generate a monthly report of all invoice activity**, so that **I can review operational metrics and financial summaries**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on the Reports page, **When** I select a month and click "Generate Report," **Then** the system generates a report containing: total invoices submitted, approved, rejected, paid, and total amounts. |
| AC-2 | **Given** I generate a report, **When** the report is ready, **Then** I can download it in PDF and CSV formats. |
| AC-3 | **Given** I generate a report for a month with no activity, **When** the report is generated, **Then** it shows all metrics as zero (not an error). |
| AC-4 | **Given** I am an AP user, **When** I generate a report, **Then** it includes data from all vendors. |
| AC-5 | **Given** I am on the Reports page, **When** I select a custom date range instead of a calendar month, **Then** the report is generated for that range. |

**Assumptions:**
- Reports are on-demand, not auto-generated
- AP team sees aggregate data across all vendors
- Available formats: PDF (formatted), CSV (raw data)
- Custom date range is supported alongside monthly preset

**Open Questions:**
- Should reports also be auto-emailed on the 1st of each month?
- Are there specific KPIs the client wants in the report (e.g., average approval time)?
- Is there a dashboard view in addition to downloadable reports?

---

### US-REQ06-002 — Vendor Views Own Activity Report

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ06-002` |
| **Requirement** | `REQ-06` |
| **Priority** | `P3` |

**User Story:**
As a **vendor**, I want to **view a monthly summary of my own invoice activity**, so that **I can track my submission and payment history**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** I am on my dashboard, **When** I navigate to "My Reports" and select a month, **Then** I see a summary of my invoices: submitted, approved, rejected, paid, with amounts. |
| AC-2 | **Given** I generate a report, **When** the report is displayed, **Then** it contains only my data — no other vendor's information is visible. |
| AC-3 | **Given** I generate a report, **When** I click "Download," **Then** I can download it in PDF or CSV format. |

**Assumptions:**
- Vendors can only see their own data (strict data isolation)
- Same formats as AP reports: PDF and CSV

**Open Questions:**
- Is vendor reporting a confirmed requirement or assumed from "both parties"?

---

## REQ-07: Authorization — Authorized Users Only

---

### US-REQ07-001 — Role-Based Access Control

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ07-001` |
| **Requirement** | `REQ-07` |
| **Priority** | `P1` |

**User Story:**
As a **system administrator**, I want to **assign roles to users that control their access**, so that **each user can only access features relevant to their role**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** the system has defined roles (Vendor, AP Clerk, AP Manager, System Admin), **When** a user logs in, **Then** they see only the menus and pages permitted for their role. |
| AC-2 | **Given** a Vendor user, **When** they try to access the AP approval page via direct URL, **Then** the system returns a 403 Forbidden error and logs the attempt. |
| AC-3 | **Given** an AP Clerk, **When** they try to access the System Admin settings page, **Then** the system returns a 403 Forbidden error. |
| AC-4 | **Given** a System Admin, **When** they navigate to User Management, **Then** they can view all users, assign roles, activate, and deactivate accounts. |
| AC-5 | **Given** a user's role is changed by an admin, **When** the user refreshes or starts a new session, **Then** their access reflects the updated role. |

**Assumed Role-Permission Matrix:**

| Feature | Vendor | AP Clerk | AP Manager | System Admin |
|---------|--------|----------|------------|--------------|
| Register / Login | Yes | Yes | Yes | Yes |
| Submit Invoice | Yes | No | No | No |
| View Own Invoices | Yes | No | No | Yes |
| View All Invoices | No | Yes | Yes | Yes |
| Approve / Reject Invoice | No | Yes | Yes | No |
| View All Reports | No | Yes | Yes | Yes |
| View Own Reports | Yes | No | No | No |
| Manage Users | No | No | No | Yes |
| Manage System Settings | No | No | No | Yes |

**Assumptions:**
- Four roles: Vendor, AP Clerk, AP Manager, System Admin
- RBAC is enforced at both UI (hide menus) and API (block requests) level
- Unauthorized access attempts are logged

**Open Questions:**
- Is this role list correct and complete?
- Does AP Manager have any elevated permissions over AP Clerk (e.g., approve high-value invoices)?
- Is there a Vendor Admin role (manages multiple users for one vendor company)?

---

### US-REQ07-002 — Vendor Data Isolation

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ07-002` |
| **Requirement** | `REQ-07` |
| **Priority** | `P1` |

**User Story:**
As a **vendor**, I want to **be certain that no other vendor can see my invoices, reports, or account data**, so that **my business information remains confidential**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** Vendor A is logged in, **When** they query the API with Vendor B's invoice ID, **Then** the system returns 403 Forbidden. |
| AC-2 | **Given** Vendor A is logged in, **When** they view their invoice list, **Then** the results contain zero invoices belonging to any other vendor. |
| AC-3 | **Given** Vendor A generates a report, **When** the report is displayed, **Then** it contains only Vendor A's data. |
| AC-4 | **Given** a vendor manipulates API request parameters (IDOR attack), **When** they attempt to access another vendor's resources, **Then** the system blocks the request and logs the security event. |

**Assumptions:**
- Data isolation is enforced at the API/database level, not just the UI
- All cross-vendor access attempts are logged as security events

**Open Questions:**
- Is there a security audit/penetration test requirement before go-live?

---

### US-REQ07-003 — Audit Trail

| Field | Detail |
|-------|--------|
| **Story ID** | `US-REQ07-003` |
| **Requirement** | `REQ-07` |
| **Priority** | `P2` |

**User Story:**
As a **system administrator**, I want to **view an audit trail of all critical user actions**, so that **I can investigate incidents and meet compliance requirements**.

**Acceptance Criteria:**

| # | Criteria |
|---|---------|
| AC-1 | **Given** any user performs a critical action (login, submit, approve, reject, role change), **When** the action completes, **Then** an audit log entry is created with: user ID, action, target resource, timestamp, IP address. |
| AC-2 | **Given** I am a System Admin, **When** I navigate to the Audit Log page, **Then** I can search and filter logs by user, action type, date range, and resource. |
| AC-3 | **Given** an audit log entry exists, **When** anyone attempts to modify or delete it, **Then** the system prevents the action (logs are immutable). |
| AC-4 | **Given** the audit log, **When** I export it, **Then** I can download it in CSV format for compliance reporting. |

**Assumptions:**
- Audit logs are immutable (append-only)
- Retained for minimum 1 year
- Accessible only to System Admin role

**Open Questions:**
- What is the required log retention period?
- Are there specific compliance standards (SOC 2, GDPR, PCI-DSS)?

---

## User Story Summary

| Req ID | Story ID | Story Title | Priority |
|--------|----------|-------------|----------|
| REQ-01 | US-REQ01-001 | Vendor Self-Registration | P1 |
| REQ-01 | US-REQ01-002 | Vendor Login | P1 |
| REQ-01 | US-REQ01-003 | Password Recovery | P2 |
| REQ-02 | US-REQ02-001 | Submit Invoice Against a PO | P1 |
| REQ-02 | US-REQ02-002 | Upload Invoice Attachment | P1 |
| REQ-02 | US-REQ02-003 | Save Invoice as Draft | P3 |
| REQ-02 | US-REQ02-004 | View Invoice History | P2 |
| REQ-03 | US-REQ03-001 | View Pending Invoices | P1 |
| REQ-03 | US-REQ03-002 | Approve an Invoice | P1 |
| REQ-03 | US-REQ03-003 | Reject an Invoice | P1 |
| REQ-03 | US-REQ03-004 | Resubmit a Rejected Invoice | P2 |
| REQ-04 | US-REQ04-001 | Automatic Payment Forwarding | P1 |
| REQ-04 | US-REQ04-002 | Vendor Views Payment Status | P2 |
| REQ-05 | US-REQ05-001 | Vendor Receives Status Notifications | P2 |
| REQ-05 | US-REQ05-002 | AP Team Receives Notifications | P2 |
| REQ-06 | US-REQ06-001 | AP Team Generates Monthly Report | P2 |
| REQ-06 | US-REQ06-002 | Vendor Views Own Activity Report | P3 |
| REQ-07 | US-REQ07-001 | Role-Based Access Control | P1 |
| REQ-07 | US-REQ07-002 | Vendor Data Isolation | P1 |
| REQ-07 | US-REQ07-003 | Audit Trail | P2 |

**Totals:** 20 user stories | 9 x P1 | 8 x P2 | 3 x P3

---

## Invoice State Machine (Derived from Stories)

```
                    ┌──────────────┐
                    │    Draft     │  (US-REQ02-003)
                    └──────┬───────┘
                           │ Submit
                           ▼
                    ┌──────────────┐
         ┌─────────│  Submitted   │  (US-REQ02-001)
         │         └──────┬───────┘
         │                │ AP Reviews
         │                ▼
         │         ┌──────────────┐
         │         │ Under Review │  (US-REQ03-001)
         │         └──┬───────┬───┘
         │            │       │
         │   Approve  │       │  Reject
         │            ▼       ▼
         │    ┌──────────┐  ┌──────────┐
         │    │ Approved │  │ Rejected │  (US-REQ03-002, US-REQ03-003)
         │    └────┬─────┘  └────┬─────┘
         │         │             │ Resubmit (US-REQ03-004)
         │         │             └──────────► Back to "Submitted"
         │         │ Forward to Payment
         │         ▼
         │    ┌──────────────────┐
         │    │ Payment Initiated│  (US-REQ04-001)
         │    └──┬───────────┬───┘
         │       │           │
         │  Success       Failure
         │       ▼           ▼
         │  ┌────────┐  ┌────────────────┐
         │  │  Paid  │  │ Payment Failed │
         │  └────────┘  └────────────────┘
         │
         │ Delete Draft
         ▼
    ┌──────────┐
    │ Deleted  │  (US-REQ02-003)
    └──────────┘
```
