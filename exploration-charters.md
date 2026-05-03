# Exploratory Testing Charters — SCRUM-101
## SauceDemo Checkout Flow

**Date:** 2026-05-02  
**Testers:** QA Team  
**Duration:** 2 hours (4 × 30-min sessions)  
**Application:** https://www.saucedemo.com  

---

## Charter 1: Login & Authentication Edge Cases
**Duration:** 30 minutes  
**Focus:** User authentication flows and error handling  

### Mission
Explore login scenarios beyond the happy path. Look for:
- All user role behaviors (standard, problem, performance, locked_out)
- Error message clarity and consistency
- Session handling (timeout, multiple tabs, back button)
- Credentials validation (empty fields, special chars, case sensitivity)

### Charter Questions
1. What happens if password field is left empty?
2. Do error messages persist across page reloads?
3. Can user return to login after logout?
4. Are there SQL injection or XSS opportunities in login fields?
5. What's the max credential length accepted?

### Test Data
- standard_user / secret_sauce
- locked_out_user / secret_sauce
- problem_user / secret_sauce
- performance_glitch_user / secret_sauce

---

## Charter 2: Shopping Cart Interaction Patterns
**Duration:** 30 minutes  
**Focus:** Cart state management and item operations  

### Mission
Push the cart UI to its limits:
- Add/remove items in different orders
- Test cart persistence (tab close, page refresh, new tab)
- Verify quantity and pricing recalculation
- Check for race conditions (rapid add/remove)
- Explore product sorting and filtering

### Charter Questions
1. What's the max items allowed in cart?
2. Does price update correctly when item removed mid-flow?
3. Can user add same item multiple times?
4. Does cart survive closing browser completely?
5. What happens if an item becomes unavailable mid-session?

### Test Data
- All 6 products
- Various quantities
- Product combinations

---

## Charter 3: Checkout Form Validation & Edge Cases
**Duration:** 30 minutes  
**Focus:** Form input validation and error recovery  

### Mission
Test checkout form robustness:
- Invalid input formats (special chars, numbers in name fields)
- Boundary testing (long strings, empty, spaces only)
- Cross-browser form behaviors
- Accessibility (keyboard-only navigation)
- Error message accuracy and guidance

### Charter Questions
1. What happens with numeric characters in name fields?
2. Does postal code validate against country rules?
3. Can user navigate form using Tab key only?
4. Are error messages linked to correct fields?
5. Can user correct one field without re-filling all?

### Test Data
- John Doe, 12345 (valid)
- 123 Number Street, !@#$% (invalid)
- VERYVERYLONGFIRSTNAME, "" (boundary)
- Keyboard-only navigation
- Screen reader testing (ARIA labels)

---

## Charter 4: Order Processing & Confirmation Flow
**Duration:** 30 minutes  
**Focus:** Payment processing and confirmation page  

### Mission
Verify end-to-end order completion:
- Order confirmation page content accuracy
- Order number generation and uniqueness
- Receipt details (items, prices, taxes)
- What-to-do-next instructions
- Return to shopping flow

### Charter Questions
1. Is order number unique per transaction?
2. Does confirmation persist if page is refreshed?
3. Are all items listed on confirmation?
4. Is tax calculation always accurate?
5. What happens if user returns to checkout URL after completing order?

### Test Data
- Single item order ($7.99 + tax)
- Multiple item order ($79.95 + tax)
- Large quantity order (8+ items)

---

## Expected Findings Summary

| Charter | Issue Type | Severity | Example |
|---------|-----------|----------|---------|
| Login | UI | Medium | Placeholder text invisible on dark background |
| Login | Behavior | Low | CAPS LOCK indicator missing |
| Cart | Behavior | Medium | Cart doesn't clear on logout |
| Cart | Performance | High | Adding 5+ items causes lag |
| Checkout | Validation | Medium | No email format validation |
| Checkout | Accessibility | High | Form labels not linked to inputs |
| Confirmation | Data | Critical | Tax calculation off by $0.01 |
| Confirmation | UI | Low | Typo in "Thank you for your order" |

---

## Findings Recorded

Session 1-4 findings will be added as actual testing progresses.

```json
{
  "findings": [],
  "critical_issues": 0,
  "major_issues": 0,
  "minor_issues": 0,
  "suggestions": 0
}
```
