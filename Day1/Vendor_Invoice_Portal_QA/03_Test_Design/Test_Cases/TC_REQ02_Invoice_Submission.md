# Test Cases -- REQ-02: Invoice Submission Against Purchase Orders

| Document Info | Details |
|---|---|
| **Requirement ID** | REQ-02 |
| **Requirement Title** | Invoice Submission Against Purchase Orders |
| **Author** | QA Team |
| **Created Date** | 2026-04-11 |
| **Last Updated** | 2026-04-11 |
| **Version** | 1.0 |

---

## Assumptions and Preconditions (Global)

1. The vendor user is registered, active, and has a valid session token.
2. Purchase Orders (POs) are pre-loaded in the system; each vendor sees only POs assigned to them.
3. Invoice number must be unique per vendor.
4. Invoice total must not exceed the remaining PO balance (PO amount minus previously approved invoices).
5. Accepted attachment file types: PDF, PNG, JPG. Maximum file size: 10 MB. Attachment is optional.
6. Invoice statuses: **Draft**, **Submitted**, **Under Review**, **Approved**, **Rejected**, **Paid**.
7. Required fields for submission: Invoice Number, Invoice Date, at least one line item, Total Amount.
8. Currency and tax rules follow the PO configuration.
9. Test environment is seeded with the sample data referenced in individual test cases.

---

## Reference Data

| Item | Value |
|---|---|
| Valid Vendor Account | vendor_acme (Vendor ID: V-1001) |
| Assigned PO | PO-50100 (Total: $50,000.00, Remaining Balance: $30,000.00) |
| Secondary PO | PO-50200 (Total: $10,000.00, Remaining Balance: $0.00 -- fully invoiced) |
| Another Vendor's PO | PO-60100 (assigned to vendor_globex, V-2001) |
| Existing Invoice Number | INV-ACME-0001 (already submitted by vendor_acme) |

---

## 1. User Story: US-REQ02-001 -- Submit Invoice Against a PO

> **As a** vendor, **I want to** submit an invoice against a purchase order **so that** I can request payment for goods or services delivered.

### TC-US004-001 -- Submit a valid invoice with all required fields

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-001 |
| **Linked Scenario** | US-REQ02-001 -- Happy path: successful invoice submission |
| **Title** | Submit a valid invoice with all required fields |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 is assigned with remaining balance $30,000.00. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Invoice submission form is displayed |
| 2 | Select a Purchase Order from the dropdown | PO: `PO-50100` | PO details (total, remaining balance, line items) are loaded and displayed |
| 3 | Enter Invoice Number | `INV-ACME-0050` | Field accepts the value |
| 4 | Enter Invoice Date | `2026-04-10` | Field accepts the date |
| 5 | Add a line item | Description: `Consulting Services`, Qty: `10`, Unit Price: `$500.00` | Line item row is added; line total shows `$5,000.00` |
| 6 | Verify Total Amount is auto-calculated | -- | Total Amount displays `$5,000.00` |
| 7 | Click "Submit Invoice" | -- | Confirmation dialog appears: "Are you sure you want to submit?" |
| 8 | Confirm submission | -- | Success message: "Invoice INV-ACME-0050 submitted successfully." Invoice status is `Submitted`. |

---

### TC-US004-002 -- Submit invoice with multiple line items

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-002 |
| **Linked Scenario** | US-REQ02-001 -- Happy path: multi-line invoice |
| **Title** | Submit invoice with multiple line items |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 remaining balance is $30,000.00. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Invoice submission form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | PO details load correctly |
| 3 | Enter Invoice Number | `INV-ACME-0051` | Field accepts the value |
| 4 | Enter Invoice Date | `2026-04-11` | Field accepts the date |
| 5 | Add first line item | Description: `Hardware Supply`, Qty: `5`, Unit Price: `$1,000.00` | Line total: `$5,000.00` |
| 6 | Add second line item | Description: `Installation Service`, Qty: `2`, Unit Price: `$2,500.00` | Line total: `$5,000.00` |
| 7 | Add third line item | Description: `Warranty Package`, Qty: `1`, Unit Price: `$1,500.00` | Line total: `$1,500.00` |
| 8 | Verify Total Amount | -- | Total Amount displays `$11,500.00` |
| 9 | Click "Submit Invoice" and confirm | -- | Invoice submitted successfully with status `Submitted`. All three line items are recorded. |

---

### TC-US004-003 -- Attempt to submit invoice exceeding remaining PO balance

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-003 |
| **Linked Scenario** | US-REQ02-001 -- Negative: invoice total exceeds PO remaining balance |
| **Title** | Reject invoice when total exceeds remaining PO balance |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 remaining balance is $30,000.00. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | Remaining balance shown as `$30,000.00` |
| 3 | Enter Invoice Number | `INV-ACME-0052` | Field accepts the value |
| 4 | Enter Invoice Date | `2026-04-11` | Field accepts the date |
| 5 | Add line item | Description: `Bulk Order`, Qty: `100`, Unit Price: `$500.00` | Line total: `$50,000.00` |
| 6 | Click "Submit Invoice" | -- | Error message: "Invoice total ($50,000.00) exceeds the remaining PO balance ($30,000.00). Please adjust line items." Invoice is NOT submitted. |

---

### TC-US004-004 -- Attempt to submit invoice with missing required fields

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-004 |
| **Linked Scenario** | US-REQ02-001 -- Negative: missing required fields |
| **Title** | Reject invoice when required fields are blank |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 is available. |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | PO details loaded |
| 3 | Leave Invoice Number blank | Invoice Number: (empty) | -- |
| 4 | Leave Invoice Date blank | Invoice Date: (empty) | -- |
| 5 | Do NOT add any line items | -- | -- |
| 6 | Click "Submit Invoice" | -- | Validation errors displayed: "Invoice Number is required", "Invoice Date is required", "At least one line item is required". Invoice is NOT submitted. |

---

### TC-US004-005 -- Attempt to submit invoice with duplicate invoice number

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-005 |
| **Linked Scenario** | US-REQ02-001 -- Negative: duplicate invoice number for same vendor |
| **Title** | Reject invoice when invoice number already exists for this vendor |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice `INV-ACME-0001` already exists for this vendor. |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | PO details loaded |
| 3 | Enter duplicate Invoice Number | `INV-ACME-0001` | -- |
| 4 | Enter Invoice Date | `2026-04-11` | -- |
| 5 | Add a line item | Description: `Service`, Qty: `1`, Unit Price: `$100.00` | Line total: `$100.00` |
| 6 | Click "Submit Invoice" | -- | Error message: "Invoice number INV-ACME-0001 already exists. Please use a unique invoice number." Invoice is NOT submitted. |

---

### TC-US004-006 -- Submit invoice against a fully consumed PO (zero remaining balance)

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-006 |
| **Linked Scenario** | US-REQ02-001 -- Negative: PO fully invoiced |
| **Title** | Reject invoice against PO with zero remaining balance |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50200 has remaining balance $0.00. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50200` | Remaining balance displayed as `$0.00` |
| 3 | Enter Invoice Number | `INV-ACME-0053` | -- |
| 4 | Enter Invoice Date | `2026-04-11` | -- |
| 5 | Add a line item | Description: `Service`, Qty: `1`, Unit Price: `$100.00` | -- |
| 6 | Click "Submit Invoice" | -- | Error message: "PO-50200 has no remaining balance. Invoice cannot be submitted." Invoice is NOT submitted. |

---

### TC-US004-007 -- Vendor cannot see or select another vendor's PO

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-007 |
| **Linked Scenario** | US-REQ02-001 -- Security: PO visibility isolation |
| **Title** | Verify vendor cannot access POs assigned to other vendors |
| **Preconditions** | Vendor user `vendor_acme` (V-1001) is logged in. PO-60100 is assigned to `vendor_globex` (V-2001). |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | PO dropdown is displayed |
| 2 | Open the PO dropdown and review available POs | -- | Only POs assigned to `vendor_acme` are listed. `PO-60100` is NOT present. |
| 3 | Attempt direct API call with another vendor's PO | `POST /api/invoices` with `po_id: PO-60100` | API returns `403 Forbidden` or `404 Not Found`. Invoice is NOT created. |

---

### TC-US004-008 -- Boundary: submit invoice with total equal to remaining PO balance

| Field | Details |
|---|---|
| **Test Case ID** | TC-US004-008 |
| **Linked Scenario** | US-REQ02-001 -- Boundary: exact PO balance match |
| **Title** | Submit invoice where total exactly equals remaining PO balance |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 remaining balance is $30,000.00. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | Remaining balance: `$30,000.00` |
| 3 | Enter Invoice Number | `INV-ACME-0054` | Field accepts the value |
| 4 | Enter Invoice Date | `2026-04-11` | Field accepts the date |
| 5 | Add line item | Description: `Full Delivery`, Qty: `30`, Unit Price: `$1,000.00` | Line total: `$30,000.00` |
| 6 | Click "Submit Invoice" and confirm | -- | Invoice submitted successfully. Remaining PO balance becomes `$0.00`. |

---

## 2. User Story: US-REQ02-002 -- Upload Invoice Attachment

> **As a** vendor, **I want to** upload supporting documents with my invoice **so that** the buyer has evidence of delivery or services rendered.

### TC-US005-001 -- Upload a valid PDF attachment

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-001 |
| **Linked Scenario** | US-REQ02-002 -- Happy path: PDF upload |
| **Title** | Upload a valid PDF file as invoice attachment |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open with PO-50100 selected. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" or "Upload" button | -- | File browser dialog opens |
| 2 | Select a valid PDF file | File: `invoice_receipt.pdf`, Size: `2.5 MB` | File is uploaded; file name displayed in the attachment section |
| 3 | Verify file preview or download link | -- | A download/preview link for `invoice_receipt.pdf` is shown |
| 4 | Submit the invoice | -- | Invoice is submitted successfully with the attachment linked |

---

### TC-US005-002 -- Upload a valid PNG attachment

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-002 |
| **Linked Scenario** | US-REQ02-002 -- Happy path: PNG upload |
| **Title** | Upload a valid PNG image as invoice attachment |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open with PO-50100 selected. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" button | -- | File browser dialog opens |
| 2 | Select a valid PNG file | File: `delivery_proof.png`, Size: `1.8 MB` | File uploaded; name displayed in attachment section |
| 3 | Verify thumbnail or preview | -- | Image thumbnail or icon is visible |
| 4 | Submit the invoice | -- | Invoice submitted with the PNG attachment stored |

---

### TC-US005-003 -- Reject upload of unsupported file type

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-003 |
| **Linked Scenario** | US-REQ02-002 -- Negative: unsupported file format |
| **Title** | Reject attachment upload for unsupported file type (.exe) |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" button | -- | File browser opens |
| 2 | Select an unsupported file | File: `malware_test.exe`, Size: `0.5 MB` | Error message: "Unsupported file type. Accepted formats: PDF, PNG, JPG." File is NOT uploaded. |

---

### TC-US005-004 -- Reject upload exceeding 10 MB size limit

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-004 |
| **Linked Scenario** | US-REQ02-002 -- Negative: file exceeds maximum size |
| **Title** | Reject attachment when file size exceeds 10 MB |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open. |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" button | -- | File browser opens |
| 2 | Select a file exceeding size limit | File: `large_scan.pdf`, Size: `15 MB` | Error message: "File size exceeds the 10 MB limit. Please upload a smaller file." File is NOT uploaded. |

---

### TC-US005-005 -- Boundary: upload file exactly at 10 MB limit

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-005 |
| **Linked Scenario** | US-REQ02-002 -- Boundary: file at exact size limit |
| **Title** | Upload attachment file of exactly 10 MB |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open. |
| **Priority** | P2 |
| **Severity** | Minor |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" button | -- | File browser opens |
| 2 | Select a file at the limit | File: `exact_limit.pdf`, Size: `10.00 MB (10,485,760 bytes)` | File is uploaded successfully; name appears in attachment section |
| 3 | Submit the invoice | -- | Invoice submitted with the 10 MB attachment stored |

---

### TC-US005-006 -- Submit invoice without attachment (optional field)

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-006 |
| **Linked Scenario** | US-REQ02-002 -- Happy path: no attachment |
| **Title** | Submit invoice successfully without uploading any attachment |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is filled with valid data. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Fill in all required invoice fields | Invoice Number: `INV-ACME-0060`, Date: `2026-04-11`, Line item: `Service`, Qty: `1`, Unit Price: `$500.00` | Form is populated |
| 2 | Do NOT click "Attach File" | -- | Attachment section shows "No file attached" or similar |
| 3 | Click "Submit Invoice" and confirm | -- | Invoice submitted successfully without an attachment. No error. |

---

### TC-US005-007 -- Security: attempt upload of PDF with embedded script

| Field | Details |
|---|---|
| **Test Case ID** | TC-US005-007 |
| **Linked Scenario** | US-REQ02-002 -- Security: malicious file content |
| **Title** | Reject or sanitize a PDF containing embedded JavaScript |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice form is open. A test PDF with embedded JS is prepared. |
| **Priority** | P2 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click "Attach File" button | -- | File browser opens |
| 2 | Select a PDF with embedded JavaScript | File: `scripted_invoice.pdf`, Size: `0.3 MB` | System either rejects the file with an error or accepts it after sanitizing embedded scripts |
| 3 | If accepted, download the stored file | -- | Downloaded file does not contain executable JavaScript |

---

## 3. User Story: US-REQ02-003 -- Save Invoice as Draft

> **As a** vendor, **I want to** save an invoice as a draft **so that** I can complete and submit it at a later time.

### TC-US006-001 -- Save a partially filled invoice as draft

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-001 |
| **Linked Scenario** | US-REQ02-003 -- Happy path: save partial data as draft |
| **Title** | Save invoice with partial data as Draft |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 is available. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form is displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | PO details loaded |
| 3 | Enter Invoice Number | `INV-ACME-DRAFT-01` | Field accepts the value |
| 4 | Leave Invoice Date blank | -- | -- |
| 5 | Do NOT add any line items | -- | -- |
| 6 | Click "Save as Draft" | -- | Success message: "Invoice saved as draft." Invoice status is `Draft`. |
| 7 | Navigate to "My Invoices" list | -- | `INV-ACME-DRAFT-01` appears with status `Draft` |

---

### TC-US006-002 -- Resume and submit a previously saved draft

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-002 |
| **Linked Scenario** | US-REQ02-003 -- Happy path: resume draft and submit |
| **Title** | Open a saved draft, complete it, and submit |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Draft invoice `INV-ACME-DRAFT-01` exists with only Invoice Number and PO selected. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "My Invoices" and open `INV-ACME-DRAFT-01` | -- | Draft opens in edit mode with previously saved data (Invoice Number, PO) pre-populated |
| 2 | Enter Invoice Date | `2026-04-11` | Field accepts the date |
| 3 | Add a line item | Description: `Network Equipment`, Qty: `2`, Unit Price: `$3,000.00` | Line total: `$6,000.00` |
| 4 | Click "Submit Invoice" and confirm | -- | Invoice submitted. Status changes from `Draft` to `Submitted`. |

---

### TC-US006-003 -- Save draft with all fields completed

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-003 |
| **Linked Scenario** | US-REQ02-003 -- Happy path: full data saved as draft |
| **Title** | Save a fully populated invoice as Draft without submitting |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 is available. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Fill in all fields | Invoice Number: `INV-ACME-DRAFT-02`, Date: `2026-04-11`, Line item: `Consulting`, Qty: `5`, Unit Price: `$800.00` | Total: `$4,000.00` |
| 2 | Click "Save as Draft" | -- | Success message displayed. Status is `Draft`. |
| 3 | Reopen the draft | -- | All fields are preserved exactly as entered, including line items and total |

---

### TC-US006-004 -- Overwrite an existing draft with updated data

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-004 |
| **Linked Scenario** | US-REQ02-003 -- Happy path: update existing draft |
| **Title** | Modify and re-save an existing draft invoice |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Draft `INV-ACME-DRAFT-02` exists with line item: `Consulting`, Qty: 5, Unit Price: $800.00. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Open draft `INV-ACME-DRAFT-02` | -- | Draft loads in edit mode |
| 2 | Modify the line item quantity | Change Qty from `5` to `10` | Line total updates to `$8,000.00` |
| 3 | Click "Save as Draft" | -- | Draft saved successfully. Updated total: `$8,000.00`. |
| 4 | Reopen the draft | -- | Quantity shows `10`, total shows `$8,000.00` |

---

### TC-US006-005 -- Delete a draft invoice

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-005 |
| **Linked Scenario** | US-REQ02-003 -- Happy path: delete draft |
| **Title** | Delete a draft invoice that is no longer needed |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Draft `INV-ACME-DRAFT-02` exists. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "My Invoices" | -- | `INV-ACME-DRAFT-02` is visible with status `Draft` |
| 2 | Click "Delete" on `INV-ACME-DRAFT-02` | -- | Confirmation dialog: "Are you sure you want to delete this draft?" |
| 3 | Confirm deletion | -- | Draft is removed. `INV-ACME-DRAFT-02` no longer appears in the list. |

---

### TC-US006-006 -- Attempt to edit a submitted (non-draft) invoice

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-006 |
| **Linked Scenario** | US-REQ02-003 -- Negative: edit non-draft invoice |
| **Title** | Verify submitted invoice cannot be edited or saved as draft |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice `INV-ACME-0050` has status `Submitted`. |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "My Invoices" | -- | `INV-ACME-0050` is shown with status `Submitted` |
| 2 | Click on `INV-ACME-0050` | -- | Invoice opens in read-only view. No "Edit" or "Save as Draft" button is available. |
| 3 | Attempt API call to update | `PUT /api/invoices/INV-ACME-0050` with modified data | API returns `400 Bad Request` or `403 Forbidden`: "Cannot modify a submitted invoice." |

---

### TC-US006-007 -- Save draft with only PO selected (minimum data)

| Field | Details |
|---|---|
| **Test Case ID** | TC-US006-007 |
| **Linked Scenario** | US-REQ02-003 -- Boundary: minimal draft data |
| **Title** | Save a draft with only a PO selected and no other fields |
| **Preconditions** | Vendor user `vendor_acme` is logged in. PO-50100 is available. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Submit Invoice" page | -- | Form displayed |
| 2 | Select Purchase Order | PO: `PO-50100` | PO details loaded |
| 3 | Leave all other fields blank | -- | -- |
| 4 | Click "Save as Draft" | -- | Draft saved successfully with only the PO reference. Status: `Draft`. |

---

## 4. User Story: US-REQ02-004 -- View Invoice History

> **As a** vendor, **I want to** view my invoice history **so that** I can track the status and details of all my past and current invoices.

### TC-US007-001 -- View invoice history list with multiple invoices

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-001 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: view list of all invoices |
| **Title** | Display all invoices for the logged-in vendor |
| **Preconditions** | Vendor user `vendor_acme` is logged in. At least 5 invoices exist in various statuses (Draft, Submitted, Approved, Rejected, Paid). |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" or "My Invoices" page | -- | Invoice history table is displayed |
| 2 | Verify table columns | -- | Columns include: Invoice Number, PO Number, Invoice Date, Total Amount, Status, Submitted Date |
| 3 | Verify invoice count | -- | All invoices belonging to `vendor_acme` are listed (minimum 5) |
| 4 | Verify status values | -- | Each invoice displays one of: Draft, Submitted, Under Review, Approved, Rejected, Paid |

---

### TC-US007-002 -- Filter invoices by status

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-002 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: filter by status |
| **Title** | Filter invoice history by a specific status |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoices exist in `Submitted` and `Approved` statuses. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" page | -- | Full invoice list displayed |
| 2 | Select status filter | Filter: `Approved` | Only invoices with status `Approved` are displayed |
| 3 | Change status filter | Filter: `Submitted` | Only invoices with status `Submitted` are displayed |
| 4 | Clear filter | Filter: `All` | All invoices are displayed again |

---

### TC-US007-003 -- View detailed invoice information

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-003 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: drill into invoice details |
| **Title** | View full details of a specific invoice from history |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice `INV-ACME-0050` exists with status `Submitted`, 1 line item, and 1 attachment. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" page | -- | Invoice list displayed |
| 2 | Click on invoice `INV-ACME-0050` | -- | Invoice detail page opens |
| 3 | Verify header information | -- | Invoice Number: `INV-ACME-0050`, PO: `PO-50100`, Date: `2026-04-10`, Status: `Submitted` |
| 4 | Verify line items | -- | Line item(s) displayed with description, quantity, unit price, and line total |
| 5 | Verify attachment section | -- | Attached file name is displayed with a download link |
| 6 | Verify total amount | -- | Total matches the sum of line item totals |

---

### TC-US007-004 -- Verify vendor cannot view another vendor's invoices

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-004 |
| **Linked Scenario** | US-REQ02-004 -- Security: invoice isolation between vendors |
| **Title** | Vendor cannot see invoices belonging to other vendors |
| **Preconditions** | Vendor user `vendor_acme` (V-1001) is logged in. Vendor `vendor_globex` (V-2001) has submitted invoices. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" | -- | Only invoices belonging to `vendor_acme` are shown |
| 2 | Verify no invoices from other vendors appear | -- | No invoices from `vendor_globex` are visible in the list |
| 3 | Attempt direct API call for another vendor's invoice | `GET /api/invoices/INV-GLOBEX-001` | API returns `403 Forbidden` or `404 Not Found` |

---

### TC-US007-005 -- Sort invoice history by date

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-005 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: sort invoices |
| **Title** | Sort invoice history by invoice date in ascending and descending order |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Multiple invoices exist with different dates. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" page | -- | Invoice list displayed (default sort order) |
| 2 | Click "Invoice Date" column header | -- | Invoices sorted by date ascending (oldest first) |
| 3 | Click "Invoice Date" column header again | -- | Invoices sorted by date descending (newest first) |
| 4 | Verify order of at least 3 invoices | Dates: `2026-03-01`, `2026-03-15`, `2026-04-10` | Dates appear in correct ascending/descending order |

---

### TC-US007-006 -- Search invoices by invoice number

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-006 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: search functionality |
| **Title** | Search invoice history by partial or full invoice number |
| **Preconditions** | Vendor user `vendor_acme` is logged in. Invoice `INV-ACME-0050` exists. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" page | -- | Full invoice list displayed |
| 2 | Enter search term in search box | Search: `0050` | Only `INV-ACME-0050` (and any other matching invoices) are displayed |
| 3 | Clear search and enter another term | Search: `INV-ACME` | All invoices with `INV-ACME` in the number are displayed |
| 4 | Search for non-existent invoice | Search: `ZZZZZ` | No results found. Message: "No invoices match your search." |

---

### TC-US007-007 -- Pagination of invoice history

| Field | Details |
|---|---|
| **Test Case ID** | TC-US007-007 |
| **Linked Scenario** | US-REQ02-004 -- Happy path: pagination |
| **Title** | Verify invoice history pagination for large data sets |
| **Preconditions** | Vendor user `vendor_acme` is logged in. At least 30 invoices exist. Page size is 10. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

| Step | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to "Invoice History" page | -- | First 10 invoices displayed. Pagination controls visible. |
| 2 | Click "Next Page" or page 2 | -- | Invoices 11-20 are displayed |
| 3 | Click "Previous Page" or page 1 | -- | Invoices 1-10 are displayed again |
| 4 | Navigate to last page | -- | Remaining invoices displayed; "Next Page" is disabled |

---

## Test Case Summary

| User Story | Total Test Cases | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|
| US-REQ02-001 (Submit Invoice Against a PO) | 8 | 5 | 3 | 0 | 0 |
| US-REQ02-002 (Upload Invoice Attachment) | 7 | 3 | 4 | 0 | 0 |
| US-REQ02-003 (Save Invoice as Draft) | 7 | 2 | 3 | 1 | 0 |*
| US-REQ02-004 (View Invoice History) | 7 | 3 | 2 | 2 | 0 |
| **Total** | **29** | **13** | **12** | **3** | **0** |

*Includes 1 P3 test case for minimal-data boundary scenario.

---

## Traceability Matrix

| Test Case ID | User Story | Test Type | Priority |
|---|---|---|---|
| TC-US004-001 | US-REQ02-001 | Positive | P1 |
| TC-US004-002 | US-REQ02-001 | Positive | P1 |
| TC-US004-003 | US-REQ02-001 | Negative | P1 |
| TC-US004-004 | US-REQ02-001 | Negative | P1 |
| TC-US004-005 | US-REQ02-001 | Negative | P1 |
| TC-US004-006 | US-REQ02-001 | Negative | P2 |
| TC-US004-007 | US-REQ02-001 | Security | P1 |
| TC-US004-008 | US-REQ02-001 | Boundary | P2 |
| TC-US005-001 | US-REQ02-002 | Positive | P1 |
| TC-US005-002 | US-REQ02-002 | Positive | P2 |
| TC-US005-003 | US-REQ02-002 | Negative | P1 |
| TC-US005-004 | US-REQ02-002 | Negative | P1 |
| TC-US005-005 | US-REQ02-002 | Boundary | P2 |
| TC-US005-006 | US-REQ02-002 | Positive | P2 |
| TC-US005-007 | US-REQ02-002 | Security | P2 |
| TC-US006-001 | US-REQ02-003 | Positive | P1 |
| TC-US006-002 | US-REQ02-003 | Positive | P1 |
| TC-US006-003 | US-REQ02-003 | Positive | P2 |
| TC-US006-004 | US-REQ02-003 | Positive | P2 |
| TC-US006-005 | US-REQ02-003 | Positive | P2 |
| TC-US006-006 | US-REQ02-003 | Negative | P1 |
| TC-US006-007 | US-REQ02-003 | Boundary | P3 |
| TC-US007-001 | US-REQ02-004 | Positive | P1 |
| TC-US007-002 | US-REQ02-004 | Positive | P2 |
| TC-US007-003 | US-REQ02-004 | Positive | P1 |
| TC-US007-004 | US-REQ02-004 | Security | P1 |
| TC-US007-005 | US-REQ02-004 | Positive | P3 |
| TC-US007-006 | US-REQ02-004 | Positive | P2 |
| TC-US007-007 | US-REQ02-004 | Positive | P3 |
