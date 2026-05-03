# SCRUM-101 SauceDemo E-commerce Checkout Test Plan

## Application Overview

Comprehensive test plan for SauceDemo e-commerce checkout process covering all user flows from login through order completion. This plan covers 10 test scenarios (S1-S8 happy path, S9-S10 negative) mapping to acceptance criteria AC1-AC10 with Given/When/Then format, test data, fixtures, and expected outcomes.

## Test Scenarios

### 1. Happy Path - Authentication & Shopping

**Seed:** `tests/seed.spec.ts`

#### 1.1. S1: Login & Product Discovery

**File:** `tests/checkout/s1-login-product-discovery.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com and view login page
    - expect: Login form is visible
    - expect: Username and password fields are present
    - expect: Login button is enabled
  2. Enter username 'standard_user' and password 'secret_sauce'
    - expect: Fields accept input
    - expect: Both fields contain correct values
  3. Click login button
    - expect: Page redirects to products
    - expect: Products page title displays
    - expect: All 6 products are visible
  4. Verify product details and cart icon
    - expect: Each product shows name, description, price, and Add to cart button
    - expect: Cart icon is visible in header
    - expect: Cart badge is not visible (0 items)

#### 1.2. S2: Add Items to Cart & Badge Updates

**File:** `tests/checkout/s2-add-items-cart.spec.ts`

**Steps:**
  1. Login via authenticatedPage fixture and verify products page
    - expect: User is authenticated on products page
    - expect: Cart badge not visible
    - expect: All products show Add to cart buttons
  2. Click Add to cart for Sauce Labs Backpack ($29.99)
    - expect: Button changes to Remove
    - expect: Cart badge appears showing 1
  3. Click Add to cart for Sauce Labs Bike Light ($9.99)
    - expect: Button changes to Remove
    - expect: Cart badge updates to 2
  4. Click Add to cart for Sauce Labs Bolt T-Shirt ($15.99)
    - expect: Button changes to Remove
    - expect: Cart badge updates to 3
    - expect: All 3 products now show Remove buttons
  5. Refresh page and verify cart persistence
    - expect: Cart badge still shows 3
    - expect: All 3 items remain in cart
    - expect: Product buttons still show Remove
  6. Remove one item (Bike Light)
    - expect: Button changes to Add to cart
    - expect: Cart badge updates to 2

#### 1.3. S3: Cart Review & Item Details

**File:** `tests/checkout/s3-cart-review.spec.ts`

**Steps:**
  1. Start with cartWithItems fixture (3 items in cart)
    - expect: Cart badge shows 3
    - expect: User on products page
  2. Click shopping cart badge
    - expect: Cart page loads
    - expect: Page title contains Your Cart
    - expect: Continue Shopping and Checkout buttons visible
  3. Verify all 3 items display correctly
    - expect: Backpack shows $29.99
    - expect: Bike Light shows $9.99
    - expect: Bolt T-Shirt shows $15.99
    - expect: Each item has Remove button
    - expect: All descriptions are visible

#### 1.4. S4: Checkout Information Entry with Valid Data

**File:** `tests/checkout/s4-checkout-info-entry.spec.ts`

**Steps:**
  1. From cart page, click Checkout button
    - expect: Checkout information page loads
    - expect: Form displays First Name, Last Name, and Postal Code fields
    - expect: Cancel and Continue buttons visible
  2. Fill First Name: John, Last Name: Doe, Postal Code: 12345
    - expect: All fields accept valid data
    - expect: No validation errors appear
  3. Click Continue button
    - expect: Form submits successfully
    - expect: Checkout overview page loads
    - expect: Order summary displays all 3 items
    - expect: Price breakdown is visible

#### 1.5. S5: Order Overview & Price Verification

**File:** `tests/checkout/s5-order-overview.spec.ts`

**Steps:**
  1. View checkout overview page with 3 items (Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99)
    - expect: Page title contains Checkout: Overview
    - expect: All 3 items listed with quantities and prices
  2. Verify payment and shipping information
    - expect: Payment shows SauceCard #31337
    - expect: Shipping shows Free Pony Express Delivery!
  3. Verify price calculations
    - expect: Item total: $55.97
    - expect: Tax (8%): $4.48
    - expect: Total: $60.45
    - expect: All values formatted as currency
  4. Verify navigation buttons
    - expect: Cancel button visible and enabled
    - expect: Finish button visible and enabled

#### 1.6. S6: Order Completion & Confirmation

**File:** `tests/checkout/s6-order-completion.spec.ts`

**Steps:**
  1. From checkout overview page, click Finish button
    - expect: Order confirmation page loads
    - expect: Page title contains Checkout: Complete!
  2. Verify success messaging
    - expect: Thank you for your order! message displays
    - expect: Pony Express delivery confirmation shown
  3. Verify cart is cleared
    - expect: Cart badge no longer visible in header
    - expect: Cart contains no items
  4. Click Back Home button
    - expect: Returns to products page
    - expect: All products show Add to cart buttons
    - expect: No Remove buttons visible
    - expect: Cart badge not visible

### 2. Edge Cases & Session Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. S7: Session Persistence & Browser Refresh

**File:** `tests/checkout/s7-session-persistence.spec.ts`

**Steps:**
  1. Start with cartWithItems fixture (user logged in with 3 items)
    - expect: User authenticated
    - expect: Cart badge shows 3
    - expect: Products page displays
  2. Refresh browser page
    - expect: Page reloads
    - expect: User remains authenticated
    - expect: No redirect to login
  3. Verify cart persists after refresh
    - expect: Cart badge still shows 3
    - expect: Same 3 items remain in cart
    - expect: Product buttons still show Remove
  4. Navigate to cart page
    - expect: Cart page loads
    - expect: All 3 items displayed
    - expect: Backpack, Bike Light, Bolt T-Shirt all present
  5. Navigate to checkout and back to products
    - expect: Checkout flow accessible
    - expect: Cart state maintained
    - expect: Session remains consistent

#### 2.2. S8: Tax Calculation with Multiple Items

**File:** `tests/checkout/s8-tax-calculation.spec.ts`

**Steps:**
  1. Add 5 items to cart: Backpack, Bike Light, Bolt T-Shirt, Onesie, T-Shirt Red
    - expect: All items added successfully
    - expect: Cart badge shows 5
  2. Complete checkout with First Name: John, Last Name: Doe, Postal Code: 12345
    - expect: Checkout information accepted
    - expect: Checkout overview page displays
  3. Verify all 5 items in order summary
    - expect: Backpack $29.99 listed
    - expect: Bike Light $9.99 listed
    - expect: Bolt T-Shirt $15.99 listed
    - expect: Onesie $7.99 listed
    - expect: T-Shirt Red $15.99 listed
  4. Verify price calculations for 5 items
    - expect: Subtotal: $79.95
    - expect: Tax (8%): $6.40
    - expect: Total: $86.35
    - expect: Tax correctly rounded from $6.396
  5. Complete order and verify final total
    - expect: Order confirmation displays
    - expect: Final total shows $86.35

### 3. Negative Tests & Error Handling

**Seed:** `tests/seed.spec.ts`

#### 3.1. S9: Checkout Form Validation Errors

**File:** `tests/checkout/s9-validation-errors.spec.ts`

**Steps:**
  1. With cartWithItems fixture, click Checkout to reach information form
    - expect: Checkout information page loads
    - expect: Form displays First Name, Last Name, Postal Code fields
  2. Leave all fields empty and click Continue
    - expect: Error message: Error: First Name is required
    - expect: Red visual indicator on firstName field
    - expect: Form does not navigate
  3. Fill only First Name: John and click Continue
    - expect: Error message: Error: Last Name is required
    - expect: Red indicator on lastName field
  4. Fill First and Last Name, leave Postal Code empty
    - expect: Error message: Error: Postal Code is required
    - expect: Red indicator on postalCode field
  5. Fill all fields with valid data (John, Doe, 12345)
    - expect: No error messages appear
    - expect: Form submits successfully
    - expect: Checkout overview page loads

#### 3.2. S10: Locked Out User Cannot Login

**File:** `tests/checkout/s10-locked-out-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com
    - expect: Login page loads
    - expect: Login form visible
    - expect: Username and password fields empty
  2. Enter username: locked_out_user and password: secret_sauce
    - expect: Username field shows locked_out_user
    - expect: Password field accepts input
  3. Click login button
    - expect: Page does not redirect to products
    - expect: User remains on login page
  4. Verify error message displays
    - expect: Error message: Sorry, this user has been locked out.
    - expect: Error uses red styling or error indicator
    - expect: Error is visible and readable
  5. Verify login form state after error
    - expect: Username field still contains locked_out_user
    - expect: Login button still enabled for retry
    - expect: Fields still editable
  6. Verify no cart access for locked out user
    - expect: No shopping cart icon visible
    - expect: Cart functionality not accessible
    - expect: No authentication bypass possible
