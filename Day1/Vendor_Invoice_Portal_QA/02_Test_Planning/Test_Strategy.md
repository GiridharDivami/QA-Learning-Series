# Phase 2: Test Strategy

## Purpose

The Test Strategy is a **project-level** document that defines the overall QA approach, standards, tools, and testing philosophy for the Vendor Invoice Management Portal. It applies across all releases and test cycles.

> **Test Strategy vs Test Plan:**
> - Strategy = *how we test* (approach, standards, tools) — lives across releases
> - Plan = *what we test this cycle* (scope, schedule, criteria) — specific to a release

---

## 1. Testing Approach

### 1.1 Methodology

| Aspect | Decision |
|--------|----------|
| **Overall approach** | Risk-based testing — prioritize tests by business risk and defect likelihood |
| **SDLC alignment** | Agile with shift-left QA (QA involved from requirements phase) |
| **Test execution** | Combination of manual and automated testing |
| **Defect management** | Log, triage, fix, verify, close — all tracked in defect management tool |

### 1.2 QA Involvement by Phase

| SDLC Phase | QA Activity | Reference |
|------------|-------------|-----------|
| Requirements | Review requirements, write user stories, identify ambiguities | Phase 1 docs |
| Design | Review UI/UX wireframes, validate API contracts, review data models | Shift-left |
| Development | Review PRs, attend standups, clarify stories, run unit test reviews | Shift-left |
| Testing | Execute functional, non-functional, integration, and regression tests | Phases 5-7 |
| Deployment | Smoke tests, config verification, rollback validation | Phase 8 |
| Post-release | Monitor production defects, update regression suite | Ongoing |

---

## 2. Testing Levels

Aligned to the **Testing Pyramid** — invest heavily at the bottom, selectively at the top.

```
         ┌───────────────┐
         │  E2E / UI     │  Few · Slow · High confidence
         ├───────────────┤
         │  Integration  │  Some · Medium speed · Service boundaries
         ├───────────────┤
         │  API          │  Many · Fast · Contract validation
         ├───────────────┤
         │  Unit         │  Most · Fastest · Code-level
         └───────────────┘
```

| Level | Owner | Scope | Target Coverage |
|-------|-------|-------|-----------------|
| **Unit Testing** | Developers | Individual functions, methods, components | 80%+ code coverage |
| **API Testing** | QA + Developers | Request/response contracts, auth, error codes, data integrity | 100% of endpoints |
| **Integration Testing** | QA | Payment gateway, email service, PO system boundaries | All integration points |
| **System Testing** | QA | End-to-end workflows across all modules | All user stories |
| **UAT** | Business / Client | Validate against business expectations | All P1 and P2 stories |

---

## 3. Testing Types

### 3.1 Functional Testing

| Type | Description | Applicable Stories |
|------|-------------|--------------------|
| **Smoke Testing** | Critical path validation after each build | US-REQ01-002, US-REQ02-001, US-REQ03-002 |
| **Sanity Testing** | Targeted check after a specific fix or change | Per defect fix |
| **Regression Testing** | Re-run existing tests after changes to ensure no breakage | All previously passed TCs |
| **End-to-End Testing** | Full workflow: register → submit → approve → pay → notify | Cross-story flows |
| **UI Testing** | Forms, navigation, visual rendering, responsiveness | All UI-facing stories |
| **API Testing** | Endpoint contracts, payloads, auth, error responses | All backend stories |
| **Database Testing** | Data integrity, constraints, no orphaned records | US-REQ02-001, US-REQ04-001 |

### 3.2 Non-Functional Testing

| Type | Description | Applicable Stories |
|------|-------------|--------------------|
| **Performance Testing** | Response time under normal load | All stories |
| **Load Testing** | Behavior under peak concurrent users | US-REQ02-001 (month-end submissions) |
| **Stress Testing** | Behavior beyond expected capacity | System-wide |
| **Security Testing** | OWASP Top 10, auth bypass, IDOR, injection attacks | US-REQ07-001, US-REQ07-002 |
| **Usability Testing** | First-time user experience, error message clarity | US-REQ01-001, US-REQ02-001 |
| **Accessibility Testing** | WCAG 2.1 AA compliance, keyboard navigation | All UI stories |
| **Compatibility Testing** | Cross-browser (Chrome, Firefox, Safari, Edge), responsive design | All UI stories |

---

## 4. Test Design Techniques

Applied as taught in the QA Excellence training:

| Technique | When to Use | Example |
|-----------|-------------|---------|
| **Equivalence Partitioning (EP)** | Divide inputs into valid/invalid classes to reduce test count | Invoice amount: valid (0.01–999,999.99), invalid (0, negative, >999,999.99) |
| **Boundary Value Analysis (BVA)** | Test at the edges of valid ranges | File upload: 9.9 MB (pass), 10.0 MB (pass), 10.1 MB (fail) |
| **Decision Table Testing** | Map input combinations to expected outcomes | Login: valid email + valid password = dashboard; valid email + wrong password = error |
| **State Transition Testing** | Test valid and invalid state changes | Invoice: Submitted → Approved (valid), Submitted → Paid (invalid — must go through Approved) |
| **Exploratory Testing** | Unscripted testing to find unexpected defects | Free-form testing of invoice form with unusual data |
| **Error Guessing** | Use experience to predict likely failure points | Special characters in invoice number, SQL injection in search |

---

## 5. Test Environment Strategy

| Environment | Purpose | Data | Access |
|-------------|---------|------|--------|
| **Dev** | Developer testing, unit tests, code reviews | Mock/synthetic data | Developers |
| **QA / Staging** | QA test execution — functional, API, integration | Anonymized test data | QA team |
| **UAT** | Business user acceptance testing | Production-like data (masked) | Client / business users |
| **Pre-Prod** | Final validation before production release | Production mirror (masked) | QA + DevOps |
| **Production** | Live system — post-deploy smoke tests only | Real data | Monitored access |

### Environment Requirements

- Each environment should be isolated (no shared databases between QA and UAT)
- Test data must be resettable between test cycles
- Payment gateway integration should use sandbox/test mode in all non-prod environments
- Email notifications should use a test mailbox (not real vendor emails) in non-prod

---

## 6. Tool Strategy

| Category | Recommended Tools | Purpose |
|----------|-------------------|---------|
| **Test Management** | Jira + Zephyr / TestRail | Test case management, execution tracking, RTM |
| **API Testing** | Postman / RestAssured | API contract testing, automation |
| **UI Automation** | Playwright / Cypress | Browser-based E2E test automation |
| **Performance Testing** | JMeter / k6 | Load testing, stress testing |
| **Security Testing** | OWASP ZAP / Burp Suite | Vulnerability scanning, penetration testing |
| **Bug Tracking** | Jira | Defect lifecycle management |
| **CI/CD Integration** | GitHub Actions / Jenkins | Automated test execution on every build |
| **Monitoring** | Grafana / Datadog | Post-deploy production monitoring |

---

## 7. Defect Management Process

### 7.1 Defect Lifecycle

```
   Found → Logged → Triaged → Assigned → Fixing → Fixed → Verified → Closed
                       │                                       │
                       │ Won't Fix / Deferred                  │ Reopen (if not fixed)
                       ▼                                       ▼
                    Closed                                   Assigned
```

### 7.2 Severity Definitions

| Severity | Definition | Example |
|----------|------------|---------|
| **Critical** | System crash, data loss, security breach, complete feature failure | Vendor can see other vendor's invoices |
| **High** | Major feature broken with no workaround | Cannot submit invoice — submit button unresponsive |
| **Medium** | Feature impaired but workaround exists | Search filter doesn't work, but manual scrolling works |
| **Low** | Cosmetic issue, minor inconvenience | Button alignment off by 2px, typo in label |

### 7.3 Priority Definitions

| Priority | Definition | SLA |
|----------|------------|-----|
| **P1 — Blocker** | Must fix immediately — blocks release or critical testing | Fix within 24 hours |
| **P2 — High** | Must fix in current sprint/cycle | Fix within current sprint |
| **P3 — Medium** | Should fix — schedule in upcoming sprint | Fix within 2 sprints |
| **P4 — Low** | Fix when convenient — backlog item | No SLA |

### 7.4 Triage Process

- **Daily triage** during active test execution
- Attendees: QA Lead, Dev Lead, Product Owner
- Decisions: assign severity/priority, assign owner, or defer/close

---

## 8. Automation Strategy

### 8.1 What to Automate

| Automate | Don't Automate |
|----------|---------------|
| Smoke tests (run every build) | First-time exploratory testing |
| Regression tests (run every release) | Usability testing |
| API contract tests (run every PR) | Ad-hoc / one-time tests |
| Data validation tests | Tests for requirements still in flux |
| Login / auth flows | Visual design validation |

### 8.2 Automation Pyramid Targets

| Level | % of Automated Tests | Run Frequency |
|-------|---------------------|---------------|
| Unit tests | 60% | Every commit |
| API tests | 25% | Every build |
| E2E / UI tests | 15% | Every release candidate |

---

## 9. Risk-Based Test Prioritization

Testing effort is allocated based on **business risk** and **defect likelihood**.

| Risk Level | Features | Test Depth |
|------------|----------|------------|
| **High Risk** | Invoice submission, approval workflow, payment forwarding, RBAC, data isolation | Exhaustive — all positive, negative, edge cases |
| **Medium Risk** | Registration, login, email notifications, resubmission | Thorough — positive + key negative + boundaries |
| **Low Risk** | Draft save, report formatting, UI cosmetics | Basic — positive paths + critical boundaries |

---

## 10. Entry & Exit Criteria (Standard)

### Entry Criteria (to start any test level)

- [ ] Requirements/user stories reviewed and baselined
- [ ] Test environment provisioned and accessible
- [ ] Test data prepared and loaded
- [ ] Build deployed with no critical build failures
- [ ] Previous test level completed (e.g., unit tests pass before integration testing)

### Exit Criteria (to move to next phase or release)

- [ ] 100% of P1 and P2 test cases executed
- [ ] Zero open Critical severity defects
- [ ] Zero open High severity defects (or accepted risk with sign-off)
- [ ] Regression suite pass rate >= 95%
- [ ] RTM coverage = 100% (every user story has executed test cases)
- [ ] Test execution report reviewed and signed off

---

## 11. Communication & Reporting

| Report | Frequency | Audience | Content |
|--------|-----------|----------|---------|
| Daily Test Status | Daily (during execution) | Dev team, QA lead | Tests run, pass/fail, blockers |
| Weekly QA Summary | Weekly | Project manager, stakeholders | Coverage %, defect trends, risks |
| Test Cycle Report | End of cycle | All stakeholders | Full execution summary, RTM status |
| Test Closure Report | End of project | Sign-off authority | Final metrics, residual risks, recommendation |
