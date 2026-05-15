'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  PAGE_TITLE: '~test-Checkout: Your Info',
  FIRST_NAME: '~test-First Name',
  LAST_NAME: '~test-Last Name',
  POSTAL_CODE: '~test-Zip/Postal Code',
  CONTINUE_BUTTON: '~test-CONTINUE',
  CANCEL_BUTTON: '~test-CANCEL',
  ERROR_MESSAGE: '~test-Error message',
};

class CheckoutAddressPage extends BasePage {
  constructor() {
    super('CheckoutAddressPage');
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.FIRST_NAME, TIMEOUTS.LONG);
  }

  async enterFirstName(firstName) {
    this.log.step(`Entering first name: ${firstName}`);
    await this.typeText(SELECTORS.FIRST_NAME, firstName);
  }

  async enterLastName(lastName) {
    this.log.step(`Entering last name: ${lastName}`);
    await this.typeText(SELECTORS.LAST_NAME, lastName);
  }

  async enterPostalCode(postalCode) {
    this.log.step(`Entering postal code: ${postalCode}`);
    await this.typeText(SELECTORS.POSTAL_CODE, postalCode);
  }

  async fillShippingInfo({ firstName, lastName, postalCode }) {
    this.log.step('Filling shipping info');
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  async tapContinue() {
    this.log.step('Tapping continue');
    await this.hideKeyboard();
    await this.tap(SELECTORS.CONTINUE_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapCancel() {
    this.log.step('Tapping cancel');
    await this.tap(SELECTORS.CANCEL_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async getErrorMessage() {
    return await this.getText(SELECTORS.ERROR_MESSAGE);
  }

  async isErrorMessageDisplayed() {
    return await this.isDisplayed(SELECTORS.ERROR_MESSAGE, TIMEOUTS.SHORT);
  }

  async submitShippingInfo(firstName, lastName, postalCode) {
    await this.fillShippingInfo({ firstName, lastName, postalCode });
    await this.tapContinue();
  }
}

module.exports = new CheckoutAddressPage();
