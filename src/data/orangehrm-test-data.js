const TD = {
  urls: {
    login: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    dashboard: 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
  },
  
  urlPatterns: {
    login: /\/auth\/login$/,
    dashboard: /\/dashboard\/index$/
  },
  
  credentials: {
    username: 'Admin',
    password: process.env.ORANGEHRM_PASSWORD || 'admin123'
  },
  
  pageTitles: {
    orangeHRM: 'OrangeHRM',
    dashboard: 'Dashboard'
  },
  
  widgets: {
    timeAtWork: 'Time at Work',
    myActions: 'My Actions',
    quickLaunch: 'Quick Launch'
  },
  
  expectedTexts: {
    dashboardHeading: 'Dashboard',
    loginHeading: 'Login'
  }
};

module.exports = TD;