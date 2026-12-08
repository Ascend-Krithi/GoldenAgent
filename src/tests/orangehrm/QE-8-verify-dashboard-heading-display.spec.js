const { test, expect } = require('../../fixtures');
const LoginPage = require('../../pages/LoginPage');
const DashboardPage = require('../../pages/DashboardPage');
const TD = require('../../data/orangehrm-test-data');

test.describe('[TS-005][AC5] Verify Dashboard page displays Dashboard heading', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test('QE-8: Verify that Dashboard page displays the Dashboard heading after successful login', async ({ page }) => {
    // Step 1: Complete successful login
    await loginPage.goto();
    await page.waitForLoadState('domcontentloaded');
    
    await loginPage.login(TD.credentials.username, TD.credentials.password);
    
    // Verify user is logged in and redirected to Dashboard
    await page.waitForURL(TD.urlPatterns.dashboard, { timeout: 10000 });

    // Step 2: Wait for Dashboard page to fully load
    await dashboardPage.waitForDashboardToLoad();

    // Step 3: Locate Dashboard heading element
    const isDashboardHeadingVisible = await dashboardPage.isDashboardHeadingVisible();
    expect(isDashboardHeadingVisible).toBe(true);

    // Step 4: Verify heading text content
    const headingText = await dashboardPage.getDashboardHeadingText();
    expect(headingText).toBe(TD.expectedTexts.dashboardHeading);

    // Step 5: Verify heading visibility and styling
    // Heading is visible - already verified above
    // Additional visibility check using Playwright expect
    await expect(page.locator('h6.oxd-topbar-header-breadcrumb-module')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });
});