// spec: specs/checkout-process.md
// Test scenarios: S2 (Add Items to Cart & Badge Updates), S3 (Cart Review & Item Details)

import { test, expect } from '@playwright/test';

test.describe('Add to Cart Operations', () => {
  test('S2: Add multiple items to cart and verify badge updates', async ({ page }) => {
    // 1. Authenticate and verify products page
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Wait for inventory page
    await page.waitForSelector('.inventory_list');
    await expect(page.locator('[data-test="title"]')).toContainText('Products');
    
    // Verify user is authenticated on products page
    await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
    
    // Verify cart badge not visible
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
    
    // Verify all products show Add to cart buttons
    const addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    const buttonCount = await addToCartButtons.count();
    expect(buttonCount).toBeGreaterThan(0);

    // 2. Add first item (Sauce Labs Backpack - $29.99)
    const backpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await backpackButton.click();
    
    // Verify button changes to Remove
    const backpackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(backpackRemoveButton).toBeVisible();
    
    // Verify cart badge appears showing 1
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toContainText('1');

    // 3. Add second item (Sauce Labs Bike Light - $9.99)
    const bikeLightButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await bikeLightButton.click();
    
    // Verify button changes to Remove
    const bikeLightRemoveButton = page.locator('[data-test="remove-sauce-labs-bike-light"]');
    await expect(bikeLightRemoveButton).toBeVisible();
    
    // Verify cart badge updates to 2
    await expect(cartBadge).toContainText('2');

    // 4. Add third item (Sauce Labs Bolt T-Shirt - $15.99)
    const boltTShirtButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    await boltTShirtButton.click();
    
    // Verify button changes to Remove
    const boltTShirtRemoveButton = page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]');
    await expect(boltTShirtRemoveButton).toBeVisible();
    
    // Verify cart badge updates to 3
    await expect(cartBadge).toContainText('3');
    
    // Verify all 3 products now show Remove buttons
    await expect(backpackRemoveButton).toBeVisible();
    await expect(bikeLightRemoveButton).toBeVisible();
    await expect(boltTShirtRemoveButton).toBeVisible();

    // 5. Refresh page and verify cart persistence
    await page.reload();
    await page.waitForSelector('.inventory_list');
    
    // Verify cart badge still shows 3
    await expect(cartBadge).toHaveText('3');
    
    // Verify all 3 items remain in cart
    await expect(backpackRemoveButton).toBeVisible();
    await expect(bikeLightRemoveButton).toBeVisible();
    await expect(boltTShirtRemoveButton).toBeVisible();
    
    // Verify product buttons still show Remove
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')).toBeVisible();

    // 6. Remove one item (Bike Light)
    await bikeLightRemoveButton.click();
    
    // Verify button changes to Add to cart
    const bikeLightAddButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await expect(bikeLightAddButton).toBeVisible();
    
    // Verify cart badge updates to 2
    await expect(cartBadge).toContainText('2');
  });

  test('S3: View cart and verify all item details', async ({ page }) => {
    // 1. Setup: Login and add 3 items to cart (using cartWithItems equivalent)
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'networkidle' });
    
    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.waitForSelector('.inventory_list');
    
    // Add three items to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    
    // Verify cart badge shows 3
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('3');
    
    // Start with cartWithItems fixture (3 items in cart)
    await expect(cartBadge).toHaveText('3');
    
    // Verify user on products page
    await expect(page.locator('[data-test="title"]')).toContainText('Products');

    // 2. Click shopping cart badge
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    
    // Verify cart page loads
    await page.waitForSelector('[data-test="cart-contents-container"]');
    
    // Verify page title contains Your Cart
    await expect(page.locator('[data-test="title"]')).toContainText('Your Cart');
    
    // Verify Continue Shopping and Checkout buttons visible
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // 3. Verify all 3 items display correctly
    // Verify Backpack shows $29.99
    const backpackPrice = page.locator('[data-test^="inventory-item"] >> text=$29.99').first();
    await expect(backpackPrice).toBeVisible();
    
    // Verify Bike Light shows $9.99
    const bikeLightPrice = page.locator('text=$9.99');
    await expect(bikeLightPrice).toBeVisible();
    
    // Verify Bolt T-Shirt shows $15.99
    const boltTShirtPrice = page.locator('text=$15.99');
    await expect(boltTShirtPrice).toBeVisible();
    
    // Verify each item has Remove button
    const removeButtons = page.locator('[data-test^="remove"]');
    const removeCount = await removeButtons.count();
    expect(removeCount).toBeGreaterThanOrEqual(3);
    
    // Verify all descriptions are visible
    const cartItems = page.locator('[data-test="inventory-item"]');
    const itemCount = await cartItems.count();
    expect(itemCount).toBe(3);
    
    // Verify items have descriptions
    for (let i = 0; i < itemCount; i++) {
      const item = cartItems.nth(i);
      const description = item.locator('.inventory_item_desc');
      await expect(description).toBeVisible();
    }
  });
});
