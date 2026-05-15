'use strict';

const { Logger } = require('./logger');
const { TIMEOUTS } = require('../config/constants');

const log = new Logger('helpers');

class Helpers {
  static async waitForElementVisible(selector, timeout = TIMEOUTS.LONG) {
    log.debug(`Waiting for element to be visible: ${selector}`);
    const element = await $(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  static async waitForElementClickable(selector, timeout = TIMEOUTS.LONG) {
    log.debug(`Waiting for element to be clickable: ${selector}`);
    const element = await $(selector);
    await element.waitForEnabled({ timeout });
    return element;
  }

  static async waitForElementNotVisible(selector, timeout = TIMEOUTS.LONG) {
    log.debug(`Waiting for element to disappear: ${selector}`);
    const element = await $(selector);
    await element.waitForDisplayed({ timeout, reverse: true });
  }

  static async tapElement(selector, timeout = TIMEOUTS.LONG) {
    const element = await this.waitForElementClickable(selector, timeout);
    log.debug(`Tapping element: ${selector}`);
    await element.click();
  }

  static async typeText(selector, text, clearFirst = true) {
    log.debug(`Typing "${text}" into: ${selector}`);
    const element = await this.waitForElementClickable(selector);
    await element.click();
    if (clearFirst) {
      await element.clearValue();
    }
    await element.setValue(text);
    await browser.hideKeyboard();
  }

  static async getText(selector) {
    const element = await this.waitForElementVisible(selector);
    const text = await element.getText();
    log.debug(`Got text from ${selector}: "${text}"`);
    return text;
  }

  static async isElementDisplayed(selector, timeout = TIMEOUTS.SHORT) {
    try {
      const element = await $(selector);
      return await element.waitForDisplayed({ timeout });
    } catch (_e) {
      return false;
    }
  }

  static async isElementEnabled(selector, timeout = TIMEOUTS.SHORT) {
    try {
      const element = await $(selector);
      await element.waitForDisplayed({ timeout });
      return await element.isEnabled();
    } catch (_e) {
      return false;
    }
  }

  static async getAttribute(selector, attribute) {
    const element = await this.waitForElementVisible(selector);
    return await element.getAttribute(attribute);
  }

  static async hideKeyboard() {
    try {
      await browser.hideKeyboard();
    } catch (_e) {
      // Keyboard may already be hidden
    }
  }

  static async pause(ms) {
    log.debug(`Pausing for ${ms}ms`);
    await browser.pause(ms);
  }

  static getPlatform() {
    return browser.capabilities.platformName;
  }

  static isAndroid() {
    return this.getPlatform() === 'Android';
  }

  static isIOS() {
    return this.getPlatform() === 'iOS';
  }

  static async getElementCount(selector) {
    const elements = await $$(selector);
    return elements.length;
  }

  static async waitForAnimationEnd(additionalWait = 0) {
    await browser.pause(TIMEOUTS.ANIMATION + additionalWait);
  }

  static generateRandomEmail() {
    const timestamp = Date.now();
    return `test.user.${timestamp}@example.com`;
  }

  static generateRandomString(length = 8) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}

module.exports = { Helpers };
