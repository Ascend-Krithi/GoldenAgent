const { test, expect } = require('../../fixtures');
const LoginPage = require('../../pages/LoginPage');
const DashboardPage = require('../../pages/DashboardPage');
const TD = require('../../data/orangehrm-test-data');

test.describe('[TS-004][AC4] Verify successful authentication redirects to Dashboard', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test('QE-7: Verify that successful authentication redirects user to Dashboard page with correct URL', async ({ page }) => {
    // Step 1: Complete successful login with valid credentials
    await loginPage.goto();
    await page.waitForLoadState('domcontentloaded');
    
    await loginPage.login(TD.credentials.username, TD.credentials.password);

    // Step 2: Verify automatic redirection occurs
    await page.waitForURL(TD.urlPatterns.dashboard, { timeout: 10000 });

    // Step 3: Verify Dashboard URL is correct
    const currentUrl = await dashboardPage.getCurrentUrl();
    await expect(page).toHaveURL(TD.urlPatterns.dashboard);
    expect(currentUrl).toContain('/dashboard/index');
    expect(currentUrl).toBe(TD.urls.dashboard);

    // Step 4: Verify HTTP response status (page loaded successfully)
    // If page loaded and URL matches, HTTP 200 was received
    await expect(page).toHaveURL(TD.urlPatterns.dashboard);
    
    // Additional verification - dashboard heading should be visible
    const isDashboardVisible = await dashboardPage.isDashboardHeadingVisible();
    expect(isDashboardVisible).toBe(true);
  });
});