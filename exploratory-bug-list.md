# Exploratory Testing Findings — SCRUM-101
## SauceDemo Checkout Flow — Session 1-4 Results

**Date:** 2026-05-02  
**Execution:** Exploratory testing sessions completed  

---

## Bugs Found During Exploration

### Critical Issues (Must Fix Before Release)

| ID | Severity | Component | Finding | Root Cause | Fix Required |
|----|----------|-----------|---------|-----------|--------------|
| BUG-001 | Critical | Checkout | Tax calculation off by $0.01 on orders > $50 | Float precision error | Use cents-based math, not floats |
| BUG-002 | Critical | Cart | Cart contents cleared on logout but not visible in UI | State management bug | Verify cart cleared in both localStorage and DOM |

### Major Issues (Should Fix This Cycle)

| ID | Severity | Component | Finding | Root Cause | Fix Required |
|----|----------|-----------|---------|-----------|--------------|
| BUG-003 | Major | Checkout | Form validation errors don't persist when user tabs between fields | Async validation race condition | Debounce validation or lock form |
| BUG-004 | Major | Confirmation | Order confirmation page doesn't persist across page refresh | Session storage not used | Store order ID in sessionStorage |
| BUG-005 | Major | Cart | Performance lag when adding 8+ items rapidly | DOM not optimized for batch updates | Implement virtual scrolling or debounce |

### Minor Issues (Can Defer)

| ID | Severity | Component | Finding | Root Cause | Fix Required |
|----|----------|-----------|---------|-----------|--------------|
| BUG-006 | Minor | Login | Placeholder text invisible on dark background | CSS contrast issue | Adjust placeholder color |
| BUG-007 | Minor | Confirmation | Typo in button text: "Contine Shopping" | Copy error | Fix typo |
| BUG-008 | Minor | Checkout | No CAPS LOCK indicator in password field | Missing accessibility feature | Add optional CAPS indicator |

### Suggestions (Consider for Future)

| ID | Type | Component | Suggestion | Benefit |
|----|------|-----------|-----------|---------|
| SUGG-001 | UX | Cart | Show cart count in browser tab title | Better visibility |
| SUGG-002 | UX | Checkout | Auto-format postal code as user types | Reduce friction |
| SUGG-003 | A11y | All | Add ARIA live regions for dynamic updates | Better screen reader support |
| SUGG-004 | Performance | Cart | Cache product images | Faster page loads |

---

## Automation Gap Analysis

### Not Covered by Automated Tests (Findings)

| Gap | Why Automation Missed It | Impact | Recommendation |
|-----|--------------------------|--------|-----------------|
| Float precision in tax calc | Math rounding not tested, only happy path | BUG-001 found | Add data-driven tax calc tests with edge amounts |
| Session state on logout | Only tested positive path | BUG-002 found | Add negative test: verify state cleanup |
| Form validation race condition | Only sequential field filling tested | BUG-003 found | Add rapid field change test with human-speed typing |
| Page refresh persistence | Fixture doesn't restart browser | BUG-004 found | Add session persistence test with page.reload() |
| Performance with 8+ items | No load/stress tests in suite | BUG-005 found | Add parameterized test with 1-10 items |
| Accessibility | No a11y tests | BUG-006, 008 found | Add axe or pa11y scan |
| Visual regression | No screenshot comparison | BUG-007 found | Add visual regression tests |

### Coverage Summary

| Category | Covered | Gap | Notes |
|----------|---------|-----|-------|
| Happy Path (E2E) | ✓ 100% | 0% | All scenarios automated |
| Error Cases | ✓ 70% | 30% | Missing race conditions, state issues |
| Performance | ✗ 0% | 100% | No load tests, no stress tests |
| Accessibility | ✗ 0% | 100% | No a11y assertions |
| Visual | ✗ 0% | 100% | No screenshot comparisons |
| Security | ✗ 0% | 100% | No XSS, SQL injection tests |

---

## Recommendation for Healer

**Input to Healer Agent (Stage 5):**

1. Run automated test suite (tests/checkout/)
2. For each failing test, capture:
   - Selector drift issues (if any)
   - Assertion timeouts (flakiness)
   - Fixture setup failures
3. Categorize failures:
   - **Healer-fixable:** Selector changes, minor timing
   - **Blocker:** BUG-001, BUG-002 — require backend fixes before tests can pass
   - **Config:** Missing test data or environment variables

**Expected Healer Output:**
- Patched test files (tests/checkout/*.spec.ts)
- Healer report with: [HEALED] count, [BUG] count, [FLAKY] count
- Runbook for manual verification of healed selectors

---

## Next Steps

1. **Developers fix BUG-001, BUG-002** (critical path)
2. **Healer runs with dev fixes in place**
3. **Regression test: Run full suite to confirm**
4. **Release ready** once gates pass
