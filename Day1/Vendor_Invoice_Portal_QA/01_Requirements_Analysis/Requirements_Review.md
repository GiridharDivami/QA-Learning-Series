# Phase 1: Requirements Review

> "The most valuable bug you will ever find is in the requirements."
> — QA Excellence Training

## Purpose

This document reviews the 7 client requirements against the **20 user stories** defined in [User_Stories.md](User_Stories.md). Each requirement is assessed for **completeness, clarity, testability, and consistency**.

**Review Method:** For each requirement, we assess:
1. Are the user stories sufficient to cover the requirement?
2. What ambiguities remain even after story decomposition?
3. What gaps exist between requirements?
4. What assumptions need client confirmation?

---

## REQ-01: Vendor Registration & Login

**Original:** "Vendors can register and log in to the portal."

**Covered by:** `US-REQ01-001`, `US-REQ01-002`, `US-REQ01-003`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Partial | 3 stories cover core flows, but MFA and SSO are unaddressed |
| Clarity | Improved | User stories clarify the flow, but password policy needs client input |
| Testability | Testable with assumptions | AC criteria are testable, but depend on assumed values (lockout = 5, timeout = 30 min) |
| Consistency | Gap with REQ-07 | Registration creates a user, but role assignment flow is undefined |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-01-01 | Self-registration vs admin-approved registration | US-REQ01-001 | Entire registration flow changes |
| AMB-01-02 | Password complexity policy not defined by client | US-REQ01-002, US-REQ01-003 | Cannot validate password rules |
| AMB-01-03 | MFA requirement not confirmed | US-REQ01-002 | Security gap in B2B portal |
| AMB-01-04 | SSO/LDAP integration needed? | US-REQ01-002 | Architecture decision |
| AMB-01-05 | Single user per vendor or multi-user (Vendor Admin role)? | US-REQ01-001, US-REQ07-001 | Data model and RBAC impact |

### Gaps

- No story covers account deactivation/deletion
- No story for admin-initiated vendor onboarding
- Connection between registration (REQ-01) and role assignment (REQ-07) is assumed, not defined

---

## REQ-02: Invoice Submission Against Purchase Orders

**Original:** "Vendors can submit invoices against purchase orders."

**Covered by:** `US-REQ02-001`, `US-REQ02-002`, `US-REQ02-003`, `US-REQ02-004`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Partial | 4 stories cover submit, upload, draft, and history — but PO origin is unknown |
| Clarity | Improved | Stories clarify the vendor-side flow; PO-side remains unclear |
| Testability | Testable with assumptions | AC criteria assume file types (PDF/PNG/JPG), size (10 MB), PO pre-existence |
| Consistency | Linked to REQ-03 | Submission feeds approval queue — state transition is now defined via state machine |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-02-01 | Who creates POs? Are they imported or manually created? | US-REQ02-001 | Test data setup depends on this |
| AMB-02-02 | Partial invoicing (multiple invoices per PO) confirmed? | US-REQ02-001 | Major business logic |
| AMB-02-03 | Tax and discount fields — required or optional? | US-REQ02-001 | Form validation rules |
| AMB-02-04 | PO line-item matching vs header-level matching? | US-REQ02-001 | Complexity of validation logic |
| AMB-02-05 | Multiple file attachments per invoice? | US-REQ02-002 | Upload UI and storage design |
| AMB-02-06 | Virus/malware scanning on uploads? | US-REQ02-002 | Security test scope |
| AMB-02-07 | Auto-save while filling the form? | US-REQ02-003 | UX and data persistence |
| AMB-02-08 | Invoice list pagination and export? | US-REQ02-004 | UI and performance testing |

### Gaps

- No story covers invoice cancellation by vendor (after submission, before review)
- No story covers what happens to invoices when a PO is modified/cancelled after submission
- Currency handling (single vs multi-currency) is unaddressed

---

## REQ-03: AP Team — View, Approve, or Reject Invoices

**Original:** "The AP team can view, approve, or reject invoices."

**Covered by:** `US-REQ03-001`, `US-REQ03-002`, `US-REQ03-003`, `US-REQ03-004`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Good | 4 stories cover view, approve, reject, resubmit — core flow is well-defined |
| Clarity | Improved | Approval and rejection are now distinct stories with clear AC |
| Testability | Testable with assumptions | Single-level approval assumed; amount thresholds unknown |
| Consistency | Linked to REQ-04, REQ-05 | Approval triggers payment (REQ-04) and notification (REQ-05) — connections defined |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-03-01 | Single-level vs multi-level approval? | US-REQ03-002 | Workflow complexity doubles with multi-level |
| AMB-03-02 | Amount-based approval thresholds? | US-REQ03-002 | May need AP Manager escalation logic |
| AMB-03-03 | Rejection reasons — predefined list or free-text? | US-REQ03-003 | UI component and data validation |
| AMB-03-04 | Max resubmission attempts? | US-REQ03-004 | Business rule enforcement |
| AMB-03-05 | Invoice assignment (claim system) for AP reviewers? | US-REQ03-001 | Prevents duplicate reviews |
| AMB-03-06 | Approval delegation when approver is on leave? | US-REQ03-002 | Workflow continuity |

### Gaps

- No story for bulk approve/reject
- No story for approval reversal/revocation
- No escalation flow when invoices are pending too long

---

## REQ-04: Payment Forwarding for Approved Invoices

**Original:** "Approved invoices are forwarded for payment processing."

**Covered by:** `US-REQ04-001`, `US-REQ04-002`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Partial | System-side forwarding is covered, but integration details are unknown |
| Clarity | Improved | Retry logic and failure handling are now defined in AC |
| Testability | Blocked | Cannot test integration without knowing the target payment system |
| Consistency | Linked to REQ-03 | Triggered by approval — flow is clear in state machine |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-04-01 | Target payment system (ERP, bank API, gateway)? | US-REQ04-001 | Entire integration scope |
| AMB-04-02 | Payment payload specification? | US-REQ04-001 | API contract testing |
| AMB-04-03 | Payment terms (Net 30/60/immediate)? | US-REQ04-001 | Scheduling logic |
| AMB-04-04 | Multi-currency support? | US-REQ04-001 | Financial calculation tests |
| AMB-04-05 | Payment receipt/remittance for vendor download? | US-REQ04-002 | Feature scope |

### Gaps

- No story for payment reconciliation
- No story for handling payment disputes
- Vendor bank detail management is not covered (where/how are they stored?)

---

## REQ-05: Email Notifications on Status Changes

**Original:** "Both parties receive email notifications on status changes."

**Covered by:** `US-REQ05-001`, `US-REQ05-002`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Good | Both vendor and AP notification flows are covered |
| Clarity | Improved | Specific triggers and email content are defined per status change |
| Testability | Testable with assumptions | Email delivery timing (2 min), content, and deep links are specified |
| Consistency | Linked to REQ-02, REQ-03, REQ-04 | Notifications triggered by status changes from other requirements |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-05-01 | Opt-out/preference management? | US-REQ05-001 | Additional UI and logic |
| AMB-05-02 | In-app notifications alongside email? | US-REQ05-001, US-REQ05-002 | Additional feature scope |
| AMB-05-03 | AP notifications — all members or assigned reviewer? | US-REQ05-002 | Recipient logic |
| AMB-05-04 | Email service provider and sender domain? | Both | Infrastructure dependency |
| AMB-05-05 | Daily digest option vs real-time? | US-REQ05-002 | Implementation complexity |

### Gaps

- No story for notification failure handling (bounced emails, retries)
- No email template specifications or branding requirements
- No anti-spam/throttling rules defined

---

## REQ-06: Monthly Invoice Activity Reports

**Original:** "The system generates monthly invoice activity reports."

**Covered by:** `US-REQ06-001`, `US-REQ06-002`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Partial | AP and vendor reports covered, but report content is assumed |
| Clarity | Improved | On-demand generation, formats (PDF/CSV), and custom date range defined |
| Testability | Testable with assumptions | Metrics (submitted, approved, rejected, paid) are assumed |
| Consistency | Linked to REQ-07 | Report access follows RBAC — data isolation enforced |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-06-01 | Auto-scheduled report generation (1st of month)? | US-REQ06-001 | Scheduler implementation |
| AMB-06-02 | Specific KPIs needed (avg approval time, aging)? | US-REQ06-001 | Report content |
| AMB-06-03 | Dashboard view vs static report? | US-REQ06-001 | UI scope |
| AMB-06-04 | Data retention period for historical reports? | Both | Storage and compliance |
| AMB-06-05 | Vendor reporting confirmed as requirement? | US-REQ06-002 | May be out of scope |

### Gaps

- No report mockup or specification
- No mention of scheduled/automated report delivery
- Financial audit trail requirements unclear

---

## REQ-07: Authorization — Authorized Users Only

**Original:** "Only authorized users may access the system."

**Covered by:** `US-REQ07-001`, `US-REQ07-002`, `US-REQ07-003`

### Assessment

| Criteria | Status | Finding |
|----------|--------|---------|
| Completeness | Good | RBAC, data isolation, and audit trail are covered |
| Clarity | Improved | Role-permission matrix is proposed; enforcement at UI + API level defined |
| Testability | Testable with assumptions | 4-role model assumed; matrix needs client confirmation |
| Consistency | Linked to ALL | Authorization underpins every other requirement |

### Remaining Ambiguities

| ID | Ambiguity | Affected Stories | Impact |
|----|-----------|-----------------|--------|
| AMB-07-01 | Role list confirmed (Vendor, AP Clerk, AP Manager, Admin)? | US-REQ07-001 | Entire RBAC scope |
| AMB-07-02 | AP Manager elevated permissions over AP Clerk? | US-REQ07-001 | Approval workflow |
| AMB-07-03 | Vendor Admin role (manages company users)? | US-REQ07-001 | Multi-user vendor model |
| AMB-07-04 | IP whitelisting / VPN / geo-fencing? | US-REQ07-001 | Network security tests |
| AMB-07-05 | Compliance standards (SOC 2, GDPR, PCI-DSS)? | US-REQ07-003 | Audit and data retention scope |
| AMB-07-06 | Audit log retention period? | US-REQ07-003 | Storage and compliance |

### Gaps

- No story for user provisioning/deprovisioning lifecycle
- No story for session management across roles (admin force-logout)
- Compliance framework not specified

---

## Review Summary

### Ambiguity Count by Requirement

| Req ID | Requirement | Stories | Ambiguities | Testable As-Is? |
|--------|-------------|---------|-------------|-----------------|
| REQ-01 | Registration & Login | 3 | 5 | With assumptions |
| REQ-02 | Invoice Submission | 4 | 8 | With assumptions |
| REQ-03 | Approval Workflow | 4 | 6 | With assumptions |
| REQ-04 | Payment Forwarding | 2 | 5 | Blocked (no integration spec) |
| REQ-05 | Notifications | 2 | 5 | With assumptions |
| REQ-06 | Reports | 2 | 5 | With assumptions |
| REQ-07 | Authorization | 3 | 6 | With assumptions |
| **Total** | | **20 stories** | **40 ambiguities** | |

### Cross-Requirement Gaps

| # | Gap | Requirements Affected | Impact |
|---|-----|-----------------------|--------|
| 1 | No invoice cancellation story | REQ-02, REQ-03 | Vendor cannot withdraw submitted invoice |
| 2 | No PO management stories | REQ-02 | PO creation/import is a dependency, not defined |
| 3 | No bulk operations | REQ-03 | AP team efficiency for high-volume scenarios |
| 4 | No payment dispute handling | REQ-04 | What happens after "Paid" if there's an issue? |
| 5 | No notification failure recovery | REQ-05 | Silent failures if email service is down |
| 6 | No vendor bank detail management | REQ-04, REQ-07 | Payment cannot proceed without bank details |
| 7 | No compliance framework identified | REQ-07 | Audit and data retention rules are undefined |

### Recommendation

The 20 user stories provide a solid testable foundation with clear acceptance criteria. However, **40 ambiguities remain** that require client input. The [Clarifying Questions](Clarifying_Questions.md) document consolidates these into a structured questionnaire for the client.

**Priority resolution order:**
1. **P1 blockers:** REQ-04 payment integration spec, REQ-07 role confirmation, REQ-01 registration model
2. **P2 important:** REQ-02 PO management, REQ-03 approval levels, REQ-05 notification channels
3. **P3 can assume:** REQ-06 report content, REQ-02 draft auto-save
