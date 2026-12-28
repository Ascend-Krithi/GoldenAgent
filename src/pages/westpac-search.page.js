const loc = require('./locators/westpac-search.locators');
const URL = 'https://www.westpac.com.au/';

class WestpacSearchPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async isSearchInputVisible() {
    return await loc.searchInput(this.page).isVisible();
  }

  async isSearchInputEnabled() {
    return await loc.searchInput(this.page).isEnabled();
  }

  async enterSearchKeyword(keyword) {
    await loc.searchInput(this.page).fill(keyword);
  }

  async clickSearchButton() {
    await loc.searchButton(this.page).click();
  }

  async submitSearch(keyword) {
    await this.enterSearchKeyword(keyword);
    await this.clickSearchButton();
  }

  async getSearchInputValue() {
    return await loc.searchInput(this.page).inputValue();
  }

  async isSearchResultsVisible() {
    return await loc.searchResultsContainer(this.page).isVisible();
  }

  async getSearchResultCount() {
    return await loc.searchResultItems(this.page).count();
  }

  async isNoResultsMessageVisible() {
    return await loc.noResultsMessage(this.page).isVisible();
  }

  async getNoResultsMessageText() {
    return await loc.noResultsMessage(this.page).textContent();
  }
}

module.exports = WestpacSearchPage;