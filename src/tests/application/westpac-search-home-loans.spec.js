const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[UI] QE-159: Verify Home Loans Search Functionality', { tag: ['@smoke', '@regression', '@westpac'] }, () => {
  let searchPage;

  test('[QE-159][TS-001][AC01] Verify that entering a valid product keyword "Home loans" displays relevant search results', async ({ page }) => {
    searchPage = new WestpacSearchPage(page);

    // Step 1: Launch URL
    await searchPage.goto();
    await expect(page).toHaveURL(TD.URL);

    // Step 2: Locate search input field
    const isSearchVisible = await searchPage.isSearchInputVisible();
    expect(isSearchVisible).toBe(true);
    const isSearchEnabled = await searchPage.isSearchInputEnabled();
    expect(isSearchEnabled).toBe(true);

    // Step 3: Enter keyword in search field
    await searchPage.enterSearchKeyword(TD.SEARCH_KEYWORDS.HOME_LOANS);
    const enteredValue = await searchPage.getSearchInputValue();
    expect(enteredValue).toBe(TD.EXPECTED_RESULTS.HOME_LOANS_KEYWORD);

    // Step 4: Submit search
    await searchPage.clickSearchButton();
    await page.waitForLoadState('domcontentloaded');
    const isResultsVisible = await searchPage.isSearchResultsVisible();
    expect(isResultsVisible).toBe(true);
    const resultCount = await searchPage.getSearchResultCount();
    expect(resultCount).toBeGreaterThan(0);
  });
});