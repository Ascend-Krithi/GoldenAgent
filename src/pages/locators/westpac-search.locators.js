/**
 * Westpac Search Locators
 * NOTE: These locators need to be verified against the actual Westpac website
 * URL: https://www.westpac.com.au/
 */

const locators = {
  // TODO: Verify these selectors against actual Westpac website
  searchInput: (page) => page.locator('input[type="search"]').first(),
  searchButton: (page) => page.locator('button[type="submit"]').first(),
  searchSubmitAlt: (page) => page.getByRole('button', { name: 'Search' }).first(),
  searchResultsContainer: (page) => page.locator('[data-testid="search-results"], .search-results').first(),
  searchResultItems: (page) => page.locator('.search-result-item, [data-testid="search-result"]'),
  noResultsMessage: (page) => page.locator('.no-results, [data-testid="no-results"]').first(),
  noResultsText: (page) => page.getByText(/no results found|couldn't find any matches/i).first(),
  suggestionDropdown: (page) => page.locator('.autocomplete-suggestions, [role="listbox"]').first(),
  suggestionItems: (page) => page.locator('.suggestion-item, [role="option"]'),
  pageHeading: (page) => page.getByRole('heading', { level: 1 }).first(),
  searchResultTitle: (page) => page.locator('.search-result-title, h3').first()
};

module.exports = locators;