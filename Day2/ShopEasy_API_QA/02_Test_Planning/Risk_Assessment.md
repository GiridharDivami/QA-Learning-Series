# Phase 2: Risk Assessment

| Field | Value |
|-------|-------|
| **Project** | ShopEasy E-Commerce API |
| **Date** | 2026-04-25 |

## Risk Scoring Matrix

### Probability Scale (1-3)

| Score | Label | Definition |
|-------|-------|------------|
| 1 | Low | < 20% chance of occurring |
| 2 | Medium | 20-60% chance of occurring |
| 3 | High | > 60% chance of occurring |

### Impact Scale (1-3)

| Score | Label | Definition |
|-------|-------|------------|
| 1 | Low | Cosmetic issue, easy workaround |
| 2 | Medium | Feature degraded, workaround exists |
| 3 | High | Feature broken, data at risk, release blocker |

### Risk Level = Probability × Impact

| Score | Risk Level | Action |
|-------|-----------|--------|
| 7-9 | **Critical** | Immediate action, escalate |
| 4-6 | **High** | Mitigation plan required |
| 2-3 | **Medium** | Document, monitor periodically |
| 1 | **Low** | Accept, no action |

---

## Risk Register

### Technical Risks

| Risk ID | Risk Description | Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-----------------|---------|------|--------|-------|-------|------------|--------------|
| TR-01 | **Plain-text password storage** — Passwords stored in memory without hashing. Credential dump exposes all user passwords. | US-REQ01-001 | 3 | 3 | 9 | **Critical** | Flag as known security defect; recommend bcrypt hashing for production | Verify passwords in memory are not retrievable via API |
| TR-02 | **No token expiration** — Bearer tokens valid indefinitely. Stolen token grants permanent access. | US-REQ01-002 | 3 | 3 | 9 | **Critical** | Document as security gap; recommend JWT with TTL for production | Test that old tokens still work after long period |
| TR-03 | **No stock validation on add-to-cart** — Users can add unlimited quantity regardless of stock. Over-selling risk. | US-REQ03-001 | 2 | 3 | 6 | High | Test with quantity exceeding stock; document behavior | Add cart items with qty > stock; verify no validation |
| TR-04 | **Pagination bug on page > 1** — String concatenation instead of numeric addition may return wrong results. | US-REQ02-001 | 3 | 2 | 6 | High | Test pagination with page=2, page=3; document actual behavior | Send GET /products?page=2&limit=2; verify correct slice |
| TR-05 | **In-memory data loss on restart** — All users, carts, orders, payments lost on server restart. | All | 3 | 2 | 6 | High | Document as known limitation; restart before each test cycle for clean state | Verify data is empty after docker compose restart |
| TR-06 | **No rate limiting** — API accepts unlimited requests. DoS and brute-force possible. | US-REQ01-002 | 2 | 2 | 4 | High | Flag for production hardening; not testable in v1.0 | Send 100 rapid requests; verify no throttling |

### Business Risks

| Risk ID | Risk Description | Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-----------------|---------|------|--------|-------|-------|------------|--------------|
| BR-01 | **Payment always succeeds** — Cannot test payment failure workflows. Missing coverage for declined cards, timeouts. | US-REQ05-001 | 3 | 2 | 6 | High | Document as known gap; recommend payment failure simulation for v2.0 | Verify payment always returns 201/success |
| BR-02 | **No refund mechanism** — Cancelled paid orders have no refund process. | US-REQ04-003 | 2 | 3 | 6 | High | Document as missing feature; test cancel after payment, verify no refund exists | Cancel a paid order; verify no refund endpoint/response |
| BR-03 | **Unreachable order states** — "shipped" and "delivered" defined but no API transition. | US-REQ04-002 | 2 | 2 | 4 | High | Document as incomplete feature; test only reachable states | Verify no endpoint can set shipped/delivered status |
| BR-04 | **Open clarifying questions** — 10 P1 questions unanswered. May block test design. | All | 2 | 2 | 4 | High | Proceed with documented assumptions; validate in UAT | Track assumption accuracy during testing |

### Operational Risks

| Risk ID | Risk Description | Stories | Prob | Impact | Score | Level | Mitigation | Verification |
|---------|-----------------|---------|------|--------|-------|-------|------------|--------------|
| OR-01 | **Docker environment instability** — Container may crash or fail to start. | All | 1 | 2 | 2 | Medium | Use `docker compose restart`; ensure `restart: unless-stopped` in config | Verify API starts within 30 seconds after compose up |
| OR-02 | **Test data contamination** — Previous test runs leave state that affects next run. | All | 3 | 2 | 6 | High | Restart API before each full test cycle; use unique emails with timestamps | Run full suite twice; verify same results |

---

## Risk Heat Map

```
Impact
  3 │ TR-03    TR-01, TR-02
    │ BR-02
  2 │ OR-01    TR-04, TR-05, TR-06    BR-01, OR-02
    │          BR-03, BR-04
  1 │
    └──────────────────────────────────
       Low(1)    Medium(2)     High(3)
                 Probability
```

## Top 5 Risks Requiring Immediate Attention

| Rank | Risk ID | Description | Score | Immediate Action |
|------|---------|-------------|-------|-----------------|
| 1 | TR-01 | Plain-text password storage | 9 | Flag as Critical security defect in defect log |
| 2 | TR-02 | No token expiration | 9 | Flag as Critical security defect; test token reuse |
| 3 | TR-03 | No stock validation | 6 | Document in edge cases; test over-stock scenarios |
| 4 | TR-04 | Pagination bug | 6 | Write specific test case for page > 1 |
| 5 | BR-01 | Payment always succeeds | 6 | Document as v2.0 requirement; test idempotency |
