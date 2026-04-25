# Clarifying Questions — Sweet Shop Web Application

| **Document Info** | |
|---|---|
| **Project** | Sweet Shop QA Assessment |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Total Questions** | 19 |
| **P1 Blockers** | 3 |

---

## Purpose

This document logs all open questions arising from the requirements analysis. Each question is linked to a user story and prioritised for client resolution.

---

## REQ-01: Navigation & Home Page

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-01 | Is the "Sale now on" banner tied to an actual discount mechanism or purely decorative? | US-REQ01-001 | P3 | Open | — |
| Q-02 | Are the 4 "Most Popular" products statically defined or dynamically determined? | US-REQ01-001 | P3 | Open | — |
| Q-03 | Is the navigation bar responsive on mobile devices (hamburger menu)? | US-REQ01-002 | P2 | Open | — |

---

## REQ-02: Product Browsing & Catalogue

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-04 | Is search or filter functionality planned for the product catalogue? | US-REQ02-001 | P3 | Open | — |
| Q-05 | Should products be sortable by name, price, or category? | US-REQ02-001 | P3 | Open | — |
| Q-06 | Are product images part of the functional requirements (must they load)? | US-REQ02-001 | P2 | Open | — |

---

## REQ-03: Shopping Basket Management

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-07 | Does the basket state persist across page refreshes (localStorage/cookies)? | US-REQ03-001 | P1 | Open | — |
| Q-08 | Can individual items be removed from the basket (not just "Empty Basket")? | US-REQ03-002 | P2 | Open | — |
| Q-09 | Is there a maximum number of items that can be added to the basket? | US-REQ03-001 | P3 | Open | — |
| Q-10 | Does the basket page show item-level details (name, price, quantity) or just the count? | US-REQ03-002 | P2 | Open | — |
| Q-11 | Is there a visual confirmation (toast notification) when an item is added to the basket? | US-REQ03-001 | P3 | Open | — |

---

## REQ-04: User Authentication

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-12 | Is there actual server-side authentication, or is login client-side validation only? | US-REQ04-001 | P1 | Open | — |
| Q-13 | What happens after a successful login (redirect to home/dashboard)? | US-REQ04-001 | P1 | Open | — |
| Q-14 | Are user registration and password recovery features out of scope? | US-REQ04-001 | P2 | Open | — |
| Q-15 | Are there different user roles (admin, customer)? | US-REQ04-001 | P2 | Open | — |

---

## REQ-05: Checkout Process

| Q# | Question | Linked Story | Priority | Status | Answer |
|----|----------|-------------|----------|--------|--------|
| Q-16 | Is there a confirmation page or message after successful checkout? | US-REQ05-005 | P2 | Open | — |
| Q-17 | Does selecting "Standard Shipping (£1.99)" add to the order total dynamically? | US-REQ05-001 | P2 | Open | — |
| Q-18 | Is "Swansow" in the city dropdown an intentional bug (should be "Swansea")? | US-REQ05-003 | P2 | Open | — |
| Q-19 | Is the basket emptied after successful checkout? | US-REQ05-005 | P2 | Open | — |

---

## Priority Summary

| Priority | Count | Description |
|----------|-------|-------------|
| **P1** | 3 | Blockers — may affect test execution |
| **P2** | 9 | Medium — affect test case design |
| **P3** | 7 | Low — no immediate testing impact |
| **Total** | **19** | |

---

## Next Steps

1. P1 questions (Q-07, Q-12, Q-13) should be investigated through exploratory testing since this is a demo app with no product owner to consult
2. P2 questions will be addressed during Test Design by documenting assumptions
3. P3 questions will be deferred and tested as exploratory test charters
