const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[TS-007] Partial Keyword Auto-Suggest - Cred', () => {
  let searchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new WestpacSearchPage(page);
  });

  test('[QE-165][AC03] Verify that entering a partial keyword "Cred" displays relevant search suggestions', async ({ page }) => {
    // Step 1: Launch URL
    await searchPage.goto();
    await searchPage.waitForPageLoad();
    
    // Verify homepage loads successfully
    await expect(page).toHaveURL(TD.urlPatterns.homepage);
    await expect(page).toHaveTitle(TD.pageTitles.homepage);

    // Step 2: Locate search input field
    const isSearchVisible = await searchPage.isSearchInputVisible();
    const isSearchEnabled = await searchPage.isSearchInputEnabled();
    
    // Verify search input field is visible and enabled
    await expect(isSearchVisible).toBe(true);
    await expect(isSearchEnabled).toBe(true);

    // Step 3: Enter partial keyword in search field
    await searchPage.enterSearchKeyword(TD.searchKeywords.partialCred);
    
    // Verify text is entered in the search field
    const inputValue = await searchPage.getSearchInputValue();
    await expect(inputValue).toBe(TD.searchKeywords.partialCred);

    // Step 4: Observe suggestions
    // Wait for auto-suggest dropdown to appear
    const isSuggestionsVisible = await searchPage.isSuggestionDropdownVisible();
    
    // Verify search suggestions dropdown appears
    await expect(isSuggestionsVisible).toBe(true);
    
    // Verify relevant suggestions are displayed
    const suggestionsCount = await searchPage.getSuggestionsCount();
    await expect(suggestionsCount).toBeGreaterThan(0);
    
    // Verify suggestions contain relevant terms
    const suggestions = await searchPage.getSuggestionTexts();
    const hasRelevantSuggestion = suggestions.some(s => 
      s.toLowerCase().includes('cred')
    );
    await expect(hasRelevantSuggestion).toBe(true);
  });
});