const locators = {
  searchInput: (page) => page.locator('input[type="search"]').first(),
  searchButton: (page) => page.locator('button[type="submit"]').first(),
  searchResultsContainer: (page) => page.locator('.search-results').first(),
  searchResultItems: (page) => page.locator('.search-result-item'),
  noResultsMessage: (page) => page.locator('.no-results-message').first(),
  pageHeading: (page) => page.locator('h1').first()
};
module.exports = locators;