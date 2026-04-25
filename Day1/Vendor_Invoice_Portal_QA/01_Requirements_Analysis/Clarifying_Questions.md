# Phase 1: Clarifying Questions Log

## Purpose

This document consolidates all open questions identified during the requirements review and user story creation. Questions are grouped by requirement, linked to user story IDs, and tagged with priority.

**How to use this document:**
- Submit to the client for answers before finalizing the Test Plan (Phase 2)
- Update the **Status** and **Client Answer** columns as responses are received
- Update the corresponding user stories and acceptance criteria based on answers

---

## Status Legend

| Status | Meaning |
|--------|---------|
| `Open` | Awaiting client response |
| `Answered` | Client has responded — answer recorded |
| `Assumed` | No response — proceeding with stated assumption |
| `Deferred` | Not needed for current release |

---

## REQ-01: Vendor Registration & Login

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-01 | Is vendor registration self-service, or does an admin need to approve new vendor accounts before they can log in? | US-REQ01-001 | P1 | Open | |
| Q-02 | Is a vendor account for a single user or an organization (multiple users per company with a Vendor Admin role)? | US-REQ01-001 | P1 | Open | |
| Q-03 | What is the password complexity policy? (minimum length, uppercase, numbers, special characters) | US-REQ01-002, US-REQ01-003 | P1 | Open | |
| Q-04 | Is multi-factor authentication (MFA) required for login? If yes, which method — SMS, email OTP, or authenticator app? | US-REQ01-002 | P1 | Open | |
| Q-05 | Should the system support Single Sign-On (SSO) integration with the client's identity provider (e.g., Azure AD, Okta)? | US-REQ01-002 | P2 | Open | |
| Q-06 | What is the account lockout policy? (We assumed 5 failed attempts, 30-minute lockout — please confirm.) | US-REQ01-002 | P2 | Open | |
| Q-07 | What is the session timeout for inactivity? (We assumed 30 minutes — please confirm.) | US-REQ01-002 | P2 | Open | |
| Q-08 | Are concurrent sessions allowed (login from multiple devices simultaneously)? | US-REQ01-002 | P3 | Open | |
| Q-09 | Should password history be enforced (e.g., cannot reuse last 5 passwords)? | US-REQ01-003 | P3 | Open | |

---

## REQ-02: Invoice Submission Against Purchase Orders

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-10 | Who creates purchase orders in the system? Are they imported from an ERP, or is there a PO management module within the portal? | US-REQ02-001 | P1 | Open | |
| Q-11 | Is partial invoicing allowed? (Can a vendor submit multiple invoices against the same PO, as long as the total does not exceed the PO amount?) | US-REQ02-001 | P1 | Open | |
| Q-12 | What are the mandatory fields on an invoice? (We assumed: invoice number, date, line items with descriptions, quantities, unit prices, and total amount.) | US-REQ02-001 | P1 | Open | |
| Q-13 | Are tax and discount fields required, optional, or not applicable? | US-REQ02-001 | P2 | Open | |
| Q-14 | Is invoice-to-PO matching at the header level (total amount) or line-item level (each line matched to a PO line)? | US-REQ02-001 | P2 | Open | |
| Q-15 | What file formats should be accepted for invoice attachments? (We assumed PDF, PNG, JPG — please confirm or expand.) | US-REQ02-002 | P1 | Open | |
| Q-16 | What is the maximum file size for uploads? (We assumed 10 MB — please confirm.) | US-REQ02-002 | P2 | Open | |
| Q-17 | Can multiple files be attached to a single invoice? | US-REQ02-002 | P2 | Open | |
| Q-18 | Is virus/malware scanning required for uploaded files? | US-REQ02-002 | P2 | Open | |
| Q-19 | Is auto-save functionality needed while filling the invoice form, or is manual "Save as Draft" sufficient? | US-REQ02-003 | P3 | Open | |
| Q-20 | Can a vendor cancel/withdraw a submitted invoice before it is reviewed by the AP team? | US-REQ02-001 | P2 | Open | |
| Q-21 | Does the system need to support multiple currencies? If so, who handles exchange rate conversion? | US-REQ02-001 | P2 | Open | |

---

## REQ-03: AP Team — View, Approve, or Reject Invoices

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-22 | Is the approval workflow single-level (any AP user can approve) or multi-level (e.g., AP Clerk reviews, AP Manager approves for amounts > $X)? | US-REQ03-002 | P1 | Open | |
| Q-23 | If multi-level, what is the amount threshold that requires escalation to AP Manager? | US-REQ03-002 | P1 | Open | |
| Q-24 | Should rejection reasons be selected from a predefined list, entered as free-text, or both? | US-REQ03-003 | P2 | Open | |
| Q-25 | Is there a maximum number of times a vendor can resubmit a rejected invoice? | US-REQ03-004 | P2 | Open | |
| Q-26 | Is an invoice assignment/claim system needed? (AP user "claims" an invoice to prevent duplicate reviews.) | US-REQ03-001 | P2 | Open | |
| Q-27 | Is bulk approve/reject functionality required for the AP team? | US-REQ03-002, US-REQ03-003 | P3 | Open | |
| Q-28 | What happens when an AP approver is on leave? Is there an approval delegation mechanism? | US-REQ03-002 | P3 | Open | |
| Q-29 | Can an approved invoice be reversed/revoked after approval? If so, by whom? | US-REQ03-002 | P2 | Open | |
| Q-30 | Is there an SLA for invoice review? (e.g., invoices must be reviewed within 5 business days.) What happens if the SLA is breached? | US-REQ03-001 | P2 | Open | |

---

## REQ-04: Payment Forwarding for Approved Invoices

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-31 | Which payment system does the portal integrate with? (Internal ERP, banking API, third-party gateway like Stripe/PayPal?) | US-REQ04-001 | P1 | Open | |
| Q-32 | What data fields are required in the payment payload sent to the payment system? | US-REQ04-001 | P1 | Open | |
| Q-33 | What are the supported payment terms? (Net 30, Net 60, immediate upon approval?) | US-REQ04-001 | P1 | Open | |
| Q-34 | Does the system need to handle multiple currencies? If so, who handles exchange rate conversion — the portal or the payment system? | US-REQ04-001 | P2 | Open | |
| Q-35 | Where and how are vendor bank/payment details stored? Is there a vendor profile section for this? | US-REQ04-001 | P1 | Open | |
| Q-36 | Should a payment receipt or remittance advice be available for vendors to download? | US-REQ04-002 | P3 | Open | |
| Q-37 | How is payment reconciliation handled? Is it manual or does the payment system send confirmation callbacks? | US-REQ04-001 | P2 | Open | |

---

## REQ-05: Email Notifications on Status Changes

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-38 | Should "both parties" notifications go to all AP team members, or only the specific AP user assigned to that invoice? | US-REQ05-002 | P2 | Open | |
| Q-39 | Should the system also provide in-app notifications (bell icon, notification center) alongside email? | US-REQ05-001, US-REQ05-002 | P2 | Open | |
| Q-40 | Can users configure notification preferences (opt out of specific notification types)? | US-REQ05-001 | P3 | Open | |
| Q-41 | Is a daily digest option needed for AP team (summary email instead of individual emails)? | US-REQ05-002 | P3 | Open | |
| Q-42 | What email service provider will be used? Are there sender domain/branding requirements? | US-REQ05-001, US-REQ05-002 | P2 | Open | |
| Q-43 | Are there email template designs/content specifications, or should we define them? | US-REQ05-001 | P3 | Open | |
| Q-43a | Which exact status transitions should trigger notifications? The full lifecycle (Draft → Submitted → Under Review → Approved/Rejected → Payment Initiated → Paid/Payment Failed) or only key milestones (Approved, Rejected, Paid)? Please list every status change that should send an email. | US-REQ05-001, US-REQ05-002 | P1 | Open | |

---

## REQ-06: Monthly Invoice Activity Reports

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-44 | Should reports be auto-generated on a schedule (e.g., 1st of each month) and emailed, or only generated on-demand? | US-REQ06-001 | P2 | Open | |
| Q-45 | What specific metrics/KPIs should the report include? (We assumed: total submitted, approved, rejected, paid, and amounts — please confirm or expand.) | US-REQ06-001 | P2 | Open | |
| Q-46 | Are there additional KPIs needed? (e.g., average approval time, invoice aging, defect rate by vendor?) | US-REQ06-001 | P3 | Open | |
| Q-47 | Is a real-time dashboard needed in addition to downloadable reports? | US-REQ06-001 | P3 | Open | |
| Q-48 | Is vendor-facing reporting confirmed as a requirement? (REQ-06 says "the system" but doesn't specify who sees the reports.) | US-REQ06-002 | P2 | Open | |
| Q-49 | What is the data retention period for historical reports? | US-REQ06-001 | P3 | Open | |
| Q-49a | What exactly is an "invoice activity report"? Please clarify: (a) What data/metrics should it contain — just counts and totals, or detailed line-item breakdowns? (b) Where should it live in the system — a dedicated Reports page, embedded in the dashboard, or emailed as an attachment? (c) Is it a summary report (high-level numbers) or a detailed ledger (every transaction listed)? | US-REQ06-001 | P1 | Open | |

---

## REQ-07: Authorization — Authorized Users Only

| Q# | Question | Linked Story | Priority | Status | Client Answer |
|----|----------|-------------|----------|--------|---------------|
| Q-50 | Please confirm the role list. We have assumed: Vendor, AP Clerk, AP Manager, System Admin. Is this correct and complete? | US-REQ07-001 | P1 | Open | |
| Q-51 | Does AP Manager have elevated permissions over AP Clerk? (e.g., approve high-value invoices, override rejections, manage AP Clerk accounts?) | US-REQ07-001 | P1 | Open | |
| Q-52 | Is there a Vendor Admin role that can manage multiple users within a vendor organization? | US-REQ07-001 | P2 | Open | |
| Q-53 | Please review and confirm the proposed role-permission matrix in US-REQ07-001. | US-REQ07-001 | P1 | Open | |
| Q-54 | Are there IP whitelisting, VPN-only access, or geo-fencing requirements? | US-REQ07-001 | P2 | Open | |
| Q-55 | What compliance standards must the system meet? (SOC 2, GDPR, PCI-DSS, other?) | US-REQ07-003 | P1 | Open | |
| Q-56 | What is the required audit log retention period? | US-REQ07-003 | P2 | Open | |
| Q-57 | Is a security audit / penetration test required before go-live? | US-REQ07-002 | P2 | Open | |
| Q-57a | Who exactly are "authorized users"? Please define: (a) How does a user become authorized — registration, admin invitation, SSO provisioning, or manual account creation? (b) What makes a user unauthorized — deactivated account, expired access, wrong role, or no account at all? (c) Are there external users (auditors, client stakeholders) who need read-only access? | US-REQ07-001 | P1 | Open | |

---

## Summary

| Requirement | Questions | P1 | P2 | P3 |
|-------------|-----------|----|----|-----|
| REQ-01: Registration & Login | 9 | 4 | 3 | 2 |
| REQ-02: Invoice Submission | 12 | 4 | 6 | 2 |
| REQ-03: Approval Workflow | 9 | 2 | 5 | 2 |
| REQ-04: Payment Forwarding | 7 | 3 | 3 | 1 |
| REQ-05: Notifications | 7 | 1 | 3 | 3 |
| REQ-06: Reports | 7 | 1 | 3 | 3 |
| REQ-07: Authorization | 9 | 5 | 3 | 1 |
| **Total** | **60** | **20** | **26** | **14** |

### Next Steps

1. **Immediate:** Send P1 questions (20) to client — these block test planning
2. **Before test design:** Get answers to P2 questions (26) — these affect test coverage
3. **Can proceed with assumptions:** P3 questions (14) — document assumptions and validate later
4. **After answers received:** Update User Stories acceptance criteria and proceed to Phase 2 (Test Planning)
