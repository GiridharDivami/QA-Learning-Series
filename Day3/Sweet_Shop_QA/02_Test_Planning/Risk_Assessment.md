# Risk Assessment — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |

---

## Risk Scoring Matrix

### Probability

| Score | Label | Definition |
|-------|-------|-----------|
| 1 | Low | Unlikely to occur |
| 2 | Medium | May occur during testing |
| 3 | High | Very likely to occur |

### Impact

| Score | Label | Definition |
|-------|-------|-----------|
| 1 | Low | Minor inconvenience, workaround available |
| 2 | Medium | Feature affected, testing can continue |
| 3 | High | Critical feature blocked, testing halted |

### Risk Level = Probability × Impact

| Score | Level | Action |
|-------|-------|--------|
| 7–9 | **Critical** | Immediate mitigation required |
| 4–6 | **High** | Mitigation plan before test execution |
| 2–3 | **Medium** | Monitor and mitigate during execution |
| 1 | **Low** | Accept and document |

---

## Technical Risks

| Risk ID | Description | Affected Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-------------|-----------------|------|--------|-------|-------|-----------|-------------|
| TR-01 | No `data-testid` attributes — locators may be fragile | All stories | 2 | 2 | 4 | High | Use role-based locators (`getByRole`, `getByLabel`, `getByText`) per Playwright best practices | Verify locator resilience across 3 consecutive test runs |
| TR-02 | Bootstrap form validation may behave differently across browsers | US-REQ04-001, US-REQ04-002, US-REQ05-003, US-REQ05-004 | 2 | 2 | 4 | High | Test across Chromium, Firefox, WebKit using Playwright projects | Run cross-browser test suite and compare results |
| TR-03 | Basket state storage mechanism unknown (cookies/localStorage/session) | US-REQ03-001, US-REQ03-002, US-REQ03-003 | 2 | 3 | 6 | High | Test basket persistence across page refresh; inspect browser storage via DevTools | Execute TC for basket persistence and document findings |
| TR-04 | Application content may change without notice (Netlify deployment) | All stories | 1 | 3 | 3 | Medium | Use flexible assertions (regex, contains); pin expected values in test data file | Review test data against live app before each test cycle |
| TR-05 | No API layer to validate — limited to UI testing only | US-REQ04-001 (login) | 3 | 1 | 3 | Medium | Focus on client-side validation; document API testing as out of scope | Confirm testing scope in Test Plan |

---

## Business Risks

| Risk ID | Description | Affected Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-------------|-----------------|------|--------|-------|-------|-----------|-------------|
| BR-01 | Intentional bugs create ambiguity — is a failure a defect or a feature? | All stories | 3 | 2 | 6 | High | Categorise defects as "Suspected Intentional" vs "Likely Unintentional"; document rationale for each | Review defect log with team; agree on classification criteria before execution |
| BR-02 | Incomplete authentication flow (no register/forgot password) limits login testing | US-REQ04-001, US-REQ04-002 | 3 | 2 | 6 | High | Test client-side validation only; document auth flow gaps; mark related test cases as "Limited Scope" | Verify all client-side validation test cases are executable |
| BR-03 | No checkout confirmation — cannot verify successful order placement | US-REQ05-005 | 3 | 2 | 6 | High | Verify form submission triggers validation; check for page change or network request after submit | Execute checkout E2E test and document observed behaviour |
| BR-04 | Product data may not represent real-world e-commerce complexity | US-REQ02-001 | 1 | 1 | 1 | Low | Accept limitation; focus on structural testing (count, format, presence) | Confirm product count and price format match expectations |

---

## Operational Risks

| Risk ID | Description | Affected Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-------------|-----------------|------|--------|-------|-------|-----------|-------------|
| OR-01 | Netlify hosting may have intermittent availability | All stories | 1 | 3 | 3 | Medium | Add retry logic to Playwright config; set `retries: 2` for CI runs | Monitor test run stability over 3 executions |
| OR-02 | Playwright browser binaries not installed | All stories | 1 | 3 | 3 | Medium | Include `npx playwright install chromium` in setup steps | Verify browser launches before first test run |
| OR-03 | Test execution time may be slow due to network latency | All stories | 2 | 1 | 2 | Medium | Use `baseURL` in config; avoid unnecessary waits; use `waitForLoadState` | Measure and log test execution duration |

---

## Risk Heat Map

```
Impact →    Low (1)     Medium (2)    High (3)
           ┌───────────┬─────────────┬───────────┐
High (3)   │ TR-05     │ BR-01,BR-02 │           │
           │           │ BR-03       │           │
           ├───────────┼─────────────┼───────────┤
Medium (2) │           │ TR-01,TR-02 │ TR-03     │
           │           │             │           │
           ├───────────┼─────────────┼───────────┤
Low (1)    │ BR-04     │             │ TR-04,    │
           │           │             │ OR-01,OR-02│
           └───────────┴─────────────┴───────────┘
Prob ↑
```

---

## Risk Summary

| Level | Count | Risk IDs |
|-------|-------|----------|
| **Critical** | 0 | — |
| **High** | 5 | TR-01, TR-02, TR-03, BR-01, BR-02, BR-03 |
| **Medium** | 4 | TR-04, TR-05, OR-01, OR-02, OR-03 |
| **Low** | 1 | BR-04 |

---

## Top 5 Risks Requiring Immediate Attention

| # | Risk ID | Risk | First Action |
|---|---------|------|-------------|
| 1 | BR-01 | Intentional bugs create false failures | Define "Suspected Intentional" defect category before test execution |
| 2 | BR-02 | Incomplete auth flow | Scope login tests to client-side validation only |
| 3 | BR-03 | No checkout confirmation | Design checkout test to assert form validation, not order completion |
| 4 | TR-03 | Unknown basket storage | Add exploratory test for basket persistence across refresh |
| 5 | TR-01 | No data-testid attributes | Validate all POM locators before writing test specs |
