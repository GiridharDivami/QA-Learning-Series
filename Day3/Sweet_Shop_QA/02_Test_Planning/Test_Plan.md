# Test Plan — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Application URL** | https://sweetshop.netlify.app/ |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Scope** | Full regression test cycle |

---

## 1. Project Overview

The Sweet Shop is a demonstration e-commerce web application deployed on Netlify. It is described as "an intentionally broken web application to help demonstrate Chrome DevTools." The goal of this test plan is to systematically test all application features, document observed defects (both intentional and unintentional), and automate the test execution using Playwright.

---

## 2. Scope

### In Scope

| # | Feature Area | Test Types | Priority |
|---|-------------|-----------|----------|
| 1 | Home Page — banner, popular products, CTA | Functional, UI | P1 |
| 2 | Navigation — all page links, logo | Functional | P1 |
| 3 | Sweets Catalogue — 16 products, prices | Functional, UI | P1 |
| 4 | Basket — add items, badge count, empty | Functional, Integration | P1 |
| 5 | Login — form fields, validation | Functional | P1 |
| 6 | Checkout — delivery options | Functional | P1 |
| 7 | Checkout — billing address form | Functional | P1 |
| 8 | Checkout — payment form | Functional | P1 |
| 9 | About Page — content, promo banner | Functional | P3 |

### Out of Scope

| # | Item | Reason |
|---|------|--------|
| 1 | Performance / load testing | Demo app, not production |
| 2 | Security penetration testing | No server-side to test |
| 3 | API testing | No observable API layer |
| 4 | Database testing | No database access |
| 5 | Mobile native app testing | Web only |
| 6 | Payment gateway integration | Simulated checkout |

---

## 3. Test Execution Priority

Tests will be executed in this order based on business risk:

| Priority | Feature | Rationale |
|----------|---------|-----------|
| 1 | Navigation | Foundation — if nav is broken, nothing else works |
| 2 | Home Page | First user impression, entry point |
| 3 | Sweets Catalogue | Core product browsing |
| 4 | Basket — Add to Basket | Core shopping functionality |
| 5 | Basket — View & Empty | Order management |
| 6 | Login Form Validation | Authentication gate |
| 7 | Checkout — Delivery & Billing | Purchase flow |
| 8 | Checkout — Payment & Submit | Purchase completion |
| 9 | About Page | Informational — lowest risk |

---

## 4. Test Phases & Timeline

| Phase | Activity | Duration |
|-------|----------|----------|
| Phase 1 | Requirements Analysis (User Stories, Review, Questions) | Completed |
| Phase 2 | Test Planning (Strategy, Plan, Risks, Data) | Completed |
| Phase 3 | Test Design (Scenarios, Cases, Edge Cases, RTM) | In Progress |
| Phase 4 | Playwright Setup & POM Creation | — |
| Phase 5 | Test Automation — Write Specs | — |
| Phase 6 | Test Execution & Defect Logging | — |
| Phase 7 | Reporting & Closure | — |

---

## 5. Resources

### Team

| Role | Responsibility |
|------|---------------|
| QA Analyst | Requirements analysis, test design, manual exploration |
| Automation Engineer | Playwright setup, POM classes, automated test scripts |

### Environments

| Environment | Details |
|-------------|---------|
| Application | https://sweetshop.netlify.app/ |
| Browser | Chrome (Chromium via Playwright) |
| OS | macOS |
| Framework | Playwright + TypeScript |

### Test Data

| Data Type | Source |
|-----------|--------|
| Product names and prices | Observed from live app |
| Login credentials | Test data (valid format, no real accounts) |
| Billing address | Fabricated test data |
| Payment details | Fabricated test card numbers |

---

## 6. Entry / Exit Criteria

### Entry Criteria (per test level)

| Test Level | Entry Criteria |
|-----------|---------------|
| **Smoke** | Application is accessible, navigation works |
| **Functional** | Smoke passes, test cases are reviewed |
| **Integration** | Functional tests pass for individual pages |
| **E2E** | Integration tests pass for cross-page flows |

### Exit Criteria

- [ ] All P1 test cases executed with pass/fail status
- [ ] All P2 test cases executed
- [ ] All automated tests run successfully or failures documented
- [ ] Defects logged with severity and priority
- [ ] Playwright HTML report generated
- [ ] Test execution summary completed

---

## 7. Risks to Testing

| Risk ID | Risk | Probability | Impact | Mitigation |
|---------|------|-------------|--------|------------|
| R-01 | Application unavailable (Netlify outage) | Low | High | Re-test when available; no local fallback |
| R-02 | Intentional bugs create false test failures | High | Medium | Document suspected intentional defects separately |
| R-03 | No server-side — login test scope is limited | High | Medium | Focus on client-side validation testing |
| R-04 | Dynamic content changes between test runs | Low | Medium | Use flexible assertions (contains/regex) |
| R-05 | Locator fragility due to no data-testid attributes | Medium | Medium | Use role-based and text-based locators |

---

## 8. Assumptions & Dependencies

### Assumptions

| # | Assumption |
|---|-----------|
| 1 | The application is static and does not change between test runs |
| 2 | Login is client-side validation only (no real authentication) |
| 3 | Checkout does not process real payments |
| 4 | Basket state may or may not persist across page refresh |
| 5 | "Intentionally broken" aspects will be documented as known defects |

### Dependencies

| # | Dependency | Owner | Status |
|---|-----------|-------|--------|
| 1 | Application accessible at live URL | Netlify | Available |
| 2 | Playwright installed with Chromium | QA Team | Ready |
| 3 | Test artifacts reviewed and approved | QA Team | In Progress |

---

## 9. Deliverables

| # | Deliverable | Phase |
|---|------------|-------|
| 1 | User Stories | Phase 1 |
| 2 | Requirements Review | Phase 1 |
| 3 | Clarifying Questions | Phase 1 |
| 4 | Test Strategy | Phase 2 |
| 5 | Test Plan (this document) | Phase 2 |
| 6 | Risk Assessment | Phase 2 |
| 7 | Test Data Strategy | Phase 2 |
| 8 | Test Scenarios | Phase 3 |
| 9 | Test Cases (per requirement) | Phase 3 |
| 10 | Edge Cases (per requirement) | Phase 3 |
| 11 | Requirements Traceability Matrix | Phase 3 |
| 12 | Playwright Automated Test Suite | Phase 4-5 |
| 13 | Test Execution Report | Phase 6 |
| 14 | Defect Log | Phase 6 |
| 15 | Playwright HTML Report | Phase 6 |
