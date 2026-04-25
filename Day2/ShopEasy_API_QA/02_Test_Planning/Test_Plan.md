# Phase 2: Test Plan

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Release** | v1.0 — Initial Release |
| **QA Lead** | QA Team |
| **Date** | 2026-04-25 |

## 1. In-Scope Features

| Feature | Requirement | Endpoints | Priority |
|---------|-------------|-----------|----------|
| User Registration | REQ-01 | POST /auth/register | P1 |
| User Login | REQ-01 | POST /auth/login | P1 |
| Product Listing | REQ-02 | GET /products | P1 |
| Product Details | REQ-02 | GET /products/:id | P1 |
| Add to Cart | REQ-03 | POST /cart/items | P1 |
| View Cart | REQ-03 | GET /cart | P1 |
| Remove from Cart | REQ-03 | DELETE /cart/items/:id | P1 |
| Place Order | REQ-04 | POST /orders | P1 |
| View Order | REQ-04 | GET /orders/:id | P1 |
| Cancel Order | REQ-04 | DELETE /orders/:id/cancel | P2 |
| Process Payment | REQ-05 | POST /payments | P1 |
| View Payment | REQ-05 | GET /payments/:id | P2 |
| Health Check | — | GET /health | P1 |

## 2. Out-of-Scope

- UI/frontend testing (API only)
- Performance/load testing at scale (> 100 concurrent users)
- Database-level testing (in-memory, no persistent DB)
- Third-party payment gateway integration (payments always succeed)
- Email notification testing
- Mobile client testing

## 3. Timeline (2-Week Sprint)

| Day | Phase | Activities |
|-----|-------|-----------|
| D1 | Phase 1: Requirements | User stories, requirements review, clarifying questions |
| D2 | Phase 2: Planning | Test strategy, test plan, risk assessment, test data strategy |
| D3-D4 | Phase 3: Design | Test scenarios, RTM, test cases, edge cases |
| D5-D7 | Phase 4: Execution | Smoke tests, functional tests, regression, security |
| D8 | Phase 4: Automation | Newman collection creation and automation |
| D9 | Phase 5: Verification | Deployment checklist, test closure |
| D10 | Sign-off | Final review, report generation, handoff |

## 4. Test Execution Priority Order

1. **First:** Authentication (REQ-01) — blocks all protected endpoints
2. **Second:** Products (REQ-02) — needed to populate cart
3. **Third:** Cart (REQ-03) — needed to place orders
4. **Fourth:** Orders (REQ-04) — needed for payment
5. **Fifth:** Payments (REQ-05) — final step in workflow

## 5. Test Coverage Summary

| Type | Count | Coverage |
|------|-------|----------|
| Test Scenarios | 60 | All user stories |
| Test Cases | 80 | All scenarios |
| Edge Cases | 56 | Boundary + security |
| **Total** | **196** | **100% RTM** |

## 6. Resource Plan

| Role | Count | Responsibility |
|------|-------|---------------|
| QA Lead | 1 | Planning, oversight, sign-off |
| API Test Engineer | 1 | Functional testing, automation (Newman) |
| Security Tester | 1 (part-time) | Auth bypass, injection, token validation |

## 7. Test Environments

| Env | Purpose | Data | Access |
|-----|---------|------|--------|
| Local (Docker) | API development & testing | In-memory, resets on restart | QA Team |
| CI (GitHub Actions) | Automated regression | Fresh container per run | Automated |

## 8. Entry Criteria (Before Testing Starts)

- [x] All requirements documented with acceptance criteria
- [x] User stories written (12 stories, 42 ACs)
- [x] P1 clarifying questions answered or assumed
- [x] Test cases designed and reviewed
- [x] Test data strategy defined
- [x] Docker environment available and API responding on port 3000
- [x] Swagger UI accessible on port 8080
- [x] Newman and test dependencies installed

## 9. Exit Criteria (Before Release)

- [ ] RTM 100% coverage (all stories → test cases)
- [ ] Zero Critical/High defects open
- [ ] Regression test pass rate >= 95%
- [ ] All P1 test cases executed and passed
- [ ] Response time P95 < 500ms for all endpoints
- [ ] Security tests pass (auth validation on all protected endpoints)
- [ ] Newman automation suite green (24/24 tests)
- [ ] Data-driven tests pass (all CSV iterations)
- [ ] Test closure report approved
- [ ] HTML test report generated and reviewed

## 10. Sign-Off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| QA Lead | | | |
| Test Manager | | | |
| Product Owner | | | |
