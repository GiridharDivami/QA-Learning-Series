# Phase 2: Risk Assessment

## Purpose

This document identifies, scores, and mitigates risks that could impact the quality of the Vendor Invoice Management Portal. Risks are categorized as **Technical, Business, and Operational** and scored using a **Probability x Impact** matrix.

---

## Risk Scoring Matrix

### Probability Scale

| Score | Label | Definition |
|-------|-------|------------|
| 1 | Low | Unlikely to occur (<20% chance) |
| 2 | Medium | May occur (20-60% chance) |
| 3 | High | Likely to occur (>60% chance) |

### Impact Scale

| Score | Label | Definition |
|-------|-------|------------|
| 1 | Low | Minor inconvenience, cosmetic, easy to work around |
| 2 | Medium | Feature degraded, workaround exists, schedule impact |
| 3 | High | Feature broken, data at risk, release blocker |

### Risk Level = Probability x Impact

| Score | Risk Level | Action |
|-------|-----------|--------|
| 7-9 | **Critical** | Immediate action required — escalate |
| 4-6 | **High** | Mitigation plan required — monitor actively |
| 2-3 | **Medium** | Documented — monitor periodically |
| 1 | **Low** | Accept — no action needed |

---

## Technical Risks

| Risk ID | Risk | Affected Stories | Prob | Impact | Score | Level | Mitigation |
|---------|------|-----------------|------|--------|-------|-------|------------|
| TR-01 | **Vendor data leakage** — Vendor A can view Vendor B's invoices or reports due to insufficient data isolation | US-REQ07-002, US-REQ02-004, US-REQ06-002 | 2 | 3 | **6** | High | Enforce tenant isolation at API and DB level; include IDOR tests in security suite; test with multiple vendor accounts simultaneously |
| | | | | | | | **Verification:** Log in as Vendor A → call `GET /api/invoices/{vendor_b_invoice_id}` → must return 403. Run report as Vendor A → grep output for Vendor B data → must return zero matches. Ref: TC-US019-001 to TC-US019-008 |
| TR-02 | **Payment gateway failures** — gateway downtime or unexpected responses cause invoices to be stuck in limbo | US-REQ04-001 | 2 | 3 | **6** | High | Implement retry with exponential backoff; test timeout, error, and partial response scenarios; add monitoring alerts |
| | | | | | | | **Verification:** Configure gateway sandbox to return 500 → approve invoice → verify 3 retries at 1/5/15 min intervals → confirm status moves to "Payment Failed" and AP team receives alert email. Ref: TC-US012-005, EC-US012-003 |
| TR-03 | **File upload vulnerabilities** — malicious files uploaded as invoice attachments | US-REQ02-002 | 2 | 3 | **6** | High | Server-side file type validation; virus scanning; store files in sandboxed storage; test with crafted payloads |
| | | | | | | | **Verification:** Upload .exe renamed to .pdf → must be rejected by server-side MIME check. Upload PDF with embedded JS → download stored file → confirm JS is stripped. Upload EICAR test file → verify antivirus scan blocks it. Ref: TC-US005-003, TC-US005-007 |
| TR-04 | **SQL injection / XSS attacks** — input fields exploited to access or manipulate data | US-REQ01-001, US-REQ02-001, US-REQ03-003 | 2 | 3 | **6** | High | Parameterized queries; input sanitization; output encoding; include OWASP Top 10 in security testing |
| | | | | | | | **Verification:** Submit invoice with number `'; DROP TABLE invoices;--` → must be safely stored as literal string. Enter `<script>alert(1)</script>` in rejection reason → view as vendor → must render as escaped text, not execute. Run OWASP ZAP active scan against all form endpoints. Ref: EC-US001-008, EC-US004-006 |
| TR-05 | **Race condition in approval** — two AP users approve/reject the same invoice simultaneously | US-REQ03-002, US-REQ03-003 | 2 | 2 | **4** | High | Implement optimistic locking on invoice status; test concurrent approval scenarios |
| | | | | | | | **Verification:** Open same invoice in two browser sessions (AP User 1 and AP User 2) → click Approve simultaneously → only one should succeed, the other should get "This invoice has already been processed." Verify DB shows exactly one status transition in audit trail. Ref: EC-US009-002 |
| TR-06 | **Session hijacking / fixation** — auth tokens stolen or reused | US-REQ01-002, US-REQ07-001 | 1 | 3 | **3** | Medium | Secure session management (HttpOnly, Secure cookies, token rotation); include in security tests |
| | | | | | | | **Verification:** Inspect Set-Cookie headers → confirm HttpOnly and Secure flags. Copy session token → log out → replay token in API call → must return 401. Log in on Device B → verify Device A session is invalidated. Ref: TC-US002-005, EC-US002-006 |
| TR-07 | **Email delivery failures** — notifications silently fail | US-REQ05-001, US-REQ05-002 | 2 | 2 | **4** | High | Implement delivery tracking and retry queue; monitor bounce rates; test with invalid email addresses |
| | | | | | | | **Verification:** Submit invoice with vendor email set to `invalid@nonexistent.tld` → verify system logs bounce → verify retry is attempted → verify AP team is not blocked. Simulate SMTP downtime → verify emails are queued and delivered after service recovery. Ref: EC-US014-003, EC-US014-005 |
| TR-08 | **Report data inaccuracy** — incorrect aggregations in monthly reports | US-REQ06-001, US-REQ06-002 | 2 | 2 | **4** | High | Cross-verify report data against raw DB records; include in regression suite |
| | | | | | | | **Verification:** Generate April report → run `SELECT COUNT(*), SUM(amount) FROM invoices WHERE status='Approved' AND month='April'` → compare with report totals. Repeat for each status. Verify totals across all statuses sum to the grand total. Ref: TC-US016-001, EC-US016-004 |
| TR-09 | **API contract mismatch** — frontend and backend disagree on payload structure | All stories | 2 | 2 | **4** | High | API-first development; contract tests in CI; Swagger spec as single source of truth |
| | | | | | | | **Verification:** Diff Swagger spec against actual API responses for every endpoint using Postman collection runner. Flag any missing fields, extra fields, or type mismatches. Run contract tests in CI pipeline on every PR. |
| TR-10 | **Database performance under load** — slow queries at scale | US-REQ02-004, US-REQ03-001, US-REQ06-001 | 2 | 2 | **4** | High | Index optimization; query profiling in load tests; test with 100K+ invoice records |
| | | | | | | | **Verification:** Seed QA DB with 100K invoices across 500 vendors → run invoice list query → response must be < 2s (P95). Run `EXPLAIN ANALYZE` on report generation query → confirm index scans, no sequential scans on large tables. Load test with k6: 200 concurrent users for 10 minutes. |

---

## Business Risks

| Risk ID | Risk | Affected Stories | Prob | Impact | Score | Level | Mitigation |
|---------|------|-----------------|------|--------|-------|-------|------------|
| BR-01 | **Incomplete requirements** — unanswered clarifying questions lead to wrong assumptions and rework | All stories | 3 | 3 | **9** | Critical | Escalate P1 questions to client immediately; document all assumptions; require sign-off before test design |
| | | | | | | | **Verification:** Track the 37 clarifying questions in a shared tracker. Before test design begins, confirm >= 90% of P1 questions are answered. Any assumption used in test cases must be tagged `[ASSUMED]` so it can be re-validated when client responds. |
| BR-02 | **Requirement changes mid-cycle** — client changes business rules after test cases are written | All stories | 2 | 3 | **6** | High | Change control process; impact analysis required before accepting changes; version test cases |
| | | | | | | | **Verification:** When a change is proposed, run RTM impact query: identify all test cases linked to the affected user story → estimate rewrite effort → get QA Lead sign-off before accepting. Track change requests and resulting TC rewrites per sprint. |
| BR-03 | **No defined approval SLA** — invoices stuck in "pending" indefinitely causing vendor frustration | US-REQ03-001, US-REQ03-002 | 2 | 2 | **4** | High | Recommend SLA definition; test aging scenarios; add escalation alerts |
| | | | | | | | **Verification:** Submit an invoice → leave it unreviewed for 48 hours → verify escalation email is sent to AP Manager. Check AP dashboard shows aging indicator (e.g., "Pending 3 days") for old invoices. Ref: EC-US009-004 |
| BR-04 | **Regulatory compliance gaps** — invoicing subject to tax/audit regulations not yet identified | US-REQ07-003, US-REQ04-001 | 2 | 3 | **6** | High | Ask client about compliance requirements (Q-55); include audit trail tests; consult legal/compliance team |
| | | | | | | | **Verification:** Verify audit trail captures every invoice state change with user ID, timestamp, IP, and action. Export audit log → confirm it contains all fields required by SOC 2 / applicable standard. Verify logs are immutable (attempt DELETE on audit table → must fail). Ref: TC-US020-001 to TC-US020-010 |
| BR-05 | **Vendor onboarding friction** — complex registration leads to drop-off | US-REQ01-001 | 2 | 2 | **4** | High | Usability testing with first-time user personas; measure registration completion rate |
| | | | | | | | **Verification:** Conduct timed usability test: 3 testers complete registration without guidance → measure time-to-complete (target: < 3 minutes) and identify any step where testers hesitate or fail. Track form abandonment rate in analytics. |
| BR-06 | **Multi-currency not handled** — financial errors if vendors invoice in different currencies | US-REQ02-001, US-REQ04-001 | 2 | 2 | **4** | High | Clarify currency requirements (Q-21, Q-34); test with mixed currency scenarios |
| | | | | | | | **Verification:** If multi-currency is confirmed: submit invoice in USD against EUR PO → verify system either converts correctly or rejects with clear error. Verify payment payload includes currency code matching the invoice. If single-currency: verify system rejects non-default currency submissions. |

---

## Operational Risks

| Risk ID | Risk | Affected Stories | Prob | Impact | Score | Level | Mitigation |
|---------|------|-----------------|------|--------|-------|-------|------------|
| OR-01 | **QA environment instability** — shared environment, frequent resets, data corruption | All stories | 3 | 2 | **6** | High | Dedicated QA environment; automated data reset scripts; escalation path for infra issues |
| | | | | | | | **Verification:** Run smoke test suite (TC-SM-001 to TC-SM-051) after each environment reset → all must pass. Track environment downtime incidents per week → escalate if > 2 unplanned outages. |
| OR-02 | **Compressed test timeline** — insufficient time for thorough testing | All stories | 2 | 3 | **6** | High | Risk-based prioritization (P1 stories first); automate regression; defer P3 to v1.1 |
| | | | | | | | **Verification:** Track test execution velocity (TCs completed per day). If P1 coverage < 100% by sprint midpoint, escalate to Project Manager with data. Maintain a "must-test" vs "should-test" split tied to RTM priorities. |
| OR-03 | **No rollback plan** — failed deployment with no way to revert | All stories | 1 | 3 | **3** | Medium | Require documented rollback procedure; test rollback in pre-prod; include in deployment checklist |
| | | | | | | | **Verification:** In pre-prod: deploy new version → run smoke tests → trigger rollback → re-run smoke tests on previous version → all must pass. Measure rollback time (target: < 15 minutes). Ref: Deployment Checklist Section 5. |
| OR-04 | **Test data insufficiency** — not enough data variety to cover edge cases | All stories | 2 | 2 | **4** | High | Create comprehensive test data generation scripts; cover all states in invoice lifecycle |
| | | | | | | | **Verification:** Before each test cycle, validate test data covers: all 6 invoice statuses, at least 3 vendors, POs with zero/partial/full remaining balance, invoices with and without attachments. Run data setup script → verify counts match expected seed data. Ref: Test Data Strategy document. |
| OR-05 | **Month-end load spike** — all vendors submit invoices in the last week of the month | US-REQ02-001, US-REQ03-001 | 2 | 2 | **4** | High | Load test with peak scenario (500+ concurrent submissions); verify auto-scaling |
| | | | | | | | **Verification:** k6 load test: ramp to 500 virtual users over 5 minutes, each submitting an invoice → P95 response time < 3s, zero HTTP 5xx errors. Monitor DB connection pool and CPU during test → must stay below 80% utilization. |
| OR-06 | **Third-party sandbox unavailability** — payment or email sandbox not provided on time | US-REQ04-001, US-REQ05-001 | 2 | 2 | **4** | High | Mock services for functional testing; schedule integration testing when sandbox is confirmed |
| | | | | | | | **Verification:** If sandbox is unavailable by sprint 2: use WireMock stubs for payment gateway (mock success, failure, timeout responses). Track sandbox access as a dependency → flag in daily standup if unresolved. Run integration tests within 48 hours of sandbox availability. |
| OR-07 | **Knowledge silos** — single QA person knows a module, becomes unavailable | All stories | 1 | 2 | **2** | Medium | Cross-train QA team members; document all test procedures; pair testing sessions |
| | | | | | | | **Verification:** Each module must have at least 2 QA members who can execute its test cases. Conduct one cross-module pair testing session per sprint. Verify by having the secondary person run the test suite independently. |

---

## Risk Heat Map

```
Impact
  3 │  OR-03    TR-01,TR-02    BR-01
    │  TR-06    TR-03,TR-04
    │           BR-02,BR-04
    │           OR-02
    │
  2 │  OR-07    TR-05,TR-07    OR-01
    │           TR-08,TR-09
    │           TR-10,BR-03
    │           BR-05,BR-06
    │           OR-04,OR-05
    │           OR-06
    │
  1 │
    │
    └──────────────────────────
       1(Low)   2(Medium)      3(High)
                              Probability
```

---

## Risk Summary

| Level | Count | Action Required |
|-------|-------|----------------|
| **Critical (7-9)** | 1 | BR-01: Incomplete requirements — escalate P1 questions NOW |
| **High (4-6)** | 15 | Active mitigation plans required; monitor weekly |
| **Medium (2-3)** | 3 | Documented; review monthly |
| **Low (1)** | 0 | — |

### Top 5 Risks Requiring Immediate Attention

| Rank | Risk ID | Risk | Score | First Action |
|------|---------|------|-------|-------------|
| 1 | BR-01 | Incomplete requirements | 9 | Send P1 questions to client this week |
| 2 | TR-01 | Vendor data leakage | 6 | Include IDOR and data isolation in every test cycle |
| 3 | TR-02 | Payment gateway failures | 6 | Confirm sandbox access; design failure test scenarios |
| 4 | BR-04 | Regulatory compliance gaps | 6 | Ask client about compliance standards immediately |
| 5 | OR-01 | QA environment instability | 6 | Request dedicated QA environment from DevOps |
