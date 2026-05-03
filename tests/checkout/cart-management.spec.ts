// spec: specs/checkout-process.md
// Test scenarios: S4 (Checkout Information Entry), S7 (Session Persistence & Browser Refresh)

import { test, expect } from '@playwright/test';

test.describe('Cart Management', () => {
  test('S4: Proceed to checkout and enter shipping information', async ({ page }) => {
    // Setup: Login and add items to cart
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');
    
    // Add three items
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForSelector('[data-test="cart-contents-container"]');

    // 1. From cart page, click Checkout button
    const checkoutButton = page.locator('[data-test="checkout"]');
    await expect(checkoutButton).toBeVisible();
    await checkoutButton.click();
    
    // Verify checkout information page loads
    await page.waitForSelector('[data-test="checkout-info-container"]');
    
    // Verify form displays First Name, Last Name, and Postal Code fields
    const firstNameField = page.locator('[data-test="firstName"]');
    const lastNameField = page.locator('[data-test="lastName"]');
    const postalCodeField = page.locator('[data-test="postalCode"]');
    
    await expect(firstNameField).toBeVisible();
    await expect(lastNameField).toBeVisible();
    await expect(postalCodeField).toBeVisible();
    
    // Verify Cancel and Continue buttons visible
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    const continueButton = page.locator('[data-test="continue"]');
    await expect(continueButton).toBeVisible();

    // 2. Fill First Name: John, Last Name: Doe, Postal Code: 12345
    await firstNameField.fill('John');
    await lastNameField.fill('Doe');
    await postalCodeField.fill('12345');
    
    // Verify all fields accept valid data
    await expect(firstNameField).toHaveValue('John');
    await expect(lastNameField).toHaveValue('Doe');
    await expect(postalCodeField).toHaveValue('12345');
    
    // Verify no validation errors appear
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).not.toBeVisible();

    // 3. Click Continue button
    await continueButton.click();
    
    // Verify form submits successfully
    // Verify checkout overview page loads
    await page.waitForSelector('[data-test="checkout-summary-container"]');
    
    // Verify order summary displays all 3 items
    const summaryItems = page.locator('[data-test="inventory-item"]');
    const itemCount = await summaryItems.count();
    expect(itemCount).toBe(3);
    
    // Verify price breakdown is visible
    await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();
    await expect(page.locator('[data-test="tax-label"]')).toBeVisible();
    await expect(page.locator('[data-test="total-label"]')).toBeVisible();
  });

  test('S7: Session persistence after browser refresh', async ({ page }) => {
    // 1. Start with cartWithItems setup (user logged in with 3 items)
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');
    
    // Add three items
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Verify user authenticated
    await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
    
    // Verify cart badge shows 3
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('3');
    
    // Verify products page displays
    await expect(page.locator('[data-test="title"]')).toContainText('Products');

    // 2. Refresh browser page
    await page.reload();
    await page.waitForSelector('.inventory_list');
    
    // Verify page reloads
    // Verify user remains authenticated
    await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
    
    // Verify no redirect to login
    await expect(page).toHaveURL(/.*inventory/);

    // 3. Verify cart persists after refresh
    // Verify cart badge still shows 3
    await expect(cartBadge).toHaveText('3');
    
    // Verify same 3 items remain in cart
    const removeButtons = page.locator('[data-test^="remove"]');
    const removeCount = await removeButtons.count();
    expect(removeCount).toBeGreaterThanOrEqual(3);
    
    // Verify product buttons still show Remove
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')).toBeVisible();

    // 4. Navigate to cart page
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    // Verify cart page loads
    await expect(page.locator('[data-test="title"]')).toContainText('Your Cart');
    
    // Verify all 3 items displayed
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(3);
    
    // Verify specific items present
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Backpack")')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bike Light")')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bolt T-Shirt")')).toBeVisible();

    // 5. Navigate to checkout and back to products
    const checkoutButton = page.locator('[data-test="checkout"]');
    await checkoutButton.click();
    await page.waitForSelector('[data-test="checkout-info-container"]');
    
    // Verify checkout flow accessible
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    
    // Navigate back to products
    const cancelButton = page.locator('[data-test="cancel"]');
    await cancelButton.click();
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    // Go back to products
    const continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    await continueShoppingButton.click();
    await page.waitForSelector('.inventory_list');
    
    // Verify cart state maintained
    await expect(cartBadge).toHaveText('3');
    
    // Verify session remains consistent
    await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
  });
});
