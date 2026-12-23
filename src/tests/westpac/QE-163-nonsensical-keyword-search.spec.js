const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[TS-005] Nonsensical Keyword - Negative Test', () => {
  let searchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new WestpacSearchPage(page);
  });

  test('[QE-163][AC02] Verify that entering a nonsensical keyword displays alternative search guidance or no-results message', async ({ page }) => {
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

    // Step 3: Enter nonsensical keyword in search field
    await searchPage.enterSearchKeyword(TD.searchKeywords.nonsensical);
    
    // Verify text is entered in the search field
    const inputValue = await searchPage.getSearchInputValue();
    await expect(inputValue).toBe(TD.searchKeywords.nonsensical);

    // Step 4: Submit search
    await searchPage.submitSearchByEnter();
    await searchPage.waitForPageLoad();
    
    // Verify no-results message or alternative guidance is displayed
    const isNoResultsVisible = await searchPage.isNoResultsMessageVisible();
    await expect(isNoResultsVisible).toBe(true);
    
    // Verify system handles input gracefully with appropriate message
    const noResultsText = await searchPage.getNoResultsMessageText();
    await expect(noResultsText).toMatch(TD.messages.noResults);
  });
});