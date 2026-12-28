const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[UI] QE-160: Verify Credit Cards Search Functionality', { tag: ['@smoke', '@regression', '@westpac'] }, () => {
  let searchPage;

  test('[QE-160][TS-002][AC01] Verify that entering a valid service keyword "credit cards" displays relevant search results', async ({ page }) => {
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
    await searchPage.enterSearchKeyword(TD.SEARCH_KEYWORDS.CREDIT_CARDS);
    const enteredValue = await searchPage.getSearchInputValue();
    expect(enteredValue).toBe(TD.EXPECTED_RESULTS.CREDIT_CARDS_KEYWORD);

    // Step 4: Submit search
    await searchPage.clickSearchButton();
    await page.waitForLoadState('domcontentloaded');
    const isResultsVisible = await searchPage.isSearchResultsVisible();
    expect(isResultsVisible).toBe(true);
    const resultCount = await searchPage.getSearchResultCount();
    expect(resultCount).toBeGreaterThan(0);
  });
});