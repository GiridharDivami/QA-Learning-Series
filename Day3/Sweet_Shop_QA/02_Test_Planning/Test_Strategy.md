# Test Strategy — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Application URL** | https://sweetshop.netlify.app/ |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Scope** | Project-level strategy (applies across all test cycles) |

---

## 1. Testing Approach

### Objective
Validate the Sweet Shop web application's functionality, usability, and reliability across all identified requirements (REQ-01 through REQ-06).

### Methodology
- **Risk-Based Testing** — Prioritise test execution based on business impact and defect likelihood
- **Behaviour-Driven** — Tests are derived from Given/When/Then acceptance criteria
- **Exploratory Testing** — Supplement scripted tests to discover intentional bugs (the app is "intentionally broken")

### SDLC Phase Involvement

| Phase | QA Activity |
|-------|-------------|
| Requirements Analysis | User stories, acceptance criteria, clarifying questions |
| Test Planning | Strategy, plan, risk assessment, test data |
| Test Design | Scenarios, test cases, edge cases, RTM |
| Test Execution | Manual + automated execution via Playwright |
| Reporting | Defect logging, test results, coverage reports |

---

## 2. Testing Levels

```
┌─────────────────────────────────────┐
│          E2E / UI Testing           │  ← Full user journeys (Playwright)
│        (15% of test effort)         │
├─────────────────────────────────────┤
│       Integration Testing           │  ← Cross-page flows (basket → checkout)
│        (25% of test effort)         │
├─────────────────────────────────────┤
│       Functional Testing            │  ← Individual page/feature validation
│        (60% of test effort)         │
└─────────────────────────────────────┘
```

| Level | Scope | Tools |
|-------|-------|-------|
| **Functional** | Individual page elements, forms, navigation | Playwright |
| **Integration** | Cross-page flows (add to basket → view basket → checkout) | Playwright |
| **E2E** | Full user journeys (browse → add → checkout) | Playwright |

---

## 3. Testing Types

### Functional Testing
- Page load and content verification
- Navigation link validation
- Product display and pricing accuracy
- Basket add/remove/empty operations
- Login form validation
- Checkout form field validation
- Delivery option selection
- Payment form entry

### Non-Functional Testing
- **Usability** — Is the UI intuitive? Are labels clear?
- **Accessibility** — Semantic HTML, keyboard navigation, ARIA labels
- **Cross-Browser** — Chromium (primary), Firefox, WebKit (via Playwright)
- **Responsiveness** — Desktop and mobile viewport behaviour

---

## 4. Test Design Techniques

| Technique | Application |
|-----------|-------------|
| **Equivalence Partitioning (EP)** | Login: valid email vs invalid email vs empty |
| **Boundary Value Analysis (BVA)** | Basket: 0 items, 1 item, many items |
| **Decision Tables** | Checkout: valid/invalid combinations of billing + payment fields |
| **State Transition** | Basket states: empty → items added → emptied → items re-added |
| **Error Guessing** | Intentional bugs: "Swansow" typo, form behaviour quirks |
| **Exploratory** | Discover undocumented defects in the "intentionally broken" app |

---

## 5. Environment Strategy

| Environment | Purpose | URL |
|-------------|---------|-----|
| **Production (Live)** | Testing against the live deployed application | https://sweetshop.netlify.app/ |

> **Note:** This is a static demo application deployed on Netlify. There is no staging/dev environment distinction. All testing is performed against the live URL.

### Browser Matrix

| Browser | Engine | Priority |
|---------|--------|----------|
| Chrome | Chromium | Primary |
| Firefox | Gecko | Secondary |
| Safari | WebKit | Secondary |

---

## 6. Tool Strategy

| Purpose | Tool | Rationale |
|---------|------|-----------|
| **Test Automation** | Playwright (TypeScript) | Modern, fast, multi-browser, built-in reporting |
| **Test Design** | Page Object Model (POM) | Separation of concerns, maintainable locators |
| **Locator Strategy** | Role-based (getByRole, getByLabel, getByText) | Resilient, accessible, Playwright best practice |
| **Reporting** | Playwright HTML Reporter | Built-in, interactive, includes screenshots & traces |
| **Defect Tracking** | Markdown defect log | Lightweight for demo project |
| **Version Control** | Git | Track all test artifacts |

---

## 7. Defect Management

### Severity Definitions

| Severity | Definition | Example |
|----------|-----------|---------|
| **Critical** | Application crash or data loss | Checkout submits blank order |
| **Major** | Core feature broken, no workaround | Add to basket doesn't increment count |
| **Minor** | Feature works but with cosmetic issue | "Swansow" typo in city dropdown |
| **Trivial** | Cosmetic only, no user impact | Footer date is "2018" |

### Priority Definitions

| Priority | Definition |
|----------|-----------|
| **P1** | Fix immediately — blocks testing |
| **P2** | Fix before release — affects user experience |
| **P3** | Fix when convenient — low impact |
| **P4** | Backlog — cosmetic or nice-to-have |

---

## 8. Automation Strategy

### Automation Scope

| Automate | Do Not Automate |
|----------|----------------|
| Page load and content verification | Visual/design pixel comparison |
| Navigation flows | Exploratory testing |
| Basket operations (add, empty, count) | One-time setup or config |
| Login form validation | Subjective usability assessment |
| Checkout form fill and validation | |
| E2E user journeys | |

### Design Pattern
**Page Object Model (POM)** — One class per page, encapsulating locators and actions.

### Locator Priority (per Day 3 class)
1. `getByRole` — Preferred (accessible, resilient)
2. `getByText` — Good for visible text
3. `getByLabel` — Best for form fields
4. `getByTestId` — Requires data-testid attributes
5. `locator (CSS)` — When above options unavailable
6. `locator (XPath)` — Last resort

---

## 9. Entry / Exit Criteria

### Entry Criteria
- [ ] Application is accessible at https://sweetshop.netlify.app/
- [ ] All test artifacts (stories, scenarios, cases) are reviewed
- [ ] Playwright is installed and configured
- [ ] Test data is prepared

### Exit Criteria
- [ ] All P1 test cases executed
- [ ] All P2 test cases executed
- [ ] 100% of automated tests pass or failures are documented as known defects
- [ ] Defect report is complete
- [ ] Test execution report is generated

---

## 10. Reporting

| Report | Frequency | Audience |
|--------|-----------|----------|
| Test Execution Summary | Per test cycle | QA Team, Stakeholders |
| Defect Log | Ongoing | QA Team, Dev Team |
| Playwright HTML Report | Per test run | QA Team |
| Final QA Assessment | End of testing | All stakeholders |
