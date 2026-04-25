# Requirements Traceability Matrix (RTM)

## Purpose

The RTM ensures **100% traceability** from client requirements through user stories, test scenarios, test cases, and edge cases. Every requirement has coverage. Every test artifact traces back to a requirement.

> "The RTM ensures every requirement has at least one test case, and every test case traces back to a requirement."
> — QA Excellence Training

---

## Traceability Chain

```
REQ-XX → US-REQXX-XXX → TS-USXXX-XX → TC-USXXX-XXX → BUG-XXX
                                      → EC-USXXX-XXX
```

---

## Full Traceability Matrix

### REQ-01: Vendor Registration & Login

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-01 | US-REQ01-001 | Vendor Self-Registration | TS-US001-01 to TS-US001-05 | TC-US001-001 to TC-US001-007 | EC-US001-001 to EC-US001-006 | 7 | 6 | P1 |
| REQ-01 | US-REQ01-002 | Vendor Login | TS-US002-01 to TS-US002-05 | TC-US002-001 to TC-US002-007 | EC-US002-001 to EC-US002-008 | 7 | 8 | P1 |
| REQ-01 | US-REQ01-003 | Password Recovery | TS-US003-01 to TS-US003-05 | TC-US003-001 to TC-US003-006 | EC-US003-001 to EC-US003-006 | 6 | 6 | P2 |
| | | **REQ-01 Subtotal** | **15** | | | **20** | **20** | |

### REQ-02: Invoice Submission Against Purchase Orders

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-02 | US-REQ02-001 | Submit Invoice Against a PO | TS-US004-01 to TS-US004-07 | TC-US004-001 to TC-US004-008 | EC-US004-001 to EC-US004-008 | 8 | 8 | P1 |
| REQ-02 | US-REQ02-002 | Upload Invoice Attachment | TS-US005-01 to TS-US005-05 | TC-US005-001 to TC-US005-007 | EC-US005-001 to EC-US005-006 | 7 | 6 | P1 |
| REQ-02 | US-REQ02-003 | Save Invoice as Draft | TS-US006-01 to TS-US006-04 | TC-US006-001 to TC-US006-007 | EC-US006-001 to EC-US006-003 | 7 | 3 | P3 |
| REQ-02 | US-REQ02-004 | View Invoice History | TS-US007-01 to TS-US007-04 | TC-US007-001 to TC-US007-007 | EC-US007-001 to EC-US007-003 | 7 | 3 | P2 |
| | | **REQ-02 Subtotal** | **20** | | | **29** | **20** | |

### REQ-03: AP Team — View, Approve, or Reject Invoices

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-03 | US-REQ03-001 | View Pending Invoices | TS-US008-01 to TS-US008-04 | TC-US008-001 to TC-US008-006 | EC-US008-001 to EC-US008-002 | 6 | 2 | P1 |
| REQ-03 | US-REQ03-002 | Approve an Invoice | TS-US009-01 to TS-US009-06 | TC-US009-001 to TC-US009-006 | EC-US009-001 to EC-US009-005 | 6 | 5 | P1 |
| REQ-03 | US-REQ03-003 | Reject an Invoice | TS-US010-01 to TS-US010-05 | TC-US010-001 to TC-US010-007 | EC-US010-001 to EC-US010-004 | 7 | 4 | P1 |
| REQ-03 | US-REQ03-004 | Resubmit a Rejected Invoice | TS-US011-01 to TS-US011-04 | TC-US011-001 to TC-US011-007 | EC-US011-001 to EC-US011-003 | 7 | 3 | P2 |
| | | **REQ-03 Subtotal** | **19** | | | **26** | **14** | |

### REQ-04: Payment Forwarding for Approved Invoices

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-04 | US-REQ04-001 | Automatic Payment Forwarding | TS-US012-01 to TS-US012-06 | TC-US012-001 to TC-US012-009 | EC-US012-001 to EC-US012-007 | 9 | 7 | P1 |
| REQ-04 | US-REQ04-002 | Vendor Views Payment Status | TS-US013-01 to TS-US013-03 | TC-US013-001 to TC-US013-008 | EC-US013-001 to EC-US013-005 | 8 | 5 | P2 |
| | | **REQ-04 Subtotal** | **9** | | | **17** | **12** | |

### REQ-05: Email Notifications on Status Changes

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-05 | US-REQ05-001 | Vendor Receives Status Notifications | TS-US014-01 to TS-US014-05 | TC-US014-001 to TC-US014-010 | EC-US014-001 to EC-US014-009 | 10 | 9 | P2 |
| REQ-05 | US-REQ05-002 | AP Team Receives Notifications | TS-US015-01 to TS-US015-03 | TC-US015-001 to TC-US015-010 | EC-US015-001 to EC-US015-003 | 10 | 3 | P2 |
| | | **REQ-05 Subtotal** | **8** | | | **22** (includes 2 cross-cutting) | **12** | |

### REQ-06: Monthly Invoice Activity Reports

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-06 | US-REQ06-001 | AP Team Generates Monthly Report | TS-US016-01 to TS-US016-05 | TC-US016-001 to TC-US016-011 | EC-US016-001 to EC-US016-008 | 11 | 8 | P2 |
| REQ-06 | US-REQ06-002 | Vendor Views Own Activity Report | TS-US017-01 to TS-US017-03 | TC-US017-001 to TC-US017-010 | EC-US017-001 to EC-US017-004 | 10 | 4 | P3 |
| | | **REQ-06 Subtotal** | **8** | | | **21** | **12** | |

### REQ-07: Authorization — Authorized Users Only

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-07 | US-REQ07-001 | Role-Based Access Control | TS-US018-01 to TS-US018-05 | TC-US018-001 to TC-US018-010 | EC-US018-001 to EC-US018-005 | 10 | 5 | P1 |
| REQ-07 | US-REQ07-002 | Vendor Data Isolation | TS-US019-01 to TS-US019-04 | TC-US019-001 to TC-US019-008 | EC-US019-001 to EC-US019-006 | 8 | 6 | P1 |
| REQ-07 | US-REQ07-003 | Audit Trail | TS-US020-01 to TS-US020-04 | TC-US020-001 to TC-US020-010 | EC-US020-001 to EC-US020-002 | 10 | 2 | P2 |
| | | **REQ-07 Subtotal** | **13** | | | **28** | **13** | |

---

## Coverage Summary

### By Requirement

| Req ID | Requirement | Stories | Scenarios | Test Cases | Edge Cases | Total Coverage |
|--------|-------------|---------|-----------|------------|------------|---------------|
| REQ-01 | Registration & Login | 3 | 15 | 20 | 20 | 55 |
| REQ-02 | Invoice Submission | 4 | 20 | 29 | 20 | 69 |
| REQ-03 | Approval Workflow | 4 | 19 | 26 | 14 | 59 |
| REQ-04 | Payment Forwarding | 2 | 9 | 17 | 12 | 38 |
| REQ-05 | Notifications | 2 | 8 | 22 | 12 | 42 |
| REQ-06 | Reports | 2 | 8 | 21 | 12 | 41 |
| REQ-07 | Authorization & RBAC | 3 | 13 | 28 | 13 | 54 |
| **Total** | | **20** | **92** | **163** | **103** | **358** |

### By Priority

| Priority | Stories | Scenarios | Test Cases |
|----------|---------|-----------|------------|
| P1 | 9 | 43 | ~85 |
| P2 | 8 | 41 | ~60 |
| P3 | 3 | 8 | ~18 |
| **Total** | **20** | **92** | **163** |

### By Test Type

| Test Type | Approximate Count |
|-----------|------------------|
| Positive (Happy Path) | ~70 |
| Negative (Invalid Input) | ~40 |
| Security (OWASP, IDOR, Injection) | ~25 |
| Boundary (BVA) | ~15 |
| Integration (Cross-system) | ~10 |
| Concurrency / Race Condition | ~8 |
| Error Recovery | ~5 |

---

## Coverage Gap Analysis

### Requirements with Full Coverage

| Req ID | Status | Notes |
|--------|--------|-------|
| REQ-01 | Covered | All 3 stories have TC + EC coverage |
| REQ-02 | Covered | All 4 stories have TC + EC coverage |
| REQ-03 | Covered | All 4 stories have TC + EC coverage |
| REQ-05 | Covered | Both stories have TC + EC coverage |
| REQ-06 | Covered | Both stories have TC + EC coverage |
| REQ-07 | Covered | All 3 stories have TC + EC coverage |

### Requirements with Conditional Coverage

| Req ID | Status | Condition |
|--------|--------|-----------|
| REQ-04 | Conditionally Covered | Integration tests depend on payment gateway sandbox access (Dependency #3 in Test Plan). Functional tests are ready; integration tests blocked until sandbox is provided. |

### Identified Gaps (Not in Scope of Current Stories)

| # | Gap | Affected Req | Recommendation |
|---|-----|-------------|----------------|
| 1 | Invoice cancellation by vendor | REQ-02 | Add user story if client confirms feature |
| 2 | Bulk approve/reject | REQ-03 | Add user story if client confirms feature |
| 3 | Notification failure recovery | REQ-05 | Covered in edge cases but no dedicated story |
| 4 | Vendor bank detail management | REQ-04 | Out of scope — add to v1.1 backlog |
| 5 | Approval delegation | REQ-03 | Add user story if client confirms feature |

---

## Document References

| Artifact | Location |
|----------|----------|
| User Stories | [01_Requirements_Analysis/User_Stories.md](../01_Requirements_Analysis/User_Stories.md) |
| Test Scenarios | [Test_Scenarios.md](Test_Scenarios.md) |
| Test Cases | [Test_Cases/](Test_Cases/) |
| Edge Cases | [Edge_Cases/](Edge_Cases/) |
| Test Plan | [02_Test_Planning/Test_Plan.md](../02_Test_Planning/Test_Plan.md) |
| Risk Assessment | [02_Test_Planning/Risk_Assessment.md](../02_Test_Planning/Risk_Assessment.md) |
