# Test Cases -- REQ-01: Vendor Registration & Login

| **Document Info** | |
|---|---|
| **Requirement ID** | REQ-01 |
| **Requirement Title** | Vendor Registration & Login |
| **Author** | QA Team |
| **Created Date** | 2026-04-11 |
| **Version** | 1.0 |
| **Status** | Draft |

---

## 1. User Story: US-REQ01-001 -- Vendor Self-Registration

### TC-US001-001: Successful vendor registration with valid data

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-001 |
| **Linked Scenario** | TS-US001-01 |
| **Title** | Successful vendor registration with all valid fields |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Application is accessible. 2. No account exists for the test email address. 3. User is on the registration page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the vendor registration page. | URL: `https://portal.example.com/register` | Registration form is displayed with all required fields. |
| 2 | Enter a valid company name. | `Acme Supplies Ltd.` | Field accepts the input without error. |
| 3 | Enter a valid business email address. | `vendor.reg@testcorp.com` | Field accepts the input without error. |
| 4 | Enter a valid contact phone number. | `+1-555-234-5678` | Field accepts the input without error. |
| 5 | Enter a valid password meeting all complexity requirements. | `Vendor@2026!` | Password field accepts the input; strength indicator shows "Strong". |
| 6 | Re-enter the same password in the confirm password field. | `Vendor@2026!` | Confirm password field accepts the input without error. |
| 7 | Accept the Terms & Conditions checkbox. | Checked | Checkbox is selected. |
| 8 | Click the "Register" button. | -- | Success message is displayed: "Registration successful. Please check your email to verify your account." A verification email is sent to `vendor.reg@testcorp.com`. |

---

### TC-US001-002: Registration rejected when email already exists

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-002 |
| **Linked Scenario** | TS-US001-02 |
| **Title** | Registration fails for a duplicate email address |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. An account already exists with the email `existing.vendor@testcorp.com`. 2. User is on the registration page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter company name. | `Bravo Industries` | Field accepts input. |
| 2 | Enter an email that is already registered. | `existing.vendor@testcorp.com` | -- |
| 3 | Enter a valid password. | `NewPass@123` | -- |
| 4 | Confirm the password. | `NewPass@123` | -- |
| 5 | Enter phone number. | `+1-555-111-2222` | -- |
| 6 | Accept Terms & Conditions and click "Register". | -- | An error message is displayed: "An account with this email already exists." Registration is not completed. |

---

### TC-US001-003: Registration rejected for invalid email format

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-003 |
| **Linked Scenario** | TS-US001-03 |
| **Title** | Registration fails when email format is invalid |
| **Priority** | P2 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the registration page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter company name. | `Charlie Corp` | Field accepts input. |
| 2 | Enter an email with invalid format. | `vendor@@testcorp` | Inline validation error: "Please enter a valid email address." |
| 3 | Clear the field and enter another invalid format. | `vendor.testcorp.com` | Inline validation error: "Please enter a valid email address." |
| 4 | Clear the field and enter another invalid format. | `vendor@.com` | Inline validation error: "Please enter a valid email address." |
| 5 | Attempt to click "Register". | -- | The form does not submit. The email field is highlighted with the validation error. |

---

### TC-US001-004: Registration rejected when password does not meet complexity requirements

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-004 |
| **Linked Scenario** | TS-US001-04 |
| **Title** | Registration fails when password violates complexity rules |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the registration page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter company name and valid email. | Company: `Delta LLC`, Email: `delta@testcorp.com` | Fields accept input. |
| 2 | Enter a password shorter than 8 characters. | `Ab1@` | Error: "Password must be at least 8 characters long." |
| 3 | Clear and enter a password with no uppercase letter. | `vendor@2026!` | Error: "Password must contain at least one uppercase letter." |
| 4 | Clear and enter a password with no number. | `Vendor@Test!` | Error: "Password must contain at least one number." |
| 5 | Clear and enter a password with no special character. | `Vendor2026A` | Error: "Password must contain at least one special character." |
| 6 | Attempt to submit the form. | -- | Registration is not completed. Appropriate password validation message is displayed. |

---

### TC-US001-005: Registration rejected when required fields are left empty

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-005 |
| **Linked Scenario** | TS-US001-05 |
| **Title** | Registration fails when mandatory fields are blank |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the registration page. All fields are empty. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Leave all fields empty and click "Register". | All fields blank | Validation errors appear for all required fields: Company Name, Email, Password, Confirm Password. |
| 2 | Enter only the company name and click "Register". | Company: `Echo Inc.` | Validation errors appear for Email, Password, and Confirm Password fields. |
| 3 | Fill in all fields except Terms & Conditions and click "Register". | Company: `Echo Inc.`, Email: `echo@testcorp.com`, Password: `Echo@2026!`, Confirm: `Echo@2026!`, Phone: `+1-555-333-4444` | Error: "You must accept the Terms & Conditions to register." |

---

### TC-US001-006: Email verification link validates the account

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-006 |
| **Linked Scenario** | TS-US001-06 |
| **Title** | Vendor successfully verifies email after registration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor has completed registration with email `verify.test@testcorp.com`. 2. Verification email has been received. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Open the verification email in the inbox. | Inbox of `verify.test@testcorp.com` | Email contains a verification link with a unique token. |
| 2 | Click the verification link. | Link: `https://portal.example.com/verify?token=abc123xyz` | Browser opens the portal. A success message is displayed: "Your email has been verified. You can now log in." |
| 3 | Attempt to log in with the verified credentials. | Email: `verify.test@testcorp.com`, Password: `Verify@2026!` | Login is successful. User is redirected to the vendor dashboard. |

---

### TC-US001-007: Login blocked for unverified email

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US001-007 |
| **Linked Scenario** | TS-US001-07 |
| **Title** | Login is denied when email has not been verified |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor has registered with email `unverified@testcorp.com` but has NOT clicked the verification link. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the login page. | URL: `https://portal.example.com/login` | Login form is displayed. |
| 2 | Enter valid but unverified credentials. | Email: `unverified@testcorp.com`, Password: `Unverified@2026!` | Error message: "Your email address has not been verified. Please check your inbox or request a new verification email." Login is denied. |
| 3 | Click the "Resend Verification Email" link if available. | -- | A new verification email is sent to `unverified@testcorp.com`. Confirmation message displayed. |

---

## 2. User Story: US-REQ01-002 -- Vendor Login

### TC-US002-001: Successful login with valid credentials

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-001 |
| **Linked Scenario** | TS-US002-01 |
| **Title** | Vendor logs in successfully with correct email and password |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. A verified vendor account exists. 2. Account is not locked. 3. User is on the login page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the login page. | URL: `https://portal.example.com/login` | Login form with Email and Password fields is displayed. |
| 2 | Enter a valid registered email. | `active.vendor@testcorp.com` | Field accepts input. |
| 3 | Enter the correct password. | `Active@2026!` | Field accepts input; characters are masked. |
| 4 | Click the "Login" button. | -- | User is authenticated and redirected to the vendor dashboard. A session is created with a 30-minute timeout. |

---

### TC-US002-002: Login fails with incorrect password

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-002 |
| **Linked Scenario** | TS-US002-02 |
| **Title** | Login is denied when an incorrect password is entered |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. A verified vendor account exists for `active.vendor@testcorp.com`. 2. Account is not locked. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Navigate to the login page. | URL: `https://portal.example.com/login` | Login form is displayed. |
| 2 | Enter the registered email. | `active.vendor@testcorp.com` | Field accepts input. |
| 3 | Enter an incorrect password. | `WrongPass@999` | -- |
| 4 | Click the "Login" button. | -- | Error message: "Invalid email or password." The failed attempt count increments by 1. No information is leaked about which field is incorrect. |

---

### TC-US002-003: Account lockout after 5 consecutive failed login attempts

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-003 |
| **Linked Scenario** | TS-US002-03 |
| **Title** | Account is locked after 5 failed login attempts with 30-minute cooldown |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. A verified vendor account exists for `lockout.test@testcorp.com`. 2. Account has zero failed attempts. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Attempt login with wrong password (attempt 1). | Email: `lockout.test@testcorp.com`, Password: `Wrong1@aaa` | Error: "Invalid email or password." |
| 2 | Attempt login with wrong password (attempt 2). | Password: `Wrong2@bbb` | Error: "Invalid email or password." |
| 3 | Attempt login with wrong password (attempt 3). | Password: `Wrong3@ccc` | Error: "Invalid email or password." |
| 4 | Attempt login with wrong password (attempt 4). | Password: `Wrong4@ddd` | Error: "Invalid email or password. 1 attempt remaining before lockout." |
| 5 | Attempt login with wrong password (attempt 5). | Password: `Wrong5@eee` | Error: "Your account has been locked due to multiple failed login attempts. Please try again after 30 minutes or reset your password." |
| 6 | Immediately attempt login with the correct password. | Password: `Lockout@2026!` | Error: "Your account is locked. Please try again after 30 minutes or reset your password." Login is denied even with correct credentials. |
| 7 | Wait 30 minutes and attempt login with correct password. | Password: `Lockout@2026!` | Login is successful. Failed attempt counter is reset to 0. |

---

### TC-US002-004: Session timeout after 30 minutes of inactivity

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-004 |
| **Linked Scenario** | TS-US002-04 |
| **Title** | Session expires after 30 minutes of inactivity |
| **Priority** | P2 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor is logged in to the portal with email `session.test@testcorp.com`. 2. Session timeout is configured to 30 minutes. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Confirm the user is logged in and on the dashboard. | -- | Dashboard is displayed. Session is active. |
| 2 | Do not perform any action for 30 minutes. | Wait duration: 30 minutes | -- |
| 3 | After 30 minutes, click any navigation link or perform an action. | Click "Invoices" menu item | User is redirected to the login page. Message: "Your session has expired. Please log in again." |
| 4 | Verify that the previous session token is invalidated. | Attempt to use the old session token via API | Server returns HTTP 401 Unauthorized. |

---

### TC-US002-005: Single concurrent session enforcement

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-005 |
| **Linked Scenario** | TS-US002-05 |
| **Title** | Only one active session is allowed per vendor account |
| **Priority** | P2 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor account exists for `concurrent.test@testcorp.com`. 2. User is not currently logged in. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Log in on Browser A (e.g., Chrome). | Email: `concurrent.test@testcorp.com`, Password: `Concurrent@2026!` | Login successful. Dashboard displayed in Browser A. |
| 2 | Open Browser B (e.g., Firefox) and navigate to the login page. | URL: `https://portal.example.com/login` | Login form is displayed. |
| 3 | Log in with the same credentials on Browser B. | Email: `concurrent.test@testcorp.com`, Password: `Concurrent@2026!` | Login successful in Browser B. |
| 4 | Go back to Browser A and perform any action. | Click "Invoices" menu item | The session in Browser A is invalidated. User is redirected to the login page with message: "You have been logged out because your account was accessed from another location." |

---

### TC-US002-006: Login with SQL injection attempt in email field

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-006 |
| **Linked Scenario** | TS-US002-06 |
| **Title** | SQL injection payload in login fields is safely handled |
| **Priority** | P2 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. User is on the login page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter a SQL injection string in the email field. | `' OR 1=1 --` | -- |
| 2 | Enter any value in the password field. | `anything` | -- |
| 3 | Click the "Login" button. | -- | Error: "Invalid email or password." No SQL error is exposed. No unauthorized access is granted. Application logs the attempt. |
| 4 | Enter an XSS payload in the email field. | `<script>alert('XSS')</script>` | Input is sanitized. No script execution occurs. Login fails gracefully with a validation error. |

---

### TC-US002-007: Login with case-insensitive email

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US002-007 |
| **Linked Scenario** | TS-US002-07 |
| **Title** | Email field is case-insensitive during login |
| **Priority** | P3 |
| **Severity** | Medium |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor account exists, registered with email `Active.Vendor@TestCorp.com`. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter the email in all lowercase. | `active.vendor@testcorp.com` | -- |
| 2 | Enter the correct password. | `Active@2026!` | -- |
| 3 | Click "Login". | -- | Login is successful. Email matching is case-insensitive. |
| 4 | Log out, then enter the email in all uppercase. | `ACTIVE.VENDOR@TESTCORP.COM` | -- |
| 5 | Enter the correct password and click "Login". | `Active@2026!` | Login is successful. |

---

## 3. User Story: US-REQ01-003 -- Password Recovery

### TC-US003-001: Successful password reset via email link

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-001 |
| **Linked Scenario** | TS-US003-01 |
| **Title** | Vendor successfully resets password using a valid reset link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. A verified vendor account exists for `reset.test@testcorp.com`. 2. User is on the login page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Click the "Forgot Password?" link on the login page. | -- | Password recovery page is displayed with an email input field. |
| 2 | Enter the registered email address. | `reset.test@testcorp.com` | -- |
| 3 | Click the "Send Reset Link" button. | -- | Success message: "If an account exists for this email, a password reset link has been sent." An email with a reset link is sent. |
| 4 | Open the reset email and click the reset link. | Link: `https://portal.example.com/reset?token=rst789token` | A "Set New Password" form is displayed with New Password and Confirm Password fields. |
| 5 | Enter a new valid password. | New Password: `NewReset@2026!` | -- |
| 6 | Confirm the new password. | Confirm: `NewReset@2026!` | -- |
| 7 | Click "Reset Password". | -- | Success message: "Your password has been reset successfully. Please log in with your new password." |
| 8 | Log in with the new password. | Email: `reset.test@testcorp.com`, Password: `NewReset@2026!` | Login is successful. |

---

### TC-US003-002: Password reset link expires after 1 hour

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-002 |
| **Linked Scenario** | TS-US003-02 |
| **Title** | Expired password reset link is rejected |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. A password reset email was sent to `expired.reset@testcorp.com` more than 1 hour ago. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Open the reset email that was received over 1 hour ago. | Email for `expired.reset@testcorp.com` | Email contains the reset link. |
| 2 | Click the reset link after 1 hour has passed. | Link: `https://portal.example.com/reset?token=expiredtoken456` | Error page or message: "This password reset link has expired. Please request a new one." A link to request a fresh reset is provided. |
| 3 | Attempt to submit a new password using the expired token directly via URL. | POST to reset endpoint with expired token | Server returns an error. Password is NOT changed. |

---

### TC-US003-003: Password reset request for unregistered email

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-003 |
| **Linked Scenario** | TS-US003-03 |
| **Title** | Reset request for non-existent email does not reveal account information |
| **Priority** | P2 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. No account exists for the email `nonexistent@testcorp.com`. 2. User is on the "Forgot Password" page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter an unregistered email. | `nonexistent@testcorp.com` | -- |
| 2 | Click "Send Reset Link". | -- | The same success message is displayed: "If an account exists for this email, a password reset link has been sent." No indication is given that the account does not exist (to prevent user enumeration). |
| 3 | Check the inbox for the unregistered email. | Inbox of `nonexistent@testcorp.com` | No password reset email is received. |

---

### TC-US003-004: New password must meet complexity requirements

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-004 |
| **Linked Scenario** | TS-US003-04 |
| **Title** | Reset password fails when new password does not meet complexity rules |
| **Priority** | P1 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor has a valid (non-expired) password reset link. 2. User is on the "Set New Password" page. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Enter a password shorter than 8 characters. | `Ab1@` | Error: "Password must be at least 8 characters long." |
| 2 | Clear and enter a password with no uppercase letter. | `newreset@2026` | Error: "Password must contain at least one uppercase letter." |
| 3 | Clear and enter a password with no number. | `NewReset@Test` | Error: "Password must contain at least one number." |
| 4 | Clear and enter a password with no special character. | `NewReset2026` | Error: "Password must contain at least one special character." |
| 5 | Click "Reset Password". | -- | Password is NOT reset. Validation errors persist. |

---

### TC-US003-005: Password reset link is single-use only

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-005 |
| **Linked Scenario** | TS-US003-05 |
| **Title** | Reusing a consumed password reset link is rejected |
| **Priority** | P1 |
| **Severity** | Critical |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor has already used the reset link to change the password for `reuse.test@testcorp.com`. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | Copy the previously used reset link. | Link: `https://portal.example.com/reset?token=usedtoken789` | -- |
| 2 | Paste the link in a browser and navigate to it. | -- | Error message: "This password reset link has already been used or is invalid. Please request a new one." |
| 3 | Attempt to submit a new password using the used token. | New Password: `Hack@Attempt1` | Server rejects the request. Password is NOT changed. |

---

### TC-US003-006: Password reset unlocks a locked account

| Field | Detail |
|---|---|
| **Test Case ID** | TC-US003-006 |
| **Linked Scenario** | TS-US003-06 |
| **Title** | Locked account is unlocked after successful password reset |
| **Priority** | P2 |
| **Severity** | High |
| **Status** | Not Executed |
| **Preconditions** | 1. Vendor account `locked.vendor@testcorp.com` is locked due to 5 failed login attempts. 2. The 30-minute cooldown has NOT yet elapsed. |

| Step # | Action | Test Data | Expected Result |
|---|---|---|---|
| 1 | On the login page, click "Forgot Password?". | -- | Password recovery page is displayed. |
| 2 | Enter the locked account email. | `locked.vendor@testcorp.com` | -- |
| 3 | Click "Send Reset Link". | -- | Success message displayed. Reset email is sent. |
| 4 | Open the reset email and click the link. | Reset link from email | "Set New Password" form is displayed. |
| 5 | Enter and confirm a new password. | New Password: `Unlocked@2026!`, Confirm: `Unlocked@2026!` | -- |
| 6 | Click "Reset Password". | -- | Success message: "Your password has been reset successfully." |
| 7 | Log in with the new password. | Email: `locked.vendor@testcorp.com`, Password: `Unlocked@2026!` | Login is successful. The account is no longer locked. Failed attempt counter is reset to 0. |

---

## Traceability Matrix

| Test Case ID | User Story | Scenario | Test Type | Priority | Severity |
|---|---|---|---|---|---|
| TC-US001-001 | US-REQ01-001 | TS-US001-01 | Positive | P1 | Critical |
| TC-US001-002 | US-REQ01-001 | TS-US001-02 | Negative | P1 | High |
| TC-US001-003 | US-REQ01-001 | TS-US001-03 | Negative | P2 | Medium |
| TC-US001-004 | US-REQ01-001 | TS-US001-04 | Boundary | P1 | High |
| TC-US001-005 | US-REQ01-001 | TS-US001-05 | Negative | P1 | High |
| TC-US001-006 | US-REQ01-001 | TS-US001-06 | Positive | P1 | Critical |
| TC-US001-007 | US-REQ01-001 | TS-US001-07 | Negative | P1 | High |
| TC-US002-001 | US-REQ01-002 | TS-US002-01 | Positive | P1 | Critical |
| TC-US002-002 | US-REQ01-002 | TS-US002-02 | Negative | P1 | High |
| TC-US002-003 | US-REQ01-002 | TS-US002-03 | Boundary / Security | P1 | Critical |
| TC-US002-004 | US-REQ01-002 | TS-US002-04 | Boundary | P2 | High |
| TC-US002-005 | US-REQ01-002 | TS-US002-05 | Security | P2 | High |
| TC-US002-006 | US-REQ01-002 | TS-US002-06 | Security | P2 | Critical |
| TC-US002-007 | US-REQ01-002 | TS-US002-07 | Boundary | P3 | Medium |
| TC-US003-001 | US-REQ01-003 | TS-US003-01 | Positive | P1 | Critical |
| TC-US003-002 | US-REQ01-003 | TS-US003-02 | Boundary | P1 | High |
| TC-US003-003 | US-REQ01-003 | TS-US003-03 | Security | P2 | High |
| TC-US003-004 | US-REQ01-003 | TS-US003-04 | Boundary | P1 | High |
| TC-US003-005 | US-REQ01-003 | TS-US003-05 | Security | P1 | Critical |
| TC-US003-006 | US-REQ01-003 | TS-US003-06 | Positive | P2 | High |

---

## Test Data Summary

| Email | Purpose | Password |
|---|---|---|
| `vendor.reg@testcorp.com` | New registration (happy path) | `Vendor@2026!` |
| `existing.vendor@testcorp.com` | Duplicate registration test | `NewPass@123` |
| `delta@testcorp.com` | Password complexity test | Various invalid passwords |
| `verify.test@testcorp.com` | Email verification test | `Verify@2026!` |
| `unverified@testcorp.com` | Unverified account login test | `Unverified@2026!` |
| `active.vendor@testcorp.com` | Successful login test | `Active@2026!` |
| `lockout.test@testcorp.com` | Account lockout test | `Lockout@2026!` |
| `session.test@testcorp.com` | Session timeout test | `Session@2026!` |
| `concurrent.test@testcorp.com` | Concurrent session test | `Concurrent@2026!` |
| `reset.test@testcorp.com` | Password reset (happy path) | `NewReset@2026!` |
| `expired.reset@testcorp.com` | Expired reset link test | -- |
| `nonexistent@testcorp.com` | Non-existent email reset test | -- |
| `reuse.test@testcorp.com` | Reused reset link test | -- |
| `locked.vendor@testcorp.com` | Locked account reset test | `Unlocked@2026!` |
