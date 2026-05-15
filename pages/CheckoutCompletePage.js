'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  PONY_EXPRESS: '~test-Pony Express',
  CHECKOUT_COMPLETE_TITLE: '~test-THANK YOU FOR YOU ORDER',
  CONFIRMATION_MESSAGE: '~test-Your order has been dispatched',
  BACK_HOME_BUTTON: '~test-BACK HOME',
};

class CheckoutCompletePage extends BasePage {
  constructor() {
    super('CheckoutCompletePage');
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.BACK_HOME_BUTTON, TIMEOUTS.LONG);
  }

  async getConfirmationTitle() {
    return await this.getText(SELECTORS.CHECKOUT_COMPLETE_TITLE);
  }

  async getConfirmationMessage() {
    return await this.getText(SELECTORS.CONFIRMATION_MESSAGE);
  }

  async tapBackHome() {
    this.log.step('Navigating back to home');
    await this.tap(SELECTORS.BACK_HOME_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async isOrderConfirmed() {
    return await this.isDisplayed(SELECTORS.PONY_EXPRESS, TIMEOUTS.SHORT);
  }
}

module.exports = new CheckoutCompletePage();
