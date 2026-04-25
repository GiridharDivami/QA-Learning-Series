# Test Cases -- REQ-06: Monthly Reports

| **Requirement** | REQ-06 -- Monthly Reports |
|---|---|
| **Module** | Reporting |
| **User Stories Covered** | US-REQ06-001, US-REQ06-002 |
| **Author** | QA Team |
| **Date Created** | 2026-04-11 |
| **Last Updated** | 2026-04-11 |
| **Status** | Draft |

---

## Assumptions

1. Reports are generated on-demand by the user; there is no automatic/scheduled generation.
2. The AP team has access to aggregate data across all vendors.
3. Vendors can only view their own activity data (strict data isolation).
4. Supported export formats are PDF (formatted) and CSV (raw data).
5. Custom date ranges are supported for report generation.
6. Report metrics include: total invoices submitted, approved, rejected, paid, and corresponding monetary amounts.
7. Months with zero activity display zero values rather than errors or empty states.

---

## 1. US-REQ06-001: AP Team Generates Monthly Report

### 1.1 Positive Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-001 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates a standard monthly report for the current month |
| **Title** | Generate monthly report for current month with default parameters |
| **Preconditions** | 1. User is logged in as AP team member (role: `ap_manager`). 2. At least 5 invoices exist across 3 vendors for the current month (April 2026). 3. Invoice statuses include: 2 submitted, 1 approved, 1 rejected, 1 paid. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: April 2026. 3. Leave vendor filter set to "All Vendors". 4. Select format: PDF. 5. Click "Generate Report". |
| **Test Data** | Month: `2026-04` / Vendor filter: `All Vendors` / Format: `PDF` / Expected invoices: 5 across vendors `V-1001`, `V-1002`, `V-1003` |
| **Expected Result** | 1. Report generates successfully within 10 seconds. 2. PDF downloads with filename pattern `Monthly_Report_2026-04.pdf`. 3. Report header shows "Monthly Invoice Report -- April 2026". 4. Summary section shows: Submitted=2, Approved=1, Rejected=1, Paid=1. 5. Amounts are aggregated correctly across all vendors. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-002 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates a monthly report in CSV format |
| **Title** | Generate monthly report in CSV format for data export |
| **Preconditions** | 1. User is logged in as AP team member. 2. Invoice data exists for March 2026 with at least 10 invoices across multiple vendors. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: March 2026. 3. Set vendor filter to "All Vendors". 4. Select format: CSV. 5. Click "Generate Report". 6. Open the downloaded CSV file and verify structure. |
| **Test Data** | Month: `2026-03` / Format: `CSV` / Expected columns: `Invoice_ID, Vendor_Name, Vendor_ID, Submit_Date, Status, Amount, Currency` |
| **Expected Result** | 1. CSV file downloads with filename pattern `Monthly_Report_2026-03.csv`. 2. First row contains column headers. 3. Data rows match the total invoice count for March 2026. 4. All monetary amounts use two decimal places (e.g., `15250.00`). 5. File opens correctly in spreadsheet applications without encoding issues. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-003 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates report with a custom date range |
| **Title** | Generate report using custom date range spanning multiple months |
| **Preconditions** | 1. User is logged in as AP team member. 2. Invoice data exists for January 2026 through March 2026. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select "Custom Date Range" option. 3. Set start date to 2026-01-01. 4. Set end date to 2026-03-31. 5. Set vendor filter to "All Vendors". 6. Select format: PDF. 7. Click "Generate Report". |
| **Test Data** | Start date: `2026-01-01` / End date: `2026-03-31` / Vendor filter: `All Vendors` / Format: `PDF` |
| **Expected Result** | 1. Report generates successfully covering the full Q1 2026 period. 2. Report header displays "Invoice Report -- 01 Jan 2026 to 31 Mar 2026". 3. Summary metrics aggregate data across all three months. 4. Monthly breakdown section shows per-month totals for Jan, Feb, and Mar. 5. Grand totals equal the sum of monthly subtotals. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-004 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates report filtered by a specific vendor |
| **Title** | Generate monthly report filtered to a single vendor |
| **Preconditions** | 1. User is logged in as AP team member. 2. Vendor `V-1001` ("Acme Supplies Ltd.") has 8 invoices in February 2026. 3. Other vendors also have invoices in February 2026. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: February 2026. 3. Set vendor filter to "Acme Supplies Ltd. (V-1001)". 4. Select format: PDF. 5. Click "Generate Report". |
| **Test Data** | Month: `2026-02` / Vendor filter: `V-1001` / Format: `PDF` / Expected invoice count: 8 |
| **Expected Result** | 1. Report contains only invoices belonging to vendor `V-1001`. 2. No invoices from other vendors appear in the report. 3. Summary metrics reflect only the 8 invoices for `V-1001`. 4. Total amount matches the sum of those 8 invoices. 5. Report title or subtitle indicates the vendor filter applied. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-005 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates report for a month with zero activity |
| **Title** | Generate report for a month with no invoice activity |
| **Preconditions** | 1. User is logged in as AP team member. 2. No invoices exist for December 2025 in the system. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: December 2025. 3. Set vendor filter to "All Vendors". 4. Select format: PDF. 5. Click "Generate Report". |
| **Test Data** | Month: `2025-12` / Vendor filter: `All Vendors` / Format: `PDF` |
| **Expected Result** | 1. Report generates successfully without errors. 2. Summary section shows all metrics as zero: Submitted=0, Approved=0, Rejected=0, Paid=0. 3. Total amounts display as $0.00. 4. Report does not show an error message or blank page. 5. A note or label such as "No activity recorded for this period" may appear in the detail section. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

### 1.2 Negative Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-006 |
| **Linked Scenario** | US-REQ06-001 -- AP team attempts to generate report with invalid date range |
| **Title** | Reject report generation when start date is after end date |
| **Preconditions** | 1. User is logged in as AP team member. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select "Custom Date Range" option. 3. Set start date to 2026-04-30. 4. Set end date to 2026-04-01. 5. Click "Generate Report". |
| **Test Data** | Start date: `2026-04-30` / End date: `2026-04-01` |
| **Expected Result** | 1. System displays validation error: "Start date must be before end date." 2. Report is not generated. 3. No file is downloaded. 4. The form retains the user's input for correction. |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-007 |
| **Linked Scenario** | US-REQ06-001 -- AP team attempts to generate report with a future date range |
| **Title** | Reject report generation for a fully future date range |
| **Preconditions** | 1. User is logged in as AP team member. 2. Current date is 2026-04-11. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: June 2026. 3. Click "Generate Report". |
| **Test Data** | Month: `2026-06` (future month) |
| **Expected Result** | 1. System displays a validation message: "Cannot generate report for a future period." 2. Report is not generated. 3. Month selector does not allow selection beyond the current month, or the generate button is disabled for future months. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

---

### 1.3 Boundary Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-008 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates report for a single-day date range |
| **Title** | Generate report for a single-day custom date range |
| **Preconditions** | 1. User is logged in as AP team member. 2. Exactly 3 invoices were submitted on 2026-03-15. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select "Custom Date Range" option. 3. Set start date to 2026-03-15. 4. Set end date to 2026-03-15. 5. Select format: CSV. 6. Click "Generate Report". |
| **Test Data** | Start date: `2026-03-15` / End date: `2026-03-15` / Format: `CSV` / Expected rows: 3 |
| **Expected Result** | 1. Report generates successfully for the single day. 2. CSV contains exactly 3 data rows (plus 1 header row). 3. All invoice dates in the file are `2026-03-15`. 4. Summary metrics correctly reflect only that day's activity. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-009 |
| **Linked Scenario** | US-REQ06-001 -- AP team generates report with a large data volume |
| **Title** | Generate report for a month with high invoice volume (1000+ invoices) |
| **Preconditions** | 1. User is logged in as AP team member. 2. Test environment seeded with 1,500 invoices for January 2026 across 50 vendors. |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: January 2026. 3. Set vendor filter to "All Vendors". 4. Select format: CSV. 5. Click "Generate Report". 6. Verify downloaded file row count. |
| **Test Data** | Month: `2026-01` / Vendor filter: `All Vendors` / Format: `CSV` / Expected data rows: 1,500 |
| **Expected Result** | 1. Report generation completes within 30 seconds. 2. A progress indicator or loading state is displayed during generation. 3. CSV file contains exactly 1,500 data rows plus 1 header row. 4. Summary totals are arithmetically correct against the raw data. 5. No timeouts or truncated data. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

### 1.4 Data Validation Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-010 |
| **Linked Scenario** | US-REQ06-001 -- Verify report metric calculations are accurate |
| **Title** | Validate that report summary metrics match database records |
| **Preconditions** | 1. User is logged in as AP team member. 2. March 2026 data is known: 20 submitted ($50,000), 15 approved ($38,000), 3 rejected ($7,500), 12 paid ($30,000). |
| **Steps** | 1. Navigate to Reports > Monthly Reports. 2. Select report month: March 2026. 3. Select format: PDF. 4. Click "Generate Report". 5. Compare each summary metric against the known database values. |
| **Test Data** | Month: `2026-03` / Expected Submitted: 20 ($50,000.00) / Expected Approved: 15 ($38,000.00) / Expected Rejected: 3 ($7,500.00) / Expected Paid: 12 ($30,000.00) |
| **Expected Result** | 1. "Total Submitted" count = 20, amount = $50,000.00. 2. "Total Approved" count = 15, amount = $38,000.00. 3. "Total Rejected" count = 3, amount = $7,500.00. 4. "Total Paid" count = 12, amount = $30,000.00. 5. All amounts display with proper currency formatting and two decimal places. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

### 1.5 Security Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US016-011 |
| **Linked Scenario** | US-REQ06-001 -- Vendor user must not access AP aggregate reports |
| **Title** | Deny vendor user access to AP team aggregate report generation |
| **Preconditions** | 1. User is logged in as a vendor user (role: `vendor`) for vendor `V-1001`. |
| **Steps** | 1. Attempt to navigate directly to the AP Reports URL: `/reports/monthly/aggregate`. 2. Observe system response. 3. Attempt to call the report API endpoint directly: `GET /api/reports/monthly?scope=all_vendors&month=2026-03`. |
| **Test Data** | User role: `vendor` / URL: `/reports/monthly/aggregate` / API: `GET /api/reports/monthly?scope=all_vendors&month=2026-03` |
| **Expected Result** | 1. UI navigation redirects to an "Access Denied" page or the vendor's own dashboard. 2. Direct API call returns HTTP 403 Forbidden. 3. No aggregate data from other vendors is exposed in the response body. 4. Access attempt is logged in the audit trail. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

## 2. US-REQ06-002: Vendor Views Own Activity Report

### 2.1 Positive Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-001 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates their own monthly activity report |
| **Title** | Vendor generates own monthly activity report in PDF format |
| **Preconditions** | 1. User is logged in as vendor user for "Acme Supplies Ltd." (V-1001). 2. Vendor has 6 invoices in March 2026: 2 submitted, 2 approved, 1 rejected, 1 paid. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: March 2026. 3. Select format: PDF. 4. Click "Generate Report". |
| **Test Data** | Vendor: `V-1001` / Month: `2026-03` / Format: `PDF` / Expected invoices: 6 (Submitted=2, Approved=2, Rejected=1, Paid=1) |
| **Expected Result** | 1. Report generates successfully. 2. PDF header shows "Acme Supplies Ltd. -- Activity Report -- March 2026". 3. Report contains only invoices belonging to V-1001. 4. Summary: Submitted=2, Approved=2, Rejected=1, Paid=1. 5. Invoice detail rows list all 6 invoices with correct statuses and amounts. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-002 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates their own activity report in CSV format |
| **Title** | Vendor generates own monthly activity report in CSV format |
| **Preconditions** | 1. User is logged in as vendor user for "Global Tech Inc." (V-1002). 2. Vendor has 4 invoices in February 2026. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: February 2026. 3. Select format: CSV. 4. Click "Generate Report". 5. Open the downloaded CSV and inspect contents. |
| **Test Data** | Vendor: `V-1002` / Month: `2026-02` / Format: `CSV` / Expected data rows: 4 |
| **Expected Result** | 1. CSV downloads with filename pattern `V-1002_Activity_2026-02.csv`. 2. File contains exactly 4 data rows plus 1 header row. 3. Every row has `Vendor_ID = V-1002`. 4. No rows for any other vendor are present. 5. Columns include: `Invoice_ID, Submit_Date, Status, Amount, Currency`. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-003 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates report for a zero-activity month |
| **Title** | Vendor generates report for a month with no invoices |
| **Preconditions** | 1. User is logged in as vendor user for "Acme Supplies Ltd." (V-1001). 2. No invoices exist for V-1001 in November 2025. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: November 2025. 3. Select format: PDF. 4. Click "Generate Report". |
| **Test Data** | Vendor: `V-1001` / Month: `2025-11` / Format: `PDF` |
| **Expected Result** | 1. Report generates successfully without errors. 2. Summary metrics all show zero: Submitted=0, Approved=0, Rejected=0, Paid=0. 3. Total amount displays as $0.00. 4. Detail section shows "No invoices recorded for this period" or equivalent message. 5. No application error or blank PDF is produced. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-004 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates report using custom date range |
| **Title** | Vendor generates activity report with custom date range |
| **Preconditions** | 1. User is logged in as vendor user for "Global Tech Inc." (V-1002). 2. Vendor has invoices spanning January through March 2026. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select "Custom Date Range". 3. Set start date to 2026-01-01. 4. Set end date to 2026-03-31. 5. Select format: PDF. 6. Click "Generate Report". |
| **Test Data** | Vendor: `V-1002` / Start date: `2026-01-01` / End date: `2026-03-31` / Format: `PDF` |
| **Expected Result** | 1. Report covers the entire Q1 2026 period. 2. Only invoices belonging to V-1002 are included. 3. Monthly breakdown shows per-month subtotals for Jan, Feb, and Mar. 4. Grand total equals the sum of all three monthly subtotals. 5. No data from other vendors is included. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

### 2.2 Negative Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-005 |
| **Linked Scenario** | US-REQ06-002 -- Vendor attempts to generate report with invalid date range |
| **Title** | Reject vendor report generation when start date exceeds end date |
| **Preconditions** | 1. User is logged in as vendor user for V-1001. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select "Custom Date Range". 3. Set start date to 2026-03-31. 4. Set end date to 2026-03-01. 5. Click "Generate Report". |
| **Test Data** | Start date: `2026-03-31` / End date: `2026-03-01` |
| **Expected Result** | 1. Validation error is displayed: "Start date must be before end date." 2. No report is generated or downloaded. 3. Form retains the entered values for the user to correct. |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

### 2.3 Security and Data Isolation Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-006 |
| **Linked Scenario** | US-REQ06-002 -- Vendor must not see another vendor's data in reports |
| **Title** | Strict data isolation: vendor report contains only own invoices |
| **Preconditions** | 1. User is logged in as vendor user for "Acme Supplies Ltd." (V-1001). 2. V-1001 has 5 invoices in March 2026. 3. V-1002 has 8 invoices in March 2026. 4. V-1003 has 3 invoices in March 2026. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: March 2026. 3. Select format: CSV. 4. Click "Generate Report". 5. Open CSV and inspect every row for vendor identification. |
| **Test Data** | Logged-in vendor: `V-1001` / Month: `2026-03` / Format: `CSV` / Expected data rows: 5 (only V-1001) |
| **Expected Result** | 1. CSV file contains exactly 5 data rows. 2. Every row has `Vendor_ID = V-1001`. 3. No rows reference V-1002 or V-1003. 4. Summary totals reflect only V-1001 data. 5. No vendor names, IDs, or amounts from other vendors appear anywhere in the file. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-007 |
| **Linked Scenario** | US-REQ06-002 -- Vendor attempts to access another vendor's report via API manipulation |
| **Title** | Prevent vendor from accessing another vendor's report via tampered API request |
| **Preconditions** | 1. User is logged in as vendor user for V-1001. 2. V-1002 has invoice data for March 2026. |
| **Steps** | 1. Generate own report normally for March 2026 (to capture a valid request pattern). 2. Using browser developer tools or an API client, modify the request parameter to `vendor_id=V-1002`. 3. Send the tampered request: `GET /api/reports/vendor-activity?vendor_id=V-1002&month=2026-03`. 4. Observe the response. |
| **Test Data** | Authenticated as: `V-1001` / Tampered vendor_id: `V-1002` / API: `GET /api/reports/vendor-activity?vendor_id=V-1002&month=2026-03` |
| **Expected Result** | 1. API returns HTTP 403 Forbidden. 2. Response body does not contain any data belonging to V-1002. 3. The system ignores the tampered `vendor_id` parameter and either rejects the request or returns only V-1001 data. 4. The unauthorized access attempt is recorded in the security audit log. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-008 |
| **Linked Scenario** | US-REQ06-002 -- Unauthenticated user cannot access vendor report endpoint |
| **Title** | Deny report access to unauthenticated users |
| **Preconditions** | 1. No user session is active (user is logged out). |
| **Steps** | 1. Directly access the vendor report URL in a browser: `/reports/vendor-activity?month=2026-03`. 2. Directly call the API endpoint without an auth token: `GET /api/reports/vendor-activity?month=2026-03`. |
| **Test Data** | Auth token: none / URL: `/reports/vendor-activity?month=2026-03` |
| **Expected Result** | 1. Browser request redirects to the login page. 2. API call returns HTTP 401 Unauthorized. 3. No report data is included in the response. 4. No sensitive information (vendor names, amounts, invoice IDs) is leaked in error messages. |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |

---

### 2.4 Boundary Tests

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-009 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates report at month boundary (last day) |
| **Title** | Vendor report correctly includes invoices submitted on the last day of the month |
| **Preconditions** | 1. User is logged in as vendor user for V-1001. 2. V-1001 has an invoice submitted at 2026-03-31 23:59:00. 3. V-1001 has an invoice submitted at 2026-04-01 00:01:00. |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: March 2026. 3. Select format: CSV. 4. Click "Generate Report". 5. Check whether the March 31 invoice is included and the April 1 invoice is excluded. |
| **Test Data** | Vendor: `V-1001` / Month: `2026-03` / Invoice A submitted: `2026-03-31 23:59:00` / Invoice B submitted: `2026-04-01 00:01:00` |
| **Expected Result** | 1. Invoice A (March 31, 23:59) is included in the March report. 2. Invoice B (April 1, 00:01) is NOT included in the March report. 3. Date boundary is correctly enforced at midnight (inclusive start of month, exclusive start of next month). |
| **Priority** | P2 |
| **Severity** | Major |
| **Status** | Not Executed |

---

| Field | Details |
|---|---|
| **Test Case ID** | TC-US017-010 |
| **Linked Scenario** | US-REQ06-002 -- Vendor generates report for a leap year February |
| **Title** | Vendor report handles February in a leap year correctly |
| **Preconditions** | 1. User is logged in as vendor user for V-1001. 2. V-1001 has invoices submitted on 2028-02-28 and 2028-02-29 (2028 is a leap year). |
| **Steps** | 1. Navigate to My Reports > Monthly Activity. 2. Select report month: February 2028. 3. Select format: CSV. 4. Click "Generate Report". 5. Verify that both Feb 28 and Feb 29 invoices are included. |
| **Test Data** | Vendor: `V-1001` / Month: `2028-02` / Invoice A date: `2028-02-28` / Invoice B date: `2028-02-29` |
| **Expected Result** | 1. Report includes invoices from both February 28 and February 29. 2. The report date range correctly spans 2028-02-01 to 2028-02-29. 3. No off-by-one errors exclude the Feb 29 invoice. 4. Summary counts and amounts include both invoices. |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |

---

## Traceability Matrix

| Test Case ID | User Story | Test Type | Priority | Severity |
|---|---|---|---|---|
| TC-US016-001 | US-REQ06-001 | Positive | P1 | Critical |
| TC-US016-002 | US-REQ06-001 | Positive | P1 | Critical |
| TC-US016-003 | US-REQ06-001 | Positive | P2 | Major |
| TC-US016-004 | US-REQ06-001 | Positive | P2 | Major |
| TC-US016-005 | US-REQ06-001 | Positive (Zero Activity) | P2 | Major |
| TC-US016-006 | US-REQ06-001 | Negative | P1 | Major |
| TC-US016-007 | US-REQ06-001 | Negative | P3 | Minor |
| TC-US016-008 | US-REQ06-001 | Boundary | P3 | Minor |
| TC-US016-009 | US-REQ06-001 | Boundary (Volume) | P2 | Major |
| TC-US016-010 | US-REQ06-001 | Data Validation | P1 | Critical |
| TC-US016-011 | US-REQ06-001 | Security | P1 | Critical |
| TC-US017-001 | US-REQ06-002 | Positive | P1 | Critical |
| TC-US017-002 | US-REQ06-002 | Positive | P1 | Critical |
| TC-US017-003 | US-REQ06-002 | Positive (Zero Activity) | P2 | Major |
| TC-US017-004 | US-REQ06-002 | Positive | P2 | Major |
| TC-US017-005 | US-REQ06-002 | Negative | P2 | Major |
| TC-US017-006 | US-REQ06-002 | Security (Data Isolation) | P1 | Critical |
| TC-US017-007 | US-REQ06-002 | Security (API Tampering) | P1 | Critical |
| TC-US017-008 | US-REQ06-002 | Security (Authentication) | P1 | Critical |
| TC-US017-009 | US-REQ06-002 | Boundary (Date) | P2 | Major |
| TC-US017-010 | US-REQ06-002 | Boundary (Leap Year) | P3 | Minor |
