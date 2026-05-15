'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  PAGE_TITLE: '~test-Checkout: Order Review',
  PAYMENT_INFO: '~test-Payment Info',
  SHIPPING_INFO: '~test-Shipping Info',
  PRICE_TOTAL: '~test-Price total',
  ITEM_TOTAL: '~test-SubTotal',
  TAX_AMOUNT: '~test-Tax',
  ORDER_TOTAL: '~test-Total',
  CART_ITEM: '~test-Item',
  FINISH_BUTTON: '~test-FINISH',
  CANCEL_BUTTON: '~test-CANCEL',
};

class CheckoutReviewPage extends BasePage {
  constructor() {
    super('CheckoutReviewPage');
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.FINISH_BUTTON, TIMEOUTS.LONG);
  }

  async getItemTotal() {
    return await this.getText(SELECTORS.ITEM_TOTAL);
  }

  async getTaxAmount() {
    return await this.getText(SELECTORS.TAX_AMOUNT);
  }

  async getOrderTotal() {
    return await this.getText(SELECTORS.ORDER_TOTAL);
  }

  async getPaymentInfo() {
    return await this.getText(SELECTORS.PAYMENT_INFO);
  }

  async getShippingInfo() {
    return await this.getText(SELECTORS.SHIPPING_INFO);
  }

  async getOrderItemCount() {
    const items = await $$(SELECTORS.CART_ITEM);
    return items.length;
  }

  async tapFinish() {
    this.log.step('Finishing order');
    await this.tap(SELECTORS.FINISH_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapCancel() {
    this.log.step('Cancelling order at review');
    await this.tap(SELECTORS.CANCEL_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async isFinishButtonDisplayed() {
    return await this.isDisplayed(SELECTORS.FINISH_BUTTON, TIMEOUTS.SHORT);
  }
}

module.exports = new CheckoutReviewPage();
