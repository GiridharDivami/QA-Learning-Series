# Test Cases — REQ-06: About Page

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-06 |
| **Requirement Title** | About Page |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ06-001 — View About Page

### TC-US014-001: About page displays heading

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US014-001 |
| **Linked Scenario** | TS-US014-01 |
| **Title** | Verify About page shows "Sweet Shop Project" heading |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |
| **Preconditions** | 1. Application is accessible. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the About page. | URL: `/about` | Page loads. |
| 2 | Check for the page heading. | — | Heading containing "Sweet Shop Project" is visible. |

---

### TC-US014-002: About page displays promo banner

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US014-002 |
| **Linked Scenario** | TS-US014-02 |
| **Title** | Verify About page shows "20% Off" promotional banner |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |
| **Preconditions** | 1. About page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the About page. | URL: `/about` | Page loads. |
| 2 | Look for promotional banner. | — | Text containing "20% Off" is visible. |

---

### TC-US014-003: About page accessible via navigation

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US014-003 |
| **Linked Scenario** | TS-US014-03 |
| **Title** | Verify About page is reachable from navigation link |
| **Priority** | P3 |
| **Severity** | Minor |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the home page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the home page. | URL: `/` | Page loads. |
| 2 | Click the "About" link in the navigation bar. | — | Browser navigates to URL containing `/about`. |
| 3 | Verify heading is present. | — | "Sweet Shop Project" heading is visible. |

---

## Traceability

| Story | Test Cases | Count |
|-------|-----------|-------|
| US-REQ06-001 | TC-US014-001 to TC-US014-003 | 3 |
| **REQ-06 Total** | | **3** |
