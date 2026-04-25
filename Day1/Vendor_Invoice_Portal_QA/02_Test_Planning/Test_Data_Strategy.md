# Phase 2: Test Data Strategy

**Project:** B2B Vendor Invoice Management Portal
**Purpose:** Define how test data is created, managed, and reset across test cycles to ensure consistent, repeatable, and isolated test execution.

---

## 1. Test Data Principles

| Principle | Detail |
|-----------|--------|
| **Repeatable** | Every test cycle starts from a known baseline — results should not depend on leftover data from previous runs |
| **Isolated** | Each vendor's data is independent; multi-vendor scenarios use separate, pre-defined accounts |
| **Realistic** | Data mirrors production patterns — realistic names, amounts, dates, and volumes |
| **No production data** | All test data is synthetic; no real vendor or financial information is used in any environment |
| **Self-documenting** | Test accounts and data follow naming conventions that make their purpose obvious |

---

## 2. Test Accounts

### Vendor Accounts

| Account | Vendor ID | Purpose | Assigned POs |
|---------|-----------|---------|-------------|
| `vendor_acme` | V-1001 | Primary test vendor — used in most positive and negative test cases | PO-50100 ($50K, $30K remaining), PO-50200 ($10K, fully consumed) |
| `vendor_globex` | V-2001 | Secondary vendor — used for data isolation and cross-vendor security tests | PO-60100 ($25K, $25K remaining) |
| `vendor_initech` | V-3001 | Inactive/deactivated vendor — used for login denial and access control tests | None |
| `vendor_bulk` | V-4001 | High-volume vendor — used for pagination, search, and performance tests | PO-70100 to PO-70110 (11 POs) |

### Internal Accounts

| Account | Role | Purpose |
|---------|------|---------|
| `ap_clerk_01` | AP Clerk | Standard approval/rejection workflow testing |
| `ap_clerk_02` | AP Clerk | Concurrent approval race condition tests |
| `ap_manager_01` | AP Manager | Escalation and high-value approval tests |
| `admin_01` | System Admin | User management, audit trail, role assignment tests |

### Credential Standard

All test accounts use the password `Test@2026!` in QA/Staging environments. UAT accounts use client-provided credentials.

---

## 3. Seed Data — Invoice Lifecycle States

The following invoices are pre-seeded to allow testing of each lifecycle stage without needing to execute prior steps:

| Invoice Number | Vendor | PO | Amount | Status | Purpose |
|---------------|--------|-----|--------|--------|---------|
| INV-ACME-0001 | vendor_acme | PO-50100 | $5,000.00 | Submitted | Duplicate detection tests; already-submitted tests |
| INV-ACME-0002 | vendor_acme | PO-50100 | $8,000.00 | Under Review | AP queue view tests |
| INV-ACME-0003 | vendor_acme | PO-50100 | $3,500.00 | Approved | Payment forwarding tests |
| INV-ACME-0004 | vendor_acme | PO-50100 | $2,000.00 | Rejected | Resubmission flow tests; rejection reason: "Missing delivery receipt" |
| INV-ACME-0005 | vendor_acme | PO-50100 | $4,000.00 | Paid | Payment status view tests; transaction ref: TXN-99001 |
| INV-ACME-0006 | vendor_acme | PO-50100 | $1,500.00 | Payment Failed | Payment failure notification tests |
| INV-ACME-DRAFT-01 | vendor_acme | PO-50100 | — | Draft | Draft resume and delete tests |
| INV-GLOBEX-001 | vendor_globex | PO-60100 | $6,000.00 | Submitted | Cross-vendor data isolation tests |
| INV-GLOBEX-002 | vendor_globex | PO-60100 | $10,000.00 | Approved | Cross-vendor report isolation tests |

### Bulk Data (for vendor_bulk)

- 35 invoices seeded across all statuses for pagination testing (page size: 10 → 4 pages)
- Invoice amounts range from $100 to $50,000 for boundary and filter testing
- Dates span January–April 2026 for date range filter and report tests

---

## 4. Purchase Order Seed Data

| PO Number | Assigned To | Total Amount | Remaining Balance | Status | Purpose |
|-----------|------------|-------------|-------------------|--------|---------|
| PO-50100 | vendor_acme | $50,000.00 | $30,000.00 | Active | Primary PO for invoice submission tests |
| PO-50200 | vendor_acme | $10,000.00 | $0.00 | Active (fully consumed) | Zero-balance rejection tests |
| PO-50300 | vendor_acme | $15,000.00 | $15,000.00 | Cancelled | Cancelled PO rejection tests |
| PO-60100 | vendor_globex | $25,000.00 | $25,000.00 | Active | Cross-vendor PO isolation tests |
| PO-70100 to PO-70110 | vendor_bulk | $20,000 each | Varies | Active | Bulk/performance testing |

---

## 5. File Attachments (Pre-prepared)

| File Name | Format | Size | Purpose |
|-----------|--------|------|---------|
| `invoice_receipt.pdf` | PDF | 2.5 MB | Valid PDF upload — happy path |
| `delivery_proof.png` | PNG | 1.8 MB | Valid PNG upload — happy path |
| `photo_proof.jpg` | JPG | 3.2 MB | Valid JPG upload — happy path |
| `exact_limit.pdf` | PDF | 10.00 MB (10,485,760 bytes) | Boundary test — exact size limit |
| `large_scan.pdf` | PDF | 15 MB | Negative test — exceeds size limit |
| `malware_test.exe` | EXE | 0.5 MB | Negative test — unsupported format |
| `scripted_invoice.pdf` | PDF | 0.3 MB | Security test — PDF with embedded JavaScript |
| `eicar_test.txt` | TXT | 68 bytes | Security test — antivirus detection (EICAR standard) |
| `empty_file.pdf` | PDF | 0 bytes | Edge case — zero-byte file |

---

## 6. Notification Test Data

| Scenario | Email Address | Purpose |
|----------|-------------|---------|
| Valid delivery | `vendor_acme@mailtest.local` | Verify emails are sent and received |
| Bounce test | `invalid@nonexistent.tld` | Verify bounce handling |
| Multiple recipients | All AP accounts | Verify AP team-wide notifications |

> **Note:** All non-prod environments use a test mailbox (e.g., Mailtrap or Mailhog) — no emails are sent to real addresses.

---

## 7. Data Reset Procedure

### Between Test Cycles

1. Run `reset_test_data.sql` script to truncate transactional tables (invoices, audit_logs, notifications)
2. Re-seed baseline data from `seed_data.sql` (accounts, POs, pre-seeded invoices from Section 3)
3. Verify seed data counts:
   - Vendors: 4 accounts
   - POs: 14 (3 for acme, 1 for globex, 11 for bulk, minus cancelled)
   - Invoices: 9 pre-seeded + 35 bulk = 44 total
4. Verify file storage is cleared and test attachments are re-uploaded

### Between Individual Tests

- Tests that modify shared data (e.g., approving a pre-seeded invoice) must either:
  - Use a dedicated invoice not shared with other tests, **or**
  - Re-seed the specific record after the test completes
- Draft tests use `INV-ACME-DRAFT-*` prefix — safe to delete and recreate

### Data Reset Ownership

| Environment | Reset Frequency | Owner |
|-------------|----------------|-------|
| QA / Staging | Before each test cycle (weekly) | QA Lead |
| UAT | Before each UAT round | DevOps + QA Lead |
| Pre-Prod | Before deployment verification | DevOps |

---

## 8. Data Traceability

Every test case in the `03_Test_Design/Test_Cases/` folder references specific test data from this document:

| Test Case Reference Data | Source in This Document |
|-------------------------|----------------------|
| `vendor_acme`, `V-1001` | Section 2 — Vendor Accounts |
| `PO-50100`, remaining $30K | Section 4 — Purchase Order Seed Data |
| `INV-ACME-0001` (duplicate) | Section 3 — Invoice Lifecycle States |
| `invoice_receipt.pdf`, 2.5 MB | Section 5 — File Attachments |

If test data referenced in a test case does not exist in this document, it should be added here before execution begins.
