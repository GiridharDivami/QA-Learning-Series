# Phase 2: Test Strategy

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |
| **Purpose** | Define overall QA approach aligned to business goals |

## 1. QA Approach

- **Risk-based testing:** Prioritize P1/high-risk areas first (authentication, payments, orders)
- **API-first testing:** All testing is API-level — no UI exists
- **Shift-left QA:** Test cases ready before development sprint; review OpenAPI spec early
- **Contract testing:** Validate API responses against OpenAPI/Swagger specification
- **Automation-first:** All API tests automated with Newman/Postman; manual exploratory for edge cases

## 2. Testing Pyramid

| Level | Percentage | Test Type | Owner |
|-------|-----------|-----------|-------|
| Unit | 60% | Developer unit tests (server.js functions) | Dev Team |
| API/Integration | 30% | API contract tests, schema validation, chained workflows | QA Team |
| E2E | 10% | Full workflow tests (register → buy → pay → cancel) | QA Team |

## 3. Functional Testing Types

| Type | Purpose | When | Tool |
|------|---------|------|------|
| Smoke | Critical path validation (login, add to cart, order, pay) | After each build/restart | Newman |
| Sanity | Quick checks after bug fixes | After bug fixes | Postman manual |
| Regression | Ensure no breakage across all endpoints | Before release | Newman full suite |
| Contract | Validate response shape against OpenAPI spec | Throughout | Newman + tv4 |
| Data-Driven | Parameterized tests with CSV data | During system testing | Newman + CSV |
| Integration | Test chained workflows across endpoints | During system testing | Newman ordered collection |
| Security | Auth bypass, IDOR, injection | During system testing | Postman + manual |

## 4. Non-Functional Testing Types

| Type | Metric | Target | Tool |
|------|--------|--------|------|
| Performance | Response time | P95 < 500ms | Newman + custom timing |
| Load | Concurrent requests | 50 concurrent users | k6 / Artillery |
| Stress | Breaking point | Until 503/timeout | k6 / Artillery |
| Security | Auth bypass, token leakage | Zero critical findings | Postman + manual |
| Reliability | Data consistency after restart | All in-memory data reset cleanly | Manual verification |

## 5. Testing Techniques

| Technique | Application |
|-----------|-------------|
| **Equivalence Partitioning** | Group inputs: valid email vs invalid, positive qty vs zero vs negative |
| **Boundary Value Analysis** | Test edges: quantity=0, quantity=1, price=$0.01, stock=0 |
| **Decision Table Testing** | Combine auth states × request types (auth + valid, auth + invalid, no auth) |
| **State Transition Testing** | Order lifecycle: pending → paid → shipped → delivered; pending → cancelled |
| **Error Guessing** | Empty body, wrong content-type, SQL injection in fields, extra-long strings |
| **Exploratory Testing** | Freestyle API exploration — unexpected parameter combinations |

## 6. Tools & Technologies

| Category | Tool | Purpose |
|----------|------|---------|
| API Testing | Postman + Newman | Collection-based API testing & automation |
| Schema Validation | tv4 (JSON Schema) | Response structure validation |
| Reporting | newman-reporter-htmlextra | HTML test execution reports |
| Data-Driven | CSV files + Newman | Parameterized test iterations |
| API Documentation | Swagger UI | Endpoint reference and manual exploration |
| Version Control | Git | Test asset management |
| CI/CD | GitHub Actions (future) | Automated test runs on push |

## 7. Defect Severity Levels

| Level | Definition | Action Required |
|-------|------------|-----------------|
| **Critical** | Auth bypass, data leak, payment corruption, complete endpoint failure | Block release. Fix immediately. |
| **High** | Core feature broken (cart, orders), no workaround | Fix before next release. |
| **Medium** | Feature impaired but workaround exists (pagination bug, missing validation) | Fix within current sprint. |
| **Low** | Cosmetic, minor inconsistency (error message wording, extra whitespace) | Track and fix in next cycle. |

## 8. Exit Criteria by Phase

| Phase | Criteria |
|-------|----------|
| **Smoke** | All 10 smoke tests pass. Login, cart, order, payment workflows functional. |
| **Functional** | 95% of P1 test cases pass. Zero Critical/High defects open. |
| **Regression** | 100% of regression suite passes. No new defects introduced. |
| **Security** | Zero auth bypass findings. Token validation confirmed on all protected endpoints. |
| **Release** | RTM 100% coverage. All P1/P2 defects resolved. Test closure report signed off. |
