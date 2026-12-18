/**
 * Test: QE-99
 * [TS-002][AC01] Verify that entering a valid service keyword 'credit cards' 
 * and submitting the search displays relevant search results
 */

const { test, expect } = require('../../fixtures');
const WestpacHomePage = require('../../page-objects/westpac-home.page');
const WestpacSearchResultsPage = require('../../page-objects/westpac-search-results.page');
const testData = require('../../data/westpac-test-data');

test.describe('[TS-002][AC01] Credit Cards Search Functionality', () => {
  let homePage;
  let searchResultsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new WestpacHomePage(page);
    searchResultsPage = new WestpacSearchResultsPage(page);
  });

  test('QE-99: Verify entering valid service keyword "credit cards" displays relevant search results', async ({ page }) => {
    // Step 1: Navigate to Westpac homepage
    await homePage.goto();
    
    // Verify homepage loads successfully
    await expect(page).toHaveURL(testData.homepageURL);
    
    // Step 2: Locate the search input field on the homepage
    const searchInput = homePage.getSearchInput();
    
    // Verify search input field is displayed and enabled
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toBeEnabled();
    
    // Step 3: Enter the keyword into the search field
    await homePage.enterSearchKeyword(testData.searchKeywords.creditCards);
    
    // Verify text 'credit cards' is entered and visible in the search field
    const inputValue = await homePage.getSearchInputValue();
    expect(inputValue).toBe(testData.searchKeywords.creditCards);
    await expect(searchInput).toHaveValue(testData.searchKeywords.creditCards);
    
    // Step 4: Submit the search by clicking the search button
    await homePage.clickSearchButton();
    
    // Verify search is submitted and results page loads
    await expect(page).not.toHaveURL(testData.homepageURL);
    
    // Step 5: Verify search results are displayed
    const resultsContainer = searchResultsPage.getSearchResultsContainer();
    await expect(resultsContainer).toBeVisible();
    
    // Verify search results page displays relevant credit card products
    const resultsCount = await searchResultsPage.getResultsCount();
    expect(resultsCount).toBeGreaterThan(0);
    
    // Verify relevant content is present (credit card products, features, comparison tools)
    const containsRelevantContent = await searchResultsPage.containsAnyKeyword(
      testData.expectedResults.creditCards.keywords
    );
    expect(containsRelevantContent).toBeTruthy();
    
    // Verify search query is retained in the search field
    const retainedQuery = await searchResultsPage.getRetainedSearchQuery();
    expect(retainedQuery).toContain('credit');
  });
});