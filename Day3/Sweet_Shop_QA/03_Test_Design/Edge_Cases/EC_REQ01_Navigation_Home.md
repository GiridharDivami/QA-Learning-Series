# Edge Cases — REQ-01: Navigation & Home Page

**Module:** Sweet Shop Web Application
**Requirement:** REQ-01 — Navigation & Home Page
**Document ID:** EC-REQ01
**Last Updated:** 2026-04-25

---

## 1. Home Page Edge Cases (US-REQ01-001)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US001-001 | US-REQ01-001 | Home page load with slow network | The page is loaded on a throttled 3G connection to verify all critical elements still appear. | 1. Browser DevTools network throttling set to "Slow 3G". | 1. Navigate to home page with slow network. 2. Wait for page load. 3. Check for banner, products, CTA. | All critical elements (banner, 4 products, Browse button) render eventually. No JavaScript errors in console. | Medium | Major |
| EC-US001-002 | US-REQ01-001 | Rapid Add to Basket clicking on home page | The customer clicks "Add to Basket" on the same product 10 times rapidly within 2 seconds. | 1. Home page loaded. 2. Basket is empty. | 1. Click "Add to Basket" on "Chocolate Cups" 10 times rapidly. 2. Check badge count. | Badge should show "10". No missed clicks. No duplicates or race conditions. | High | Major |
| EC-US001-003 | US-REQ01-001 | Direct URL access to home page with trailing slash | Customer navigates to `https://sweetshop.netlify.app/` vs `https://sweetshop.netlify.app` (with and without trailing slash). | 1. Browser is open. | 1. Navigate to URL without trailing slash. 2. Verify page loads. 3. Navigate to URL with trailing slash. 4. Verify same page loads. | Both URLs load the identical home page with the same content. | Low | Minor |

---

## 2. Navigation Edge Cases (US-REQ01-002)

| ID | Linked Story | Title | Description | Preconditions | Steps | Expected Behavior | Priority | Severity |
|----|-------------|-------|-------------|---------------|-------|-------------------|----------|----------|
| EC-US002-001 | US-REQ01-002 | Navigation after adding items to basket | Verify basket badge count persists correctly when navigating between pages. | 1. Items added to basket (badge shows "2"). | 1. Add 2 items from Sweets page. 2. Navigate to About page. 3. Check badge. 4. Navigate to Login. 5. Check badge. 6. Navigate to Home. 7. Check badge. | Badge consistently shows "2" across all page navigations. Count never resets during navigation. | High | Critical |
| EC-US002-002 | US-REQ01-002 | Browser back button navigation | Customer uses the browser back button to return to the previous page. | 1. User is on /sweets after navigating from /. | 1. Navigate to home page. 2. Click "Sweets" nav link. 3. Press browser back button. | Browser returns to home page. Navigation state is consistent. Basket badge is preserved. | Medium | Major |
| EC-US002-003 | US-REQ01-002 | Direct URL access to non-existent page | Customer types a URL that doesn't exist (e.g., /nonexistent). | 1. Browser is open. | 1. Navigate to `https://sweetshop.netlify.app/nonexistent`. | Application shows a 404 page or redirects to home. Navigation bar remains functional. | Medium | Major |
| EC-US002-004 | US-REQ01-002 | Rapid navigation clicks | Customer clicks multiple nav links in quick succession (Sweets, About, Login within 500ms). | 1. User is on home page. | 1. Click "Sweets" link. 2. Immediately click "About" link. 3. Immediately click "Login" link. | Browser settles on the last clicked page (/login). No broken state or JavaScript errors. | Low | Minor |

---

## Summary

| Category | Edge Case IDs | Count |
|----------|--------------|-------|
| Performance / Network | EC-US001-001 | 1 |
| Race Conditions | EC-US001-002, EC-US002-004 | 2 |
| URL Handling | EC-US001-003, EC-US002-003 | 2 |
| State Persistence | EC-US002-001, EC-US002-002 | 2 |
| **Total** | | **7** |
