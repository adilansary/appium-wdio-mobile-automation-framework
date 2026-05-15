'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  MENU_CONTAINER: '~test-Menu',
  CATALOG_LINK: '~test-Catalog',
  WEBVIEW_LINK: '~test-Webview',
  QR_SCANNER_LINK: '~test-QR Code Scanner',
  GEO_LOCATION_LINK: '~test-Geo Location',
  DRAWING_LINK: '~test-Drawing',
  ABOUT_LINK: '~test-About',
  LOGOUT_BUTTON: '~test-Log Out',
  RESET_APP_STATE: '~test-Reset App State',
  CLOSE_BUTTON: '~test-Close',
};

class MenuPage extends BasePage {
  constructor() {
    super('MenuPage');
  }

  async waitForMenuOpen() {
    await this.waitForPageToLoad(SELECTORS.CATALOG_LINK, TIMEOUTS.MEDIUM);
  }

  async tapCatalog() {
    this.log.step('Navigating to Catalog');
    await this.tap(SELECTORS.CATALOG_LINK);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapWebview() {
    this.log.step('Navigating to Webview');
    await this.tap(SELECTORS.WEBVIEW_LINK);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapAbout() {
    this.log.step('Navigating to About');
    await this.tap(SELECTORS.ABOUT_LINK);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapLogout() {
    this.log.step('Logging out');
    await this.tap(SELECTORS.LOGOUT_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapResetAppState() {
    this.log.step('Resetting app state');
    await this.tap(SELECTORS.RESET_APP_STATE);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async closeMenu() {
    this.log.step('Closing menu');
    try {
      await this.tap(SELECTORS.CLOSE_BUTTON);
    } catch (_e) {
      if (this.isAndroid()) {
        await browser.back();
      }
    }
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async logout() {
    await this.waitForMenuOpen();
    await this.tapLogout();
  }
}

module.exports = new MenuPage();
