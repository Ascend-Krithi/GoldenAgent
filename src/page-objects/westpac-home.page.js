/**
 * Westpac Homepage Page Object
 * Page object for Westpac homepage interactions
 */

const loc = require('../locators/westpac-search.locators');
const testData = require('../data/westpac-test-data');

class WestpacHomePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to Westpac homepage
   */
  async goto() {
    await this.page.goto(testData.homepageURL, {
      waitUntil: 'domcontentloaded',
      timeout: testData.timeouts.navigation
    });
  }

  /**
   * Get search input field locator
   * @returns {Locator} Search input field
   */
  getSearchInput() {
    return loc.searchInput(this.page);
  }

  /**
   * Get search button locator
   * @returns {Locator} Search button
   */
  getSearchButton() {
    return loc.searchButton(this.page);
  }

  /**
   * Check if search input is visible and enabled
   * @returns {Promise<boolean>} True if search input is visible and enabled
   */
  async isSearchInputVisible() {
    const searchInput = this.getSearchInput();
    const isVisible = await searchInput.isVisible();
    const isEnabled = await searchInput.isEnabled();
    return isVisible && isEnabled;
  }

  /**
   * Enter text into search field
   * @param {string} keyword - Search keyword to enter
   */
  async enterSearchKeyword(keyword) {
    const searchInput = this.getSearchInput();
    await searchInput.clear();
    await searchInput.fill(keyword);
  }

  /**
   * Get the current value of search input
   * @returns {Promise<string>} Current search input value
   */
  async getSearchInputValue() {
    const searchInput = this.getSearchInput();
    return await searchInput.inputValue();
  }

  /**
   * Click search button to submit search
   */
  async clickSearchButton() {
    const searchButton = this.getSearchButton();
    await searchButton.click();
  }

  /**
   * Submit search by pressing Enter key
   */
  async submitSearchByEnter() {
    const searchInput = this.getSearchInput();
    await searchInput.press('Enter');
  }

  /**
   * Perform complete search action
   * @param {string} keyword - Search keyword
   * @param {string} submitMethod - 'button' or 'enter' (default: 'button')
   */
  async performSearch(keyword, submitMethod = 'button') {
    await this.enterSearchKeyword(keyword);
    if (submitMethod === 'enter') {
      await this.submitSearchByEnter();
    } else {
      await this.clickSearchButton();
    }
  }

  /**
   * Get search suggestions dropdown locator
   * @returns {Locator} Search suggestions dropdown
   */
  getSearchSuggestions() {
    return loc.searchSuggestions(this.page);
  }

  /**
   * Check if search suggestions are visible
   * @returns {Promise<boolean>} True if suggestions are visible
   */
  async areSuggestionsVisible() {
    const suggestions = this.getSearchSuggestions();
    return await suggestions.isVisible();
  }

  /**
   * Get specific suggestion item
   * @param {string} text - Suggestion text to find
   * @returns {Locator} Suggestion item locator
   */
  getSuggestionItem(text) {
    return loc.suggestionItem(this.page, text);
  }

  /**
   * Get count of visible suggestions
   * @returns {Promise<number>} Number of visible suggestions
   */
  async getSuggestionsCount() {
    const suggestions = this.getSearchSuggestions();
    return await suggestions.count();
  }
}

module.exports = WestpacHomePage;