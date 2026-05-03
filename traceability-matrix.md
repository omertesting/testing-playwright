# SCRUM-101 Traceability Matrix
## SauceDemo E-commerce Checkout

**Cycle Date:** 2026-05-02  
**Application:** https://www.saucedemo.com  
**Scope:** End-to-end checkout flow with multiple user roles  

---

## Acceptance Criteria → Test Scenarios

| AC ID | Requirement | Test Scenario | Priority | Status |
|-------|-------------|---------------|----------|--------|
| AC1 | User can log in with valid credentials | Login with standard user | P0 | Not Started |
| AC2 | User can add items to cart from inventory | Add items from product list | P0 | Not Started |
| AC3 | User can view and modify cart contents | Navigate to cart and verify items | P0 | Not Started |
| AC4 | User can proceed to checkout and enter shipping info | Complete checkout form | P0 | Not Started |
| AC5 | User can complete purchase and see confirmation | Order confirmation displayed | P0 | Not Started |
| AC6 | Different user roles see different product availability (locked_out user) | Verify role-based behavior | P1 | Not Started |
| AC7 | Cart persists across page refreshes | Verify session data | P1 | Not Started |
| AC8 | Validation errors display for incomplete form fields | Submit incomplete checkout form | P1 | Not Started |
| AC9 | Payment method selection works correctly | Select payment method | P1 | Not Started |
| AC10 | Order summary displays correct totals with tax | Verify calculation accuracy | P1 | Not Started |

---

## Test Scenario → Automation Mapping

| Scenario ID | Description | Type | Fixture | File |
|-------------|-------------|------|---------|------|
| S1 | Standard user login flow | Positive | authenticatedPage | checkout-login.spec.ts |
| S2 | Add single item to cart | Positive | authenticatedPage | checkout-add-item.spec.ts |
| S3 | Add multiple items to cart | Positive | cartWithItems | checkout-add-multiple.spec.ts |
| S4 | View cart and remove item | Positive | cartWithItems | checkout-view-cart.spec.ts |
| S5 | Proceed to checkout page | Positive | cartWithItems | checkout-proceed.spec.ts |
| S6 | Enter shipping information | Positive | cartWithItems | checkout-shipping.spec.ts |
| S7 | Enter payment information | Positive | cartWithItems | checkout-payment.spec.ts |
| S8 | Complete order and verify confirmation | Positive | cartWithItems | checkout-confirmation.spec.ts |
| S9 | Locked out user cannot login | Negative | none | checkout-locked-out.spec.ts |
| S10 | Validation errors on incomplete checkout | Negative | cartWithItems | checkout-validation.spec.ts |

---

## Coverage Target

- **E2E Happy Path:** S1 → S8 (complete checkout cycle)
- **Role-Based:** S1, S9 (standard_user vs locked_out_user)
- **Error Scenarios:** S10 (validation)
- **Cart Operations:** S2, S3, S4
- **Form Fields:** S6, S7, S8
- **Total Scenarios:** 10
- **Total ACs:** 10
- **Coverage %:** 100%
