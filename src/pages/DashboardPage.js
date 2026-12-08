const loc = require('./locators/dashboard.locators');
const TD = require('../data/orangehrm-test-data');

class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.dashboard, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async isDashboardHeadingVisible() {
    return await loc.dashboardHeading(this.page).isVisible();
  }

  async getDashboardHeadingText() {
    return await loc.dashboardHeading(this.page).textContent();
  }

  async waitForDashboardToLoad() {
    await loc.dashboardHeading(this.page).waitFor({ state: 'visible', timeout: 10000 });
  }

  async isTimeAtWorkWidgetVisible() {
    return await loc.timeAtWorkWidget(this.page).isVisible();
  }

  async isMyActionsWidgetVisible() {
    return await loc.myActionsWidget(this.page).isVisible();
  }

  async isQuickLaunchWidgetVisible() {
    return await loc.quickLaunchWidget(this.page).isVisible();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = DashboardPage;