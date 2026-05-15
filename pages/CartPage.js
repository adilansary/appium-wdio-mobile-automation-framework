'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  CART_TITLE: '~test-Cart',
  CHECKOUT_BUTTON: '~test-CHECKOUT',
  CONTINUE_SHOPPING: '~test-CONTINUE SHOPPING',
  CART_ITEM: '~test-Item',
  ITEM_TITLE: '~test-Item title',
  ITEM_PRICE: '~test-Item price',
  ITEM_QUANTITY: '~test-Amount',
  REMOVE_ITEM: '~test-Remove Item',
  EMPTY_CART_MESSAGE: '~test-No Items',
};

class CartPage extends BasePage {
  constructor() {
    super('CartPage');
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.CART_TITLE, TIMEOUTS.LONG);
  }

  async getCartItemCount() {
    const items = await $$(SELECTORS.CART_ITEM);
    return items.length;
  }

  async getCartItemTitles() {
    const titles = await $$(SELECTORS.ITEM_TITLE);
    return Promise.all(titles.map((t) => t.getText()));
  }

  async getCartItemPrices() {
    const prices = await $$(SELECTORS.ITEM_PRICE);
    return Promise.all(prices.map((p) => p.getText()));
  }

  async removeItem(index = 0) {
    this.log.step(`Removing cart item at index ${index}`);
    const removeButtons = await $$(SELECTORS.REMOVE_ITEM);
    if (index >= removeButtons.length) {
      throw new Error(`Item index ${index} out of range`);
    }
    await removeButtons[index].click();
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async removeAllItems() {
    this.log.step('Removing all items from cart');
    let itemCount = await this.getCartItemCount();
    while (itemCount > 0) {
      await this.removeItem(0);
      itemCount = await this.getCartItemCount();
    }
  }

  async tapCheckout() {
    this.log.step('Proceeding to checkout');
    await this.tap(SELECTORS.CHECKOUT_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapContinueShopping() {
    this.log.step('Continuing shopping');
    await this.tap(SELECTORS.CONTINUE_SHOPPING);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async isCartEmpty() {
    return await this.isDisplayed(SELECTORS.EMPTY_CART_MESSAGE, TIMEOUTS.SHORT);
  }

  async isCheckoutButtonDisplayed() {
    return await this.isDisplayed(SELECTORS.CHECKOUT_BUTTON, TIMEOUTS.SHORT);
  }

  async isItemInCart(itemName) {
    const titles = await this.getCartItemTitles();
    return titles.some((title) => title.includes(itemName));
  }
}

module.exports = new CartPage();
