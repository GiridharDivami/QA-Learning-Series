# Requirements Review — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Application URL** | https://sweetshop.netlify.app/ |
| **Author** | QA Team |
| **Review Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Complete |

---

## Purpose

This document reviews each identified requirement of the Sweet Shop application against the derived user stories to assess **completeness**, **clarity**, **testability**, and **consistency**.

> **Note:** The Sweet Shop is described as "an intentionally broken web application to help demonstrate Chrome DevTools." This means some behaviours may be deliberate defects. Requirements are derived from observed application behaviour, not a formal specification.

---

## Review by Requirement

### REQ-01: Navigation & Home Page

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | High | Home page elements (banner, popular products, CTA) are clearly identifiable. Navigation links are consistent across pages. |
| **Clarity** | High | Page structure is straightforward. 4 popular products, 5 nav links. |
| **Testability** | High | All elements are visible, countable, and clickable. |
| **Consistency** | High | Navigation bar is identical on all pages. |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | Is the sale banner tied to a real discount? | US-REQ01-001 | P3 |
| 2 | Are popular products dynamic or static? | US-REQ01-001 | P3 |
| 3 | Is navigation responsive on mobile? | US-REQ01-002 | P2 |

---

### REQ-02: Product Browsing & Catalogue

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | High | 16 products identified with names, descriptions, and prices. |
| **Clarity** | High | Product card structure is consistent across all items. |
| **Testability** | High | Product count, names, and prices are verifiable. |
| **Consistency** | Medium | Price format is consistent (£X.XX). Some descriptions are minimal ("Chocolate beans."). |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | No search or filter functionality observed | US-REQ02-001 | P3 |
| 2 | No sort functionality observed | US-REQ02-001 | P3 |
| 3 | Product images — are they functional requirements? | US-REQ02-001 | P2 |

---

### REQ-03: Shopping Basket Management

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | Medium | Add-to-basket works. Empty basket works. No quantity editing or individual item removal observed. |
| **Clarity** | Medium | Basket badge updates are clear. Basket page item display is less clear. |
| **Testability** | High | Badge count is easily verifiable. Add/empty actions are deterministic. |
| **Consistency** | Medium | Add-to-basket exists on both Home (4 products) and Sweets (16 products) pages. |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | Can individual items be removed from basket? | US-REQ03-002 | P2 |
| 2 | Does basket persist across page refresh? | US-REQ03-001 | P1 |
| 3 | Is there a basket item limit? | US-REQ03-001 | P3 |
| 4 | Does the basket show item-level details or just count? | US-REQ03-002 | P2 |

---

### REQ-04: User Authentication

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | Low | Login form exists but no registration or password recovery. No observable post-login behaviour. |
| **Clarity** | Medium | Form fields are clear. Validation behaviour is observable. Post-login flow is unknown. |
| **Testability** | Medium | Client-side validation is testable. Server-side behaviour is uncertain. |
| **Consistency** | Low | No registration link, no forgot password — incomplete auth flow. |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | Is there actual server-side authentication? | US-REQ04-001 | P1 |
| 2 | What happens after successful login? | US-REQ04-001 | P1 |
| 3 | Are there multiple user roles? | US-REQ04-001 | P2 |
| 4 | No registration flow — is it out of scope? | US-REQ04-001 | P2 |

---

### REQ-05: Checkout Process

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | Medium | Full checkout form (delivery, billing, payment) exists. No confirmation page observed. |
| **Clarity** | Medium | Fields are labelled. Dropdown options for Country/City are limited. |
| **Testability** | High | Form fields are fillable and validatable. Radio buttons for delivery are checkable. |
| **Consistency** | Low | "Swansow" in city dropdown (likely "Swansea" — intentional bug?). Limited country/city options. |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | Is there a post-checkout confirmation page? | US-REQ05-005 | P1 |
| 2 | Does shipping cost add to order total? | US-REQ05-001 | P2 |
| 3 | What valid promo codes exist? | US-REQ05-002 | P3 |
| 4 | Card number validation — Luhn check? | US-REQ05-004 | P2 |
| 5 | "Swansow" — intentional defect or real typo? | US-REQ05-003 | P2 |
| 6 | Is basket emptied after checkout? | US-REQ05-005 | P2 |

---

### REQ-06: About Page

| Criterion | Rating | Notes |
|-----------|--------|-------|
| **Completeness** | High | Static content page with heading, promo banner, and project description. |
| **Clarity** | High | Page explicitly states the app is "intentionally broken." |
| **Testability** | High | Content is static and verifiable. |
| **Consistency** | High | Navigation consistent with other pages. |

| # | Remaining Ambiguity | Linked Story | Priority |
|---|---------------------|-------------|----------|
| 1 | Is the "20% Off" banner functional? | US-REQ06-001 | P3 |

---

## Cross-Requirement Gap Analysis

| # | Gap | Affected Requirements | Recommendation |
|---|-----|----------------------|----------------|
| 1 | No user registration flow | REQ-04 | Confirm if out of scope or missing |
| 2 | No password recovery flow | REQ-04 | Confirm if out of scope or missing |
| 3 | No order confirmation page after checkout | REQ-05 | Likely an intentional limitation |
| 4 | No individual item removal from basket | REQ-03 | Confirm if planned or out of scope |
| 5 | No quantity editing in basket | REQ-03 | Confirm if planned or out of scope |
| 6 | No order history or account dashboard | REQ-04, REQ-05 | Out of scope for current version |
| 7 | "Swansow" misspelling in city dropdown | REQ-05 | Likely intentional bug — document and test |

---

## Recommendation

**Proceed to Test Planning with 19 identified ambiguities.**

- 3 are **P1 blockers** that may affect test execution (basket persistence, server-side auth, post-checkout flow)
- 9 are **P2 medium priority** affecting test case design
- 7 are **P3 low priority** with no testing impact

Given this is an intentionally broken demonstration app, many ambiguities may be deliberate defects. The testing approach should document all observed behaviours and flag suspected intentional bugs separately from real defects.
