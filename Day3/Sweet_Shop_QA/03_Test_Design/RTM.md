# Requirements Traceability Matrix (RTM) — Sweet Shop

## Purpose

The RTM ensures **100% traceability** from requirements through user stories, test scenarios, test cases, and edge cases. Every requirement has coverage. Every test artifact traces back to a requirement.

---

## Traceability Chain

```
REQ-XX → US-REQXX-XXX → TS-USXXX-XX → TC-USXXX-XXX
                                      → EC-USXXX-XXX
```

---

## Full Traceability Matrix

### REQ-01: Navigation & Home Page

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-01 | US-REQ01-001 | View Home Page | TS-US001-01 to TS-US001-05 | TC-US001-001 to TC-US001-006 | EC-US001-001 to EC-US001-003 | 6 | 3 | P1 |
| REQ-01 | US-REQ01-002 | Navigate Between Pages | TS-US002-01 to TS-US002-06 | TC-US002-001 to TC-US002-006 | EC-US002-001 to EC-US002-004 | 6 | 4 | P1 |
| | | **REQ-01 Subtotal** | **11** | | | **12** | **7** | |

### REQ-02: Product Browsing & Catalogue

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-02 | US-REQ02-001 | Browse All Products | TS-US004-01 to TS-US004-07 | TC-US004-001 to TC-US004-006 | — | 6 | 0 | P1 |
| REQ-02 | US-REQ02-002 | Navigate to Catalogue from Home | TS-US003-01 to TS-US003-02 | TC-US003-001 | — | 1 | 0 | P2 |
| | | **REQ-02 Subtotal** | **9** | | | **7** | **0** | |

### REQ-03: Shopping Basket Management

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-03 | US-REQ03-001 | Add Product to Basket | TS-US005-01 to TS-US005-05 | TC-US005-001 to TC-US005-005 | EC-US005-001 to EC-US005-003 | 5 | 3 | P1 |
| REQ-03 | US-REQ03-002 | View Basket Contents | TS-US006-01 to TS-US006-03 | TC-US006-001 to TC-US006-003 | EC-US006-001 to EC-US006-002 | 3 | 2 | P1 |
| REQ-03 | US-REQ03-003 | Empty the Basket | TS-US007-01 to TS-US007-03 | TC-US007-001 to TC-US007-003 | EC-US007-001 to EC-US007-003 | 3 | 3 | P2 |
| | | **REQ-03 Subtotal** | **11** | | | **11** | **8** | |

### REQ-04: User Authentication

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-04 | US-REQ04-001 | Login with Email and Password | TS-US008-01 to TS-US008-04 | TC-US008-001 to TC-US008-004 | EC-US008-001 to EC-US008-006 | 4 | 6 | P1 |
| REQ-04 | US-REQ04-002 | Login Form Validation | TS-US009-01 to TS-US009-03 | TC-US009-001 to TC-US009-003 | — | 3 | 0 | P1 |
| | | **REQ-04 Subtotal** | **7** | | | **7** | **6** | |

### REQ-05: Checkout Process

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-05 | US-REQ05-001 | Select Delivery Option | TS-US010-01 to TS-US010-03 | TC-US010-001 to TC-US010-002 | EC-US010-001 | 2 | 1 | P1 |
| REQ-05 | US-REQ05-002 | Apply Promo Code | TS-US010A-01 | TC-US010A-001 | — | 1 | 0 | P3 |
| REQ-05 | US-REQ05-003 | Fill Billing Address | TS-US011-01 to TS-US011-05 | TC-US011-001 to TC-US011-003 | EC-US011-001 to EC-US011-004 | 3 | 4 | P1 |
| REQ-05 | US-REQ05-004 | Enter Payment Details | TS-US012-01 to TS-US012-03 | TC-US012-001 to TC-US012-002 | EC-US012-001 to EC-US012-003 | 2 | 3 | P1 |
| REQ-05 | US-REQ05-005 | Submit Checkout | TS-US013-01 to TS-US013-03 | TC-US013-001 to TC-US013-003 | EC-US013-001 to EC-US013-002 | 3 | 2 | P1 |
| | | **REQ-05 Subtotal** | **13** | | | **11** | **10** | |

### REQ-06: About Page

| Req ID | User Story | Story Title | Scenario IDs | Test Case IDs | Edge Case IDs | TC Count | EC Count | Priority |
|--------|-----------|-------------|-------------|---------------|---------------|----------|----------|----------|
| REQ-06 | US-REQ06-001 | View About Page | TS-US014-01 to TS-US014-03 | TC-US014-001 to TC-US014-003 | — | 3 | 0 | P3 |
| | | **REQ-06 Subtotal** | **3** | | | **3** | **0** | |

---

## Coverage Summary

### By Requirement

| Req ID | Requirement | Stories | Scenarios | Test Cases | Edge Cases | Total Coverage |
|--------|-------------|---------|-----------|------------|------------|---------------|
| REQ-01 | Navigation & Home | 2 | 11 | 12 | 7 | 30 |
| REQ-02 | Product Catalogue | 2 | 9 | 7 | 0 | 16 |
| REQ-03 | Basket Management | 3 | 11 | 11 | 8 | 30 |
| REQ-04 | Authentication | 2 | 7 | 7 | 6 | 20 |
| REQ-05 | Checkout | 5 | 13 | 11 | 10 | 34 |
| REQ-06 | About Page | 1 | 3 | 3 | 0 | 6 |
| **Total** | | **15** | **54** | **51** | **31** | **136** |

### By Priority

| Priority | Stories | Scenarios | Test Cases |
|----------|---------|-----------|------------|
| P1 | 11 | 39 | ~42 |
| P2 | 2 | 9 | ~6 |
| P3 | 2 | 6 | ~3 |
| **Total** | **15** | **54** | **51** |

### By Test Type

| Test Type | Approximate Count |
|-----------|------------------|
| Positive (Happy Path) | ~35 |
| Negative (Validation) | ~10 |
| Security (XSS, SQLi) | ~2 (edge cases) |
| Boundary Values | ~4 (edge cases) |
| Race Conditions | ~5 (edge cases) |
| State Persistence | ~4 (edge cases) |

---

## Coverage Gap Analysis

### Requirements with Full Coverage

| Req ID | Status | Notes |
|--------|--------|-------|
| REQ-01 | Covered | All 2 stories have TC + EC coverage |
| REQ-03 | Covered | All 3 stories have TC + EC coverage |
| REQ-04 | Covered | Both stories have TC + EC coverage |
| REQ-05 | Covered | All 5 stories have TC + EC coverage |

### Requirements with Partial Coverage

| Req ID | Status | Notes |
|--------|--------|-------|
| REQ-02 | TC only | Product catalogue has test cases but no edge cases (static content, low risk) |
| REQ-06 | TC only | About page has test cases but no edge cases (informational only) |

### Identified Gaps

| # | Gap | Affected Req | Recommendation |
|---|-----|-------------|----------------|
| 1 | No individual item removal from basket | REQ-03 | Test if functionality exists (not observed) |
| 2 | No post-checkout confirmation test | REQ-05 | Document observed behaviour after form submit |
| 3 | No responsive/mobile viewport tests | All | Add if cross-device testing is in scope |
| 4 | No accessibility audit tests | All | Add WCAG compliance checks if required |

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
