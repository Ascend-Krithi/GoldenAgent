const { test, expect } = require('../../fixtures');
const WestpacSearchPage = require('../../pages/westpac-search.page');
const TD = require('../../data/westpac-test-data');

test.describe('[UI] QE-162: Verify No Results Message Display', { tag: ['@regression', '@negative', '@westpac'] }, () => {
  let searchPage;

  test('[QE-162][TS-004][AC02] Verify that entering a keyword with no matching results displays an appropriate no-results message', async ({ page }) => {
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
    await searchPage.enterSearchKeyword(TD.SEARCH_KEYWORDS.NO_RESULTS);
    const enteredValue = await searchPage.getSearchInputValue();
    expect(enteredValue).toBe(TD.EXPECTED_RESULTS.NO_RESULTS_KEYWORD);

    // Step 4: Submit search
    await searchPage.clickSearchButton();
    await page.waitForLoadState('domcontentloaded');
    const isNoResultsVisible = await searchPage.isNoResultsMessageVisible();
    expect(isNoResultsVisible).toBe(true);
    const noResultsText = await searchPage.getNoResultsMessageText();
    expect(noResultsText).toMatch(TD.MESSAGES.NO_RESULTS_PATTERN);
  });
});