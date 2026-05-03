import { test as base, expect } from '@playwright/test';

/**
 * SCRUM-101 — SauceDemo E-commerce Checkout
 * Fixture definitions for seed state and common setup
 */

type SauceDemoFixtures = {
  authenticatedPage: void;
  cartWithItems: void;
};

export const test = base.extend<SauceDemoFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login with standard user
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Wait for inventory page
    await page.waitForSelector('.inventory_list');
    await expect(page.locator('[data-test="title"]')).toContainText('Products');
    
    await use();
  },

  cartWithItems: async ({ authenticatedPage }, use) => {
    // Add multiple items to cart
    const page = authenticatedPage as any;
    
    // Add first item (Sauce Labs Backpack)
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Add second item (Sauce Labs Bike Light)
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    
    // Add third item (Sauce Labs Bolt T-Shirt)
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Verify cart badge shows 3 items
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    
    await use();
  },
});

/**
 * Seed Test
 * Validates fixture setup works end-to-end for all subsequent tests
 */
test.describe('SCRUM-101 Seed & Fixture Validation', () => {
  test('should establish authenticated session with items in cart', async ({ cartWithItems, page }) => {
    // Verify we are logged in
    await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
    
    // Verify we have items in cart
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('3');
    
    // Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page.locator('[data-test="title"]')).toContainText('Your Cart');
    
    // Verify all 3 items are in cart
    const cartItems = await page.locator('[data-test^="inventory-item"]').count();
    expect(cartItems).toBe(3);
    
    console.log('✓ Seed fixture validation passed');
  });
});
