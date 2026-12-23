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

  async getSearchInputValue() {
    return await loc.searchInput(this.page).inputValue();
  }

  async clickSearchButton() {
    await loc.searchButton(this.page).click();
  }

  async submitSearchByEnter() {
    await loc.searchInput(this.page).press('Enter');
  }

  async searchFor(keyword) {
    await this.enterSearchKeyword(keyword);
    await this.submitSearchByEnter();
  }

  async isSearchResultsVisible() {
    return await loc.searchResultsContainer(this.page).isVisible();
  }

  async getSearchResultsCount() {
    return await loc.searchResultItems(this.page).count();
  }

  async isNoResultsMessageVisible() {
    try {
      return await loc.noResultsMessage(this.page).isVisible({ timeout: 5000 });
    } catch {
      return await loc.noResultsText(this.page).isVisible({ timeout: 5000 });
    }
  }

  async getNoResultsMessageText() {
    try {
      return await loc.noResultsMessage(this.page).textContent();
    } catch {
      return await loc.noResultsText(this.page).textContent();
    }
  }

  async isSuggestionDropdownVisible() {
    return await loc.suggestionDropdown(this.page).isVisible({ timeout: 3000 });
  }

  async getSuggestionsCount() {
    return await loc.suggestionItems(this.page).count();
  }

  async getSuggestionTexts() {
    const count = await this.getSuggestionsCount();
    const suggestions = [];
    for (let i = 0; i < count; i++) {
      const text = await loc.suggestionItems(this.page).nth(i).textContent();
      suggestions.push(text.trim());
    }
    return suggestions;
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = WestpacSearchPage;