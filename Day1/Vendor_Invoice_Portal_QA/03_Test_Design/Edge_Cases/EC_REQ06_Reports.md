# Edge Cases -- REQ-06: Monthly Reports

**Requirement:** REQ-06 -- Monthly Reports
**Module:** Reporting & Analytics
**User Stories Covered:** US-REQ06-001 (Generate Monthly Summary Report), US-REQ06-002 (Export / Custom Date Range Reports)
**Author:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## 1. Edge Cases for US-REQ06-001 -- Generate Monthly Summary Report

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-001 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Report for a month with zero invoice activity |
| **Description** | An AP user generates a monthly summary report for a month in which no invoices were submitted, approved, rejected, or paid for any vendor. The system must return a valid report with all monetary totals showing $0.00 and all counts showing 0, rather than throwing an error or returning an empty/blank page. |
| **Preconditions** | 1. AP user is logged in with report-generation permissions. 2. The month of September 2025 has zero invoices across all vendors. |
| **Steps** | 1. Navigate to Reports > Monthly Summary. 2. Select month: September 2025. 3. Click "Generate Report." |
| **Expected Behavior** | Report renders successfully. Total Invoices Submitted: 0. Total Amount Invoiced: $0.00. Total Amount Paid: $0.00. Total Amount Pending: $0.00. No error messages are displayed. The report header shows "September 2025." |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-002 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Report for a month containing 100,000+ invoices |
| **Description** | An AP user generates a monthly summary report for a month that has over 100,000 invoices. The system must complete report generation within an acceptable time frame (under 30 seconds) without timing out, crashing, or returning partial data. |
| **Preconditions** | 1. AP user is logged in. 2. The month of March 2026 contains exactly 105,342 invoices across 200 vendors. 3. Total invoiced amount for the month is $48,750,000.00. |
| **Steps** | 1. Navigate to Reports > Monthly Summary. 2. Select month: March 2026. 3. Click "Generate Report." 4. Observe load time and verify totals. |
| **Expected Behavior** | Report generates within 30 seconds. Total Invoices Submitted: 105,342. Total Amount Invoiced: $48,750,000.00. A progress indicator is displayed during generation. No timeout or HTTP 504 error occurs. All subtotals (by status) add up to the grand total. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-003 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Invoice submitted at month boundary -- Jan 31, 11:59:59 PM |
| **Description** | A vendor submits an invoice at 11:59:59 PM on January 31. The system must attribute the invoice to January, not February. This validates correct boundary handling between two consecutive months. |
| **Preconditions** | 1. Vendor "Acme Supplies" (V-1001) submits Invoice INV-88801 for $5,250.00 at exactly 2026-01-31T23:59:59 server time. 2. No invoices are submitted between 2026-02-01T00:00:00 and 2026-02-01T00:01:00. |
| **Steps** | 1. Log in as AP user. 2. Generate Monthly Summary for January 2026. 3. Verify INV-88801 appears in the January report. 4. Generate Monthly Summary for February 2026. 5. Verify INV-88801 does NOT appear in the February report. |
| **Expected Behavior** | INV-88801 ($5,250.00) is included in the January 2026 report totals. INV-88801 does NOT appear in the February 2026 report. The timestamp shown for INV-88801 is 2026-01-31 23:59:59. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-004 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Vendor data isolation -- Vendor A report must not contain Vendor B data |
| **Description** | When a vendor user generates their own monthly report, the report must contain only that vendor's invoices. No data from other vendors should leak into the report, even when invoices share the same submission date, amount, or description. |
| **Preconditions** | 1. Vendor "Acme Supplies" (V-1001) has 15 invoices in April 2026 totaling $22,500.00. 2. Vendor "Beta Corp" (V-1002) has 20 invoices in April 2026 totaling $31,000.00. 3. Both vendors have an invoice for exactly $1,500.00 submitted on 2026-04-10. |
| **Steps** | 1. Log in as Vendor "Acme Supplies" (V-1001). 2. Navigate to Reports > Monthly Summary. 3. Select month: April 2026. 4. Generate the report. 5. Verify all 15 line items belong to V-1001. 6. Verify total is $22,500.00, not $53,500.00. 7. Search report content for any reference to "Beta Corp" or V-1002. |
| **Expected Behavior** | Report shows exactly 15 invoices. Total Amount: $22,500.00. No invoice belonging to V-1002 or "Beta Corp" appears anywhere in the report. The $1,500.00 invoice shown belongs to V-1001 only. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-005 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Report requested while invoices are actively being submitted |
| **Description** | An AP user generates a monthly report at the exact time new invoices are being submitted for the same month. The report must be internally consistent -- either it includes a given invoice or it does not, but totals must always match the line items shown. |
| **Preconditions** | 1. AP user is logged in. 2. Month of April 2026 currently has 500 invoices totaling $150,000.00. 3. A vendor is actively submitting 50 new invoices via bulk upload during the same window. |
| **Steps** | 1. Begin bulk upload of 50 invoices for April 2026 (via a second session or API). 2. Simultaneously, as AP user, navigate to Reports > Monthly Summary. 3. Select April 2026 and click "Generate Report." 4. Verify the report totals match the count of line items shown. |
| **Expected Behavior** | The report is internally consistent: the sum of all displayed invoice amounts equals the displayed grand total. The invoice count matches the number of rows. No partial invoice records appear (e.g., invoice with amount but missing vendor name). The report may or may not include the in-flight invoices, but it must not show mismatched totals. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-006 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Report with all invoices in "Rejected" status |
| **Description** | A monthly report is generated for a month where every invoice has been rejected. The report must display correct amounts and counts for the "Rejected" status category. The total paid amount should be $0.00 and the total invoiced amount should reflect the full rejected sum. |
| **Preconditions** | 1. AP user is logged in. 2. June 2025 has exactly 8 invoices, all with status "Rejected." 3. Individual amounts: $1,200.00, $3,450.00, $780.00, $5,600.00, $2,100.00, $950.00, $4,300.00, $1,620.00 (total: $20,000.00). |
| **Steps** | 1. Navigate to Reports > Monthly Summary. 2. Select month: June 2025. 3. Generate the report. 4. Review the status breakdown section. |
| **Expected Behavior** | Total Invoices: 8. Total Invoiced Amount: $20,000.00. Rejected: 8 invoices, $20,000.00. Approved: 0 invoices, $0.00. Paid: 0 invoices, $0.00. Pending: 0 invoices, $0.00. The report does not hide or omit rejected invoices from the totals. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-007 |
| **Linked Story** | US-REQ06-001 |
| **Title** | Concurrent report generation by multiple AP users |
| **Description** | Three AP users simultaneously request the monthly summary report for the same month. Each user must receive a complete, correct report without data corruption, deadlocks, or server errors. |
| **Preconditions** | 1. Three AP users (AP-User-A, AP-User-B, AP-User-C) are logged in on separate sessions. 2. The target month (March 2026) has 25,000 invoices. |
| **Steps** | 1. AP-User-A clicks "Generate Report" for March 2026. 2. Within 2 seconds, AP-User-B clicks "Generate Report" for March 2026. 3. Within 2 seconds, AP-User-C clicks "Generate Report" for March 2026. 4. Wait for all three reports to complete. 5. Compare the three report outputs. |
| **Expected Behavior** | All three reports generate successfully without errors. All three reports show identical totals and invoice counts. No HTTP 500, 502, or 503 errors occur. Average generation time does not exceed 2x the single-user generation time. No database deadlock or locking errors in server logs. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US016-008 |
| **Linked Story** | US-REQ06-001 |
| **Title** | February report in a leap year -- boundary on Feb 29 |
| **Description** | An invoice is submitted on February 29 of a leap year. The monthly report for February must include this invoice. The report for March must exclude it. This validates that the system correctly recognizes Feb 29 as a valid date in leap years. |
| **Preconditions** | 1. The year 2028 is a leap year (Feb 29 exists). 2. Vendor "Delta Services" (V-1004) submits Invoice INV-99901 for $7,800.00 on 2028-02-29T14:30:00. 3. No invoices are submitted on 2028-03-01 before 00:05:00. |
| **Steps** | 1. Log in as AP user. 2. Generate Monthly Summary for February 2028. 3. Verify INV-99901 is included. 4. Generate Monthly Summary for March 2028. 5. Verify INV-99901 is excluded. |
| **Expected Behavior** | February 2028 report includes INV-99901 ($7,800.00) in its totals. The report header reads "February 2028" and covers dates Feb 1 -- Feb 29. March 2028 report does not include INV-99901. No "invalid date" errors occur for Feb 29, 2028. |
| **Priority** | High |
| **Severity** | Major |

---

## 2. Edge Cases for US-REQ06-002 -- Export / Custom Date Range Reports

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US017-001 |
| **Linked Story** | US-REQ06-002 |
| **Title** | Export large CSV with 100,000+ rows -- data integrity and completeness |
| **Description** | An AP user exports a report as CSV for a date range that produces over 100,000 rows. The exported file must contain every invoice record with no truncation, no duplicate rows, and no data corruption. Column headers must be present and all fields must be correctly delimited. |
| **Preconditions** | 1. AP user is logged in. 2. Date range January 1 -- March 31, 2026 contains exactly 105,342 invoices. 3. Expected CSV file size is approximately 45 MB. |
| **Steps** | 1. Navigate to Reports > Export. 2. Set Start Date: 2026-01-01. 3. Set End Date: 2026-03-31. 4. Select format: CSV. 5. Click "Export." 6. Open the downloaded file and count rows (excluding header). 7. Verify the last row contains valid data. 8. Sum the amount column and compare against the on-screen total. |
| **Expected Behavior** | CSV downloads successfully without timeout. Row count (excluding header): 105,342. The sum of the "Amount" column in the CSV matches the on-screen report total ($48,750,000.00). No rows are truncated or contain garbled characters. Column headers are present in row 1. File opens correctly in Excel and Google Sheets. |
| **Priority** | High |
| **Severity** | Critical |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US017-002 |
| **Linked Story** | US-REQ06-002 |
| **Title** | Custom date range spanning more than 12 months |
| **Description** | An AP user sets a custom date range that spans 14 months (more than one fiscal year). The system must either generate the report successfully or display a clear, informative validation message if a maximum range limit is enforced. |
| **Preconditions** | 1. AP user is logged in. 2. Invoices exist for every month from January 2025 through February 2026. 3. Total invoices across this range: 42,000. |
| **Steps** | 1. Navigate to Reports > Custom Date Range. 2. Set Start Date: 2025-01-01. 3. Set End Date: 2026-02-28. 4. Click "Generate Report." |
| **Expected Behavior** | Option A (if long ranges are supported): Report generates and includes all 42,000 invoices across the 14-month period. All monthly subtotals are present and sum to the grand total. Option B (if a maximum range is enforced): The system displays a clear validation message such as "Date range cannot exceed 12 months. Please adjust your selection." The message appears before report generation begins, not as a timeout. |
| **Priority** | Medium |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US017-003 |
| **Linked Story** | US-REQ06-002 |
| **Title** | Custom date range with start date after end date |
| **Description** | An AP user enters a start date that is later than the end date (e.g., Start: 2026-04-30, End: 2026-04-01). The system must reject this input with a clear validation error and must not attempt to generate the report. |
| **Preconditions** | 1. AP user is logged in with report-generation permissions. |
| **Steps** | 1. Navigate to Reports > Custom Date Range. 2. Set Start Date: 2026-04-30. 3. Set End Date: 2026-04-01. 4. Click "Generate Report." |
| **Expected Behavior** | The system displays an inline validation error: "Start date must be before or equal to end date." The "Generate Report" button is either disabled or the request is blocked on the client side. No server request is made. No report is generated. No spinner or loading indicator appears. |
| **Priority** | High |
| **Severity** | Major |

---

| Field | Details |
|---|---|
| **Edge Case ID** | EC-US017-004 |
| **Linked Story** | US-REQ06-002 |
| **Title** | Export report with special characters in vendor names and invoice descriptions |
| **Description** | The exported CSV contains vendor names and invoice descriptions with special characters (commas, double quotes, newlines, non-ASCII characters). The CSV must correctly escape these values to prevent column misalignment or data corruption. |
| **Preconditions** | 1. AP user is logged in. 2. The following test data exists for March 2026: Vendor "O'Brien & Sons, LLC" with invoice description: 'Server maintenance -- "Phase 1"'. Vendor "Muller GmbH" with invoice description containing a line break: "Consulting\nservices rendered." Vendor "Cafe Creme" with accented characters in the name. |
| **Steps** | 1. Navigate to Reports > Export. 2. Set date range: 2026-03-01 to 2026-03-31. 3. Export as CSV. 4. Open the CSV in a text editor and inspect rows for the vendors listed above. 5. Open the CSV in Excel and verify columns are aligned. |
| **Expected Behavior** | Vendor name "O'Brien & Sons, LLC" is enclosed in double quotes in the CSV. The description containing inner double quotes uses escaped quotes ("Phase 1" becomes ""Phase 1""). The line break in "Consulting\nservices rendered" is enclosed in quotes and does not split the row. Accented characters ("Cafe Creme") render correctly (UTF-8 encoding). All columns remain properly aligned when opened in Excel. |
| **Priority** | Medium |
| **Severity** | Major |

---

## Summary Table

| Edge Case ID | Linked Story | Title | Priority | Severity |
|---|---|---|---|---|
| EC-US016-001 | US-REQ06-001 | Zero activity month report | High | Major |
| EC-US016-002 | US-REQ06-001 | 100,000+ invoices performance | High | Critical |
| EC-US016-003 | US-REQ06-001 | Month boundary (Jan 31 11:59 PM) | High | Major |
| EC-US016-004 | US-REQ06-001 | Vendor data isolation | High | Critical |
| EC-US016-005 | US-REQ06-001 | Real-time consistency during submission | Medium | Major |
| EC-US016-006 | US-REQ06-001 | All invoices in Rejected status | Medium | Major |
| EC-US016-007 | US-REQ06-001 | Concurrent report generation | Medium | Major |
| EC-US016-008 | US-REQ06-001 | February report in leap year | High | Major |
| EC-US017-001 | US-REQ06-002 | Large CSV export integrity | High | Critical |
| EC-US017-002 | US-REQ06-002 | Custom range spanning 12+ months | Medium | Major |
| EC-US017-003 | US-REQ06-002 | Start date after end date | High | Major |
| EC-US017-004 | US-REQ06-002 | Special characters in CSV export | Medium | Major |
