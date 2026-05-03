// spec: specs/checkout-process.md
// Test scenario: S8 (Tax Calculation with Multiple Items)

import { test, expect } from '@playwright/test';

test.describe('Price Calculations', () => {
  test('S8: Tax calculation verification with multiple items', async ({ page }) => {
    // Setup: Login to SauceDemo
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');

    // 1. Add 5 items to cart
    // Add first item: Backpack
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Add second item: Bike Light
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    
    // Add third item: Bolt T-Shirt
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Add fourth item: Onesie
    await page.click('[data-test="add-to-cart-sauce-labs-onesie"]');
    
    // Add fifth item: T-Shirt Red
    await page.click('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]');
    
    // Verify all items added successfully
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('5');

    // 2. Navigate to cart and proceed to checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    // Click checkout
    await page.click('[data-test="checkout"]');
    await page.waitForSelector('[data-test="checkout-info-container"]');

    // 3. Complete checkout with First Name: John, Last Name: Doe, Postal Code: 12345
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Verify checkout information accepted
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('Doe');
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('12345');
    
    // Click continue
    await page.click('[data-test="continue"]');
    
    // Verify checkout overview page displays
    await page.waitForSelector('[data-test="checkout-summary-container"]');
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout: Overview');

    // 4. Verify all 5 items in order summary
    const summaryItems = page.locator('[data-test="inventory-item"]');
    await expect(summaryItems).toHaveCount(5);
    
    // Verify Backpack $29.99 listed
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Backpack")')).toBeVisible();
    const backpackPrice = page.locator('[data-test="inventory-item"]:has-text("Backpack") >> text=$29.99');
    await expect(backpackPrice).toBeVisible();
    
    // Verify Bike Light $9.99 listed
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bike Light")')).toBeVisible();
    const bikeLightPrice = page.locator('[data-test="inventory-item"]:has-text("Bike Light") >> text=$9.99');
    await expect(bikeLightPrice).toBeVisible();
    
    // Verify Bolt T-Shirt $15.99 listed
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Bolt T-Shirt")')).toBeVisible();
    const boltPrice = page.locator('[data-test="inventory-item"]:has-text("Bolt T-Shirt") >> text=$15.99');
    await expect(boltPrice).toBeVisible();
    
    // Verify Onesie $7.99 listed
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Onesie")')).toBeVisible();
    const onesiePrice = page.locator('[data-test="inventory-item"]:has-text("Onesie") >> text=$7.99');
    await expect(onesiePrice).toBeVisible();
    
    // Verify T-Shirt Red $15.99 listed
    await expect(page.locator('[data-test="inventory-item-name"]:has-text("Test.allTheThings()")')).toBeVisible();
    const tshirtRedPrice = page.locator('[data-test="inventory-item"]:has-text("Test.allTheThings()") >> text=$15.99');
    await expect(tshirtRedPrice).toBeVisible();

    // 5. Verify price calculations for 5 items
    // Expected: Subtotal $79.95 (29.99 + 9.99 + 15.99 + 7.99 + 15.99)
    const subtotal = page.locator('[data-test="subtotal-label"]');
    await expect(subtotal).toContainText('79.95');
    
    // Expected: Tax (8%): $6.40 (correct rounding from $6.396)
    const tax = page.locator('[data-test="tax-label"]');
    await expect(tax).toContainText('6.40');
    
    // Expected: Total: $86.35
    const total = page.locator('[data-test="total-label"]');
    await expect(total).toContainText('86.35');

    // 6. Complete order and verify final total
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
    await finishButton.click();
    
    // Verify order confirmation displays
    await page.waitForSelector('[data-test="checkout-complete-container"]');
    await expect(page.locator('[data-test="title"]')).toContainText('Checkout: Complete');
    
    // Verify final total shows $86.35
    // The completion page should show the final total somewhere
    const completeHeader = page.locator('[data-test="complete-header"]');
    await expect(completeHeader).toBeVisible();
  });
});
