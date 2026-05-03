// spec: specs/checkout-process.md
// Test scenarios: S5 (Order Overview & Price Verification), S6 (Order Completion & Confirmation)

import { test, expect } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test('S5: Verify order overview and price calculations', async ({ page }) => {
    // Setup: Login, add items, and proceed to checkout overview
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');
    
    // Add three items (Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99)
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Navigate to cart and checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForSelector('[data-test="cart-contents-container"]');
    await page.click('[data-test="checkout"]');
    await page.waitForSelector('[data-test="checkout-info-container"]');
    
    // Fill checkout info
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    
    // Wait for checkout overview page
    await page.waitForSelector('[data-test="checkout-summary-container"]');

    // 1. View checkout overview page with 3 items
    // Verify page title contains Checkout: Overview
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout: Overview');
    
    // Verify all 3 items listed with quantities and prices
    const summaryItems = page.locator('[data-test="inventory-item"]');
    await expect(summaryItems).toHaveCount(3);
    
    // Verify individual items
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Backpack")')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bike Light")')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bolt T-Shirt")')).toBeVisible();

    // 2. Verify payment and shipping information
    // Verify payment shows SauceCard #31337
    const paymentInfo = page.locator('[data-test="payment-info-value"]');
    await expect(paymentInfo).toContainText('SauceCard');
    await expect(paymentInfo).toContainText('#31337');
    
    // Verify shipping shows Free Pony Express Delivery
    const shippingInfo = page.locator('[data-test="shipping-info-value"]');
    await expect(shippingInfo).toContainText('Free Pony Express Delivery');

    // 3. Verify price calculations
    const subtotalLabel = page.locator('[data-test="subtotal-label"]');
    const taxLabel = page.locator('[data-test="tax-label"]');
    const totalLabel = page.locator('[data-test="total-label"]');
    
    // Verify item total: $55.97
    await expect(subtotalLabel).toContainText('55.97');
    
    // Verify tax (8%): $4.48
    await expect(taxLabel).toContainText('4.48');
    
    // Verify total: $60.45
    await expect(totalLabel).toContainText('60.45');

    // 4. Verify navigation buttons
    // Verify cancel button visible and enabled
    const cancelButton = page.locator('[data-test="cancel"]');
    await expect(cancelButton).toBeVisible();
    await expect(cancelButton).toBeEnabled();
    
    // Verify finish button visible and enabled
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
    await expect(finishButton).toBeEnabled();
  });

  test('S6: Complete order and verify confirmation page', async ({ page }) => {
    // Setup: Login, add items, and proceed through checkout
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
    
    // Click checkout
    await page.click('[data-test="checkout"]');
    await page.waitForSelector('[data-test="checkout-info-container"]');
    
    // Fill checkout info
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    
    // Wait for overview page
    await page.waitForSelector('[data-test="checkout-summary-container"]');

    // 1. From checkout overview page, click Finish button
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
    await finishButton.click();
    
    // Verify order confirmation page loads
    await page.waitForSelector('[data-test="checkout-complete-container"]');
    
    // Verify page title contains Checkout: Complete!
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout: Complete');

    // 2. Verify success messaging
    // Verify order completion message displays
    const successMessage = page.locator('[data-test="complete-text"]');
    await expect(successMessage).toContainText('Your order has been dispatched');
    
    // Verify Pony Express delivery confirmation shown
    const dispatchMessage = page.locator('[data-test="complete-header"]');
    await expect(dispatchMessage).toBeVisible();

    // 3. Verify cart is cleared
    // Verify cart badge no longer visible in header
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
    
    // Verify cart contains no items (navigate to cart to verify)
    // We can check this by clicking the cart link
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    const cartItems = page.locator('[data-test=\"inventory-item\"]');
    const itemCount = await cartItems.count();
    expect(itemCount).toBe(0);
    
    // Navigate back to completion page
    await page.goBack();
    await page.waitForSelector('[data-test="checkout-complete-container"]');

    // 4. Click Back Home button
    const backHomeButton = page.locator('[data-test="back-to-products"]');
    await expect(backHomeButton).toBeVisible();
    await backHomeButton.click();
    
    // Wait for inventory page
    await page.waitForSelector('.inventory_list');
    
    // Verify returns to products page
    await expect(page.locator('[data-test="title"]')).toContainText('Products');
    
    // Verify all products show Add to cart buttons
    const addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    const addButtonCount = await addToCartButtons.count();
    expect(addButtonCount).toBeGreaterThanOrEqual(6);
    
    // Verify no Remove buttons visible
    const removeButtons = page.locator('[data-test^="remove"]');
    const removeCount = await removeButtons.count();
    expect(removeCount).toBe(0);
    
    // Verify cart badge not visible
    await expect(cartBadge).not.toBeVisible();
  });
});
