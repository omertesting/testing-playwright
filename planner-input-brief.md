# Planner Input Brief — SCRUM-101
## SauceDemo E-commerce Checkout Automation

**Project:** SauceDemo Testing  
**Sprint:** SCRUM-101  
**Cycle Date:** 2026-05-02  
**Test Planner Agent Input:**  

---

## Application Overview

**URL:** https://www.saucedemo.com  
**Type:** E-commerce demo site  
**Purpose:** Complete automated testing of checkout flow  
**Users Available:**
- `standard_user` / `secret_sauce` — normal access
- `locked_out_user` / `secret_sauce` — cannot login
- `problem_user` / `secret_sauce` — visual glitches
- `performance_glitch_user` / `secret_sauce` — slow responses

---

## Business Requirements (Input to Planner)

The checkout flow must:

1. **Authentication** — Any valid user can log in and see product inventory
2. **Shopping** — Users can add/remove items, view cart with running totals
3. **Checkout** — Multi-step form with shipping, billing, payment methods
4. **Validation** — All form fields must validate inputs (email, zip code, etc.)
5. **Confirmation** — Order confirmation page shows order number, total, items

---

## Automation Constraints & Enablers

**Web Framework:** Playwright v1.59+  
**Language:** TypeScript  
**Fixture Setup:** `authenticatedPage`, `cartWithItems` (defined in seed.spec.ts)  

**Key Selectors (data-test attributes):**
- Login: `[data-test="username"]`, `[data-test="password"]`, `[data-test="login-button"]`
- Inventory: `[data-test="inventory-item"]`, `[data-test="add-to-cart-*"]`
- Cart: `[data-test="shopping-cart-link"]`, `[data-test="shopping-cart-badge"]`
- Checkout: `[data-test="checkout"]`, `[data-test="firstName"]`, `[data-test="lastName"]`, `[data-test="postalCode"]`
- Confirmation: `[data-test="complete-header"]`, `[data-test="finish"]`

**Assertions to Use:**
- `toBeVisible()` — Element is on page
- `toHaveText()` — Text content matches
- `toHaveValue()` — Form field value
- `toHaveAttribute()` — Disabled, aria-label, etc.
- `toHaveCount()` — Number of elements
- `not.toBeVisible()` — Element hidden (for errors)

**Waits:**
- Network idle after navigation
- Element selector ready before action
- No explicit sleeps (web-first assertions only)

---

## Test Scenarios (for Planner to Expand)

**Happy Path (Positive Tests):**
- AC1: Login as standard_user → Products page
- AC2-3: Add items → cart shows badge count
- AC4-5: Checkout form → Order confirmation

**Role-Based (Negative):**
- AC6: locked_out_user cannot login → error message

**Validation (Edge Cases):**
- AC8: Incomplete checkout form → validation errors
- AC7: Session persistence across refresh

**Business Logic (Critical):**
- AC9: Payment method selection
- AC10: Tax + total calculation

---

## Planner Output Expected

The Planner agent should produce:

1. **Test Plan Markdown** → `specs/checkout-process.md`
   - List all scenarios (S1-S10)
   - Map to acceptance criteria
   - Define test data (users, items, address)
   - Specify expected outcomes

2. **Scenario Details**
   - Given/When/Then format for each
   - Preconditions (login, cart state)
   - Data dependencies

3. **Test Organization**
   - Group by feature: login, inventory, cart, checkout, confirmation
   - Identify shared fixtures and helpers
   - Flag any scenarios requiring special setup (e.g., S9 with locked_out user)

---

## QA Sign-Off Gate

Planner is ready when:
- ✓ 10 scenarios documented
- ✓ All 10 ACs covered
- ✓ Test data defined (users, products, addresses)
- ✓ No blocked dependencies (all data available in saucedemo.com)
- ✓ Traceability matrix is 1:1 mapped

**Next: Planner Agent Execution**
