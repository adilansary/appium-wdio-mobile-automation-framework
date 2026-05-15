'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  PRODUCT_TITLE: '~test-Product title',
  PRODUCT_PRICE: '~test-Product price',
  PRODUCT_DESCRIPTION: '~test-Product description',
  ADD_TO_CART: '~test-ADD TO CART',
  REMOVE_FROM_CART: '~test-REMOVE',
  BACK_BUTTON_ANDROID: '~Navigate up',
  BACK_BUTTON_IOS: '~Back',
  CART_ICON: '~test-Cart',
  COUNTER_MINUS: '~test-Counter minus button',
  COUNTER_PLUS: '~test-Counter plus button',
  COUNTER_VALUE: '~test-Counter amount',
  HIGHLIGHT_COLOR: '~test-HIGHLIGHT',
  COLOR_SELECTION: '~test-Color',
};

class ProductDetailPage extends BasePage {
  constructor() {
    super('ProductDetailPage');
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.PRODUCT_TITLE, TIMEOUTS.LONG);
  }

  async getProductTitle() {
    return await this.getText(SELECTORS.PRODUCT_TITLE);
  }

  async getProductPrice() {
    return await this.getText(SELECTORS.PRODUCT_PRICE);
  }

  async getProductDescription() {
    return await this.getText(SELECTORS.PRODUCT_DESCRIPTION);
  }

  async addToCart() {
    this.log.step('Adding product to cart from detail page');
    await this.tap(SELECTORS.ADD_TO_CART);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async removeFromCart() {
    this.log.step('Removing product from cart from detail page');
    await this.tap(SELECTORS.REMOVE_FROM_CART);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async isAddToCartDisplayed() {
    return await this.isDisplayed(SELECTORS.ADD_TO_CART, TIMEOUTS.SHORT);
  }

  async isRemoveFromCartDisplayed() {
    return await this.isDisplayed(SELECTORS.REMOVE_FROM_CART, TIMEOUTS.SHORT);
  }

  async increaseQuantity(times = 1) {
    for (let i = 0; i < times; i++) {
      this.log.step(`Incrementing quantity (${i + 1}/${times})`);
      await this.tap(SELECTORS.COUNTER_PLUS);
      await browser.pause(300);
    }
  }

  async decreaseQuantity(times = 1) {
    for (let i = 0; i < times; i++) {
      this.log.step(`Decrementing quantity (${i + 1}/${times})`);
      await this.tap(SELECTORS.COUNTER_MINUS);
      await browser.pause(300);
    }
  }

  async getQuantity() {
    const text = await this.getText(SELECTORS.COUNTER_VALUE);
    return parseInt(text);
  }

  async goBack() {
    this.log.step('Navigating back from product detail');
    const backSelector = this.isAndroid()
      ? SELECTORS.BACK_BUTTON_ANDROID
      : SELECTORS.BACK_BUTTON_IOS;
    await this.tap(backSelector);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapCartIcon() {
    this.log.step('Navigating to cart from product detail');
    await this.tap(SELECTORS.CART_ICON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async swipeProductImages(direction = 'left') {
    this.log.step(`Swiping product images ${direction}`);
    await this.swipeLeft();
  }
}

module.exports = new ProductDetailPage();
