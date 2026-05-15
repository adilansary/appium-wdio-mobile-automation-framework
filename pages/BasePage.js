'use strict';

const { Logger } = require('../utils/logger');
const { Gestures } = require('../utils/gestures');
const { Helpers } = require('../utils/helpers');
const { TIMEOUTS } = require('../config/constants');

class BasePage {
  constructor(pageName) {
    this.pageName = pageName;
    this.log = new Logger(pageName);
  }

  async waitForPageToLoad(selector, timeout = TIMEOUTS.LONG) {
    this.log.step(`Waiting for ${this.pageName} to load`);
    await Helpers.waitForElementVisible(selector, timeout);
    this.log.info(`${this.pageName} loaded`);
  }

  async tap(selector) {
    await Helpers.tapElement(selector);
  }

  async typeText(selector, text, clearFirst = true) {
    await Helpers.typeText(selector, text, clearFirst);
  }

  async getText(selector) {
    return await Helpers.getText(selector);
  }

  async isDisplayed(selector, timeout = TIMEOUTS.SHORT) {
    return await Helpers.isElementDisplayed(selector, timeout);
  }

  async getAttribute(selector, attribute) {
    return await Helpers.getAttribute(selector, attribute);
  }

  async scrollDown(percentage = 0.6) {
    await Gestures.scrollDown(percentage);
  }

  async scrollUp(percentage = 0.6) {
    await Gestures.scrollUp(percentage);
  }

  async swipeLeft() {
    await Gestures.swipeScreen('left');
  }

  async swipeRight() {
    await Gestures.swipeScreen('right');
  }

  async scrollToElement(selector, maxScrolls = 10) {
    await Gestures.scrollToElement(selector, maxScrolls);
  }

  async longPress(selector) {
    const element = await $(selector);
    await Gestures.longPress(element);
  }

  async hideKeyboard() {
    await Helpers.hideKeyboard();
  }

  async pause(ms) {
    await Helpers.pause(ms);
  }

  isAndroid() {
    return Helpers.isAndroid();
  }

  isIOS() {
    return Helpers.isIOS();
  }

  getPlatformSelector(androidSelector, iosSelector) {
    return this.isAndroid() ? androidSelector : iosSelector;
  }
}

module.exports = { BasePage };
