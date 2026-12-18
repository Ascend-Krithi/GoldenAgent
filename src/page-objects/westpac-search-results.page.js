/**
 * Westpac Search Results Page Object
 * Page object for search results page interactions
 */

const loc = require('../locators/westpac-search.locators');

class WestpacSearchResultsPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Get search results heading locator
   * @returns {Locator} Search results heading
   */
  getSearchResultsHeading() {
    return loc.searchResultsHeading(this.page);
  }

  /**
   * Get search results container locator
   * @returns {Locator} Search results container
   */
  getSearchResultsContainer() {
    return loc.searchResultsContainer(this.page);
  }

  /**
   * Get all search result items
   * @returns {Locator} Search result items
   */
  getSearchResultItems() {
    return loc.searchResultItems(this.page);
  }

  /**
   * Check if search results are displayed
   * @returns {Promise<boolean>} True if results are visible
   */
  async areSearchResultsDisplayed() {
    const resultsContainer = this.getSearchResultsContainer();
    return await resultsContainer.isVisible();
  }

  /**
   * Get count of search result items
   * @returns {Promise<number>} Number of result items
   */
  async getResultsCount() {
    const resultItems = this.getSearchResultItems();
    return await resultItems.count();
  }

  /**
   * Get search input field on results page
   * @returns {Locator} Search input field
   */
  getSearchInput() {
    return loc.searchInput(this.page);
  }

  /**
   * Get the retained search query value
   * @returns {Promise<string>} Search query value
   */
  async getRetainedSearchQuery() {
    const searchInput = this.getSearchInput();
    return await searchInput.inputValue();
  }

  /**
   * Check if page contains specific keyword in results
   * @param {string} keyword - Keyword to search for
   * @returns {Promise<boolean>} True if keyword found in page content
   */
  async containsKeyword(keyword) {
    const pageContent = await this.page.content();
    return pageContent.toLowerCase().includes(keyword.toLowerCase());
  }

  /**
   * Verify results contain expected content keywords
   * @param {Array<string>} keywords - Array of expected keywords
   * @returns {Promise<boolean>} True if any keyword is found
   */
  async containsAnyKeyword(keywords) {
    for (const keyword of keywords) {
      const found = await this.containsKeyword(keyword);
      if (found) return true;
    }
    return false;
  }

  /**
   * Get result item by index
   * @param {number} index - Zero-based index
   * @returns {Locator} Result item at index
   */
  getResultItemByIndex(index) {
    return this.getSearchResultItems().nth(index);
  }
}

module.exports = WestpacSearchResultsPage;