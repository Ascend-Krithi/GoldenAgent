/**
 * Westpac Search Locators
 * Locators for search functionality on Westpac homepage
 */

const locators = {
  // Search input field
  searchInput: (page) => page.getByRole('searchbox').first(),
  
  // Alternative search input locator by placeholder
  searchInputByPlaceholder: (page) => page.getByPlaceholder(/search/i),
  
  // Search button/submit
  searchButton: (page) => page.getByRole('button', { name: /search/i }).first(),
  
  // Search suggestions dropdown
  searchSuggestions: (page) => page.getByRole('list', { name: /suggestions|results/i }),
  
  // Individual suggestion items
  suggestionItem: (page, text) => page.getByRole('option', { name: new RegExp(text, 'i') }),
  
  // Search results page heading
  searchResultsHeading: (page) => page.getByRole('heading', { name: /search results/i }),
  
  // Search results container
  searchResultsContainer: (page) => page.getByRole('main').first(),
  
  // Search result items
  searchResultItems: (page) => page.getByRole('article').or(page.getByRole('listitem')),
  
  // Search query display on results page
  searchQueryDisplay: (page) => page.locator('[data-search-query]').or(page.getByText(/you searched for/i))
};

module.exports = locators;