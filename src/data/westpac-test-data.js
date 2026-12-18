/**
 * Westpac Test Data
 * Centralized test data for Westpac application testing
 */

const westpacTestData = {
  // URLs
  baseURL: 'https://www.westpac.com.au',
  homepageURL: 'https://www.westpac.com.au/',
  
  // Search keywords
  searchKeywords: {
    homeLoans: 'Home loans',
    creditCards: 'credit cards',
    calculator: 'calculator',
    partialHome: 'Home',
    partialSav: 'sav'
  },
  
  // Expected search result content
  expectedResults: {
    homeLoans: {
      keywords: ['home loan', 'mortgage', 'property', 'rates', 'calculator'],
      description: 'Home loan products, rates, calculators'
    },
    creditCards: {
      keywords: ['credit card', 'card', 'features', 'comparison', 'rewards'],
      description: 'Credit card products, features, comparison tools'
    },
    calculator: {
      keywords: ['calculator', 'mortgage', 'loan', 'savings', 'repayment'],
      description: 'Financial calculators (mortgage, loan, savings, etc.)'
    }
  },
  
  // Expected suggestions
  expectedSuggestions: {
    home: ['Home loans', 'Home insurance', 'Home equity'],
    sav: ['Savings accounts', 'Savings calculator', 'Savings rates']
  },
  
  // Timeouts
  timeouts: {
    navigation: 60000,
    defaultWait: 30000,
    suggestionWait: 5000
  }
};

module.exports = westpacTestData;