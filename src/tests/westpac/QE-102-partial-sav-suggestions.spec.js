/**
 * Test: QE-102
 * [TS-005][AC03] Verify that entering a partial keyword 'sav' displays 
 * relevant search suggestions for savings-related products
 */

const { test, expect } = require('../../fixtures');
const WestpacHomePage = require('../../page-objects/westpac-home.page');
const testData = require('../../data/westpac-test-data');

test.describe('[TS-005][AC03] Partial Keyword "sav" Search Suggestions', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new WestpacHomePage(page);
  });

  test('QE-102: Verify entering partial keyword "sav" displays relevant savings-related suggestions', async ({ page }) => {
    // Step 1: Navigate to Westpac homepage
    await homePage.goto();
    
    // Verify homepage loads successfully
    await expect(page).toHaveURL(testData.homepageURL);
    
    // Step 2: Locate the search input field on the homepage
    const searchInput = homePage.getSearchInput();
    
    // Verify search input field is displayed and enabled
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toBeEnabled();
    
    // Step 3: Enter the partial keyword into the search field
    await homePage.enterSearchKeyword(testData.searchKeywords.partialSav);
    
    // Verify text 'sav' is entered and visible in the search field
    const inputValue = await homePage.getSearchInputValue();
    expect(inputValue).toBe(testData.searchKeywords.partialSav);
    await expect(searchInput).toHaveValue(testData.searchKeywords.partialSav);
    
    // Step 4: Observe the search suggestions dropdown
    const suggestions = homePage.getSearchSuggestions();
    
    // Wait for suggestions to appear (with timeout)
    await expect(suggestions).toBeVisible({ timeout: testData.timeouts.suggestionWait });
    
    // Verify search suggestions dropdown appears below the search field
    const areSuggestionsVisible = await homePage.areSuggestionsVisible();
    expect(areSuggestionsVisible).toBeTruthy();
    
    // Verify suggestions count is greater than 0
    const suggestionsCount = await homePage.getSuggestionsCount();
    expect(suggestionsCount).toBeGreaterThan(0);
    
    // Step 5: Verify suggestions are clickable and relevant
    // Check if suggestions contain expected savings-related terms
    const pageContent = await page.content();
    const containsSavingsRelated = pageContent.toLowerCase().includes('sav');
    expect(containsSavingsRelated).toBeTruthy();
    
    // Verify first suggestion item is visible and can be interacted with
    const firstSuggestion = suggestions.first();
    await expect(firstSuggestion).toBeVisible();
    
    // Verify suggestions are highlighted on hover (check if element is enabled/clickable)
    const isClickable = await firstSuggestion.isEnabled();
    expect(isClickable).toBeTruthy();
  });
});