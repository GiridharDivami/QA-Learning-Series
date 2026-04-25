# Edge Cases -- REQ-05: Email Notifications

**Module:** B2B Vendor Invoice Management Portal
**Requirement:** REQ-05 -- Email Notifications
**Document ID:** EC-REQ05
**Last Updated:** 2026-04-11
**Author:** QA Team

---

## Linked User Stories

| Story ID | Story Title |
|---|---|
| US-REQ05-001 | Vendor receives email notification on invoice status change |
| US-REQ05-002 | AP team receives email notification on new invoice submission |

---

## Edge Cases for US-REQ05-001 (Vendor Notification on Status Change)

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-001 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Vendor email address is invalid or bounces |
| **Description** | A vendor's registered email address is syntactically valid but the mailbox does not exist or the domain's MX record is unreachable, causing a hard bounce when the system attempts to send a status-change notification. |
| **Preconditions** | Vendor "Orion Supplies Ltd." is registered with email `ap-team@orionsupplies.invalidtld`. Invoice INV-2026-08831 exists in status "Under Review". |
| **Steps** | 1. AP user changes invoice INV-2026-08831 status from "Under Review" to "Approved". 2. System triggers email notification to `ap-team@orionsupplies.invalidtld`. 3. SMTP server returns a 550 hard bounce. 4. Observe the notification audit log and any admin alerts. |
| **Expected Behavior** | The system must log the bounce event with timestamp, recipient address, and bounce code. An alert or flag must appear in the Admin notification dashboard indicating delivery failure. The invoice status change itself must not be rolled back. The system should not silently discard the failure. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-002 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Email service is down -- notifications must be queued and retried |
| **Description** | The outbound email service (e.g., SMTP relay or third-party provider such as SendGrid) is temporarily unavailable when a status change triggers a notification. The system must queue the email and retry delivery after the service recovers. |
| **Preconditions** | Email service is deliberately taken offline or returns 503/timeout. Invoice INV-2026-09102 belongs to vendor "BluePeak Manufacturing" with a valid email `invoices@bluepeak.com`. |
| **Steps** | 1. Simulate email service outage (disable SMTP relay or mock a 503 response). 2. AP user changes INV-2026-09102 status from "Under Review" to "Rejected" with reason "Duplicate submission". 3. Observe the system's immediate behavior. 4. Restore the email service after 10 minutes. 5. Monitor whether the queued notification is delivered. |
| **Expected Behavior** | The status change completes successfully in the portal. The notification is placed in a retry queue with an exponential backoff strategy (e.g., retry at 1 min, 5 min, 15 min). After the email service recovers, the notification is delivered. The notification audit log records the initial failure, each retry attempt, and the eventual success. If retries exhaust (e.g., after 3 attempts over 1 hour), the system raises an admin alert. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-003 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Rapid successive status changes generate excessive emails |
| **Description** | An invoice transitions through multiple statuses in rapid succession (Submitted -> Under Review -> Approved -> Paid within seconds), potentially flooding the vendor's inbox with redundant notifications. |
| **Preconditions** | Invoice INV-2026-07450 belongs to vendor "CedarWorks Inc." (`billing@cedarworks.com`). Invoice is in "Submitted" status. An automated or batch approval workflow is configured. |
| **Steps** | 1. Trigger a batch workflow that moves INV-2026-07450 through statuses: Submitted -> Under Review (T+0s) -> Approved (T+2s) -> Paid (T+5s). 2. Count the number of emails received at `billing@cedarworks.com` within 60 seconds. 3. Inspect email content for each received message. |
| **Expected Behavior** | The system should implement notification debouncing or coalescing. Instead of sending 3 separate emails within 5 seconds, the system should either: (a) send a single consolidated email reflecting the final status "Paid" after a brief debounce window (e.g., 30 seconds), or (b) send at most one email per status with clear timestamps. The behavior must be documented and configurable. No more than 2 emails should arrive for this rapid sequence. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-004 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Notification contains another vendor's invoice data (data leakage) |
| **Description** | Due to a race condition or template variable mis-binding, a notification email sent to Vendor A contains invoice details (invoice number, amount, PO reference) belonging to Vendor B. This constitutes a data leakage incident. |
| **Preconditions** | Two invoices are processed simultaneously: INV-2026-06001 for vendor "Apex Logistics" (`finance@apexlogistics.com`, amount $14,320.00) and INV-2026-06002 for vendor "Meridian Tech" (`accounts@meridiantech.com`, amount $87,550.00). Both transition to "Approved" at the same instant via batch processing. |
| **Steps** | 1. Execute a batch approval that changes both INV-2026-06001 and INV-2026-06002 to "Approved" in the same transaction or near-simultaneously. 2. Capture the email delivered to `finance@apexlogistics.com`. 3. Verify that every data field in the email (invoice number, amount, vendor name, PO number) belongs exclusively to Apex Logistics. 4. Repeat verification for `accounts@meridiantech.com`. |
| **Expected Behavior** | Each vendor's email must contain only their own invoice data. The email to Apex Logistics must show INV-2026-06001 / $14,320.00 and must not reference INV-2026-06002, $87,550.00, or "Meridian Tech". Template rendering must be thread-safe. Any cross-contamination is a P0 security defect. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-005 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Email deep link clicked after user session has expired |
| **Description** | A vendor clicks the "View Invoice" deep link in a notification email after their portal session has expired or they were never logged in. The system must handle authentication gracefully and redirect to the intended invoice after login. |
| **Preconditions** | Vendor user `jsmith@deltasupply.com` has no active session. Email notification for INV-2026-05510 contains a deep link: `https://portal.example.com/invoices/INV-2026-05510?ref=email`. Session timeout is 30 minutes. |
| **Steps** | 1. Vendor receives notification email for invoice INV-2026-05510. 2. Vendor waits 2 hours (well beyond session timeout). 3. Vendor clicks the deep link in the email. 4. Observe the redirect behavior. 5. Vendor logs in with valid credentials. 6. Observe the post-login redirect. |
| **Expected Behavior** | Clicking the deep link must redirect to the login page with a `returnUrl` parameter preserving the original invoice path. After successful authentication, the user must be redirected directly to the invoice detail page for INV-2026-05510, not to the dashboard or home page. The deep link must not expose any invoice data before authentication. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-006 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Vendor changes email address between invoice submission and notification trigger |
| **Description** | A vendor updates their registered email address in the portal profile after submitting an invoice but before the AP team changes the invoice status. The notification should be sent to the current (updated) email address, not the one on file at submission time. |
| **Preconditions** | Vendor "NorthStar Freight" submits INV-2026-04401 while registered email is `old-billing@northstarfreight.com`. Before AP review, vendor updates email to `new-billing@northstarfreight.com`. |
| **Steps** | 1. Vendor submits INV-2026-04401 with email on file: `old-billing@northstarfreight.com`. 2. Vendor navigates to Profile Settings and updates email to `new-billing@northstarfreight.com`, confirms the change. 3. AP user approves INV-2026-04401. 4. Check which email address receives the "Approved" notification. |
| **Expected Behavior** | The notification must be sent to the current email address `new-billing@northstarfreight.com` at the time of the status change event, not the email on record at submission time. The notification audit log must record the recipient address used. If the system caches email addresses, the cache must be invalidated on profile update. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-007 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Email content with very long invoice number and vendor name -- truncation risk |
| **Description** | When invoice metadata contains unusually long values, the email subject line and body may truncate content, breaking readability or hiding critical information. |
| **Preconditions** | Vendor name: "International Consolidated Heavy Industrial Equipment & Machinery Supplies Corporation of North America" (103 characters). Invoice number: "INV-2026-PLNT04-WH07-REGION-WEST-0000000012345" (47 characters). Invoice INV-2026-PLNT04-WH07-REGION-WEST-0000000012345 status changed to "Approved". |
| **Steps** | 1. Register a vendor with the 103-character name above. 2. Create an invoice with the 47-character invoice number above. 3. Trigger a status change to "Approved". 4. Inspect the received email: subject line, body text, and any tabular data. 5. Check rendering in Gmail, Outlook (desktop and mobile), and Apple Mail. |
| **Expected Behavior** | The email subject line must not exceed 255 characters total and must not truncate the invoice number. The email body must display the full vendor name and invoice number without truncation. If the subject must be shortened, it should use an ellipsis and the full values must appear in the body. Layout must not break in any major email client. No data should overflow table cells or be cut off. |
| **Priority** | Low |
| **Severity** | Minor |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-008 |
| **Linked Story** | US-REQ05-001 |
| **Title** | Notification triggered at exactly midnight across timezone boundary |
| **Description** | An invoice status change occurs at exactly 00:00:00 UTC, which may correspond to the previous business day in the vendor's local timezone (e.g., 7:00 PM EST). The email timestamp and any date references in the notification body must correctly reflect the appropriate date context. |
| **Preconditions** | System server timezone: UTC. Vendor "Pacific Rim Trading Co." is based in timezone America/Los_Angeles (UTC-7). AP user triggers status change at exactly 2026-04-12T00:00:00Z (which is 2026-04-11T17:00:00 PDT). |
| **Steps** | 1. At exactly 2026-04-12T00:00:00 UTC, AP user changes INV-2026-03320 to "Approved". 2. Inspect the notification email received by the vendor. 3. Check the date shown in the email body (e.g., "Your invoice was approved on..."). 4. Check the email's Date header. 5. Verify the audit log timestamp. |
| **Expected Behavior** | The email Date header must accurately reflect the send time. If the email body displays a human-readable date, it should either: (a) use the vendor's configured timezone and show "April 11, 2026 at 5:00 PM PDT", or (b) use UTC and clearly label it as such ("April 12, 2026 at 12:00 AM UTC"). The date must not be ambiguous or show the wrong calendar day without timezone context. Audit log must store UTC timestamp. |
| **Priority** | Medium |
| **Severity** | Minor |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US014-009 |
| **Linked Story** | US-REQ05-001 |
| **Title** | HTML injection in rejection reason text rendered in email body |
| **Description** | An AP user enters a rejection reason containing HTML or JavaScript tags. If the email template renders this content without sanitization, it could result in HTML injection, broken email layout, or in the worst case, executable scripts in email clients that allow it. |
| **Preconditions** | Invoice INV-2026-02215 belongs to vendor "Summit Engineering" (`accounts@summiteng.com`). AP user has permission to reject invoices with a free-text reason field. |
| **Steps** | 1. AP user rejects INV-2026-02215 with the following reason text: `<b>REJECTED</b><script>alert('xss')</script><img src="https://evil.example.com/track?vendor=summit" onerror="alert(1)">Reason: duplicate invoice &amp; invalid PO`. 2. Inspect the raw HTML source of the email received by `accounts@summiteng.com`. 3. Verify whether HTML tags are rendered, stripped, or escaped. 4. Check if the tracking pixel image URL is loaded. |
| **Expected Behavior** | All HTML tags in user-supplied content must be escaped or stripped before rendering in the email template. The email body must display the rejection reason as plain text: `<b>REJECTED</b><script>alert('xss')</script><img src=...>Reason: duplicate invoice & invalid PO`. No HTML tag should be interpreted by the email client. The tracking pixel must not load. Special characters like `&` must render correctly. |
| **Priority** | High |
| **Severity** | Critical |

---

## Edge Cases for US-REQ05-002 (AP Team Notification on New Submission)

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US015-001 |
| **Linked Story** | US-REQ05-002 |
| **Title** | AP team has 50 members -- email storm on every invoice submission |
| **Description** | When a vendor submits a new invoice, every member of the AP team receives a notification. With a large AP team (50 members), every single invoice submission triggers 50 emails. During peak periods (e.g., 200 invoices/day), this results in 10,000 emails/day to the AP team, overwhelming inboxes and potentially hitting email provider rate limits. |
| **Preconditions** | AP team "Accounts Payable - North America" has 50 active members, each with individual email addresses. Email rate limit with provider is 500 emails/hour. |
| **Steps** | 1. Configure AP team with 50 members. 2. Vendor submits invoice INV-2026-01100. 3. Measure the time to send all 50 notification emails. 4. Simulate a peak scenario: 20 vendors each submit 1 invoice within a 5-minute window (20 invoices x 50 recipients = 1,000 emails). 5. Observe email delivery rate, queue depth, and any throttling or failures. |
| **Expected Behavior** | The system should support configurable notification strategies for AP teams: (a) send to a team distribution list or shared mailbox instead of individual addresses, (b) allow role-based notification routing (e.g., only AP managers receive real-time alerts), or (c) provide a digest option (batch notifications every 15/30/60 minutes). Individual email delivery must not exceed the provider's rate limit. If rate limiting is hit, remaining emails must be queued, not dropped. System must log total emails sent per submission event. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US015-002 |
| **Linked Story** | US-REQ05-002 |
| **Title** | AP team member is deactivated but still in the notification recipient list |
| **Description** | An AP team member's account has been deactivated (e.g., employee left the company) but their email remains in the AP notification distribution list. The system must handle this gracefully and not send notifications to deactivated users. |
| **Preconditions** | AP team member `rjohnson@company.com` was deactivated on 2026-03-15. Their email remains in the AP notification group. Vendor submits INV-2026-01250 on 2026-04-11. |
| **Steps** | 1. Verify `rjohnson@company.com` account status is "Deactivated". 2. Vendor submits invoice INV-2026-01250. 3. Check the notification recipient list for this submission event. 4. Verify whether an email is sent to `rjohnson@company.com`. 5. Inspect the notification audit log. |
| **Expected Behavior** | The system must filter out deactivated users from the notification recipient list before sending. No email should be sent to `rjohnson@company.com`. The audit log should record that the user was skipped due to deactivated status. An admin report should flag that deactivated users exist in notification groups so the list can be cleaned up. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US015-003 |
| **Linked Story** | US-REQ05-002 |
| **Title** | Concurrent invoice submissions from multiple vendors -- notification ordering and completeness |
| **Description** | Multiple vendors submit invoices at the exact same moment. The AP team must receive a separate notification for each submission, and no notification should be lost or merged due to concurrency. |
| **Preconditions** | Three vendors submit invoices simultaneously: "Vendor A" submits INV-2026-00701, "Vendor B" submits INV-2026-00702, "Vendor C" submits INV-2026-00703. AP team has 5 members. Expected total emails: 15 (3 invoices x 5 recipients). |
| **Steps** | 1. Using load testing tools (or concurrent API calls), submit all three invoices within a 1-second window. 2. Wait 5 minutes for all notifications to be delivered. 3. Count the total emails received across all 5 AP team members. 4. Verify each AP member received exactly 3 emails, one per invoice. 5. Verify each email contains the correct invoice data (no cross-contamination). |
| **Expected Behavior** | All 15 emails must be delivered. Each email must reference the correct invoice number, vendor name, and amount. No email should be duplicated or missing. The notification queue must handle concurrent events without race conditions. Delivery order may vary, but completeness is mandatory. |
| **Priority** | High |
| **Severity** | Major |

---

## Summary Matrix

| Edge Case ID | Linked Story | Title | Priority | Severity |
|---|---|---|---|---|
| EC-US014-001 | US-REQ05-001 | Vendor email address is invalid/bounces | High | Major |
| EC-US014-002 | US-REQ05-001 | Email service is down -- queue and retry | High | Critical |
| EC-US014-003 | US-REQ05-001 | Rapid successive status changes -- excessive emails | Medium | Major |
| EC-US014-004 | US-REQ05-001 | Notification contains wrong vendor's data (data leakage) | High | Critical |
| EC-US014-005 | US-REQ05-001 | Email deep link clicked after session expired | High | Major |
| EC-US014-006 | US-REQ05-001 | Vendor changes email between submission and notification | Medium | Major |
| EC-US014-007 | US-REQ05-001 | Very long invoice number or vendor name -- truncation | Low | Minor |
| EC-US014-008 | US-REQ05-001 | Notification triggered at exactly midnight (timezone edge) | Medium | Minor |
| EC-US014-009 | US-REQ05-001 | HTML injection in rejection reason text in email body | High | Critical |
| EC-US015-001 | US-REQ05-002 | AP team with 50 members -- email storm | High | Major |
| EC-US015-002 | US-REQ05-002 | Deactivated AP member still in notification list | Medium | Major |
| EC-US015-003 | US-REQ05-002 | Concurrent submissions -- notification ordering and completeness | High | Major |
