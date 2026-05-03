// spec: specs/checkout-process.md
// Test scenario: S9 (Checkout Form Validation Errors)

import { test, expect } from '@playwright/test';

test.describe('Form Validation', () => {
  test('S9: Checkout form validation and error handling', async ({ page }) => {
    // Setup: Login and add items to cart
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');
    
    // Add three items using cartWithItems equivalent
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');

    // 1. Navigate to checkout form
    // Click cart and proceed to checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    // Click checkout to reach information form
    await page.click('[data-test="checkout"]');
    await page.waitForSelector('[data-test="checkout-info-container"]');
    
    // Verify checkout information page loads
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout');
    
    // Verify form displays First Name, Last Name, Postal Code fields
    const firstNameField = page.locator('[data-test="firstName"]');
    const lastNameField = page.locator('[data-test="lastName"]');
    const postalCodeField = page.locator('[data-test="postalCode"]');
    
    await expect(firstNameField).toBeVisible();
    await expect(lastNameField).toBeVisible();
    await expect(postalCodeField).toBeVisible();

    // 2. Leave all fields empty and click Continue
    const continueButton = page.locator('[data-test="continue"]');
    await continueButton.click();
    
    // Verify error message: Error: First Name is required
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('First Name is required');
    
    // Verify red visual indicator on firstName field
    const firstNameError = page.locator('[data-test="firstName"]:has-text("[error]")');
    await expect(firstNameField).toHaveClass(/error/);
    
    // Verify form does not navigate (still on checkout info page)
    await expect(page.locator('[data-test="checkout-info-container"]')).toBeVisible();

    // 3. Fill only First Name: John and click Continue
    await firstNameField.fill('John');
    await continueButton.click();
    
    // Verify error message: Error: Last Name is required
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Last Name is required');
    
    // Verify red indicator on lastName field
    await expect(lastNameField).toHaveClass(/error/);

    // 4. Fill First and Last Name, leave Postal Code empty
    await lastNameField.fill('Doe');
    await continueButton.click();
    
    // Verify error message: Error: Postal Code is required
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Postal Code is required');
    
    // Verify red indicator on postalCode field
    await expect(postalCodeField).toHaveClass(/error/);

    // 5. Fill all fields with valid data (John, Doe, 12345)
    await postalCodeField.fill('12345');
    
    // Click continue to submit the form
    await continueButton.click();
    
    // Verify form submits successfully
    // Verify checkout overview page loads
    await page.waitForSelector('[data-test="checkout-summary-container"]');
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout: Overview');
  });
});
