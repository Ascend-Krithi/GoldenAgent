/**
 * Westpac Test Data Module
 * Centralized test data for Westpac search functionality
 */

module.exports = {
  urls: {
    homepage: 'https://www.westpac.com.au/',
    searchResults: /westpac\.com\.au.*search/i
  },

  urlPatterns: {
    homepage: /westpac\.com\.au\/?$/,
    searchResults: /search|results/i
  },

  searchKeywords: {
    validProduct: 'Home loans',
    validService: 'credit cards',
    validTool: 'calculator',
    noResults: 'xyzabc123nonexistent',
    nonsensical: 'asdfghjkl',
    partialHome: 'Home',
    partialCred: 'Cred'
  },

  expectedResults: {
    homeLoans: ['Home loans', 'Home insurance', 'Home equity'],
    creditCards: ['Credit cards', 'Credit score', 'Credit limit'],
    calculators: ['loan calculator', 'mortgage calculator', 'savings calculator']
  },

  messages: {
    noResults: /no results found|couldn't find any matches|no matches/i,
    alternativeGuidance: /try different|refine your search|suggestions/i
  },

  pageTitles: {
    homepage: /westpac/i,
    searchResults: /search.*westpac|westpac.*search/i
  }
};