# TC_REQ03 -- AP Approval Workflow Test Cases

| **Requirement** | REQ-03: AP Approval Workflow |
|---|---|
| **Module** | Invoice Approval & Review |
| **Author** | QA Team |
| **Version** | 1.0 |
| **Last Updated** | 2026-04-11 |

## Assumptions

- Single-level approval: one AP user can approve or reject an invoice.
- Rejection reason is mandatory (free-text, no character-limit specified unless tested).
- Rejected invoices can be resubmitted by the vendor as a new version linked to the original invoice.
- Approval triggers payment forwarding to the payment system and email/in-app notifications to the vendor.
- Audit trail records every action with user ID, timestamp, and action type.
- Invoice statuses follow the lifecycle: **Submitted --> Under Review --> Approved | Rejected**.
- Resubmitted invoices re-enter the lifecycle as **Submitted**.

## Invoice Status Reference

| Status | Description |
|---|---|
| Submitted | Vendor has submitted the invoice; awaiting AP review |
| Under Review | AP user has opened / is reviewing the invoice |
| Approved | AP user has approved the invoice; forwarded for payment |
| Rejected | AP user has rejected the invoice with a mandatory reason |

---

## 1. US-REQ03-001 -- View Pending Invoices

### TC-US008-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-001 |
| **Linked Scenario** | US-REQ03-001 / SC-001 |
| **Title** | AP user views the pending invoices list with default sorting |
| **Preconditions** | AP user is logged in. At least 3 invoices exist with status "Submitted". |
| **Steps** | 1. Navigate to the AP Dashboard.<br>2. Click "Pending Invoices" menu item.<br>3. Observe the list displayed. |
| **Test Data** | Invoices: INV-2026-0100 (submitted 2026-04-01), INV-2026-0101 (submitted 2026-04-05), INV-2026-0102 (submitted 2026-04-10). AP User: `ap_user_01` / `Test@1234`. |
| **Expected Result** | The pending invoices list loads within 3 seconds. All three invoices are displayed with columns: Invoice Number, Vendor Name, Amount, Submitted Date, Status. Default sort is by Submitted Date descending (most recent first). |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US008-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-002 |
| **Linked Scenario** | US-REQ03-001 / SC-002 |
| **Title** | AP user filters pending invoices by vendor name |
| **Preconditions** | AP user is logged in. Pending invoices exist for vendors "Acme Corp" and "Global Supplies Ltd". |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Enter "Acme" in the Vendor Name filter field.<br>3. Click "Apply Filter" or press Enter.<br>4. Observe the filtered results. |
| **Test Data** | Filter value: `Acme`. Expected invoices from vendor "Acme Corp": INV-2026-0100, INV-2026-0103. |
| **Expected Result** | Only invoices from "Acme Corp" are displayed. Invoices from "Global Supplies Ltd" and other vendors are hidden. Filter tag shows "Vendor: Acme". |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US008-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-003 |
| **Linked Scenario** | US-REQ03-001 / SC-003 |
| **Title** | Pending invoices list is empty when no invoices are pending |
| **Preconditions** | AP user is logged in. All invoices in the system are in status "Approved" or "Rejected" (none with status "Submitted"). |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Observe the page content. |
| **Test Data** | AP User: `ap_user_01` / `Test@1234`. Zero invoices with status "Submitted". |
| **Expected Result** | The page displays an empty-state message such as "No pending invoices at this time." No table rows are shown. No errors occur. |
| **Priority** | P2 |
| **Severity** | Minor |
| **Status** | Not Executed |

### TC-US008-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-004 |
| **Linked Scenario** | US-REQ03-001 / SC-004 |
| **Title** | Non-AP user (vendor role) cannot access the pending invoices list |
| **Preconditions** | A user with the "Vendor" role is logged in. Pending invoices exist in the system. |
| **Steps** | 1. Log in as vendor user.<br>2. Attempt to navigate to Pending Invoices by entering the URL directly: `/ap/pending-invoices`.<br>3. Observe the response. |
| **Test Data** | Vendor User: `vendor_user_01` / `Vendor@1234`. |
| **Expected Result** | Access is denied. The user sees a 403 Forbidden page or is redirected to their vendor dashboard. The pending invoices data is not exposed in the response body. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US008-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-005 |
| **Linked Scenario** | US-REQ03-001 / SC-005 |
| **Title** | Pending invoices list pagination with large data set |
| **Preconditions** | AP user is logged in. 55 invoices exist with status "Submitted". Default page size is 20. |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Verify the first page shows 20 records.<br>3. Click "Next Page" (page 2).<br>4. Verify page 2 shows 20 records.<br>5. Click "Next Page" (page 3).<br>6. Verify page 3 shows 15 records. |
| **Test Data** | 55 invoices with status "Submitted" (INV-2026-0200 through INV-2026-0254). |
| **Expected Result** | Page 1 displays records 1-20. Page 2 displays records 21-40. Page 3 displays records 41-55 (15 records). Pagination indicator shows "Page 3 of 3". No duplicate records appear across pages. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US008-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-006 |
| **Linked Scenario** | US-REQ03-001 / SC-006 |
| **Title** | Concurrent view -- invoice status changes while AP user is viewing the list |
| **Preconditions** | AP user A is logged in and viewing the Pending Invoices list. AP user B is logged in on a different session. Invoice INV-2026-0100 is currently visible in user A's list. |
| **Steps** | 1. AP user A opens Pending Invoices (INV-2026-0100 is listed).<br>2. AP user B approves INV-2026-0100 in their session.<br>3. AP user A refreshes the Pending Invoices page.<br>4. Observe whether INV-2026-0100 is still in user A's list. |
| **Test Data** | Invoice: INV-2026-0100. AP User A: `ap_user_01`. AP User B: `ap_user_02`. |
| **Expected Result** | After refresh, INV-2026-0100 no longer appears in the pending list for user A because its status is now "Approved". No stale data is displayed. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

## 2. US-REQ03-002 -- Approve an Invoice

### TC-US009-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-001 |
| **Linked Scenario** | US-REQ03-002 / SC-001 |
| **Title** | AP user successfully approves a submitted invoice |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0300 has status "Submitted" with valid line items totalling USD 5,000.00. |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Click on invoice INV-2026-0300 to open the detail view.<br>3. Review invoice details (vendor, amount, line items).<br>4. Click "Approve" button.<br>5. Confirm the approval in the confirmation dialog. |
| **Test Data** | Invoice: INV-2026-0300, Vendor: Acme Corp, Amount: USD 5,000.00. AP User: `ap_user_01`. |
| **Expected Result** | Invoice status changes to "Approved". A success toast message appears: "Invoice INV-2026-0300 has been approved." The invoice is removed from the Pending Invoices list. Payment forwarding is triggered. Vendor receives an approval notification. Audit trail records: user `ap_user_01`, action "Approved", timestamp. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US009-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-002 |
| **Linked Scenario** | US-REQ03-002 / SC-002 |
| **Title** | Audit trail is created after invoice approval |
| **Preconditions** | AP user has just approved invoice INV-2026-0300 (TC-US009-001 passed). |
| **Steps** | 1. Navigate to the Audit Trail / Activity Log for INV-2026-0300.<br>2. Verify the latest entry. |
| **Test Data** | Invoice: INV-2026-0300. AP User: `ap_user_01`. |
| **Expected Result** | Audit trail contains an entry with: User ID = `ap_user_01`, Action = "Approved", Timestamp = current date/time (within 1-minute tolerance), Invoice ID = INV-2026-0300. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US009-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-003 |
| **Linked Scenario** | US-REQ03-002 / SC-003 |
| **Title** | Approving an already-approved invoice is not possible |
| **Preconditions** | Invoice INV-2026-0300 has status "Approved". AP user is logged in. |
| **Steps** | 1. Attempt to open INV-2026-0300 via direct URL: `/ap/invoices/INV-2026-0300/approve`.<br>2. Observe the response. |
| **Test Data** | Invoice: INV-2026-0300 (status: Approved). |
| **Expected Result** | The system prevents re-approval. An error message is displayed: "This invoice has already been approved." The "Approve" button is disabled or hidden on the detail view. No duplicate audit trail entry is created. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US009-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-004 |
| **Linked Scenario** | US-REQ03-002 / SC-004 |
| **Title** | Concurrent approval -- two AP users attempt to approve the same invoice simultaneously |
| **Preconditions** | Invoice INV-2026-0301 has status "Submitted". AP users A and B are both viewing the invoice detail page. |
| **Steps** | 1. AP user A clicks "Approve" on INV-2026-0301.<br>2. Within the same second, AP user B clicks "Approve" on INV-2026-0301.<br>3. Observe the outcome for both users. |
| **Test Data** | Invoice: INV-2026-0301. AP User A: `ap_user_01`. AP User B: `ap_user_02`. |
| **Expected Result** | Only one approval is recorded. The first request succeeds; the second receives an error such as "This invoice has already been approved." The audit trail shows a single approval entry. No race condition results in duplicate payment forwarding. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US009-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-005 |
| **Linked Scenario** | US-REQ03-002 / SC-005 |
| **Title** | Vendor user cannot approve an invoice |
| **Preconditions** | Vendor user is logged in. Invoice INV-2026-0302 has status "Submitted". |
| **Steps** | 1. Log in as vendor user.<br>2. Attempt to call the approval API endpoint directly: `POST /api/invoices/INV-2026-0302/approve`.<br>3. Observe the response. |
| **Test Data** | Invoice: INV-2026-0302. Vendor User: `vendor_user_01` / `Vendor@1234`. |
| **Expected Result** | The API returns HTTP 403 Forbidden. Invoice status remains "Submitted". No audit trail entry for approval is created. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US009-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-006 |
| **Linked Scenario** | US-REQ03-002 / SC-006 |
| **Title** | Approval triggers payment forwarding to the payment system |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0303 has status "Submitted". Payment system integration is active. |
| **Steps** | 1. Open invoice INV-2026-0303.<br>2. Click "Approve" and confirm.<br>3. Check the payment system queue or outbound message log. |
| **Test Data** | Invoice: INV-2026-0303, Amount: USD 12,750.50. |
| **Expected Result** | A payment record is created in the payment system with the correct invoice number, vendor details, and amount (USD 12,750.50). The forwarding timestamp is recorded. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

## 3. US-REQ03-003 -- Reject an Invoice

### TC-US010-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-001 |
| **Linked Scenario** | US-REQ03-003 / SC-001 |
| **Title** | AP user successfully rejects an invoice with a valid reason |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0400 has status "Submitted". |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Click on INV-2026-0400 to open the detail view.<br>3. Click "Reject" button.<br>4. In the rejection dialog, enter the reason: "Line item #3 does not match the purchase order quantity."<br>5. Click "Submit Rejection". |
| **Test Data** | Invoice: INV-2026-0400, Vendor: Global Supplies Ltd. Rejection reason: `Line item #3 does not match the purchase order quantity.` AP User: `ap_user_01`. |
| **Expected Result** | Invoice status changes to "Rejected". A success message appears: "Invoice INV-2026-0400 has been rejected." The rejection reason is stored and visible on the invoice detail page. Vendor receives a rejection notification containing the reason. Audit trail records: user `ap_user_01`, action "Rejected", timestamp, reason text. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US010-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-002 |
| **Linked Scenario** | US-REQ03-003 / SC-002 |
| **Title** | Rejection without a reason is blocked (mandatory field validation) |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0401 has status "Submitted". |
| **Steps** | 1. Open invoice INV-2026-0401.<br>2. Click "Reject".<br>3. Leave the rejection reason field empty.<br>4. Click "Submit Rejection". |
| **Test Data** | Invoice: INV-2026-0401. Rejection reason: (empty). |
| **Expected Result** | The form does not submit. A validation error is displayed: "Rejection reason is required." Invoice status remains "Submitted". No audit trail entry is created. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US010-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-003 |
| **Linked Scenario** | US-REQ03-003 / SC-003 |
| **Title** | Rejection reason with only whitespace is treated as empty |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0401 has status "Submitted". |
| **Steps** | 1. Open invoice INV-2026-0401.<br>2. Click "Reject".<br>3. Enter only spaces in the rejection reason field: `"     "`.<br>4. Click "Submit Rejection". |
| **Test Data** | Invoice: INV-2026-0401. Rejection reason: 5 space characters. |
| **Expected Result** | The form does not submit. A validation error is displayed: "Rejection reason is required." Whitespace-only input is not accepted as a valid reason. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US010-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-004 |
| **Linked Scenario** | US-REQ03-003 / SC-004 |
| **Title** | Rejection reason with maximum length boundary |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0402 has status "Submitted". Maximum allowed length for rejection reason is 1000 characters (assumed boundary). |
| **Steps** | 1. Open invoice INV-2026-0402.<br>2. Click "Reject".<br>3. Enter a rejection reason of exactly 1000 characters.<br>4. Click "Submit Rejection".<br>5. Verify the stored reason. |
| **Test Data** | Invoice: INV-2026-0402. Rejection reason: 1000-character string (e.g., `"A" repeated 1000 times`). |
| **Expected Result** | The rejection is accepted. The full 1000-character reason is stored and displayed correctly without truncation on the invoice detail page. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

### TC-US010-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-005 |
| **Linked Scenario** | US-REQ03-003 / SC-005 |
| **Title** | Rejection reason containing special characters and HTML tags is sanitised |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0403 has status "Submitted". |
| **Steps** | 1. Open invoice INV-2026-0403.<br>2. Click "Reject".<br>3. Enter the rejection reason: `<script>alert('xss')</script> & "quotes" < > special chars`.<br>4. Click "Submit Rejection".<br>5. View the rejection reason on the invoice detail page. |
| **Test Data** | Rejection reason: `<script>alert('xss')</script> & "quotes" < > special chars`. |
| **Expected Result** | The rejection is processed. The reason is stored with HTML entities escaped or tags stripped. When displayed, no script executes. The visible text renders the literal characters safely. No XSS vulnerability. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US010-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-006 |
| **Linked Scenario** | US-REQ03-003 / SC-006 |
| **Title** | Rejecting an already-rejected invoice is not possible |
| **Preconditions** | Invoice INV-2026-0400 has status "Rejected". AP user is logged in. |
| **Steps** | 1. Attempt to access INV-2026-0400 rejection endpoint: `POST /api/invoices/INV-2026-0400/reject` with body `{ "reason": "Duplicate rejection attempt" }`.<br>2. Observe the response. |
| **Test Data** | Invoice: INV-2026-0400 (status: Rejected). |
| **Expected Result** | The API returns an error indicating the invoice cannot be rejected again (e.g., HTTP 409 Conflict or 422 Unprocessable Entity). The invoice status remains "Rejected". The original rejection reason is preserved. No duplicate audit trail entry is created. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US010-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US010-007 |
| **Linked Scenario** | US-REQ03-003 / SC-007 |
| **Title** | Vendor user cannot reject an invoice |
| **Preconditions** | Vendor user is logged in. Invoice INV-2026-0404 has status "Submitted". |
| **Steps** | 1. Log in as vendor user.<br>2. Attempt to call the rejection API directly: `POST /api/invoices/INV-2026-0404/reject` with body `{ "reason": "Unauthorized rejection" }`.<br>3. Observe the response. |
| **Test Data** | Invoice: INV-2026-0404. Vendor User: `vendor_user_01`. |
| **Expected Result** | The API returns HTTP 403 Forbidden. Invoice status remains "Submitted". No audit trail entry for rejection is created. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

## 4. US-REQ03-004 -- Resubmit a Rejected Invoice

### TC-US011-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-001 |
| **Linked Scenario** | US-REQ03-004 / SC-001 |
| **Title** | Vendor successfully resubmits a rejected invoice as a new version |
| **Preconditions** | Vendor user is logged in. Invoice INV-2026-0400 has status "Rejected" with reason "Line item #3 does not match the purchase order quantity." |
| **Steps** | 1. Navigate to the vendor's "Rejected Invoices" view.<br>2. Click on INV-2026-0400.<br>3. Click "Resubmit" button.<br>4. The system pre-fills invoice data from the original.<br>5. Correct line item #3 quantity from 50 to 30.<br>6. Click "Submit". |
| **Test Data** | Original Invoice: INV-2026-0400. Corrected Line Item #3: Qty changed from 50 to 30. Vendor User: `vendor_user_01`. |
| **Expected Result** | A new invoice version is created (e.g., INV-2026-0400-V2) with status "Submitted". The new version is linked to the original INV-2026-0400. The corrected quantity (30) is reflected. The original invoice remains in "Rejected" status. The new invoice appears in the AP user's Pending Invoices list. Audit trail records the resubmission with vendor user ID and timestamp. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US011-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-002 |
| **Linked Scenario** | US-REQ03-004 / SC-002 |
| **Title** | Resubmitted invoice retains link to original invoice |
| **Preconditions** | Invoice INV-2026-0400-V2 exists as a resubmission of INV-2026-0400. AP user is logged in. |
| **Steps** | 1. Navigate to the detail view of INV-2026-0400-V2.<br>2. Check for a "Previous Version" or "Original Invoice" link.<br>3. Click the link to navigate to INV-2026-0400.<br>4. On the original invoice, check for a "Resubmitted Version" link. |
| **Test Data** | New Version: INV-2026-0400-V2. Original: INV-2026-0400. |
| **Expected Result** | INV-2026-0400-V2 shows a link labelled "Original: INV-2026-0400" that navigates to the original invoice. INV-2026-0400 shows a link labelled "Resubmitted as: INV-2026-0400-V2". Both links are functional and bidirectional. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US011-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-003 |
| **Linked Scenario** | US-REQ03-004 / SC-003 |
| **Title** | Vendor cannot resubmit an invoice that is not in "Rejected" status |
| **Preconditions** | Vendor user is logged in. Invoice INV-2026-0300 has status "Approved". |
| **Steps** | 1. Navigate to the vendor's invoice list.<br>2. Open INV-2026-0300 (status: Approved).<br>3. Verify the "Resubmit" button is not available.<br>4. Attempt to call the API directly: `POST /api/invoices/INV-2026-0300/resubmit`.<br>5. Observe the response. |
| **Test Data** | Invoice: INV-2026-0300 (status: Approved). |
| **Expected Result** | The "Resubmit" button is hidden or disabled on the UI for approved invoices. The API returns HTTP 422 or 409 with a message such as "Only rejected invoices can be resubmitted." Invoice status remains unchanged. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US011-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-004 |
| **Linked Scenario** | US-REQ03-004 / SC-004 |
| **Title** | AP user cannot resubmit a rejected invoice (vendor-only action) |
| **Preconditions** | AP user is logged in. Invoice INV-2026-0400 has status "Rejected". |
| **Steps** | 1. Log in as AP user.<br>2. Navigate to the detail view of INV-2026-0400.<br>3. Verify the "Resubmit" button is not visible.<br>4. Attempt to call the API: `POST /api/invoices/INV-2026-0400/resubmit`.<br>5. Observe the response. |
| **Test Data** | Invoice: INV-2026-0400. AP User: `ap_user_01`. |
| **Expected Result** | The "Resubmit" button is not displayed for AP users. The API returns HTTP 403 Forbidden. No new invoice version is created. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US011-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-005 |
| **Linked Scenario** | US-REQ03-004 / SC-005 |
| **Title** | Resubmitted invoice can be approved through the normal workflow |
| **Preconditions** | Invoice INV-2026-0400-V2 exists with status "Submitted" (resubmission of INV-2026-0400). AP user is logged in. |
| **Steps** | 1. Navigate to Pending Invoices as AP user.<br>2. Locate INV-2026-0400-V2 in the list.<br>3. Open the invoice detail view.<br>4. Click "Approve" and confirm.<br>5. Verify the status and notifications. |
| **Test Data** | Invoice: INV-2026-0400-V2, Amount: USD 4,200.00 (corrected). AP User: `ap_user_01`. |
| **Expected Result** | INV-2026-0400-V2 status changes to "Approved". Payment forwarding is triggered with the corrected amount (USD 4,200.00). Vendor receives an approval notification. Audit trail records the approval. The original INV-2026-0400 remains in "Rejected" status. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

### TC-US011-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-006 |
| **Linked Scenario** | US-REQ03-004 / SC-006 |
| **Title** | Resubmitted invoice can also be rejected again |
| **Preconditions** | Invoice INV-2026-0401-V2 exists with status "Submitted" (resubmission of previously rejected INV-2026-0401). AP user is logged in. |
| **Steps** | 1. Navigate to Pending Invoices.<br>2. Open INV-2026-0401-V2.<br>3. Click "Reject".<br>4. Enter reason: "Tax calculation is still incorrect on line item #1."<br>5. Click "Submit Rejection". |
| **Test Data** | Invoice: INV-2026-0401-V2. Rejection reason: `Tax calculation is still incorrect on line item #1.` AP User: `ap_user_01`. |
| **Expected Result** | INV-2026-0401-V2 status changes to "Rejected". The new rejection reason is stored. Vendor is notified. The vendor can resubmit again (creating V3). Audit trail records the second rejection. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

### TC-US011-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US011-007 |
| **Linked Scenario** | US-REQ03-004 / SC-007 |
| **Title** | Vendor from a different organisation cannot resubmit another vendor's rejected invoice |
| **Preconditions** | Vendor A's invoice INV-2026-0400 has status "Rejected". Vendor B is logged in (different organisation). |
| **Steps** | 1. Log in as Vendor B.<br>2. Attempt to access the resubmit API for Vendor A's invoice: `POST /api/invoices/INV-2026-0400/resubmit`.<br>3. Observe the response. |
| **Test Data** | Invoice: INV-2026-0400 (belongs to Vendor A / Acme Corp). Vendor B User: `vendor_user_02` (Global Supplies Ltd). |
| **Expected Result** | The API returns HTTP 403 Forbidden or HTTP 404 Not Found (invoice not visible to Vendor B). No new version is created. Audit trail logs the unauthorized attempt if applicable. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

## Test Case Summary

| User Story | Total Test Cases | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|
| US-REQ03-001 (View Pending Invoices) | 6 | 2 | 4 | 0 | 0 |
| US-REQ03-002 (Approve an Invoice) | 6 | 5 | 1 | 0 | 0 |
| US-REQ03-003 (Reject an Invoice) | 7 | 4 | 2 | 1 | 0 |
| US-REQ03-004 (Resubmit a Rejected Invoice) | 7 | 4 | 2 | 0 | 0 (Note 1) |
| **Total** | **26** | **15** | **9** | **1** | **0** |

> **Note 1:** Additional P3/P4 test cases for edge scenarios (e.g., resubmit with no changes, resubmit with attachments exceeding size limit) can be added during test execution planning.

---

## Traceability Matrix

| Test Case ID | User Story | Scenario Type | Status |
|---|---|---|---|
| TC-US008-001 | US-REQ03-001 | Positive | Not Executed |
| TC-US008-002 | US-REQ03-001 | Positive | Not Executed |
| TC-US008-003 | US-REQ03-001 | Boundary (empty state) | Not Executed |
| TC-US008-004 | US-REQ03-001 | Security | Not Executed |
| TC-US008-005 | US-REQ03-001 | Boundary (pagination) | Not Executed |
| TC-US008-006 | US-REQ03-001 | Concurrency | Not Executed |
| TC-US009-001 | US-REQ03-002 | Positive | Not Executed |
| TC-US009-002 | US-REQ03-002 | Positive (audit) | Not Executed |
| TC-US009-003 | US-REQ03-002 | Negative | Not Executed |
| TC-US009-004 | US-REQ03-002 | Concurrency | Not Executed |
| TC-US009-005 | US-REQ03-002 | Security | Not Executed |
| TC-US009-006 | US-REQ03-002 | Positive (integration) | Not Executed |
| TC-US010-001 | US-REQ03-003 | Positive | Not Executed |
| TC-US010-002 | US-REQ03-003 | Negative | Not Executed |
| TC-US010-003 | US-REQ03-003 | Boundary (whitespace) | Not Executed |
| TC-US010-004 | US-REQ03-003 | Boundary (max length) | Not Executed |
| TC-US010-005 | US-REQ03-003 | Security (XSS) | Not Executed |
| TC-US010-006 | US-REQ03-003 | Negative | Not Executed |
| TC-US010-007 | US-REQ03-003 | Security | Not Executed |
| TC-US011-001 | US-REQ03-004 | Positive | Not Executed |
| TC-US011-002 | US-REQ03-004 | Positive (linking) | Not Executed |
| TC-US011-003 | US-REQ03-004 | Negative | Not Executed |
| TC-US011-004 | US-REQ03-004 | Security | Not Executed |
| TC-US011-005 | US-REQ03-004 | Positive (end-to-end) | Not Executed |
| TC-US011-006 | US-REQ03-004 | Positive (re-rejection) | Not Executed |
| TC-US011-007 | US-REQ03-004 | Security (cross-tenant) | Not Executed |
