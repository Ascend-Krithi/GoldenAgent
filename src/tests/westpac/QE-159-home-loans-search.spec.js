const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[TS-001] Valid Product Keyword Search - Home Loans', () => {
  let searchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new WestpacSearchPage(page);
  });

  test('[QE-159][AC01] Verify that entering a valid product keyword "Home loans" displays relevant search results', async ({ page }) => {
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

    // Step 3: Enter keyword in search field
    await searchPage.enterSearchKeyword(TD.searchKeywords.validProduct);
    
    // Verify text is entered in the search field
    const inputValue = await searchPage.getSearchInputValue();
    await expect(inputValue).toBe(TD.searchKeywords.validProduct);

    // Step 4: Submit search
    await searchPage.submitSearchByEnter();
    await searchPage.waitForPageLoad();
    
    // Verify search results page is displayed
    const isResultsVisible = await searchPage.isSearchResultsVisible();
    await expect(isResultsVisible).toBe(true);
    
    // Verify relevant results are displayed
    const resultsCount = await searchPage.getSearchResultsCount();
    await expect(resultsCount).toBeGreaterThan(0);
  });
});