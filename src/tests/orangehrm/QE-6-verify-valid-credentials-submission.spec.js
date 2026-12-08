const { test, expect } = require('../../fixtures');
const LoginPage = require('../../pages/LoginPage');
const TD = require('../../data/orangehrm-test-data');

test.describe('[TS-003][AC3] Verify user can enter valid credentials and submit login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('QE-6: Verify that user can successfully enter valid credentials and submit login', async ({ page }) => {
    // Step 1: Navigate to OrangeHRM login page
    await loginPage.goto();
    await page.waitForLoadState('domcontentloaded');

    // Verify login page is displayed with username and password fields
    await expect(page).toHaveURL(TD.urlPatterns.login);
    const isUsernameVisible = await loginPage.isUsernameFieldVisible();
    const isPasswordVisible = await loginPage.isPasswordFieldVisible();
    expect(isUsernameVisible && isPasswordVisible).toBe(true);

    // Step 2: Enter valid username
    await loginPage.enterUsername(TD.credentials.username);
    
    // Verify username is entered successfully
    const usernameValue = await page.locator('input[name="username"]').inputValue();
    expect(usernameValue).toBe(TD.credentials.username);

    // Step 3: Enter valid password
    await loginPage.enterPassword(TD.credentials.password);
    
    // Verify password is entered (field should have value, but masked)
    const passwordValue = await page.locator('input[name="password"]').inputValue();
    expect(passwordValue).toBe(TD.credentials.password);

    // Step 4: Click Login button
    await loginPage.clickLoginButton();

    // Step 5: Verify authentication request is processed
    // Wait for navigation to occur, indicating request was sent and response received
    await page.waitForURL(TD.urlPatterns.dashboard, { timeout: 10000 });
    
    // Verify we are no longer on login page
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).not.toContain('/auth/login');
  });
});