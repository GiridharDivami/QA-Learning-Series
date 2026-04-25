# Test Cases — REQ-04: User Authentication

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-04 |
| **Requirement Title** | User Authentication |
| **Author** | QA Team |
| **Created Date** | 2026-04-25 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ04-001 — Login with Email and Password

### TC-US008-001: Login page displays required fields

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-001 |
| **Linked Scenario** | TS-US008-01 |
| **Title** | Verify email field, password field, and Login button are displayed |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Application is accessible. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Verify email input field is visible. | — | Email field with label "Email address" is displayed. |
| 3 | Verify password input field is visible. | — | Password field with label "Password" is displayed. |
| 4 | Verify Login button is visible. | — | Button with text "Login" is displayed. |

---

### TC-US008-002: Form accepts valid email and password

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-002 |
| **Linked Scenario** | TS-US008-02 |
| **Title** | Verify form accepts valid email and password input |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Login page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Enter a valid email address. | `test@sweetshop.com` | Email field accepts input and displays the entered value. |
| 3 | Enter a valid password. | `Password123!` | Password field accepts input (masked). |
| 4 | Verify field values. | — | Email shows `test@sweetshop.com`, password shows masked value. |

---

### TC-US008-003: Empty form submission triggers validation

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-003 |
| **Linked Scenario** | TS-US008-03 |
| **Title** | Verify empty form submission shows validation errors |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Login page is loaded. 2. Both fields are empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Leave email and password fields empty. | — | Both fields are empty. |
| 3 | Click the "Login" button. | — | Form validation triggers. The form gains `was-validated` class. |

---

### TC-US008-004: Login accessible via navigation

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US008-004 |
| **Linked Scenario** | TS-US008-04 |
| **Title** | Verify Login page is accessible via nav link |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the home page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the home page. | URL: `/` | Page loads. |
| 2 | Click the "Login" link in the navigation bar. | — | Browser navigates to URL containing `/login`. |
| 3 | Verify email and password fields are present. | — | Both fields are visible. |

---

## 2. User Story: US-REQ04-002 — Login Form Validation

### TC-US009-001: Empty form applies was-validated class

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-001 |
| **Linked Scenario** | TS-US009-01 |
| **Title** | Verify submitting empty form applies `was-validated` class |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Login page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Click "Login" without entering any data. | — | The `<form>` element gains the CSS class `was-validated`. |

---

### TC-US009-002: Invalid email format triggers validation

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-002 |
| **Linked Scenario** | TS-US009-02 |
| **Title** | Verify invalid email triggers email field validation error |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Login page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Enter an invalid email format. | `not-an-email` | — |
| 3 | Enter a valid password. | `somepassword` | — |
| 4 | Click "Login". | — | Form validation triggers. The `was-validated` class is applied. Email field shows invalid state. |

---

### TC-US009-003: Empty password with valid email

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US009-003 |
| **Linked Scenario** | TS-US009-03 |
| **Title** | Verify empty password triggers password validation only |
| **Priority** | P1 |
| **Severity** | Major |
| **Status** | Not Executed |
| **Preconditions** | 1. Login page is loaded. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the Login page. | URL: `/login` | Page loads. |
| 2 | Enter a valid email. | `test@sweetshop.com` | — |
| 3 | Leave password field empty. | — | — |
| 4 | Click "Login". | — | Form validation triggers. Password field shows invalid state. |

---

## Traceability

| Story | Test Cases | Count |
|-------|-----------|-------|
| US-REQ04-001 | TC-US008-001 to TC-US008-004 | 4 |
| US-REQ04-002 | TC-US009-001 to TC-US009-003 | 3 |
| **REQ-04 Total** | | **7** |
