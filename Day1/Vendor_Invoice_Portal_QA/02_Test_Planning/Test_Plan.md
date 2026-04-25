# Phase 2: Test Plan

## Purpose

The Test Plan is a **release-level** document that defines the specific scope, schedule, resources, and criteria for the current test cycle of the Vendor Invoice Management Portal.

> This plan is governed by the [Test Strategy](Test_Strategy.md) and traces all testing back to user stories defined in [User_Stories.md](../01_Requirements_Analysis/User_Stories.md).

---

## 1. Test Plan Overview

| Field | Detail |
|-------|--------|
| **Project** | Vendor Invoice Management Portal |
| **Release** | v1.0 — Initial Release |
| **Test Plan Version** | 1.0 |
| **Prepared By** | QA Team |
| **Date** | 2026-04-11 |
| **Status** | Draft |

---

## 2. Scope

### 2.1 In Scope

| # | Feature Area | User Stories | Test Types |
|---|-------------|-------------|------------|
| 1 | Vendor Registration & Login | US-REQ01-001, US-REQ01-002, US-REQ01-003 | Functional, Security, Usability |
| 2 | Invoice Submission | US-REQ02-001, US-REQ02-002, US-REQ02-003, US-REQ02-004 | Functional, API, DB, Security |
| 3 | AP Approval Workflow | US-REQ03-001, US-REQ03-002, US-REQ03-003, US-REQ03-004 | Functional, API, DB |
| 4 | Payment Forwarding | US-REQ04-001, US-REQ04-002 | Integration, API, Error Handling |
| 5 | Email Notifications | US-REQ05-001, US-REQ05-002 | Integration, Functional |
| 6 | Monthly Reports | US-REQ06-001, US-REQ06-002 | Functional, Data Validation |
| 7 | Authorization & RBAC | US-REQ07-001, US-REQ07-002, US-REQ07-003 | Security, Functional, API |
| 8 | Cross-cutting: Performance | All stories | Load, Stress |
| 9 | Cross-cutting: Security | All stories | OWASP Top 10, Penetration |

### 2.2 Out of Scope

| # | Item | Reason |
|---|------|--------|
| 1 | Purchase Order creation/management | POs are assumed to be pre-loaded from an external system |
| 2 | Payment gateway internal processing | Third-party system — tested only at integration boundary |
| 3 | Email delivery infrastructure | Email service provider's reliability is not our test scope |
| 4 | Mobile native app testing | No mobile app requirement — responsive web only |
| 5 | Data migration from legacy systems | Not part of v1.0 scope |
| 6 | Vendor bank detail management | Pending clarification (Q-35) — may be added in v1.1 |

---

## 3. Test Schedule

### 3.1 Phase Timeline

| Phase | Activity | Duration | Dependencies |
|-------|----------|----------|-------------|
| Phase 1 | Requirements Analysis (Done) | Week 1 | Client requirements |
| Phase 2 | Test Planning (Current) | Week 1-2 | Phase 1 complete |
| Phase 3 | Test Design | Week 2-3 | Phase 2 complete |
| Phase 4 | Shift-Left / Dev Support | Week 3-6 | Development starts |
| Phase 5 | Functional Testing | Week 6-8 | Build deployed to QA |
| Phase 6 | Non-Functional Testing | Week 8-9 | Functional testing 80%+ complete |
| Phase 7 | Integration Testing | Week 7-9 | Integration endpoints available |
| Phase 8 | UAT | Week 9-10 | System testing exit criteria met |
| Phase 9 | Deployment Verification | Week 10 | UAT sign-off |

### 3.2 Test Execution Priority Order

Testing follows a **risk-based order** — highest business risk first.

| Priority | Features | Stories | Rationale |
|----------|----------|---------|-----------|
| 1st | Login + RBAC + Data Isolation | US-REQ01-002, US-REQ07-001, US-REQ07-002 | Security foundation — everything depends on this |
| 2nd | Invoice Submission | US-REQ02-001, US-REQ02-002 | Core business flow |
| 3rd | Approval Workflow | US-REQ03-001, US-REQ03-002, US-REQ03-003 | Core business flow |
| 4th | Payment Forwarding | US-REQ04-001 | Revenue-critical integration |
| 5th | Notifications | US-REQ05-001, US-REQ05-002 | Supporting flow |
| 6th | Registration + Recovery | US-REQ01-001, US-REQ01-003 | Onboarding flow |
| 7th | Reports | US-REQ06-001, US-REQ06-002 | Operational — not blocking core flow |
| 8th | Draft, History, Resubmit | US-REQ02-003, US-REQ02-004, US-REQ03-004 | Enhancement features |

---

## 4. Resources

### 4.1 Team

| Role | Responsibility | Count |
|------|---------------|-------|
| QA Lead | Test planning, strategy, reporting, defect triage | 1 |
| QA Engineer — Functional | Manual test execution, exploratory testing | 2 |
| QA Engineer — Automation | API automation, regression suite, CI/CD integration | 1 |
| QA Engineer — Performance | Load/stress testing, performance benchmarking | 1 (part-time) |
| Security Tester | OWASP testing, penetration testing | 1 (part-time) |

### 4.2 Environments

| Environment | Purpose | Owner | Availability |
|-------------|---------|-------|-------------|
| QA/Staging | Functional + API + Integration testing | QA Team | Week 3 onwards |
| Performance | Load/stress testing (isolated) | DevOps | Week 8 onwards |
| UAT | Business acceptance testing | Client | Week 9 onwards |

### 4.3 Test Data Requirements

| Data Type | Source | Details |
|-----------|--------|---------|
| Vendor accounts | Generated | 10+ vendor accounts with varying roles and statuses |
| Purchase orders | Pre-loaded | 50+ POs with different statuses, amounts, and line items |
| Invoices | Generated during testing | Cover all statuses in the state machine |
| AP user accounts | Generated | AP Clerk, AP Manager, System Admin accounts |
| Payment gateway | Sandbox | Test credentials for success, failure, timeout scenarios |
| Email | Test mailbox | Mailinator / Mailtrap for notification verification |

---

## 5. Entry & Exit Criteria

### 5.1 Entry Criteria per Test Level

| Test Level | Entry Criteria |
|------------|---------------|
| **Smoke Test** | Build deployed to QA, no build errors, deployment verified |
| **Functional Testing** | Smoke test passed, test cases reviewed, test data ready |
| **API Testing** | API endpoints deployed, Postman collections prepared |
| **Integration Testing** | Third-party sandbox environments available, integration endpoints live |
| **Performance Testing** | Functional testing 80%+ complete, performance environment isolated |
| **Security Testing** | Functional testing complete, security test tools configured |
| **UAT** | System testing exit criteria met, UAT environment provisioned, UAT test cases prepared |

### 5.2 Exit Criteria per Test Level

| Test Level | Exit Criteria |
|------------|---------------|
| **Smoke Test** | All critical path tests pass (login, submit, approve) |
| **Functional Testing** | 100% P1/P2 TCs executed, 0 Critical defects open, 0 High defects unmitigated |
| **API Testing** | 100% endpoints tested, all contracts validated, auth tests passed |
| **Integration Testing** | All integration points tested (payment, email, PO), failure scenarios covered |
| **Performance Testing** | Response time < 2s for 95th percentile, system stable under 500 concurrent users |
| **Security Testing** | 0 Critical/High security vulnerabilities open, OWASP Top 10 addressed |
| **UAT** | Client sign-off received, all P1 acceptance criteria verified |

### 5.3 Release Exit Criteria

All of the following must be met before production deployment:

- [ ] All test levels completed with exit criteria met
- [ ] RTM shows 100% coverage of P1 and P2 user stories
- [ ] Zero open Critical or High severity defects
- [ ] Regression suite pass rate >= 95%
- [ ] Performance benchmarks met
- [ ] Security scan clean (no Critical/High findings)
- [ ] UAT sign-off received from client
- [ ] Test Closure Report approved by QA Lead and Project Manager
- [ ] Deployment checklist completed
- [ ] Rollback plan documented and tested

---

## 6. Assumptions & Dependencies

### 6.1 Assumptions

| # | Assumption | Impact if Wrong |
|---|-----------|----------------|
| 1 | Client will respond to P1 clarifying questions within 1 week | Test design delays |
| 2 | QA environment will be available by Week 3 | Testing start delays |
| 3 | Payment gateway sandbox will be provided by client | Integration testing blocked |
| 4 | PO data will be pre-loaded by development team | Invoice submission testing blocked |
| 5 | Email test environment (Mailtrap/similar) will be set up | Notification testing blocked |
| 6 | Single-level approval workflow (pending Q-22 confirmation) | Test cases may need redesign if multi-level |

### 6.2 Dependencies

| # | Dependency | Owner | Needed By |
|---|-----------|-------|-----------|
| 1 | Client answers to P1 clarifying questions | Client | Week 2 |
| 2 | QA environment provisioned with test data | DevOps | Week 3 |
| 3 | Payment gateway sandbox credentials | Client / Vendor | Week 6 |
| 4 | Email service sandbox setup | DevOps | Week 6 |
| 5 | API documentation / Swagger spec | Development | Week 4 |
| 6 | UI/UX wireframes for test validation | Design | Week 3 |

---

## 7. Risks to Testing

| # | Risk | Probability | Impact | Mitigation |
|---|------|------------|--------|------------|
| 1 | Client delays answering clarifying questions | High | High | Proceed with documented assumptions; re-validate when answers arrive |
| 2 | QA environment instability | Medium | High | Request dedicated QA environment; escalate infra issues immediately |
| 3 | Payment gateway sandbox unavailable | Medium | High | Mock the gateway for functional tests; test real integration in pre-prod |
| 4 | Requirement changes mid-cycle | Medium | Medium | Change control process; impact analysis on test cases before accepting |
| 5 | Insufficient test data variety | Low | Medium | Generate synthetic data covering all edge cases; script data setup |
| 6 | Compressed timeline | Medium | High | Prioritize P1 stories; defer P3 testing to v1.1 |

*Detailed risk analysis with scoring is in [Risk_Assessment.md](Risk_Assessment.md).*

---

## 8. Deliverables

| # | Deliverable | Phase | Document |
|---|------------|-------|----------|
| 1 | User Stories | Phase 1 | [User_Stories.md](../01_Requirements_Analysis/User_Stories.md) |
| 2 | Requirements Review | Phase 1 | [Requirements_Review.md](../01_Requirements_Analysis/Requirements_Review.md) |
| 3 | Clarifying Questions | Phase 1 | [Clarifying_Questions.md](../01_Requirements_Analysis/Clarifying_Questions.md) |
| 4 | Test Strategy | Phase 2 | [Test_Strategy.md](Test_Strategy.md) |
| 5 | Test Plan | Phase 2 | This document |
| 6 | Risk Assessment | Phase 2 | [Risk_Assessment.md](Risk_Assessment.md) |
| 7 | Test Scenarios | Phase 3 | [Test_Scenarios.md](../03_Test_Design/Test_Scenarios.md) |
| 8 | Test Cases (7 files) | Phase 3 | [Test_Cases/](../03_Test_Design/Test_Cases/) |
| 9 | Edge Cases (7 files) | Phase 3 | [Edge_Cases/](../03_Test_Design/Edge_Cases/) |
| 10 | RTM | Phase 3 | [RTM.md](../03_Test_Design/RTM.md) |
| 11 | Test Execution Reports | Phase 5-7 | [04_Test_Execution/](../04_Test_Execution/) |
| 12 | Deployment Checklist | Phase 8 | [Deployment_Checklist.md](../05_Deployment_Verification/Deployment_Checklist.md) |
| 13 | Bug Reports | Ongoing | Per [Bug_Report_Template.md](../Templates/Bug_Report_Template.md) |
| 14 | Test Closure Report | End | Per [Test_Execution_Report_Template.md](../Templates/Test_Execution_Report_Template.md) |

---

## 9. Approvals

| Role | Name | Date | Signature |
|------|------|------|-----------|
| QA Lead | | | |
| Project Manager | | | |
| Product Owner | | | |
| Development Lead | | | |
