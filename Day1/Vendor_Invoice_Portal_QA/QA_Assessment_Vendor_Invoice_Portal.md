# QA Assessment: B2B Vendor Invoice Management Portal

## Project Overview

**Application:** Vendor Invoice Management Portal (B2B)
**Assessment Type:** QA Requirements Analysis & Test Approach
**Date:** 2026-04-11

---

## Client Requirements (As Given)

| Req ID | Requirement |
|--------|-------------|
| REQ-01 | Vendors can register and log in to the portal |
| REQ-02 | Vendors can submit invoices against purchase orders |
| REQ-03 | The AP team can view, approve, or reject invoices |
| REQ-04 | Approved invoices are forwarded for payment processing |
| REQ-05 | Both parties receive email notifications on status changes |
| REQ-06 | The system generates monthly invoice activity reports |
| REQ-07 | Only authorized users may access the system |

---

## Part 1: Ambiguous Requirements

Each requirement has been reviewed for **completeness, clarity, and testability**. Below are the identified ambiguities.

### REQ-01: Vendor Registration & Login

| # | Ambiguity |
|---|-----------|
| 1 | "Register" — Is it self-registration or does an admin invite/approve vendors? |
| 2 | No mention of password requirements (length, complexity, expiry) |
| 3 | No mention of multi-factor authentication (MFA) |
| 4 | No definition of what "vendor" means — individual user or company-level account? |
| 5 | No mention of account recovery (forgot password, locked account) |
| 6 | No session management details (timeout, concurrent sessions) |

### REQ-02: Invoice Submission Against Purchase Orders

| # | Ambiguity |
|---|-----------|
| 1 | "Against purchase orders" — must the PO already exist in the system? Who creates POs? |
| 2 | No file format specified for invoice uploads (PDF, Excel, images?) |
| 3 | No maximum file size defined |
| 4 | No mention of whether multiple invoices can be submitted per PO |
| 5 | No mention of partial invoicing (submitting invoice for partial PO amount) |
| 6 | No mention of required invoice fields (invoice number, date, amount, tax, line items) |
| 7 | No mention of draft/save functionality before final submission |
| 8 | Can a submitted invoice be edited or cancelled by the vendor? |

### REQ-03: AP Team — View, Approve, or Reject Invoices

| # | Ambiguity |
|---|-----------|
| 1 | No approval workflow defined — single approver or multi-level approval? |
| 2 | No mention of rejection reasons — is a comment/reason mandatory? |
| 3 | Can an approved invoice be reversed or revoked? |
| 4 | No mention of bulk approval capabilities |
| 5 | No SLA defined for approval turnaround time |
| 6 | No mention of what "view" includes — list view, detail view, filtering, search? |

### REQ-04: Approved Invoices Forwarded for Payment

| # | Ambiguity |
|---|-----------|
| 1 | "Forwarded for payment processing" — to which system? Internal ERP, bank gateway, or third-party? |
| 2 | No mention of payment terms (Net 30, Net 60, immediate) |
| 3 | No mention of currency support (single or multi-currency) |
| 4 | What happens if payment processing fails? Retry? Notification? |
| 5 | No mention of payment status tracking visible to vendor |

### REQ-05: Email Notifications on Status Changes

| # | Ambiguity |
|---|-----------|
| 1 | "Both parties" — who exactly? Vendor only, or all AP team members? |
| 2 | Which status changes trigger notifications? (submitted, approved, rejected, paid, all?) |
| 3 | No mention of notification preferences (opt-in/out, frequency, digest vs real-time) |
| 4 | Email only? Or also in-app notifications? |
| 5 | No mention of email template content or branding requirements |

### REQ-06: Monthly Invoice Activity Reports

| # | Ambiguity |
|---|-----------|
| 1 | Who can access the reports? Vendors (their own data), AP team (all data), both? |
| 2 | No definition of "activity" — submissions, approvals, rejections, payments, all? |
| 3 | No mention of report format (PDF, CSV, on-screen dashboard) |
| 4 | "Monthly" — is it auto-generated or on-demand? What day of the month? |
| 5 | No mention of custom date range filtering |
| 6 | No mention of data retention period for historical reports |

### REQ-07: Authorized Users Only

| # | Ambiguity |
|---|-----------|
| 1 | No role definitions provided — what roles exist? (Vendor, AP Clerk, AP Manager, Admin?) |
| 2 | No RBAC matrix showing which role can access which features |
| 3 | No mention of how authorization is managed (admin panel, SSO, directory integration) |
| 4 | No mention of audit trail for access and actions |
| 5 | No mention of IP restrictions or geo-fencing |

---

## Part 2: Clarifying Questions for the Client

### Registration & Authentication (REQ-01)
1. Is vendor registration self-service, or does an internal admin need to approve new vendors?
2. What are the password complexity requirements? Is MFA required?
3. Should the system support SSO integration with the client's identity provider?
4. What is the session timeout duration? Are concurrent sessions from multiple devices allowed?
5. What is the account lockout policy after failed login attempts?

### Invoice Submission (REQ-02)
6. What file formats are accepted for invoice uploads? (PDF, XLSX, PNG, etc.)
7. What is the maximum allowed file size per upload?
8. Can a vendor submit multiple invoices against a single purchase order?
9. Is partial invoicing allowed (invoice amount less than PO total)?
10. What mandatory fields must an invoice contain? (Invoice #, date, line items, tax, total?)
11. Can a vendor save a draft invoice and submit later?
12. Can a vendor edit or withdraw a submitted invoice before it is reviewed?
13. Who creates and manages purchase orders in the system?

### Approval Workflow (REQ-03)
14. Is the approval a single-level or multi-level workflow? (e.g., AP Clerk reviews, AP Manager approves)
15. Is a rejection reason mandatory when the AP team rejects an invoice?
16. Can a rejected invoice be resubmitted by the vendor after corrections?
17. Is there a bulk approve/reject feature for the AP team?
18. Is there an SLA or escalation rule if invoices are not reviewed within a certain period?

### Payment Processing (REQ-04)
19. Which payment system does the portal integrate with? (ERP, banking API, third-party gateway?)
20. What are the supported payment terms? (Net 30, Net 60, immediate?)
21. Does the system need to support multiple currencies?
22. What happens if payment processing fails? Is there a retry mechanism?
23. Can the vendor track payment status within the portal?

### Notifications (REQ-05)
24. Which specific status transitions should trigger email notifications?
25. Should notifications also appear as in-app alerts?
26. Can users configure notification preferences (opt-out of certain notifications)?
27. "Both parties" — does this mean the submitting vendor and the entire AP team, or just the assigned reviewer?

### Reports (REQ-06)
28. What data should be included in the monthly report? (Submissions, approvals, rejections, payments?)
29. Is the report auto-generated on a schedule or generated on-demand?
30. What export formats are needed? (PDF, CSV, Excel?)
31. Can users generate reports for custom date ranges beyond monthly?
32. Do vendors see only their own data, or aggregated data?

### Security & Authorization (REQ-07)
33. What user roles should exist in the system? (Vendor User, Vendor Admin, AP Clerk, AP Manager, System Admin?)
34. Can you provide a role-permission matrix?
35. Is there a requirement for audit logging of all user actions?
36. Are there compliance requirements? (SOC 2, GDPR, PCI-DSS for payment data?)
37. Should the system enforce IP whitelisting or VPN-only access?

---

## Part 3: Edge Cases to Test

### Registration & Login
| # | Edge Case |
|---|-----------|
| 1 | Register with an email already associated with an existing account |
| 2 | Register with special characters in name fields (O'Brien, hyphenated names) |
| 3 | Login with correct email but wrong password (verify lockout after N attempts) |
| 4 | Login after account is deactivated/suspended |
| 5 | Session expires mid-action (e.g., while filling an invoice form) |
| 6 | Simultaneous login from two different browsers/devices |
| 7 | Password reset link used after expiry |
| 8 | SQL injection and XSS attempts in login fields |

### Invoice Submission
| # | Edge Case |
|---|-----------|
| 1 | Upload a file exceeding the maximum allowed size |
| 2 | Upload an unsupported file format (e.g., .exe, .zip) |
| 3 | Submit an invoice with amount = 0 or negative amount |
| 4 | Submit an invoice with amount exceeding the PO total |
| 5 | Submit an invoice against a PO that is already fully invoiced |
| 6 | Submit an invoice against a cancelled or expired PO |
| 7 | Submit an invoice with a future date |
| 8 | Submit an invoice with special characters in all text fields |
| 9 | Network disconnection during file upload |
| 10 | Submit two identical invoices (duplicate detection) |
| 11 | Submit invoice with very large line item count (e.g., 500+ items) |
| 12 | Invoice amount with more than 2 decimal places |

### Approval Workflow
| # | Edge Case |
|---|-----------|
| 1 | AP user approves an invoice that was just withdrawn by the vendor |
| 2 | Two AP users attempt to approve/reject the same invoice simultaneously |
| 3 | Approve an invoice, then the linked PO gets cancelled |
| 4 | Reject an invoice without providing a reason (if reason is mandatory) |
| 5 | Vendor resubmits a corrected invoice — does it go through fresh approval? |
| 6 | AP user tries to approve their own submitted invoice (if they are also a vendor) |

### Payment Processing
| # | Edge Case |
|---|-----------|
| 1 | Payment gateway is down when an approved invoice is forwarded |
| 2 | Duplicate payment request sent for the same invoice |
| 3 | Currency mismatch between invoice and payment system |
| 4 | Invoice approved for payment but vendor's bank details are missing/invalid |
| 5 | Partial payment scenarios (if applicable) |

### Email Notifications
| # | Edge Case |
|---|-----------|
| 1 | Vendor's email address is invalid or bounces |
| 2 | Email service is unavailable — are notifications queued and retried? |
| 3 | Rapid status changes — does the user receive excessive emails? |
| 4 | Notification contains correct invoice details (not another vendor's data) |
| 5 | Notification links redirect to the correct invoice in the portal |

### Reports
| # | Edge Case |
|---|-----------|
| 1 | Generate report for a month with zero activity |
| 2 | Generate report when there are 100,000+ invoices in the period |
| 3 | Report requested at month boundary (e.g., Jan 31 at 11:59 PM) |
| 4 | Vendor A's report should not contain Vendor B's data (data isolation) |
| 5 | Export a large report to CSV — verify data integrity and completeness |

### Security & Authorization
| # | Edge Case |
|---|-----------|
| 1 | Vendor tries to access AP team's approval page via direct URL |
| 2 | AP Clerk tries to access admin settings |
| 3 | User modifies request payload to access another vendor's invoices (IDOR) |
| 4 | API calls without authentication token |
| 5 | API calls with expired authentication token |
| 6 | Brute force attack on login endpoint |
| 7 | Access the system after role is downgraded mid-session |

---

## Part 4: Test Approach

### 4.1 Test Strategy Overview

| Aspect | Approach |
|--------|----------|
| **Methodology** | Risk-based testing with Agile QA practices |
| **Test Levels** | Unit > Integration > System > UAT |
| **Techniques** | Equivalence Partitioning, Boundary Value Analysis, Decision Table Testing |
| **Environments** | Dev, QA/Staging, UAT, Pre-Prod |
| **Automation Candidates** | Regression tests, API tests, smoke tests |
| **Manual Focus** | Exploratory testing, UAT, usability testing |

### 4.2 Testing by Phase (Aligned to QA Lifecycle)

#### Phase 1 — Requirements Analysis (Current Phase)
- Review all 7 requirements for ambiguity and completeness (this document)
- Gather clarifying answers from client
- Establish traceability from requirements to test scenarios

#### Phase 2 — Test Planning
- Define test scope (in-scope and out-of-scope)
- Identify risks and mitigation strategies
- Define entry/exit criteria for each test level
- Allocate resources and set schedule
- Select tools (e.g., Postman for API, Selenium/Playwright for UI, JMeter for performance)

#### Phase 3 — Test Design
- Write test scenarios for each requirement
- Write detailed test cases with preconditions, steps, test data, and expected results
- Create Requirements Traceability Matrix (RTM)
- Prepare test data sets

#### Phase 4 — Shift-Left (During Development)
- Review developer PRs for testability
- Attend standups to catch issues early
- Execute unit test reviews
- Validate API contracts as services are built

#### Phase 5 — Functional Testing
- **UI Testing:** Registration, login, invoice submission forms, AP workflows, report views
- **API Testing:** All endpoints — authentication, invoice CRUD, approval actions, report generation
- **Database Testing:** Data integrity, constraint validation, no orphaned records

#### Phase 6 — Non-Functional Testing
- **Performance:** Load test with concurrent vendor submissions and AP approvals
- **Security:** OWASP Top 10 checks (injection, broken auth, IDOR, XSS)
- **Usability:** First-time vendor experience, error message clarity
- **Accessibility:** WCAG 2.1 AA compliance

#### Phase 7 — Integration Testing
- Payment gateway integration (success, failure, timeout scenarios)
- Email service integration (delivery, bounce handling, template accuracy)
- PO system integration (data sync, mismatch handling)

#### Phase 8 — Deployment & Verification
- Smoke tests post-deployment
- Configuration verification (env vars, feature flags, DB migrations)
- Documentation accuracy check
- Rollback readiness validation

### 4.3 Sample Requirements Traceability Matrix (RTM)

| Req ID | Requirement | Test Scenarios | Test Case IDs | Priority |
|--------|-------------|---------------|---------------|----------|
| REQ-01 | Vendor registration and login | Vendor Registration, Login, Password Recovery, Session Management | TC-001 to TC-015 | High |
| REQ-02 | Invoice submission against POs | Invoice Creation, File Upload, PO Validation, Draft/Submit | TC-016 to TC-040 | Critical |
| REQ-03 | AP approve/reject invoices | View Invoice List, Approve Flow, Reject Flow, Resubmission | TC-041 to TC-060 | Critical |
| REQ-04 | Payment forwarding | Payment Trigger, Gateway Integration, Failure Handling, Status Tracking | TC-061 to TC-075 | Critical |
| REQ-05 | Email notifications | Notification Triggers, Email Content, Delivery, Preferences | TC-076 to TC-090 | Medium |
| REQ-06 | Monthly reports | Report Generation, Data Accuracy, Export, Access Control | TC-091 to TC-105 | Medium |
| REQ-07 | Authorization / RBAC | Role-Based Access, Unauthorized Access, Audit Trail | TC-106 to TC-120 | High |

### 4.4 Entry & Exit Criteria

**Entry Criteria (to begin testing):**
- Requirements reviewed and signed off
- Test environment provisioned and stable
- Test data prepared
- Build deployed to QA environment with no critical build failures

**Exit Criteria (to stop testing):**
- 100% of critical and high-priority test cases executed
- Zero open Critical/High severity defects
- Defect fix rate > 95%
- RTM coverage at 100% (every requirement has at least one executed test case)

---

## Part 5: Hidden Risks

### Technical Risks

| # | Risk | Impact | Mitigation |
|---|------|--------|------------|
| 1 | **Payment gateway downtime** — third-party system unavailability could block approved invoices | High | Implement retry queue with exponential backoff; notify AP team of delayed payments |
| 2 | **Email delivery failures** — emails landing in spam or bouncing | Medium | Use verified sender domain (SPF/DKIM/DMARC); implement delivery tracking and retry |
| 3 | **File upload vulnerabilities** — malicious files uploaded as invoices | Critical | Server-side file type validation, virus scanning, sandboxed storage |
| 4 | **Data leakage between vendors** — Vendor A sees Vendor B's invoices | Critical | Strict tenant isolation at API and database level; include in security testing |
| 5 | **Race conditions in approval** — concurrent approve/reject on same invoice | Medium | Implement optimistic locking on invoice status transitions |

### Business Risks

| # | Risk | Impact | Mitigation |
|---|------|--------|------------|
| 6 | **Incomplete requirements** — missing business rules lead to rework | High | Conduct thorough requirement review (this document); get client sign-off before development |
| 7 | **No defined approval SLA** — invoices stuck in "pending" indefinitely | Medium | Define escalation rules; add aging dashboard for AP team |
| 8 | **Regulatory compliance gaps** — invoicing may be subject to tax/audit regulations | High | Clarify compliance requirements (GST, VAT, SOX) early; include in test scope |
| 9 | **Report data accuracy** — incorrect aggregation leads to wrong financial decisions | High | Cross-verify report data against raw database records; include in regression suite |

### Operational Risks

| # | Risk | Impact | Mitigation |
|---|------|--------|------------|
| 10 | **No rollback plan** — failed deployment with no way to revert | Critical | Require documented rollback procedure and test it before go-live |
| 11 | **Scalability under load** — month-end spike when all vendors submit invoices | Medium | Performance test with peak load scenarios; plan for auto-scaling |
| 12 | **Vendor onboarding friction** — complex registration leads to drop-off | Medium | Usability testing with real vendor personas; simplify registration flow |
| 13 | **Audit trail gaps** — no record of who did what and when | High | Implement comprehensive audit logging from day one; include in NFR testing |

---

## Summary

This assessment covers all five deliverables of the QA hands-on assignment:

| Deliverable | Sections |
|-------------|----------|
| Ambiguous Requirements | Part 1 — 30+ ambiguities identified across all 7 requirements |
| Clarifying Questions | Part 2 — 37 questions organized by requirement area |
| Edge Cases | Part 3 — 50+ edge cases across all functional areas |
| Test Approach | Part 4 — Full lifecycle test strategy with RTM, entry/exit criteria |
| Hidden Risks | Part 5 — 13 risks categorized as Technical, Business, and Operational |

---

*Document prepared following the QA Lifecycle phases taught in QA Excellence training.*
