'use strict';

const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  CATALOG_HEADER: '~test-Catalog',
  CART_ICON: '~test-Cart',
  SORT_BUTTON: '~test-Modal Selector Button',
  PRODUCT_ITEM: '~test-Item',
  PRODUCT_TITLE: '~test-Item title',
  PRODUCT_PRICE: '~test-Item price',
  ADD_TO_CART: '~test-ADD TO CART',
  REMOVE_FROM_CART: '~test-REMOVE',
  CART_BADGE: '~test-Cart',
  MENU_BUTTON: '~test-Menu',
  SORT_NAME_ASC: '~test-Name - A to Z',
  SORT_NAME_DESC: '~test-Name - Z to A',
  SORT_PRICE_ASC: '~test-Price - Low to High',
  SORT_PRICE_DESC: '~test-Price - High to Low',
};

class CatalogPage extends BasePage {
  constructor() {
    super('CatalogPage');
  }

  get cartIcon() {
    return $(SELECTORS.CART_ICON);
  }

  get sortButton() {
    return $(SELECTORS.SORT_BUTTON);
  }

  get menuButton() {
    return $(SELECTORS.MENU_BUTTON);
  }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.CATALOG_HEADER, TIMEOUTS.EXTRA_LONG);
  }

  async getProductCount() {
    const products = await $$(SELECTORS.PRODUCT_ITEM);
    return products.length;
  }

  async getProductTitles() {
    const titles = await $$(SELECTORS.PRODUCT_TITLE);
    return Promise.all(titles.map((t) => t.getText()));
  }

  async getProductPrices() {
    const prices = await $$(SELECTORS.PRODUCT_PRICE);
    return Promise.all(prices.map((p) => p.getText()));
  }

  async tapProduct(index = 0) {
    this.log.step(`Tapping product at index ${index}`);
    const products = await $$(SELECTORS.PRODUCT_ITEM);
    if (index >= products.length) {
      throw new Error(`Product index ${index} is out of range (${products.length} products)`);
    }
    await products[index].click();
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async tapProductByName(productName) {
    this.log.step(`Tapping product: ${productName}`);
    const selector = `~${productName}`;
    await this.scrollToElement(selector);
    await this.tap(selector);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async addProductToCart(index = 0) {
    this.log.step(`Adding product ${index} to cart`);
    const addButtons = await $$(SELECTORS.ADD_TO_CART);
    if (index >= addButtons.length) {
      throw new Error(`Product index ${index} is out of range`);
    }
    await addButtons[index].click();
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async removeProductFromCart(index = 0) {
    this.log.step(`Removing product ${index} from cart`);
    const removeButtons = await $$(SELECTORS.REMOVE_FROM_CART);
    if (index >= removeButtons.length) {
      throw new Error(`Product index ${index} is out of range`);
    }
    await removeButtons[index].click();
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async getCartBadgeCount() {
    try {
      const badge = await $(SELECTORS.CART_BADGE);
      const text = await badge.getText();
      const match = text.match(/\d+/);
      return match ? parseInt(match[0]) : 0;
    } catch (_e) {
      return 0;
    }
  }

  async tapCartIcon() {
    this.log.step('Navigating to cart');
    await this.tap(SELECTORS.CART_ICON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async openSortMenu() {
    this.log.step('Opening sort menu');
    await this.tap(SELECTORS.SORT_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async sortBy(sortOption) {
    this.log.step(`Sorting by: ${sortOption}`);
    await this.openSortMenu();
    const selectorMap = {
      'Name - A to Z': SELECTORS.SORT_NAME_ASC,
      'Name - Z to A': SELECTORS.SORT_NAME_DESC,
      'Price - Low to High': SELECTORS.SORT_PRICE_ASC,
      'Price - High to Low': SELECTORS.SORT_PRICE_DESC,
    };
    const selector = selectorMap[sortOption];
    if (!selector) throw new Error(`Unknown sort option: ${sortOption}`);
    await this.tap(selector);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async openMenu() {
    this.log.step('Opening navigation menu');
    await this.tap(SELECTORS.MENU_BUTTON);
    await browser.pause(TIMEOUTS.ANIMATION);
  }

  async isAddToCartDisplayed() {
    return await this.isDisplayed(SELECTORS.ADD_TO_CART);
  }
}

module.exports = new CatalogPage();
