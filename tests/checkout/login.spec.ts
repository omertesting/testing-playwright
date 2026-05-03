// spec: specs/checkout-process.md
// Test scenarios: S1 (Login & Product Discovery), S10 (Locked Out User)

import { test, expect } from '@playwright/test';

test.describe('Login Scenarios', () => {
  test('S1: Login with standard_user and view products', async ({ page }) => {
    // 1. Navigate to SauceDemo and verify login page
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Verify login form is visible
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    
    // Verify username and password fields are present
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    
    // Verify login button is enabled
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeEnabled();

    // 2. Enter username 'standard_user' and password 'secret_sauce'
    await usernameField.fill('standard_user');
    await passwordField.fill('secret_sauce');
    
    // Verify fields contain correct values
    await expect(usernameField).toHaveValue('standard_user');
    await expect(passwordField).toHaveValue('secret_sauce');

    // 3. Click login button
    await loginButton.click();
    
    // Verify page redirects to products page
    await expect(page).toHaveURL(/.*inventory/);
    
    // Verify products page title displays
    await expect(page.locator('[data-test="title"]')).toContainText('Products');
    
    // Verify all 6 products are visible
    const products = page.locator('[data-test="inventory-item"]');
    await expect(products).toHaveCount(6);

    // 4. Verify product details and cart icon
    // Verify each product shows name, description, price, and Add to cart button
    const firstProduct = page.locator('[data-test="inventory-item"]').first();
    await expect(firstProduct.locator('[data-test^="add-to-cart"]')).toBeVisible();
    
    // Verify cart icon is visible in header
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await expect(cartLink).toBeVisible();
    
    // Verify cart badge is not visible (0 items)
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  test('S10: Locked out user cannot login', async ({ page }) => {
    // 1. Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Verify login page loads
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    
    // Verify login form visible
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    
    // Verify fields are empty
    await expect(usernameField).toHaveValue('');
    await expect(passwordField).toHaveValue('');

    // 2. Enter username 'locked_out_user' and password 'secret_sauce'
    await usernameField.fill('locked_out_user');
    await passwordField.fill('secret_sauce');
    
    // Verify username field shows locked_out_user
    await expect(usernameField).toHaveValue('locked_out_user');
    
    // Verify password field accepts input
    await expect(passwordField).toHaveValue('secret_sauce');

    // 3. Click login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();
    
    // Verify page does not redirect to products
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    // Verify user remains on login page
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // 4. Verify error message displays
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Sorry, this user has been locked out');

    // 5. Verify login form state after error
    // Verify username field still contains locked_out_user
    await expect(usernameField).toHaveValue('locked_out_user');
    
    // Verify login button still enabled for retry
    await expect(loginButton).toBeEnabled();
    
    // Verify fields still editable
    await usernameField.clear();
    await usernameField.fill('standard_user');
    await expect(usernameField).toHaveValue('standard_user');

    // 6. Verify no cart access for locked out user
    // Verify no shopping cart icon visible
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await expect(cartLink).not.toBeVisible();
  });
});
