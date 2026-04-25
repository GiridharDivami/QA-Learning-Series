# Edge Cases -- REQ-04: Payment Processing

**Project:** B2B Vendor Invoice Management Portal
**Requirement:** REQ-04 -- Payment Processing
**Document Type:** Edge Case Test Scenarios
**Version:** 1.0
**Last Updated:** 2026-04-11

---

## 1. Overview

This document identifies edge case scenarios for the Payment Processing module (REQ-04). These scenarios cover integration failures, retry exhaustion, duplicate payments, data anomalies, and concurrency issues that fall outside the normal operating path but must be handled gracefully by the system.

### Linked User Stories

| User Story   | Description                                      |
|--------------|--------------------------------------------------|
| US-REQ04-001 | Payment initiation and gateway integration        |
| US-REQ04-002 | Payment status tracking and reconciliation        |

### Edge Case ID Convention

- **EC-US012-XXX** -- Edge cases linked to US-REQ04-001 (Payment Initiation)
- **EC-US013-XXX** -- Edge cases linked to US-REQ04-002 (Payment Status Tracking)

---

## 2. Edge Cases for US-REQ04-001: Payment Initiation and Gateway Integration

### EC-US012-001: Payment Gateway Down During All 3 Retry Attempts

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-001 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Payment gateway unreachable across all retry attempts |
| **Description**   | The payment gateway is completely unreachable (HTTP 503) for all three configured retry attempts. The system must exhaust retries, mark the payment as failed, and notify the appropriate stakeholders without data corruption. |
| **Preconditions** | 1. Invoice INV-2026-00451 for vendor "Acme Industrial Ltd." is approved (amount: $12,450.00, currency: USD). 2. Payment gateway is configured with 3 retries at intervals of 5s, 15s, and 45s. 3. Gateway endpoint is returning HTTP 503 Service Unavailable. |
| **Steps**         | 1. Navigate to Invoice INV-2026-00451 and click "Initiate Payment". 2. System sends first payment request to gateway -- gateway returns 503. 3. System waits 5 seconds, sends second request -- gateway returns 503. 4. System waits 15 seconds, sends third request -- gateway returns 503. 5. All retries exhausted. |
| **Expected Behavior** | 1. Payment status is set to "Failed -- Gateway Unreachable". 2. Invoice status reverts to "Approved -- Pending Payment". 3. An alert/notification is sent to the finance team and system admin. 4. Audit log records all three retry attempts with timestamps and HTTP 503 responses. 5. No funds are debited. 6. A manual "Retry Payment" button becomes available. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US012-002: Gateway Timeout Followed by Delayed Success (Potential Duplicate)

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-002 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Gateway returns success after client-side timeout, creating potential duplicate payment |
| **Description**   | The system sends a payment request that exceeds the configured timeout (30 seconds). The system treats the request as failed and initiates a retry. Meanwhile, the original request was processed successfully by the gateway. This creates a risk of duplicate payment. |
| **Preconditions** | 1. Invoice INV-2026-00780 for vendor "Summit Logistics" is approved (amount: $8,320.50, currency: USD). 2. Gateway timeout is configured at 30 seconds. 3. Gateway will process the first request in 45 seconds (beyond timeout) and return success. |
| **Steps**         | 1. Initiate payment for INV-2026-00780. 2. System sends request with idempotency key `IDEM-20260411-00780-001`. 3. Gateway does not respond within 30 seconds -- system marks request as timed out. 4. System initiates retry with the same idempotency key. 5. Gateway receives retry, recognizes idempotency key, returns original transaction result. 6. Meanwhile, the delayed success response from the first request arrives. |
| **Expected Behavior** | 1. System uses idempotency keys to prevent duplicate debits at the gateway. 2. The late-arriving success response is correlated to the original request and does not create a second payment record. 3. Exactly one payment transaction is recorded in the system with status "Successful". 4. Audit log records the timeout event, the retry, and the late response with a note: "Duplicate response suppressed via idempotency key". 5. Invoice is marked as "Paid" exactly once. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US012-003: Duplicate Payment Request After System Restart

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-003 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | System restart during payment processing causes duplicate payment initiation |
| **Description**   | A payment request is sent to the gateway. Before the response is received, the application server restarts (e.g., deployment, crash). On recovery, the system's pending payment queue triggers a second payment attempt for the same invoice. |
| **Preconditions** | 1. Invoice INV-2026-01102 for vendor "Precision Parts Co." is approved (amount: $5,675.00, currency: USD). 2. Payment request has been dispatched to the gateway and is in-flight. 3. Application server undergoes an unplanned restart. |
| **Steps**         | 1. Initiate payment for INV-2026-01102. 2. Payment request is sent; transaction ID TXN-20260411-01102 is generated. 3. Application server crashes before receiving the gateway response. 4. Server restarts and the recovery process scans for in-flight payments. 5. Recovery process finds INV-2026-01102 with status "Payment In Progress". 6. Recovery process queries the gateway for transaction TXN-20260411-01102. |
| **Expected Behavior** | 1. Recovery process queries the gateway for the existing transaction status before initiating a new request. 2. If gateway confirms TXN-20260411-01102 was successful, system updates payment status to "Paid" without sending a new request. 3. If gateway confirms the transaction failed or has no record, system initiates a new payment with a new idempotency key. 4. Under no circumstance is a duplicate payment created. 5. Audit log records the crash recovery sequence and gateway reconciliation check. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US012-004: Currency Mismatch Between Invoice and Payment Gateway

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-004 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Invoice currency does not match gateway-supported currency |
| **Description**   | An invoice is denominated in a currency (e.g., INR) that the configured payment gateway does not support. The system must detect this mismatch before sending the request and prevent the payment from being initiated. |
| **Preconditions** | 1. Invoice INV-2026-00333 for vendor "Mumbai Fabricators Pvt. Ltd." is approved (amount: 9,50,000.00 INR). 2. Payment gateway only supports USD, EUR, and GBP. 3. No currency conversion service is configured. |
| **Steps**         | 1. Navigate to INV-2026-00333 and click "Initiate Payment". 2. System validates the invoice currency against the gateway's supported currencies. |
| **Expected Behavior** | 1. System blocks the payment initiation before any request is sent to the gateway. 2. An error message is displayed: "Payment cannot be processed. Currency INR is not supported by the configured payment gateway. Supported currencies: USD, EUR, GBP." 3. Invoice status remains "Approved -- Pending Payment". 4. The event is logged with reason "Currency mismatch: INR not in gateway-supported list". 5. Finance team is notified to arrange an alternative payment method or configure currency conversion. |
| **Priority**      | Medium |
| **Severity**      | Major |

---

### EC-US012-005: Vendor Bank Details Missing When Payment Is Triggered

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-005 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Vendor bank account details are missing or invalid at payment initiation |
| **Description**   | A payment is triggered for an approved invoice, but the vendor's bank account details (routing number, account number, SWIFT/BIC) are either missing entirely or contain invalid data. This can occur if bank details were deleted or modified after invoice approval. |
| **Preconditions** | 1. Invoice INV-2026-00912 for vendor "Nordic Components AS" is approved (amount: $22,100.00, currency: USD). 2. Vendor's bank details were removed from the vendor master record after invoice approval (account number field is NULL). |
| **Steps**         | 1. Navigate to INV-2026-00912 and click "Initiate Payment". 2. System attempts to retrieve vendor bank details for payment payload construction. 3. Bank account number is NULL; routing number is present. |
| **Expected Behavior** | 1. System performs a pre-flight validation of all required bank detail fields before contacting the gateway. 2. Payment initiation is blocked. 3. Error displayed: "Payment cannot be initiated. Vendor bank details are incomplete. Missing: Account Number. Please contact the vendor management team." 4. Invoice status remains "Approved -- Pending Payment". 5. A task/notification is created for the vendor management team to update bank details. 6. Audit log records: "Payment blocked -- vendor bank validation failed for Vendor ID V-00912". |
| **Priority**      | High |
| **Severity**      | Major |

---

### EC-US012-006: Very Large Payment Amount at System Maximum

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-006 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Payment initiated for an extremely large invoice amount near system limits |
| **Description**   | A payment of $999,999,999.99 is initiated. This tests the system's ability to handle maximum numeric values without overflow, truncation, or rounding errors in the payment payload, database storage, and gateway communication. |
| **Preconditions** | 1. Invoice INV-2026-00001 for vendor "Global Infrastructure Corp." is approved (amount: $999,999,999.99, currency: USD). 2. Gateway accepts amounts up to $999,999,999.99. 3. System's decimal field supports up to 12 digits with 2 decimal places. |
| **Steps**         | 1. Navigate to INV-2026-00001 and click "Initiate Payment". 2. System constructs the payment payload with amount = 999999999.99. 3. Payment request is sent to the gateway. 4. Gateway processes and returns success. |
| **Expected Behavior** | 1. The payment amount is transmitted to the gateway as exactly $999,999,999.99 with no truncation or rounding. 2. The gateway confirmation shows the exact amount: $999,999,999.99. 3. The database stores the amount without overflow (verified: `payment_amount = 999999999.99`). 4. All UI displays, reports, and receipts show the formatted amount correctly: "$999,999,999.99". 5. Audit log records the full amount without scientific notation or truncation. |
| **Priority**      | Medium |
| **Severity**      | Major |

---

### EC-US012-007: Payment Initiated for Minimum Possible Amount ($0.01)

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US012-007 |
| **Linked Story**  | US-REQ04-001 |
| **Title**         | Payment processing for the minimum invoice amount of $0.01 |
| **Description**   | A payment is initiated for an invoice with the smallest possible monetary value ($0.01). This tests that the system and gateway can handle micro-amounts without rejecting the transaction as zero or applying minimum thresholds that block legitimate payments. |
| **Preconditions** | 1. Invoice INV-2026-02200 for vendor "Micro Supplies LLC" is approved (amount: $0.01, currency: USD). 2. Gateway minimum transaction amount is $0.01. |
| **Steps**         | 1. Navigate to INV-2026-02200 and click "Initiate Payment". 2. System constructs the payment payload with amount = 0.01. 3. Payment request is sent to the gateway. 4. Gateway processes and returns success. |
| **Expected Behavior** | 1. Payment is processed successfully for $0.01. 2. No "amount too small" or "zero amount" error is raised. 3. Transaction fees (if any) are clearly shown; the system warns if fees exceed the payment amount. 4. Invoice INV-2026-02200 is marked as "Paid". 5. Payment receipt and reports display "$0.01" correctly, not "$0.00" or "$0.10". |
| **Priority**      | Low |
| **Severity**      | Minor |

---

## 3. Edge Cases for US-REQ04-002: Payment Status Tracking and Reconciliation

### EC-US013-001: Partial Payment Response from Gateway

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US013-001 |
| **Linked Story**  | US-REQ04-002 |
| **Title**         | Gateway returns a partial payment confirmation |
| **Description**   | The gateway processes a payment but only debits a partial amount (e.g., due to a beneficiary bank limit). The gateway returns a success status but the settled amount is less than the requested amount. The system must detect the discrepancy and handle the remaining balance. |
| **Preconditions** | 1. Invoice INV-2026-01500 for vendor "Continental Steel GmbH" is approved (amount: $150,000.00, currency: USD). 2. Gateway processes the payment but the beneficiary bank caps a single transfer at $100,000.00. 3. Gateway returns: `status: "partial_success", amount_settled: 100000.00, amount_requested: 150000.00`. |
| **Steps**         | 1. Payment for INV-2026-01500 is initiated. 2. Gateway returns partial success response. 3. System parses the response and detects `amount_settled != amount_requested`. |
| **Expected Behavior** | 1. System records a partial payment of $100,000.00 against INV-2026-01500. 2. Invoice status is updated to "Partially Paid" with outstanding balance of $50,000.00. 3. A reconciliation discrepancy record is created automatically. 4. Finance team receives a notification: "Partial payment received for INV-2026-01500. Settled: $100,000.00 / Requested: $150,000.00. Remaining: $50,000.00." 5. The system queues or allows manual initiation of a follow-up payment for $50,000.00. 6. Audit log captures the partial settlement details and gateway response payload. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US013-002: Gateway Returns Ambiguous Response (Neither Success Nor Failure)

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US013-002 |
| **Linked Story**  | US-REQ04-002 |
| **Title**         | Gateway response is ambiguous -- status code is unrecognized |
| **Description**   | The payment gateway returns an HTTP 200 response, but the response body contains an unexpected or unrecognized status value (e.g., `"status": "pending_review"` or `"status": "unknown"`). The system cannot definitively classify the payment as successful or failed. |
| **Preconditions** | 1. Invoice INV-2026-01888 for vendor "Pacific Rim Electronics" is approved (amount: $34,500.00, currency: USD). 2. Gateway returns: `HTTP 200`, body: `{"transaction_id": "GW-99887766", "status": "pending_review", "message": "Transaction requires manual review"}`. |
| **Steps**         | 1. Payment for INV-2026-01888 is initiated. 2. Gateway returns HTTP 200 with unrecognized status "pending_review". 3. System attempts to map "pending_review" to a known internal status. |
| **Expected Behavior** | 1. System recognizes the status as unmapped and sets the internal payment status to "Requires Investigation". 2. The system does NOT assume success or failure. 3. Invoice status is updated to "Payment Under Review". 4. A high-priority alert is sent to the finance team and system admin with the full gateway response. 5. A scheduled job polls the gateway for a final status on transaction GW-99887766 at configurable intervals (e.g., every 15 minutes for up to 24 hours). 6. Audit log records the raw gateway response and the "unmapped status" classification. 7. If the polling resolves the status, the payment and invoice are updated automatically. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US013-003: Approval Reversed After Payment Initiation

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US013-003 |
| **Linked Story**  | US-REQ04-002 |
| **Title**         | Invoice approval is reversed while payment is in progress |
| **Description**   | An invoice is approved and payment is initiated. While the payment is being processed by the gateway (status: "In Progress"), an admin reverses the invoice approval due to a detected error (e.g., duplicate invoice, incorrect amount). The system must handle the conflict between an active payment and a revoked approval. |
| **Preconditions** | 1. Invoice INV-2026-00650 for vendor "Atlas Engineering" is approved (amount: $18,750.00, currency: USD). 2. Payment has been initiated and is currently "In Progress" at the gateway. 3. An admin has access to reverse approvals. |
| **Steps**         | 1. Payment for INV-2026-00650 is initiated and is in-flight at the gateway. 2. Admin navigates to the invoice and clicks "Reverse Approval". 3. System detects that a payment is currently in progress for this invoice. |
| **Expected Behavior** | 1. System blocks the approval reversal and displays: "Cannot reverse approval. A payment is currently in progress for this invoice (Transaction: TXN-20260411-00650). Please wait for the payment to complete or cancel the payment first." 2. If the system supports payment cancellation, it offers the option to cancel the in-flight payment before reversing approval. 3. If the payment has already succeeded by the time reversal is attempted, the system advises: "Payment has been completed. A refund must be initiated instead of approval reversal." 4. Under no circumstance does the system allow an orphaned state where the payment succeeds but the invoice is unapproved. 5. Audit log records the attempted reversal and the system's blocking action. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US013-004: Concurrent Payment Requests for the Same Invoice

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US013-004 |
| **Linked Story**  | US-REQ04-002 |
| **Title**         | Two users simultaneously initiate payment for the same invoice |
| **Description**   | Two finance team members open the same approved invoice in separate browser sessions and both click "Initiate Payment" within milliseconds of each other. The system must enforce mutual exclusion to prevent double payment. |
| **Preconditions** | 1. Invoice INV-2026-01345 for vendor "Titan Manufacturing" is approved (amount: $42,000.00, currency: USD). 2. User A (finance_user_01) and User B (finance_user_02) both have the invoice detail page open. 3. No payment has been initiated yet. |
| **Steps**         | 1. User A clicks "Initiate Payment" at 14:30:00.100. 2. User B clicks "Initiate Payment" at 14:30:00.150 (50ms later). 3. Both requests arrive at the server. |
| **Expected Behavior** | 1. The system acquires a distributed lock (or uses optimistic concurrency control) on invoice INV-2026-01345 for payment initiation. 2. User A's request acquires the lock first and proceeds to initiate payment. 3. User B's request fails to acquire the lock and receives an error: "Payment has already been initiated for this invoice by another user. Please refresh the page." 4. Only one payment request is sent to the gateway. 5. Audit log records both attempts, noting the second was blocked by concurrency control. 6. The invoice detail page for User B refreshes to show the updated payment status. |
| **Priority**      | High |
| **Severity**      | Critical |

---

### EC-US013-005: Gateway Webhook Arrives Before Synchronous Response

| Field             | Details |
|-------------------|---------|
| **Edge Case ID**  | EC-US013-005 |
| **Linked Story**  | US-REQ04-002 |
| **Title**         | Asynchronous webhook notification arrives before the synchronous API response |
| **Description**   | The payment gateway sends an asynchronous webhook confirming payment success before the synchronous HTTP response is returned to the system. This race condition can cause conflicting status updates if not handled with proper ordering. |
| **Preconditions** | 1. Invoice INV-2026-01999 for vendor "Southern Cross Logistics" is approved (amount: $7,890.00, currency: USD). 2. Gateway is configured to send both synchronous responses and asynchronous webhooks. 3. Due to network latency, the webhook arrives 2 seconds before the synchronous response. |
| **Steps**         | 1. Payment for INV-2026-01999 is initiated. 2. Gateway processes the payment and dispatches webhook at T+3s. 3. Webhook arrives at the system at T+4s with `status: "success"`, `transaction_id: "GW-55443322"`. 4. Synchronous HTTP response arrives at T+6s with the same `status: "success"`. |
| **Expected Behavior** | 1. The webhook handler processes the success notification and updates the payment status to "Paid". 2. When the synchronous response arrives, the system detects that the payment is already marked "Paid" for transaction GW-55443322. 3. The synchronous response is treated as a no-op confirmation and does not create a duplicate record or trigger duplicate notifications. 4. Only one "Payment Successful" notification is sent to the finance team and vendor. 5. Audit log records both events with timestamps and notes: "Webhook processed before synchronous response; duplicate suppressed." |
| **Priority**      | Medium |
| **Severity**      | Major |

---

## 4. Summary Matrix

| Edge Case ID  | Title                                              | Priority | Severity |
|---------------|----------------------------------------------------|----------|----------|
| EC-US012-001  | Gateway down during all 3 retry attempts           | High     | Critical |
| EC-US012-002  | Timeout then delayed success (potential duplicate)  | High     | Critical |
| EC-US012-003  | Duplicate payment after system restart              | High     | Critical |
| EC-US012-004  | Currency mismatch between invoice and gateway       | Medium   | Major    |
| EC-US012-005  | Vendor bank details missing/invalid                 | High     | Major    |
| EC-US012-006  | Very large payment amount ($999,999,999.99)         | Medium   | Major    |
| EC-US012-007  | Minimum payment amount ($0.01)                      | Low      | Minor    |
| EC-US013-001  | Partial payment response from gateway               | High     | Critical |
| EC-US013-002  | Ambiguous gateway response                          | High     | Critical |
| EC-US013-003  | Approval reversed after payment initiation          | High     | Critical |
| EC-US013-004  | Concurrent payment requests for same invoice        | High     | Critical |
| EC-US013-005  | Webhook arrives before synchronous response         | Medium   | Major    |

---

## 5. Test Data Reference

| Data Element            | Value                          | Used In                     |
|-------------------------|--------------------------------|-----------------------------|
| Invoice INV-2026-00451  | $12,450.00 USD                 | EC-US012-001                |
| Invoice INV-2026-00780  | $8,320.50 USD                  | EC-US012-002                |
| Invoice INV-2026-01102  | $5,675.00 USD                  | EC-US012-003                |
| Invoice INV-2026-00333  | 9,50,000.00 INR                | EC-US012-004                |
| Invoice INV-2026-00912  | $22,100.00 USD                 | EC-US012-005                |
| Invoice INV-2026-00001  | $999,999,999.99 USD            | EC-US012-006                |
| Invoice INV-2026-02200  | $0.01 USD                      | EC-US012-007                |
| Invoice INV-2026-01500  | $150,000.00 USD                | EC-US013-001                |
| Invoice INV-2026-01888  | $34,500.00 USD                 | EC-US013-002                |
| Invoice INV-2026-00650  | $18,750.00 USD                 | EC-US013-003                |
| Invoice INV-2026-01345  | $42,000.00 USD                 | EC-US013-004                |
| Invoice INV-2026-01999  | $7,890.00 USD                  | EC-US013-005                |
| Idempotency Key Pattern | `IDEM-YYYYMMDD-INVNO-SEQNO`   | EC-US012-002, EC-US012-003  |
| Transaction ID Pattern  | `TXN-YYYYMMDD-INVNO`          | EC-US012-003, EC-US013-003  |
| Gateway Transaction ID  | `GW-XXXXXXXX`                  | EC-US013-002, EC-US013-005  |

---

*End of document.*
