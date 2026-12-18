/**
 * Test: QE-98
 * [TS-001][AC01] Verify that entering a valid product keyword 'Home loans' 
 * and submitting the search displays relevant search results
 */

const { test, expect } = require('../../fixtures');
const WestpacHomePage = require('../../page-objects/westpac-home.page');
const WestpacSearchResultsPage = require('../../page-objects/westpac-search-results.page');
const testData = require('../../data/westpac-test-data');

test.describe('[TS-001][AC01] Home Loans Search Functionality', () => {
  let homePage;
  let searchResultsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new WestpacHomePage(page);
    searchResultsPage = new WestpacSearchResultsPage(page);
  });

  test('QE-98: Verify entering valid product keyword "Home loans" displays relevant search results', async ({ page }) => {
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
    await homePage.enterSearchKeyword(testData.searchKeywords.homeLoans);
    
    // Verify text 'Home loans' is entered and visible in the search field
    const inputValue = await homePage.getSearchInputValue();
    expect(inputValue).toBe(testData.searchKeywords.homeLoans);
    await expect(searchInput).toHaveValue(testData.searchKeywords.homeLoans);
    
    // Step 4: Submit the search by clicking the search button
    await homePage.clickSearchButton();
    
    // Verify search is submitted and results page loads
    await expect(page).not.toHaveURL(testData.homepageURL);
    
    // Step 5: Verify search results are displayed
    const resultsContainer = searchResultsPage.getSearchResultsContainer();
    await expect(resultsContainer).toBeVisible();
    
    // Verify search results page displays relevant home loan products
    const resultsCount = await searchResultsPage.getResultsCount();
    expect(resultsCount).toBeGreaterThan(0);
    
    // Verify relevant content is present (home loan products, rates, calculators)
    const containsRelevantContent = await searchResultsPage.containsAnyKeyword(
      testData.expectedResults.homeLoans.keywords
    );
    expect(containsRelevantContent).toBeTruthy();
    
    // Verify search query is retained in the search field
    const retainedQuery = await searchResultsPage.getRetainedSearchQuery();
    expect(retainedQuery).toContain('Home');
  });
});