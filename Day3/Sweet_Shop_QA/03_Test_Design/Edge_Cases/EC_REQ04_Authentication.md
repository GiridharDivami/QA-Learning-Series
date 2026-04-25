# Edge Cases — REQ-04: User Authentication

**Module:** Sweet Shop Web Application
**Requirement:** REQ-04 — User Authentication
**Document ID:** EC-REQ04
**Last Updated:** 2026-04-25

---

## 1. Login Edge Cases (US-REQ04-001, US-REQ04-002)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US008-001 | US-REQ04-001 | XSS attempt in email field | An attacker enters a script tag payload in the email field. | 1. Login page loaded. | 1. Enter email: `<script>alert('XSS')</script>`. 2. Enter password: `Test1234!`. 3. Click "Login". | The input is treated as plain text. No JavaScript executes. The form validates the input as an invalid email format. | High | Critical |
| EC-US008-002 | US-REQ04-001 | SQL injection in email field | An attacker enters an SQL injection payload in the email field. | 1. Login page loaded. | 1. Enter email: `' OR 1=1; --`. 2. Enter password: `anything`. 3. Click "Login". | Form validation rejects the input as an invalid email format. No backend query is affected (client-side only app). | High | Critical |
| EC-US008-003 | US-REQ04-002 | Maximum length email input | Customer enters an email address at the RFC 5321 maximum length (254 characters). | 1. Login page loaded. | 1. Enter email: `a` repeated 64 times + `@` + `b` repeated 185 times + `.com` (254 chars total). 2. Enter password: `Test1234!`. 3. Click "Login". | The email field accepts the full input without truncation. Form validates based on email format rules. | Low | Minor |
| EC-US008-004 | US-REQ04-002 | Login button clicked with spaces-only input | Customer enters only whitespace in both fields. | 1. Login page loaded. | 1. Enter email: `   ` (3 spaces). 2. Enter password: `   ` (3 spaces). 3. Click "Login". | Form validation treats whitespace-only input as invalid. Validation messages appear. | Medium | Major |
| EC-US008-005 | US-REQ04-001 | Tab key navigation through login form | Customer uses keyboard-only navigation through the form. | 1. Login page loaded. | 1. Press Tab to focus email field. 2. Type email. 3. Press Tab to move to password field. 4. Type password. 5. Press Tab to focus Login button. 6. Press Enter. | All fields are focusable via Tab. The form submits when Enter is pressed on the Login button. Keyboard navigation is fully functional. | Medium | Major |
| EC-US008-006 | US-REQ04-002 | Double-click Login button | Customer double-clicks the Login button with valid data. | 1. Login page loaded. 2. Valid email and password entered. | 1. Fill in valid email and password. 2. Double-click the "Login" button rapidly. | Form submits only once. No duplicate submissions or JavaScript errors. | Medium | Major |

---

## Summary

| Category | Edge Case IDs | Count |
|----------|--------------|-------|
| Security Attacks | EC-US008-001, EC-US008-002 | 2 |
| Boundary Values | EC-US008-003 | 1 |
| Data Edge Cases | EC-US008-004 | 1 |
| Accessibility | EC-US008-005 | 1 |
| Race Conditions | EC-US008-006 | 1 |
| **Total** | | **6** |
