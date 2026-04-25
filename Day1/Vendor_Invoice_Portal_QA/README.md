# Vendor Invoice Management Portal — QA Documentation

## Project Overview

| Field | Detail |
|-------|--------|
| **Application** | B2B Vendor Invoice Management Portal |
| **Project Type** | QA Assessment — Hands-On Deliverable |
| **Date** | 2026-04-11 |
| **QA Methodology** | Risk-based testing aligned to 8-phase QA Lifecycle |

## Business Context

A B2B portal enabling vendors to submit invoices against purchase orders, with an Accounts Payable (AP) team managing approvals and payment processing. The system includes role-based access, email notifications, and monthly reporting.

---

## Document Index

### Phase 1 — Requirements Analysis
| Document | Path | Purpose |
|----------|------|---------|
| User Stories | [01_Requirements_Analysis/User_Stories.md](01_Requirements_Analysis/User_Stories.md) | Source of truth — stories with acceptance criteria |
| Requirements Review | [01_Requirements_Analysis/Requirements_Review.md](01_Requirements_Analysis/Requirements_Review.md) | Ambiguities & gaps reviewed against user stories |
| Clarifying Questions | [01_Requirements_Analysis/Clarifying_Questions.md](01_Requirements_Analysis/Clarifying_Questions.md) | Questions for client, grouped by user story ID |

### Phase 2 — Test Planning
| Document | Path | Purpose |
|----------|------|---------|
| Test Strategy | [02_Test_Planning/Test_Strategy.md](02_Test_Planning/Test_Strategy.md) | QA approach, tools, environments |
| Test Plan | [02_Test_Planning/Test_Plan.md](02_Test_Planning/Test_Plan.md) | Scope, schedule, entry/exit criteria |
| Risk Assessment | [02_Test_Planning/Risk_Assessment.md](02_Test_Planning/Risk_Assessment.md) | Risk matrix with mitigations and verification steps |
| Test Data Strategy | [02_Test_Planning/Test_Data_Strategy.md](02_Test_Planning/Test_Data_Strategy.md) | Test accounts, seed data, reset procedures |

### Phase 3 — Test Design
| Document | Path | Purpose |
|----------|------|---------|
| Test Scenarios | [03_Test_Design/Test_Scenarios.md](03_Test_Design/Test_Scenarios.md) | High-level "what to test" per requirement |
| Test Cases (7 files) | [03_Test_Design/Test_Cases/](03_Test_Design/Test_Cases/) | Detailed "how to test" — one file per requirement |
| Edge Cases (7 files) | [03_Test_Design/Edge_Cases/](03_Test_Design/Edge_Cases/) | Boundary & negative scenarios — one file per requirement |
| RTM | [03_Test_Design/RTM.md](03_Test_Design/RTM.md) | Requirement to test case traceability |

### Phase 4-7 — Test Execution *(Planned — not included in this submission)*

> Test execution artifacts are intentionally excluded. This assessment focuses on the **test writing** phases (requirements analysis, planning, and design). Execution will follow once the application is built and a QA environment is available.

### Phase 8 — Deployment Verification
| Document | Path | Purpose |
|----------|------|---------|
| Deployment Checklist | [05_Deployment_Verification/Deployment_Checklist.md](05_Deployment_Verification/Deployment_Checklist.md) | Config, docs, rollback readiness |

---

## ID Conventions & Traceability

All documents follow a consistent ticketing system for full traceability.

| ID Type | Format | Example | Links To |
|---------|--------|---------|----------|
| **Requirement** | `REQ-XX` | `REQ-01` | — |
| **User Story** | `US-REQXX-XXX` | `US-REQ01-001` | REQ ID |
| **Test Scenario** | `TS-USXXX-XX` | `TS-US001-01` | US ID |
| **Test Case** | `TC-USXXX-XXX` | `TC-US001-001` | US ID + TS ID |
| **Edge Case** | `EC-USXXX-XXX` | `EC-US001-001` | US ID |
| **Bug/Defect** | `BUG-XXX` | `BUG-001` | TC/EC ID + US ID |

### Traceability Flow

```
REQ-01 → US-REQ01-001 → TS-US001-01 → TC-US001-001 → BUG-001
                                      ├► TC-US001-002
                                      └► EC-US001-001
```

User stories are the **source of truth**. Every test scenario links to a user story. Every test case links to a scenario. Every bug links to a test case. The RTM captures the full chain.

### Priority & Severity Tags

| Priority | Meaning |
|----------|---------|
| `P1` | Must test first — blocks release |
| `P2` | High importance — test in current cycle |
| `P3` | Medium — test if time permits |
| `P4` | Low — defer to next cycle |

| Severity | Meaning |
|----------|---------|
| `Critical` | System crash, data loss, security breach |
| `High` | Major feature broken, no workaround |
| `Medium` | Feature impaired but workaround exists |
| `Low` | Cosmetic, minor inconvenience |

---

## Client Requirements Summary

| Req ID | Requirement |
|--------|-------------|
| REQ-01 | Vendors can register and log in to the portal |
| REQ-02 | Vendors can submit invoices against purchase orders |
| REQ-03 | The AP team can view, approve, or reject invoices |
| REQ-04 | Approved invoices are forwarded for payment processing |
| REQ-05 | Both parties receive email notifications on status changes |
| REQ-06 | The system generates monthly invoice activity reports |
| REQ-07 | Only authorized users may access the system |
