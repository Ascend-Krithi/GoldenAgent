const loc = require('./locators/login.locators');
const TD = require('../data/orangehrm-test-data');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(TD.urls.login, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async isLoginHeadingVisible() {
    return await loc.loginHeading(this.page).isVisible();
  }

  async isUsernameFieldVisible() {
    return await loc.usernameInput(this.page).isVisible();
  }

  async isUsernameFieldEnabled() {
    return await loc.usernameInput(this.page).isEnabled();
  }

  async isPasswordFieldVisible() {
    return await loc.passwordInput(this.page).isVisible();
  }

  async isPasswordFieldEnabled() {
    return await loc.passwordInput(this.page).isEnabled();
  }

  async isLoginButtonVisible() {
    return await loc.loginButton(this.page).isVisible();
  }

  async isLoginButtonEnabled() {
    return await loc.loginButton(this.page).isEnabled();
  }

  async getLoginButtonText() {
    return await loc.loginButtonByRole(this.page).textContent();
  }

  async enterUsername(username) {
    await loc.usernameInput(this.page).fill(username);
  }

  async enterPassword(password) {
    await loc.passwordInput(this.page).fill(password);
  }

  async clickLoginButton() {
    await loc.loginButton(this.page).click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = LoginPage;