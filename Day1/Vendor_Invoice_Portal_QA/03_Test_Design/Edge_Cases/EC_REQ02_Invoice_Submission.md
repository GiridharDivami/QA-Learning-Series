# Edge Cases -- REQ-02: Invoice Submission

| **Document ID** | EC-REQ02 |
|---|---|
| **Requirement** | REQ-02 -- Invoice Submission |
| **Module** | B2B Vendor Invoice Management Portal |
| **Created** | 2026-04-11 |
| **Status** | Draft |

---

## 1. US-REQ02-001: Submit Invoice

| Field | EC-US004-001 |
|---|---|
| **Edge Case ID** | EC-US004-001 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with amount equal to zero |
| **Description** | Vendor submits an invoice where the total amount is exactly $0.00. The system must decide whether to accept or reject a zero-value invoice. |
| **Preconditions** | Vendor is authenticated; a valid PO exists for the vendor. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Enter invoice amount as `0.00`. 4. Fill all other mandatory fields with valid data. 5. Click Submit. |
| **Expected Behavior** | System rejects the invoice with a validation message: "Invoice amount must be greater than $0.00." The invoice is not created. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | EC-US004-002 |
|---|---|
| **Edge Case ID** | EC-US004-002 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with a negative amount |
| **Description** | Vendor enters a negative value (e.g., `-500.00`) in the invoice amount field. |
| **Preconditions** | Vendor is authenticated; a valid PO exists. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Enter invoice amount as `-500.00`. 4. Fill all other mandatory fields. 5. Click Submit. |
| **Expected Behavior** | System rejects the invoice with a validation message: "Invoice amount cannot be negative." The field is highlighted in red. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US004-003 |
|---|---|
| **Edge Case ID** | EC-US004-003 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with amount exceeding Purchase Order value |
| **Description** | Vendor submits an invoice for $15,000.00 against a PO with a remaining balance of $10,000.00. |
| **Preconditions** | Vendor is authenticated; PO #PO-2026-0042 exists with a remaining balance of $10,000.00. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select PO #PO-2026-0042. 3. Enter invoice amount as `15000.00`. 4. Fill all other mandatory fields. 5. Click Submit. |
| **Expected Behavior** | System rejects the invoice with a validation message: "Invoice amount ($15,000.00) exceeds the remaining PO balance ($10,000.00)." |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US004-004 |
|---|---|
| **Edge Case ID** | EC-US004-004 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with a future invoice date |
| **Description** | Vendor sets the invoice date to a date in the future (e.g., 2026-12-31) when the current date is 2026-04-11. |
| **Preconditions** | Vendor is authenticated; a valid PO exists. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Set invoice date to `2026-12-31`. 4. Enter a valid amount and fill all other fields. 5. Click Submit. |
| **Expected Behavior** | System rejects the invoice with a validation message: "Invoice date cannot be in the future." |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | EC-US004-005 |
|---|---|
| **Edge Case ID** | EC-US004-005 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with 500+ line items |
| **Description** | Vendor submits an invoice containing exactly 501 line items to test the upper boundary of line-item capacity. |
| **Preconditions** | Vendor is authenticated; a PO exists that supports at least 501 line items. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Add 501 line items with valid descriptions and amounts (e.g., each line item = `$10.00`, total = `$5,010.00`). 4. Click Submit. |
| **Expected Behavior** | If the system limit is 500 line items, it rejects the submission with: "Maximum of 500 line items allowed per invoice." If 501 is within limits, the invoice is submitted successfully and all 501 line items are persisted. Response time must remain under 5 seconds. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | EC-US004-006 |
|---|---|
| **Edge Case ID** | EC-US004-006 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with special characters in description fields |
| **Description** | Vendor enters special characters and Unicode in the invoice description, such as `<script>alert('XSS')</script>`, `O'Brien & Sons -- Invoice #45/2026`, and emojis. |
| **Preconditions** | Vendor is authenticated; a valid PO exists. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Enter invoice description: `<script>alert('XSS')</script>`. 4. Enter line item description: `O'Brien & Sons -- Invoice #45/2026`. 5. Enter notes field: `Payment for Q1 services`. 6. Fill all other fields with valid data. 7. Click Submit. |
| **Expected Behavior** | System sanitizes or escapes all special characters. The invoice is submitted with the text stored safely (HTML-encoded). No script execution occurs on any view. The apostrophe, ampersand, and dashes display correctly when the invoice is viewed later. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US004-007 |
|---|---|
| **Edge Case ID** | EC-US004-007 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit a duplicate invoice (same invoice number, same vendor, same PO) |
| **Description** | Vendor submits an invoice with invoice number `INV-2026-1001` against PO #PO-2026-0042 when an invoice with that exact number already exists for the same vendor and PO. |
| **Preconditions** | Vendor is authenticated; invoice `INV-2026-1001` already exists for this vendor against PO #PO-2026-0042. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select PO #PO-2026-0042. 3. Enter invoice number `INV-2026-1001`. 4. Enter a valid amount and fill all other fields. 5. Click Submit. |
| **Expected Behavior** | System rejects the submission with: "Duplicate invoice detected. Invoice number INV-2026-1001 already exists for PO #PO-2026-0042." The existing invoice data is not overwritten. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US004-008 |
|---|---|
| **Edge Case ID** | EC-US004-008 |
| **Linked Story** | US-REQ02-001 |
| **Title** | Submit invoice with excessive decimal precision in amount |
| **Description** | Vendor enters an invoice amount with more than two decimal places, such as `1234.56789`. |
| **Preconditions** | Vendor is authenticated; a valid PO exists. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Select a valid PO. 3. Enter invoice amount as `1234.56789`. 4. Fill all other mandatory fields. 5. Click Submit. |
| **Expected Behavior** | System either truncates or rounds the amount to two decimal places (`$1,234.57`) and displays a notification: "Amount rounded to two decimal places." Alternatively, the system rejects the input at the field level with: "Amount must have no more than two decimal places." |
| **Priority** | Medium |
| **Severity** | Minor |

---

## 2. US-REQ02-002: Upload Supporting Documents

| Field | EC-US005-001 |
|---|---|
| **Edge Case ID** | EC-US005-001 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Upload a file exactly at the 10 MB size limit |
| **Description** | Vendor uploads a PDF file that is exactly 10,485,760 bytes (10 MB). This tests the boundary at the maximum allowed file size. |
| **Preconditions** | Vendor is authenticated; an invoice draft or submission form is open. A test file `boundary_10mb.pdf` of exactly 10,485,760 bytes is prepared. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document." 3. Select `boundary_10mb.pdf` (exactly 10 MB). 4. Click Upload. |
| **Expected Behavior** | File uploads successfully. Progress bar reaches 100%. File appears in the attached documents list with correct filename and size displayed as "10.00 MB." |
| **Priority** | High |
| **Severity** | Major |

---

| Field | EC-US005-002 |
|---|---|
| **Edge Case ID** | EC-US005-002 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Upload a file that is 10.01 MB (just over the limit) |
| **Description** | Vendor uploads a PDF file that is 10,496,205 bytes (approximately 10.01 MB), exceeding the 10 MB limit by a small margin. |
| **Preconditions** | Vendor is authenticated; test file `oversized_10.01mb.pdf` of 10,496,205 bytes is prepared. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document." 3. Select `oversized_10.01mb.pdf`. 4. Click Upload. |
| **Expected Behavior** | System rejects the upload immediately (client-side validation preferred) with: "File size exceeds the maximum allowed limit of 10 MB. Your file is 10.01 MB." The file is not transmitted to the server. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | EC-US005-003 |
|---|---|
| **Edge Case ID** | EC-US005-003 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Upload a 0-byte (empty) file |
| **Description** | Vendor uploads a file named `empty_invoice.pdf` that has a valid PDF extension but contains 0 bytes. |
| **Preconditions** | Vendor is authenticated; a 0-byte file `empty_invoice.pdf` is prepared. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document." 3. Select `empty_invoice.pdf` (0 bytes). 4. Click Upload. |
| **Expected Behavior** | System rejects the upload with: "The selected file is empty (0 bytes). Please upload a valid document." |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | EC-US005-004 |
|---|---|
| **Edge Case ID** | EC-US005-004 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Upload a corrupted PDF file |
| **Description** | Vendor uploads a file that has a `.pdf` extension and a valid PDF header but contains corrupted/truncated content that cannot be rendered. File size is 2.5 MB. |
| **Preconditions** | Vendor is authenticated; a corrupted PDF file `corrupted_invoice.pdf` (2.5 MB, invalid internal structure) is prepared. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document." 3. Select `corrupted_invoice.pdf`. 4. Click Upload. |
| **Expected Behavior** | System performs file integrity validation after upload. It displays a warning: "The uploaded file appears to be corrupted and may not be viewable. Do you wish to proceed?" Vendor can choose to proceed or cancel. |
| **Priority** | Medium |
| **Severity** | Minor |

---

| Field | EC-US005-005 |
|---|---|
| **Edge Case ID** | EC-US005-005 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Upload a renamed executable disguised as a PDF |
| **Description** | Vendor uploads a file named `invoice_final.pdf` that is actually a renamed `.exe` binary (Windows PE executable). File size is 3.2 MB. |
| **Preconditions** | Vendor is authenticated; a renamed executable `invoice_final.pdf` (originally `malware_test.exe`, 3.2 MB) is prepared. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document." 3. Select `invoice_final.pdf`. 4. Click Upload. |
| **Expected Behavior** | System performs MIME-type / magic-byte validation server-side. It detects that the file content does not match the PDF format and rejects the upload with: "File content does not match the expected format. Only valid PDF, PNG, JPG, and XLSX files are accepted." The file is quarantined or deleted from temporary storage. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US005-006 |
|---|---|
| **Edge Case ID** | EC-US005-006 |
| **Linked Story** | US-REQ02-002 |
| **Title** | Network disconnection during file upload |
| **Description** | Vendor starts uploading a 8 MB PDF file and the network connection drops at approximately 60% (4.8 MB transferred). |
| **Preconditions** | Vendor is authenticated; a valid 8 MB PDF is selected for upload; network interruption can be simulated. |
| **Steps** | 1. Navigate to the document upload section. 2. Click "Attach Document" and select the 8 MB PDF. 3. Click Upload and wait for progress to reach ~60%. 4. Simulate network disconnection (disable Wi-Fi / pull cable). 5. Wait 15 seconds. 6. Restore network connectivity. |
| **Expected Behavior** | Upload progress pauses. After a configurable timeout (e.g., 30 seconds), the system displays: "Upload interrupted due to network issues. Please try again." No partial file is stored on the server. When network is restored, the vendor can retry the upload. If the system supports resumable uploads, it resumes from where it left off. |
| **Priority** | High |
| **Severity** | Major |

---

## 3. US-REQ02-003: Save Invoice as Draft

| Field | EC-US006-001 |
|---|---|
| **Edge Case ID** | EC-US006-001 |
| **Linked Story** | US-REQ02-003 |
| **Title** | Session expires while editing an invoice draft |
| **Description** | Vendor is actively editing a draft invoice and the server-side session expires (e.g., after 30 minutes of no API calls, though the user has been filling in form fields client-side). |
| **Preconditions** | Vendor is authenticated; session timeout is set to 30 minutes; an invoice draft is open for editing with unsaved changes (invoice number, 3 line items, and an attached document). |
| **Steps** | 1. Open an existing draft invoice for editing. 2. Modify the invoice amount and add two new line items. 3. Do not click Save for 31 minutes (session expires). 4. Click "Save Draft." |
| **Expected Behavior** | System detects the expired session and redirects to the login page with a message: "Your session has expired. Please log in again." After re-authentication, the system either: (a) auto-recovers the unsaved changes from local storage and prompts the vendor to save, or (b) displays the last saved version of the draft with a warning: "Unsaved changes were lost due to session expiration." |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | EC-US006-002 |
|---|---|
| **Edge Case ID** | EC-US006-002 |
| **Linked Story** | US-REQ02-003 |
| **Title** | Save draft with no data entered (completely empty form) |
| **Description** | Vendor opens the invoice submission form and immediately clicks "Save as Draft" without entering any data in any field. |
| **Preconditions** | Vendor is authenticated; the invoice form is opened fresh with all fields empty. |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Do not enter any data in any field. 3. Click "Save as Draft." |
| **Expected Behavior** | System rejects the save with: "At least one field must be filled to save a draft. Please enter an invoice number or select a Purchase Order." The empty draft is not persisted to the database. |
| **Priority** | Medium |
| **Severity** | Minor |

---

| Field | EC-US006-003 |
|---|---|
| **Edge Case ID** | EC-US006-003 |
| **Linked Story** | US-REQ02-003 |
| **Title** | Exceed maximum allowed number of drafts |
| **Description** | Vendor already has the maximum allowed number of draft invoices (e.g., 50) and attempts to create one more. |
| **Preconditions** | Vendor is authenticated; the vendor already has exactly 50 saved drafts (system limit). |
| **Steps** | 1. Navigate to Submit Invoice page. 2. Enter valid data (invoice number `INV-DRAFT-051`, PO #PO-2026-0099, amount `$500.00`). 3. Click "Save as Draft." |
| **Expected Behavior** | System rejects the draft save with: "You have reached the maximum number of saved drafts (50). Please submit or delete an existing draft before creating a new one." A link to the Drafts management page is provided. |
| **Priority** | Medium |
| **Severity** | Major |

---

## 4. US-REQ02-004: View Invoice Submission History

| Field | EC-US007-001 |
|---|---|
| **Edge Case ID** | EC-US007-001 |
| **Linked Story** | US-REQ02-004 |
| **Title** | View history when no invoices have been submitted |
| **Description** | A newly onboarded vendor who has never submitted any invoices navigates to the Invoice Submission History page. |
| **Preconditions** | Vendor is authenticated; the vendor account has zero submitted invoices and zero drafts. |
| **Steps** | 1. Navigate to Invoice Submission History page. |
| **Expected Behavior** | System displays an empty state with a message: "You have not submitted any invoices yet." A call-to-action button "Submit Your First Invoice" links to the invoice submission form. No errors or broken table layouts are shown. |
| **Priority** | Low |
| **Severity** | Minor |

---

| Field | EC-US007-002 |
|---|---|
| **Edge Case ID** | EC-US007-002 |
| **Linked Story** | US-REQ02-004 |
| **Title** | Pagination with 10,000+ invoices |
| **Description** | A high-volume vendor with exactly 10,250 submitted invoices loads the Invoice Submission History page. The system must handle pagination without performance degradation. |
| **Preconditions** | Vendor is authenticated; the vendor has 10,250 invoices in the system (spanning 3 years). Default page size is 25 rows. |
| **Steps** | 1. Navigate to Invoice Submission History page. 2. Verify the first page loads within 3 seconds. 3. Navigate to the last page (page 410). 4. Apply a date filter for invoices from 2025-01-01 to 2025-12-31. 5. Sort by amount descending. |
| **Expected Behavior** | First page loads within 3 seconds showing 25 invoices. Pagination controls correctly show 410 pages. Navigating to page 410 loads within 3 seconds and shows the remaining invoices. Date filter and sorting operate correctly on the server side (not just client-side filtering). Total count updates to reflect filtered results. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | EC-US007-003 |
|---|---|
| **Edge Case ID** | EC-US007-003 |
| **Linked Story** | US-REQ02-004 |
| **Title** | Concurrent edit while another user is viewing the same invoice |
| **Description** | An AP clerk edits an invoice's status to "Approved" at the same time the vendor is viewing that invoice's details in the submission history. |
| **Preconditions** | Vendor is authenticated and viewing invoice `INV-2026-1050` (status: "Under Review"). AP clerk is authenticated in a separate session. |
| **Steps** | 1. Vendor opens Invoice Submission History and clicks on `INV-2026-1050` to view details (status shows "Under Review"). 2. AP clerk changes the status of `INV-2026-1050` to "Approved" from the admin panel. 3. Vendor refreshes the invoice detail page (or the page auto-refreshes). |
| **Expected Behavior** | Upon refresh, the vendor sees the updated status "Approved." If the system supports real-time updates, a notification banner appears: "This invoice has been updated. Status changed to Approved." No stale data is served from cache. The audit trail reflects the AP clerk's change with a timestamp. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Summary

| User Story | Edge Cases Count | IDs |
|---|---|---|
| US-REQ02-001: Submit Invoice | 8 | EC-US004-001 through EC-US004-008 |
| US-REQ02-002: Upload Supporting Documents | 6 | EC-US005-001 through EC-US005-006 |
| US-REQ02-003: Save Invoice as Draft | 3 | EC-US006-001 through EC-US006-003 |
| US-REQ02-004: View Invoice Submission History | 3 | EC-US007-001 through EC-US007-003 |
| **Total** | **20** | |

## Coverage Matrix

| Category | Edge Case IDs |
|---|---|
| Boundary Values | EC-US004-001, EC-US004-003, EC-US004-005, EC-US004-008, EC-US005-001, EC-US005-002, EC-US005-003, EC-US006-003, EC-US007-002 |
| Race Conditions | EC-US006-001, EC-US007-003 |
| Security | EC-US004-006, EC-US005-005 |
| Data Edge Cases | EC-US004-002, EC-US004-004, EC-US004-007, EC-US004-008, EC-US005-004, EC-US006-002, EC-US007-001 |
| Error Recovery | EC-US005-006, EC-US006-001 |
| Concurrency | EC-US007-003 |
