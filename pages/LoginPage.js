'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  USERNAME_FIELD: '~test-Username',
  PASSWORD_FIELD: '~test-Password',
  LOGIN_BUTTON: '~test-LOGIN',
  ERROR_MESSAGE: '~test-Error message',
  LOGIN_LOGO: '~test-Login',
};

class LoginPage extends BasePage {
  constructor() {
    super('LoginPage');
  }

  get usernameField() {
    return $(SELECTORS.USERNAME_FIELD);
  }

  get passwordField() {
    return $(SELECTORS.PASSWORD_FIELD);
  }

  get loginButton() {
    return $(SELECTORS.LOGIN_BUTTON);
  }

  get errorMessage() {
    return $(SELECTORS.ERROR_MESSAGE);
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.LOGIN_BUTTON, TIMEOUTS.EXTRA_LONG);
  }

  async enterUsername(username) {
    this.log.step(`Entering username: ${username}`);
    await this.typeText(SELECTORS.USERNAME_FIELD, username);
  }

  async enterPassword(password) {
    this.log.step('Entering password');
    await this.typeText(SELECTORS.PASSWORD_FIELD, password);
  }

  async tapLoginButton() {
    this.log.step('Tapping login button');
    await this.tap(SELECTORS.LOGIN_BUTTON);
  }

  async login(username, password) {
    this.log.step(`Logging in with user: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.tapLoginButton();
  }

  async getErrorMessage() {
    await this.waitForPageToLoad(SELECTORS.ERROR_MESSAGE, TIMEOUTS.MEDIUM);
    return await this.getText(SELECTORS.ERROR_MESSAGE);
  }

  async isErrorMessageDisplayed() {
    return await this.isDisplayed(SELECTORS.ERROR_MESSAGE, TIMEOUTS.MEDIUM);
  }

  async isLoginButtonEnabled() {
    const button = await this.loginButton;
    return await button.isEnabled();
  }
}

module.exports = new LoginPage();
