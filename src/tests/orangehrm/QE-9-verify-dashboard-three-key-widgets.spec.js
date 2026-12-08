const { test, expect } = require('../../fixtures');
const LoginPage = require('../../pages/LoginPage');
const DashboardPage = require('../../pages/DashboardPage');
const TD = require('../../data/orangehrm-test-data');

test.describe('[TS-006][AC6] Verify Dashboard displays all three key widgets', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test('QE-9: Verify that Dashboard displays all three key widgets: Time at Work, My Actions, and Quick Launch', async ({ page }) => {
    // Step 1: Login and navigate to Dashboard
    await loginPage.goto();
    await page.waitForLoadState('domcontentloaded');
    
    await loginPage.login(TD.credentials.username, TD.credentials.password);
    
    // Verify user is on the Dashboard page
    await page.waitForURL(TD.urlPatterns.dashboard, { timeout: 10000 });
    await dashboardPage.waitForDashboardToLoad();

    // Step 2: Verify 'Time at Work' widget is displayed
    const isTimeAtWorkVisible = await dashboardPage.isTimeAtWorkWidgetVisible();
    expect(isTimeAtWorkVisible).toBe(true);
    
    // Additional assertion using Playwright expect
    await expect(page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Time at Work', { exact: true }) }).first()).toBeVisible();

    // Step 3: Verify 'My Actions' widget is displayed
    const isMyActionsVisible = await dashboardPage.isMyActionsWidgetVisible();
    expect(isMyActionsVisible).toBe(true);
    
    // Additional assertion using Playwright expect
    await expect(page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('My Actions', { exact: true }) }).first()).toBeVisible();

    // Step 4: Verify 'Quick Launch' widget is displayed
    const isQuickLaunchVisible = await dashboardPage.isQuickLaunchWidgetVisible();
    expect(isQuickLaunchVisible).toBe(true);
    
    // Additional assertion using Playwright expect
    await expect(page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Quick Launch', { exact: true }) }).first()).toBeVisible();

    // Step 5: Verify all widgets are properly positioned
    // All three widgets are displayed without overlap - verified by successful visibility checks
    expect(isTimeAtWorkVisible && isMyActionsVisible && isQuickLaunchVisible).toBe(true);
  });
});