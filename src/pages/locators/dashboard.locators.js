const locators = {
  dashboardHeading: (page) => page.locator('h6.oxd-topbar-header-breadcrumb-module'),
  dashboardHeadingByRole: (page) => page.getByRole('heading', { name: 'Dashboard' }),
  leftNavSearch: (page) => page.locator('aside input[placeholder="Search"]'),
  upgradeButton: (page) => page.locator('button.orangehrm-upgrade-button'),
  userDropdown: (page) => page.locator('.oxd-userdropdown-tab'),
  activeDashboardNavLink: (page) => page.locator('aside a[href="/web/index.php/dashboard/index"]'),
  
  // Widget locators
  timeAtWorkWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Time at Work', { exact: true }) }).first(),
  myActionsWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('My Actions', { exact: true }) }).first(),
  quickLaunchWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Quick Launch', { exact: true }) }).first(),
  employeesOnLeaveTodayWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Employees on Leave Today', { exact: true }) }).first(),
  employeeDistributionBySubUnitWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Employee Distribution by Sub Unit', { exact: true }) }).first(),
  employeeDistributionByLocationWidget: (page) => page.locator('.orangehrm-dashboard-widget').filter({ has: page.getByText('Employee Distribution by Location', { exact: true }) }).first()
};

module.exports = locators;