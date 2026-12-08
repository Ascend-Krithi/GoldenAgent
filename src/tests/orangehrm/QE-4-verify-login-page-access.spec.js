const { test, expect } = require('../../fixtures');
const LoginPage = require('../../pages/LoginPage');
const TD = require('../../data/orangehrm-test-data');

test.describe('[TS-001][AC1] Verify unauthenticated user can access login page', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('QE-4: Verify that unauthenticated user can access the OrangeHRM login page successfully', async ({ page }) => {
    // Step 1: Open a web browser - handled by Playwright
    // Browser opens successfully

    // Step 2: Navigate to OrangeHRM login page
    await loginPage.goto();
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});

    // Step 3: Verify page title and URL
    const currentUrl = await loginPage.getCurrentUrl();
    await expect(page).toHaveURL(TD.urlPatterns.login);
    expect(currentUrl).toContain('/auth/login');

    const pageTitle = await loginPage.getPageTitle();
    expect(pageTitle).toContain(TD.pageTitles.orangeHRM);

    // Step 4: Verify page is fully loaded
    await expect(page).toHaveURL(TD.urlPatterns.login);
    
    // Verify login heading is visible as indicator of page load
    const isHeadingVisible = await loginPage.isLoginHeadingVisible();
    expect(isHeadingVisible).toBe(true);
  });
});