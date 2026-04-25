# Phase 5: Deployment Verification Checklist

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Version** | 1.0.0 |
| **Date** | 2026-04-25 |
| **Environment** | Docker (localhost) |

---

## 1. Pre-Deployment Verification

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1.1 | All P1/P2 defects resolved or documented | [ ] | |
| 1.2 | Newman test suite passes (0 failures) | [ ] | Run: `npm test` |
| 1.3 | Data-driven tests pass | [ ] | Run: `npm run test:data-cart && npm run test:data-users` |
| 1.4 | RTM coverage 100% verified | [ ] | All requirements traced to test cases |
| 1.5 | Test closure report reviewed | [ ] | |
| 1.6 | Known issues documented | [ ] | See Defects in API_Testing.md |

## 2. Environment Configuration

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 2.1 | Docker images pulled successfully | [ ] | `node:20-alpine`, `swaggerapi/swagger-ui` |
| 2.2 | API container starts without errors | [ ] | `docker compose up -d` |
| 2.3 | API accessible on port 3000 | [ ] | `curl http://localhost:3000/health` |
| 2.4 | Swagger UI accessible on port 8080 | [ ] | Browser: `http://localhost:8080` |
| 2.5 | CORS headers configured | [ ] | Allows localhost:8080 |
| 2.6 | Container restart policy set | [ ] | `restart: unless-stopped` |

## 3. Smoke Tests (Critical Path)

| # | Test | Method | Endpoint | Expected | Actual | Pass? |
|---|------|--------|----------|----------|--------|-------|
| 3.1 | Health check | GET | /health | 200 + `{"status":"ok"}` | | [ ] |
| 3.2 | Login | POST | /auth/login | 200 + token | | [ ] |
| 3.3 | List products | GET | /products | 200 + 5 products | | [ ] |
| 3.4 | Get product | GET | /products/1 | 200 + product details | | [ ] |
| 3.5 | Add to cart | POST | /cart/items | 201 + cartTotal | | [ ] |
| 3.6 | View cart | GET | /cart | 200 + items | | [ ] |
| 3.7 | Place order | POST | /orders | 201 + ORD-XXXX | | [ ] |
| 3.8 | Get order | GET | /orders/:id | 200 + order | | [ ] |
| 3.9 | Process payment | POST | /payments | 201 + PAY-XXXX | | [ ] |
| 3.10 | Get payment | GET | /payments/:id | 200 + payment | | [ ] |

**Smoke Test Result:** [ ] ALL PASS / [ ] FAILURES FOUND

## 4. Security Verification

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.1 | Protected endpoints reject requests without token | [ ] | GET /cart, POST /orders, POST /payments |
| 4.2 | Invalid tokens return 401 | [ ] | `Bearer invalid_xyz` |
| 4.3 | No token returns 401 | [ ] | Missing Authorization header |
| 4.4 | Users cannot access other users' orders | [ ] | 403 on cross-user access |
| 4.5 | Registration prevents duplicate emails | [ ] | 409 on duplicate |
| 4.6 | No sensitive data in error responses | [ ] | Passwords/tokens not leaked |

**Known Security Gaps (Accepted for v1.0):**
- Plain-text password storage (BUG-002)
- No token expiration (BUG-003)
- No rate limiting (BUG-006)
- No password complexity requirements

## 5. Data Integrity Verification

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 5.1 | Default admin account exists | [ ] | admin@shopeasy.com / password123 |
| 5.2 | 5 default products loaded | [ ] | IDs 1-5 |
| 5.3 | Product prices correct | [ ] | Match expected values |
| 5.4 | Cart isolated per user | [ ] | User A cart ≠ User B cart |
| 5.5 | Order totals match cart | [ ] | sum(price × qty) |
| 5.6 | Payment amounts match orders | [ ] | payment.amount = order.total |
| 5.7 | Data resets on restart | [ ] | `docker compose restart api` |

## 6. API Contract Verification

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 6.1 | Swagger spec matches implementation | [ ] | All 12 endpoints documented |
| 6.2 | Response schemas match OpenAPI spec | [ ] | tv4 validation in Newman |
| 6.3 | HTTP status codes correct | [ ] | 200, 201, 400, 401, 403, 404, 409, 422 |
| 6.4 | Error responses have `error` field | [ ] | Consistent error format |
| 6.5 | Success responses match documented shape | [ ] | All required fields present |

## 7. Rollback Plan

| Step | Action | Command | Verification |
|------|--------|---------|-------------|
| 1 | Stop containers | `docker compose down` | Containers stopped |
| 2 | Remove volumes | `docker compose down -v` | Clean state |
| 3 | Pull previous version | `git checkout <prev-tag>` | Previous code restored |
| 4 | Restart | `docker compose up -d` | API responding on :3000 |
| 5 | Verify rollback | Run smoke tests | All 10 pass |

## 8. Monitoring (Post-Deployment)

| # | Check | Frequency | Tool |
|---|-------|-----------|------|
| 8.1 | Health endpoint responding | Every 5 min | `curl /health` |
| 8.2 | Response times < 500ms | Continuous | Newman timing |
| 8.3 | Error rate < 1% | Hourly | Docker logs |
| 8.4 | Container memory usage | Hourly | `docker stats` |
| 8.5 | No unexpected restarts | Daily | `docker compose ps` |

---

## Go / No-Go Decision

| Criterion | Status | Blocker? |
|-----------|--------|----------|
| All smoke tests pass | [ ] | YES |
| Zero Critical defects open | [ ] | YES |
| Zero High defects open | [ ] | YES (except accepted gaps) |
| Newman suite 100% pass | [ ] | YES |
| Security checks pass | [ ] | YES |
| Rollback plan documented | [x] | YES |
| Known issues documented | [x] | NO |

**Decision:** [ ] GO / [ ] NO-GO

**Approvals:**

| Role | Name | Decision | Date |
|------|------|----------|------|
| QA Lead | | | |
| Dev Lead | | | |
| Product Owner | | | |
