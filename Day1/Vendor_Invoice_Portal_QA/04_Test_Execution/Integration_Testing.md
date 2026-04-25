# Integration Testing - B2B Vendor Invoice Management Portal

**Project:** B2B Vendor Invoice Management Portal
**Phase:** Test Execution - Integration Testing
**Prepared By:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## Table of Contents

1. [Overview](#1-overview)
2. [Payment Gateway Integration](#2-payment-gateway-integration)
3. [Email Service Integration](#3-email-service-integration)
4. [Purchase Order (PO) System Integration](#4-purchase-order-po-system-integration)
5. [Mock vs Real Service Strategy](#5-mock-vs-real-service-strategy)
6. [Overall Integration Testing Summary](#6-overall-integration-testing-summary)

---

## 1. Overview

This document covers integration testing between the Vendor Invoice Management Portal and its external dependencies: the Payment Gateway, Email Service, and Purchase Order (PO) System. Each integration is tested for success, failure, timeout, and unexpected data scenarios.

### Integration Landscape

```
                    +------------------------------------------+
                    |   Vendor Invoice Management Portal       |
                    |                                          |
                    |  +----------+  +----------+  +--------+ |
                    |  | Invoice  |  | Approval |  | Report | |
                    |  | Module   |  | Module   |  | Module | |
                    |  +----+-----+  +----+-----+  +---+----+ |
                    |       |             |            |        |
                    +-------|-------------|------------|--------+
                            |             |            |
              +-------------+    +--------+    +-------+
              |                  |              |
              v                  v              v
     +-----------------+ +-------------+ +-------------+
     | Payment Gateway | | Email       | | PO System   |
     | (Stripe/PayPal) | | Service     | | (ERP)       |
     |                 | | (SendGrid)  | |             |
     +-----------------+ +-------------+ +-------------+
```

---

## 2. Payment Gateway Integration

### 2.1 Integration Boundary Diagram

```
+---------------------+          +------------------------+
|  Invoice Portal     |          |   Payment Gateway      |
|                     |          |   (Stripe / PayPal)    |
|  +---------------+  |  HTTPS   |  +------------------+  |
|  | Payment       |--|--------->|  | Payment API      |  |
|  | Service Layer |  |  REST    |  | /v1/charges      |  |
|  +-------+-------+  |          |  | /v1/refunds      |  |
|          |          |          |  +--------+---------+  |
|  +-------v-------+  |  Webhook |  +--------+---------+  |
|  | Webhook       |<-|---------|  | Event             |  |
|  | Listener      |  |  POST   |  | Dispatcher        |  |
|  +-------+-------+  |          |  +------------------+  |
|          |          |          |                        |
|  +-------v-------+  |          |                        |
|  | Payment DB    |  |          |                        |
|  | (status,txn)  |  |          |                        |
|  +---------------+  |          |                        |
+---------------------+          +------------------------+

Data Flow:
  1. Portal sends payment request --> Gateway API
  2. Gateway processes and returns transaction ID
  3. Gateway sends webhook for async status updates
  4. Portal updates payment status in database
```

### 2.2 Test Scenarios

| TC ID           | Scenario                                  | Description                                                                | Expected Result                                              | Status  | Defects Found |
|-----------------|-------------------------------------------|----------------------------------------------------------------------------|--------------------------------------------------------------|---------|---------------|
| TC-US004-INT01  | Successful payment processing             | Submit payment for approved invoice with valid payment method              | Payment processed; status updated to "Paid"; transaction ID stored | Not Run |               |
| TC-US004-INT02  | Payment declined - insufficient funds     | Submit payment with card having insufficient funds                         | Payment fails gracefully; status "Payment Failed"; user notified | Not Run |               |
| TC-US004-INT03  | Payment declined - expired card           | Submit payment with expired payment method                                | Appropriate error returned; user prompted to update payment method | Not Run |               |
| TC-US004-INT04  | Payment gateway timeout                   | Simulate gateway response timeout (> 30 seconds)                          | Retry mechanism triggered; payment status set to "Pending"; alert generated | Not Run |               |
| TC-US004-INT05  | Payment gateway unavailable (5xx)         | Simulate gateway returning 500/503 error                                  | Circuit breaker activates; payment queued for retry; user notified | Not Run |               |
| TC-US004-INT06  | Webhook - payment confirmed               | Gateway sends webhook confirming successful payment                       | Payment status updated to "Confirmed"; receipt generated     | Not Run |               |
| TC-US004-INT07  | Webhook - payment reversed/refunded       | Gateway sends webhook for refund/chargeback                               | Payment status updated to "Refunded"; admin alerted          | Not Run |               |
| TC-US004-INT08  | Webhook - invalid signature               | Receive webhook with tampered/invalid signature                           | Webhook rejected; event logged as suspicious                 | Not Run |               |
| TC-US004-INT09  | Duplicate payment prevention              | Attempt to submit payment for invoice already paid                        | Duplicate blocked; original payment reference returned       | Not Run |               |
| TC-US004-INT10  | Unexpected response format                | Gateway returns malformed JSON or unexpected field structure               | Error handled gracefully; payment not processed; error logged | Not Run |               |
| TC-US004-INT11  | Partial payment handling                  | Submit partial payment against total invoice amount                       | Partial recorded; remaining balance calculated correctly     | Not Run |               |
| TC-US005-INT01  | Payment triggered after final approval    | Invoice moves through complete approval chain; payment auto-initiated     | Payment request sent to gateway after last approval step     | Not Run |               |

### 2.3 Result Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 12    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 12    |

---

## 3. Email Service Integration

### 3.1 Integration Boundary Diagram

```
+---------------------+          +------------------------+
|  Invoice Portal     |          |   Email Service        |
|                     |          |   (SendGrid / SES)     |
|  +---------------+  |  HTTPS   |  +------------------+  |
|  | Notification  |--|--------->|  | Email API        |  |
|  | Service       |  |  REST    |  | /v3/mail/send    |  |
|  +-------+-------+  |          |  +--------+---------+  |
|          |          |          |           |            |
|  +-------v-------+  |          |  +--------v---------+  |
|  | Email         |  |  Webhook |  | Delivery         |  |
|  | Event Log     |<-|---------|  | Tracking         |  |
|  +-------+-------+  |  POST   |  +------------------+  |
|          |          |          |                        |
|  +-------v-------+  |          |                        |
|  | Template      |  |          |                        |
|  | Engine        |  |          |                        |
|  +---------------+  |          |                        |
+---------------------+          +------------------------+

Data Flow:
  1. Portal event triggers notification (invoice submitted, approved, etc.)
  2. Notification service renders template and sends via Email API
  3. Email service delivers and sends webhook for delivery status
  4. Portal logs delivery confirmation or bounce
```

### 3.2 Test Scenarios

| TC ID           | Scenario                                  | Description                                                                | Expected Result                                              | Status  | Defects Found |
|-----------------|-------------------------------------------|----------------------------------------------------------------------------|--------------------------------------------------------------|---------|---------------|
| TC-US004-EML01  | Invoice submission confirmation email     | Vendor submits invoice; confirmation email triggered                       | Email sent to vendor with invoice details and reference number | Not Run |               |
| TC-US004-EML02  | Invoice received notification to approver | Invoice submitted; notification sent to assigned approver                  | Approver receives email with invoice summary and action link | Not Run |               |
| TC-US005-EML01  | Invoice approved notification             | Approver approves invoice; vendor notified via email                       | Vendor receives approval confirmation with expected payment date | Not Run |               |
| TC-US005-EML02  | Invoice rejected notification             | Approver rejects invoice; vendor notified with rejection reason            | Vendor receives rejection email with reason and resubmission instructions | Not Run |               |
| TC-US005-EML03  | Email service timeout                     | Simulate email service response timeout (> 10 seconds)                    | Email queued for retry; business workflow not blocked         | Not Run |               |
| TC-US005-EML04  | Email service unavailable (5xx)           | Simulate email service returning 500 error                                | Email queued for retry; retry up to 3 times with backoff     | Not Run |               |
| TC-US005-EML05  | Invalid recipient email address           | Trigger email to malformed/nonexistent email address                      | Bounce handled; notification logged; admin alerted           | Not Run |               |
| TC-US005-EML06  | Email delivery webhook - delivered        | Email service sends webhook confirming delivery                           | Delivery status updated in notification log                  | Not Run |               |
| TC-US005-EML07  | Email delivery webhook - bounced          | Email service sends webhook for hard bounce                               | Bounce recorded; vendor email flagged for review             | Not Run |               |
| TC-US005-EML08  | Email template rendering with special chars | Invoice with special characters (&, <, >, quotes) in description        | Email renders correctly without broken HTML or encoding issues | Not Run |               |
| TC-US004-EML03  | Payment confirmation email                | Payment processed; receipt email sent to vendor                           | Email contains payment amount, transaction ID, and receipt PDF | Not Run |               |
| TC-US005-EML09  | Unexpected response payload               | Email API returns unexpected JSON structure                               | Error logged; email queued for manual review; no crash       | Not Run |               |

### 3.3 Result Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 12    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 12    |

---

## 4. Purchase Order (PO) System Integration

### 4.1 Integration Boundary Diagram

```
+---------------------+          +------------------------+
|  Invoice Portal     |          |   PO / ERP System      |
|                     |          |   (SAP / Oracle)       |
|  +---------------+  |  HTTPS   |  +------------------+  |
|  | PO Validation |--|--------->|  | PO Lookup API    |  |
|  | Service       |  |  REST    |  | /api/po/{poNum}  |  |
|  +-------+-------+  |          |  +--------+---------+  |
|          |          |          |           |            |
|  +-------v-------+  |  Sync    |  +--------v---------+  |
|  | Invoice-PO    |<-|---------|  | PO Master Data   |  |
|  | Matching      |  |  Batch   |  | (items, amounts, |  |
|  | Engine        |  |          |  |  vendors, dates) |  |
|  +-------+-------+  |          |  +------------------+  |
|          |          |          |                        |
|  +-------v-------+  |          |                        |
|  | 3-Way Match   |  |          |                        |
|  | (PO+Invoice+  |  |          |                        |
|  |  GRN)         |  |          |                        |
|  +---------------+  |          |                        |
+---------------------+          +------------------------+

Data Flow:
  1. Vendor enters PO number on invoice form
  2. Portal validates PO exists and is open via PO Lookup API
  3. Invoice line items matched against PO line items (3-way match)
  4. Discrepancies flagged for manual review
  5. Batch sync keeps PO data current
```

### 4.2 Test Scenarios

| TC ID           | Scenario                                  | Description                                                                | Expected Result                                              | Status  | Defects Found |
|-----------------|-------------------------------------------|----------------------------------------------------------------------------|--------------------------------------------------------------|---------|---------------|
| TC-US004-PO01   | Valid PO number lookup                    | Vendor enters valid, open PO number during invoice creation                | PO details retrieved; line items pre-populated for matching  | Not Run |               |
| TC-US004-PO02   | Invalid PO number                         | Vendor enters PO number that does not exist in ERP                        | Error message "PO not found"; invoice creation blocked       | Not Run |               |
| TC-US004-PO03   | Closed/Cancelled PO                       | Vendor enters PO number that is closed or cancelled                       | Error message "PO is closed"; invoice creation blocked       | Not Run |               |
| TC-US004-PO04   | PO amount mismatch                        | Invoice total exceeds PO authorized amount                                | Warning displayed; invoice flagged for manual review         | Not Run |               |
| TC-US004-PO05   | 3-way match success                       | Invoice, PO, and Goods Receipt Note all align                             | Match confirmed; invoice proceeds to approval workflow       | Not Run |               |
| TC-US004-PO06   | 3-way match failure - quantity mismatch   | Invoice quantity differs from PO and GRN quantities                       | Discrepancy flagged; routed to exception handling queue      | Not Run |               |
| TC-US004-PO07   | PO system timeout                         | Simulate PO system response timeout (> 15 seconds)                        | Timeout handled; user informed; option to retry or save draft | Not Run |               |
| TC-US004-PO08   | PO system unavailable (5xx)               | Simulate PO system returning 500/503 error                                | Graceful degradation; user can save invoice as draft; alert sent | Not Run |               |
| TC-US005-PO01   | PO already fully invoiced                 | Vendor attempts to create invoice against fully consumed PO               | Error "PO fully invoiced"; remaining balance shown as $0     | Not Run |               |
| TC-US005-PO02   | Partial PO invoicing                      | Invoice for partial amount of PO; remaining balance updated               | Remaining PO balance calculated correctly; partial accepted  | Not Run |               |
| TC-US004-PO09   | Unexpected data format from PO system     | PO API returns malformed JSON or missing required fields                  | Error handled gracefully; fallback to manual PO entry; logged | Not Run |               |
| TC-US004-PO10   | PO data sync - batch update               | Nightly batch sync updates PO master data                                 | Portal PO cache updated; stale data cleared; sync log created | Not Run |               |
| TC-US005-PO03   | PO currency mismatch                      | Invoice currency differs from PO currency                                 | Warning displayed; conversion rate shown; requires approver override | Not Run |               |

### 4.3 Result Summary

| Metric         | Count |
|----------------|-------|
| Total Tests    | 13    |
| Passed         | 0     |
| Failed         | 0     |
| Blocked        | 0     |
| Not Run        | 13    |

---

## 5. Mock vs Real Service Strategy

### 5.1 Overview

Integration testing uses a phased approach, starting with mocked services in lower environments and progressing to real service endpoints in staging and pre-production.

### 5.2 Strategy Matrix

| Integration        | Development (Local) | QA Environment       | Staging             | Pre-Production       |
|--------------------|---------------------|----------------------|---------------------|----------------------|
| Payment Gateway    | WireMock stubs      | Stripe Test Mode     | Stripe Test Mode    | Stripe Live (sandbox)|
| Email Service      | MailHog (local SMTP)| SendGrid sandbox     | SendGrid sandbox    | SendGrid production  |
| PO System (ERP)    | Mock API (JSON Server)| Mock API with realistic data | ERP test instance | ERP staging instance |

### 5.3 Mock Service Details

#### Payment Gateway Mocks

| Mock Scenario                  | Mock Configuration                                           | Trigger                        |
|-------------------------------|--------------------------------------------------------------|--------------------------------|
| Successful payment            | Return 200 with transaction ID and "succeeded" status        | Card number ending in 4242     |
| Declined - insufficient funds | Return 402 with "card_declined" error code                   | Card number ending in 0002     |
| Gateway timeout               | WireMock fixed delay of 35 seconds                           | Card number ending in 9999     |
| Server error                  | Return 500 with "internal_error"                             | Card number ending in 5000     |
| Webhook - payment confirmed   | POST to webhook URL with valid signature after 5s delay      | Triggered by successful charge |
| Webhook - invalid signature   | POST to webhook URL with tampered signature                  | Manual trigger                 |

#### Email Service Mocks

| Mock Scenario           | Mock Configuration                                    | Trigger                     |
|------------------------|-------------------------------------------------------|-----------------------------|
| Successful delivery    | MailHog captures email; return 202 Accepted           | Any valid email address     |
| Bounce                 | Return 202 then send bounce webhook after 2s          | Email to bounce@test.com    |
| Service timeout        | WireMock fixed delay of 15 seconds                    | Email to timeout@test.com   |
| Service error          | Return 500 Internal Server Error                      | Email to error@test.com     |

#### PO System Mocks

| Mock Scenario           | Mock Configuration                                    | Trigger                     |
|------------------------|-------------------------------------------------------|-----------------------------|
| Valid PO               | Return 200 with complete PO data (items, amounts)     | PO numbers PO-1000 to PO-1099 |
| PO not found           | Return 404 with "PO not found" message                | PO numbers PO-9000 to PO-9099 |
| Closed PO              | Return 200 with status "CLOSED"                       | PO numbers PO-8000 to PO-8099 |
| Fully invoiced PO      | Return 200 with remaining_balance = 0                 | PO numbers PO-7000 to PO-7099 |
| System timeout         | JSON Server delay of 20 seconds                       | PO numbers PO-6000 to PO-6099 |
| Malformed response     | Return 200 with invalid JSON structure                | PO number PO-5555           |

### 5.4 Transition Criteria (Mock to Real)

| Checkpoint                                                      | Required |
|-----------------------------------------------------------------|----------|
| All mock-based integration tests pass                           | Yes      |
| Real service test credentials/accounts provisioned              | Yes      |
| Network connectivity to real service endpoints verified         | Yes      |
| Rate limits and quotas understood and accounted for             | Yes      |
| Rollback plan documented in case real service tests fail        | Yes      |
| Test data cleanup procedures defined for real service           | Yes      |

---

## 6. Overall Integration Testing Summary

### 6.1 Dashboard

| Integration Area     | Total Tests | Passed | Failed | Blocked | Not Run | Status      |
|----------------------|-------------|--------|--------|---------|---------|-------------|
| Payment Gateway      | 12          | 0      | 0      | 0       | 12      | Not Started |
| Email Service        | 12          | 0      | 0      | 0       | 12      | Not Started |
| PO System            | 13          | 0      | 0      | 0       | 13      | Not Started |
| **Grand Total**      | **37**      | **0**  | **0**  | **0**   | **37**  | **Not Started** |

### 6.2 Defect Summary

| Severity | Open | In Progress | Resolved | Closed | Total |
|----------|------|-------------|----------|--------|-------|
| Critical |  0   |      0      |    0     |   0    |   0   |
| High     |  0   |      0      |    0     |   0    |   0   |
| Medium   |  0   |      0      |    0     |   0    |   0   |
| Low      |  0   |      0      |    0     |   0    |   0   |

### 6.3 Environment Dependencies

| Dependency             | Status     | Owner          | Notes                    |
|-----------------------|------------|----------------|--------------------------|
| Payment Gateway sandbox| Not Ready  | DevOps         | Awaiting API credentials |
| Email service sandbox  | Not Ready  | DevOps         | Awaiting domain verification |
| PO system test instance| Not Ready  | ERP Team       | Awaiting test data setup |
| Mock server setup      | Not Ready  | QA Team        | WireMock + JSON Server   |
| Webhook endpoint config| Not Ready  | DevOps         | Ngrok or dedicated URL   |

### 6.4 Sign-Off

| Role                  | Name | Signature | Date |
|-----------------------|------|-----------|------|
| QA Lead               |      |           |      |
| Integration Architect |      |           |      |
| DevOps Lead           |      |           |      |
| Product Owner         |      |           |      |

---

*Document maintained by QA Team. Update after each test execution cycle.*
