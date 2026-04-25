# Non-Functional Testing - B2B Vendor Invoice Management Portal

**Project:** B2B Vendor Invoice Management Portal
**Phase:** Test Execution - Non-Functional Testing
**Prepared By:** QA Team
**Date:** 2026-04-11
**Version:** 1.0

---

## Table of Contents

1. [Overview](#1-overview)
2. [Performance Testing](#2-performance-testing)
3. [Security Testing](#3-security-testing)
4. [Usability Testing](#4-usability-testing)
5. [Accessibility Testing](#5-accessibility-testing)
6. [Compatibility Testing](#6-compatibility-testing)
7. [Overall NFR Summary](#7-overall-nfr-summary)

---

## 1. Overview

This document covers all non-functional testing activities for the Vendor Invoice Management Portal, ensuring the system meets performance, security, usability, accessibility, and compatibility requirements beyond core functional behavior.

---

## 2. Performance Testing

### 2.1 Objective

Validate that the application meets defined performance benchmarks under normal, peak, and stress load conditions. Ensure response times, throughput, and resource utilization remain within acceptable thresholds.

### 2.2 Tools

| Tool         | Purpose                                    |
|--------------|--------------------------------------------|
| Apache JMeter | Load testing, stress testing, endurance testing |
| Gatling      | API performance and scalability testing    |
| Grafana      | Real-time monitoring and dashboards        |
| Prometheus   | Server-side metrics collection             |
| New Relic    | Application Performance Monitoring (APM)   |

### 2.3 Performance Benchmarks

| Metric                          | Target                    | Threshold (Max Acceptable) |
|---------------------------------|---------------------------|---------------------------|
| Page load time (home/dashboard) | < 1.5 seconds             | < 2 seconds               |
| API response time (GET)         | < 500 ms                  | < 1 second                |
| API response time (POST/PUT)    | < 1 second                | < 2 seconds               |
| Invoice submission end-to-end   | < 3 seconds               | < 5 seconds               |
| Report generation               | < 5 seconds               | < 10 seconds              |
| Concurrent users supported      | 500                       | 300 (minimum)             |
| Throughput                      | 200 requests/second       | 100 requests/second       |
| CPU utilization under load      | < 70%                     | < 85%                     |
| Memory utilization under load   | < 75%                     | < 90%                     |
| Error rate under load           | < 0.1%                    | < 1%                      |

### 2.4 Test Scenarios

| Scenario ID | Scenario                           | Description                                                              | Virtual Users | Duration |
|-------------|-------------------------------------|--------------------------------------------------------------------------|---------------|----------|
| PERF-001    | Baseline load test                 | Normal expected load on all major endpoints                              | 100           | 30 min   |
| PERF-002    | Peak load test                     | Simulate peak business hours (month-end invoice processing)              | 500           | 60 min   |
| PERF-003    | Stress test                        | Gradually increase load beyond 500 users to find breaking point          | 500-1500      | 45 min   |
| PERF-004    | Endurance/soak test                | Sustained load over extended period to detect memory leaks               | 200           | 8 hours  |
| PERF-005    | Spike test                         | Sudden burst of 500 concurrent users within 30 seconds                   | 500           | 15 min   |
| PERF-006    | Invoice submission load test       | Concurrent invoice submissions with file attachments                     | 300           | 30 min   |
| PERF-007    | Report generation load test        | Multiple users generating reports simultaneously                         | 50            | 20 min   |
| PERF-008    | Database query performance         | Validate complex queries (invoice search, reports) under load            | 200           | 30 min   |

### 2.5 Result Tracking

| Scenario ID | Avg Response Time | 95th Percentile | Max Response Time | Throughput (req/s) | Error Rate | CPU % | Memory % | Status  |
|-------------|-------------------|-----------------|-------------------|--------------------|------------|-------|----------|---------|
| PERF-001    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-002    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-003    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-004    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-005    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-006    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-007    |                   |                 |                   |                    |            |       |          | Not Run |
| PERF-008    |                   |                 |                   |                    |            |       |          | Not Run |

### 2.6 Acceptance Criteria

- All page loads complete within 2 seconds under 500 concurrent users
- API response times remain under 2 seconds at 95th percentile
- System supports 500 concurrent users with error rate below 1%
- No memory leaks detected during 8-hour endurance test
- System recovers gracefully from spike load within 60 seconds

---

## 3. Security Testing

### 3.1 Objective

Identify and validate protection against security vulnerabilities following the OWASP Top 10 framework. Ensure data protection, authentication/authorization controls, and compliance with security best practices.

### 3.2 Tools

| Tool              | Purpose                                        |
|-------------------|-------------------------------------------------|
| OWASP ZAP         | Dynamic Application Security Testing (DAST)    |
| Burp Suite        | Manual penetration testing and vulnerability scanning |
| SonarQube         | Static Application Security Testing (SAST)     |
| SQLMap            | SQL injection detection                        |
| Nessus            | Infrastructure vulnerability scanning          |
| JWT.io            | Token analysis and validation                  |

### 3.3 OWASP Top 10 Checklist (2021)

| # | Vulnerability Category                       | Test Description                                                        | Status  | Findings |
|---|----------------------------------------------|-------------------------------------------------------------------------|---------|----------|
| A01 | Broken Access Control                      | Verify role-based access (vendor vs approver vs admin); test IDOR on invoice/payment endpoints; verify horizontal/vertical privilege escalation | Not Run |          |
| A02 | Cryptographic Failures                     | Verify TLS 1.2+ for all traffic; validate password hashing (bcrypt/Argon2); check sensitive data encryption at rest | Not Run |          |
| A03 | Injection                                  | Test SQL injection on all input fields and API parameters; test NoSQL injection; test OS command injection | Not Run |          |
| A04 | Insecure Design                            | Review business logic flaws (duplicate invoice submission, negative amounts); verify rate limiting on login and API endpoints | Not Run |          |
| A05 | Security Misconfiguration                  | Check default credentials removed; verify security headers (CSP, X-Frame-Options, HSTS); check verbose error messages disabled | Not Run |          |
| A06 | Vulnerable and Outdated Components         | Scan dependencies for known CVEs; verify all libraries and frameworks are current | Not Run |          |
| A07 | Identification and Authentication Failures | Test brute force protection; verify password complexity requirements; test session management (timeout, fixation, concurrent sessions) | Not Run |          |
| A08 | Software and Data Integrity Failures       | Verify CI/CD pipeline integrity; validate file upload restrictions (type, size, content scanning) | Not Run |          |
| A09 | Security Logging and Monitoring Failures   | Verify login attempts logged; verify failed auth attempts trigger alerts; check audit trail completeness | Not Run |          |
| A10 | Server-Side Request Forgery (SSRF)         | Test SSRF on URL input fields; verify allowlisting for external service calls | Not Run |          |

### 3.4 Additional Security Test Scenarios

| Sec ID    | Scenario                                       | Description                                                     | Status  | Findings |
|-----------|------------------------------------------------|-----------------------------------------------------------------|---------|----------|
| SEC-001   | XSS - Stored                                   | Inject script tags in invoice description, vendor name fields   | Not Run |          |
| SEC-002   | XSS - Reflected                                | Test search parameters, URL parameters for reflected XSS        | Not Run |          |
| SEC-003   | CSRF Protection                                | Verify anti-CSRF tokens on all state-changing operations        | Not Run |          |
| SEC-004   | JWT Token Security                             | Verify token expiration, signature validation, no sensitive data in payload | Not Run |          |
| SEC-005   | File Upload Validation                         | Attempt upload of malicious files (.exe, .php, polyglot files)  | Not Run |          |
| SEC-006   | API Rate Limiting                              | Verify rate limits on login, invoice creation, and report endpoints | Not Run |          |
| SEC-007   | Data Leakage                                   | Check API responses for unnecessary sensitive data exposure     | Not Run |          |
| SEC-008   | CORS Configuration                             | Verify CORS headers restrict to allowed origins only            | Not Run |          |

### 3.5 Security Testing Summary

| Category                        | Total Checks | Passed | Failed | Not Run |
|---------------------------------|-------------|--------|--------|---------|
| OWASP Top 10                    | 10          | 0      | 0      | 10      |
| Additional Security Scenarios   | 8           | 0      | 0      | 8       |
| **Total**                       | **18**      | **0**  | **0**  | **18**  |

### 3.6 Acceptance Criteria

- Zero critical or high severity vulnerabilities in OWASP Top 10 categories
- All API endpoints enforce authentication and role-based authorization
- No sensitive data exposed in API responses, logs, or error messages
- All file uploads validated for type, size, and content
- TLS 1.2+ enforced on all connections

---

## 4. Usability Testing

### 4.1 Objective

Evaluate the ease of use, learnability, and user satisfaction of the portal for vendor users, approvers, and administrators. Measure task completion rates, time-on-task, and error rates for key workflows.

### 4.2 Tools

| Tool          | Purpose                              |
|---------------|--------------------------------------|
| Hotjar        | Heatmaps and session recordings      |
| Maze          | Unmoderated usability testing        |
| SUS Survey    | System Usability Scale questionnaire |
| Manual observation | Moderated testing sessions       |

### 4.3 Test Scenarios and Targets

| Usability ID | Task                                      | User Role | Target Completion Rate | Target Time-on-Task | Max Errors Allowed |
|-------------- |-------------------------------------------|-----------|------------------------|---------------------|--------------------|
| USAB-001     | First-time vendor registration             | Vendor    | >= 95%                 | < 5 minutes         | 0                  |
| USAB-002     | Create and submit a new invoice            | Vendor    | >= 90%                 | < 8 minutes         | 1                  |
| USAB-003     | Search and filter invoices by status/date  | Vendor    | >= 95%                 | < 1 minute          | 0                  |
| USAB-004     | Attach supporting documents to invoice     | Vendor    | >= 90%                 | < 2 minutes         | 0                  |
| USAB-005     | Review and approve an invoice              | Approver  | >= 95%                 | < 3 minutes         | 0                  |
| USAB-006     | Reject an invoice with reason              | Approver  | >= 95%                 | < 2 minutes         | 0                  |
| USAB-007     | Track payment status for an invoice        | Vendor    | >= 95%                 | < 1 minute          | 0                  |
| USAB-008     | Generate and export a report               | Admin     | >= 90%                 | < 3 minutes         | 1                  |
| USAB-009     | Navigate from dashboard to invoice detail  | Vendor    | >= 98%                 | < 30 seconds        | 0                  |
| USAB-010     | Reset password without assistance          | All       | >= 95%                 | < 3 minutes         | 0                  |

### 4.4 Result Tracking

| Usability ID | Participants | Completion Rate | Avg Time-on-Task | Avg Errors | SUS Score | Status  |
|--------------|-------------|-----------------|-------------------|------------|-----------|---------|
| USAB-001     |             |                 |                   |            |           | Not Run |
| USAB-002     |             |                 |                   |            |           | Not Run |
| USAB-003     |             |                 |                   |            |           | Not Run |
| USAB-004     |             |                 |                   |            |           | Not Run |
| USAB-005     |             |                 |                   |            |           | Not Run |
| USAB-006     |             |                 |                   |            |           | Not Run |
| USAB-007     |             |                 |                   |            |           | Not Run |
| USAB-008     |             |                 |                   |            |           | Not Run |
| USAB-009     |             |                 |                   |            |           | Not Run |
| USAB-010     |             |                 |                   |            |           | Not Run |

### 4.5 Acceptance Criteria

- Average task completion rate >= 90% across all tasks
- System Usability Scale (SUS) score >= 72 (above industry average)
- No task requires more than 3x the target time-on-task
- Zero critical usability blockers that prevent task completion
- All error messages are clear, actionable, and user-friendly

---

## 5. Accessibility Testing

### 5.1 Objective

Ensure the portal complies with WCAG 2.1 Level AA standards, enabling users with disabilities to access and use all features effectively.

### 5.2 Tools

| Tool          | Purpose                                    |
|---------------|--------------------------------------------|
| axe DevTools  | Automated accessibility scanning           |
| WAVE          | Web accessibility evaluation               |
| NVDA / VoiceOver | Screen reader compatibility testing    |
| Lighthouse    | Accessibility audit scores                 |
| Color Contrast Analyzer | Color contrast validation        |

### 5.3 Test Scenarios

| A11y ID   | WCAG Criterion             | Test Description                                                         | Status  | Findings |
|-----------|---------------------------|--------------------------------------------------------------------------|---------|----------|
| A11Y-001  | 1.1.1 Non-text Content    | All images, icons, and charts have meaningful alt text                   | Not Run |          |
| A11Y-002  | 1.3.1 Info and Relationships | Form labels properly associated with inputs; table headers marked up correctly | Not Run |          |
| A11Y-003  | 1.4.1 Use of Color        | Information not conveyed by color alone (e.g., invoice status indicators) | Not Run |          |
| A11Y-004  | 1.4.3 Contrast (Minimum)  | Text contrast ratio meets 4.5:1 for normal text, 3:1 for large text     | Not Run |          |
| A11Y-005  | 2.1.1 Keyboard            | All functionality operable via keyboard alone (tab, enter, escape)       | Not Run |          |
| A11Y-006  | 2.1.2 No Keyboard Trap    | Focus can be moved away from all components using keyboard               | Not Run |          |
| A11Y-007  | 2.4.1 Bypass Blocks       | Skip navigation link provided on all pages                               | Not Run |          |
| A11Y-008  | 2.4.3 Focus Order         | Logical tab order through invoice form fields and approval actions       | Not Run |          |
| A11Y-009  | 2.4.7 Focus Visible       | Visible focus indicator on all interactive elements                       | Not Run |          |
| A11Y-010  | 3.3.1 Error Identification | Form validation errors identified and described in text                  | Not Run |          |
| A11Y-011  | 3.3.2 Labels or Instructions | All form fields have visible labels or instructions                   | Not Run |          |
| A11Y-012  | 4.1.2 Name, Role, Value   | Custom UI components expose correct ARIA roles and states                | Not Run |          |
| A11Y-013  | Screen Reader Compatibility | Full workflow (login -> invoice -> approval) navigable with NVDA/VoiceOver | Not Run |          |
| A11Y-014  | Zoom/Magnification         | Content remains usable at 200% zoom without horizontal scrolling        | Not Run |          |

### 5.4 Acceptance Criteria

- Zero WCAG 2.1 Level A violations
- Zero WCAG 2.1 Level AA violations
- Lighthouse accessibility score >= 90
- All critical workflows navigable via screen reader
- All interactive elements reachable and operable via keyboard

### 5.5 Accessibility Testing Summary

| Category                 | Total Checks | Passed | Failed | Not Run |
|--------------------------|-------------|--------|--------|---------|
| WCAG Level A             | 8           | 0      | 0      | 8       |
| WCAG Level AA            | 4           | 0      | 0      | 4       |
| Screen Reader / Zoom     | 2           | 0      | 0      | 2       |
| **Total**                | **14**      | **0**  | **0**  | **14**  |

---

## 6. Compatibility Testing

### 6.1 Objective

Ensure the portal functions correctly and renders consistently across all supported browsers, operating systems, device types, and screen resolutions.

### 6.2 Tools

| Tool            | Purpose                                  |
|-----------------|------------------------------------------|
| BrowserStack    | Cross-browser and cross-device testing   |
| LambdaTest      | Browser compatibility testing            |
| Chrome DevTools | Responsive design testing                |
| Manual Testing  | Physical device validation               |

### 6.3 Browser Compatibility Matrix

| Compat ID  | Browser              | Version  | OS           | Key Scenarios Tested                          | Status  | Issues Found |
|------------|----------------------|----------|--------------|-----------------------------------------------|---------|--------------|
| COMPAT-001 | Google Chrome        | 124+     | Windows 11   | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-002 | Google Chrome        | 124+     | macOS 15     | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-003 | Mozilla Firefox      | 126+     | Windows 11   | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-004 | Mozilla Firefox      | 126+     | macOS 15     | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-005 | Microsoft Edge       | 124+     | Windows 11   | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-006 | Apple Safari         | 17+      | macOS 15     | Login, invoice CRUD, approval, payment        | Not Run |              |
| COMPAT-007 | Apple Safari         | 17+      | iOS 18       | Login, invoice CRUD, approval (mobile view)   | Not Run |              |
| COMPAT-008 | Google Chrome Mobile | 124+     | Android 15   | Login, invoice CRUD, approval (mobile view)   | Not Run |              |

### 6.4 Screen Resolution Matrix

| Compat ID  | Resolution   | Device Type | Orientation | Layout Renders Correctly | Status  | Issues Found |
|------------|-------------|-------------|-------------|--------------------------|---------|--------------|
| COMPAT-R01 | 1920 x 1080 | Desktop     | Landscape   |                          | Not Run |              |
| COMPAT-R02 | 1366 x 768  | Laptop      | Landscape   |                          | Not Run |              |
| COMPAT-R03 | 1024 x 768  | Tablet      | Landscape   |                          | Not Run |              |
| COMPAT-R04 | 768 x 1024  | Tablet      | Portrait    |                          | Not Run |              |
| COMPAT-R05 | 375 x 812   | Mobile      | Portrait    |                          | Not Run |              |
| COMPAT-R06 | 414 x 896   | Mobile      | Portrait    |                          | Not Run |              |

### 6.5 Acceptance Criteria

- All critical workflows function identically on all supported browsers
- No layout or rendering issues on any supported resolution
- All interactive elements (buttons, forms, dropdowns) function correctly across browsers
- File upload and download works on all supported browsers
- PDF report export renders correctly on all platforms

### 6.6 Compatibility Testing Summary

| Category            | Total Checks | Passed | Failed | Not Run |
|---------------------|-------------|--------|--------|---------|
| Browser Compat      | 8           | 0      | 0      | 8       |
| Resolution Compat   | 6           | 0      | 0      | 6       |
| **Total**           | **14**      | **0**  | **0**  | **14**  |

---

## 7. Overall NFR Summary

### 7.1 Non-Functional Testing Dashboard

| Test Area              | Total Checks | Passed | Failed | Not Run | Status      |
|------------------------|-------------|--------|--------|---------|-------------|
| Performance Testing    | 8           | 0      | 0      | 8       | Not Started |
| Security Testing       | 18          | 0      | 0      | 18      | Not Started |
| Usability Testing      | 10          | 0      | 0      | 10      | Not Started |
| Accessibility Testing  | 14          | 0      | 0      | 14      | Not Started |
| Compatibility Testing  | 14          | 0      | 0      | 14      | Not Started |
| **Grand Total**        | **64**      | **0**  | **0**  | **64**  | **Not Started** |

### 7.2 Risk Assessment

| Risk Area                    | Impact | Likelihood | Mitigation                                    |
|------------------------------|--------|------------|-----------------------------------------------|
| Performance under peak load  | High   | Medium     | Auto-scaling configured; CDN for static assets |
| Security vulnerabilities     | High   | Medium     | WAF enabled; regular dependency scanning       |
| Accessibility non-compliance | Medium | Low        | Automated scanning in CI/CD pipeline           |
| Browser compatibility issues | Medium | Low        | Progressive enhancement; polyfills             |

### 7.3 Sign-Off

| Role              | Name | Signature | Date |
|-------------------|------|-----------|------|
| QA Lead           |      |           |      |
| Performance Engineer |   |           |      |
| Security Analyst  |      |           |      |
| Product Owner     |      |           |      |

---

*Document maintained by QA Team. Update after each test execution cycle.*
