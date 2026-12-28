module.exports = {
  URL: 'https://www.westpac.com.au/',
  SEARCH_KEYWORDS: {
    HOME_LOANS: 'Home loans',
    CREDIT_CARDS: 'credit cards',
    CALCULATOR: 'calculator',
    NO_RESULTS: 'xyzabc123nonexistent'
  },
  EXPECTED_RESULTS: {
    HOME_LOANS_KEYWORD: 'Home loans',
    CREDIT_CARDS_KEYWORD: 'credit cards',
    CALCULATOR_KEYWORD: 'calculator',
    NO_RESULTS_KEYWORD: 'xyzabc123nonexistent'
  },
  MESSAGES: {
    NO_RESULTS_PATTERN: /no results|couldn't find any matches|no matches found/i
  }
};