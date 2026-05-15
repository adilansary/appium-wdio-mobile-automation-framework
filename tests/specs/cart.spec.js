'use strict';

const loginPage = require('../../pages/LoginPage');
const catalogPage = require('../../pages/CatalogPage');
const cartPage = require('../../pages/CartPage');
const menuPage = require('../../pages/MenuPage');
const users = require('../data/users');

describe('Shopping Cart Feature', () => {
  before(async () => {
    await loginPage.waitForPageLoad();
    await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
    await catalogPage.waitForPageLoad();
  });

  afterEach(async () => {
    try {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.tapResetAppState();
      await menuPage.closeMenu();
      await catalogPage.waitForPageLoad();
    } catch (_e) {
      // Cleanup
    }
  });

  after(async () => {
    try {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.logout();
      await loginPage.waitForPageLoad();
    } catch (_e) {
      // Logout cleanup
    }
  });

  describe('Empty Cart', () => {
    it('should show empty cart when no items added', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const isEmpty = await cartPage.isCartEmpty();
      expect(isEmpty).toBe(true);
    });

    it('should show continue shopping button on empty cart', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const isContinueVisible = await cartPage.isDisplayed('~test-CONTINUE SHOPPING');
      expect(isContinueVisible).toBe(true);
    });
  });

  describe('Cart with Items', () => {
    beforeEach(async () => {
      await catalogPage.addProductToCart(0);
    });

    it('should show added item in cart', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const itemCount = await cartPage.getCartItemCount();
      expect(itemCount).toBeGreaterThanOrEqual(1);
    });

    it('should display item title and price in cart', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const titles = await cartPage.getCartItemTitles();
      const prices = await cartPage.getCartItemPrices();
      expect(titles.length).toBeGreaterThan(0);
      expect(prices.length).toBeGreaterThan(0);
    });

    it('should remove item from cart', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const initialCount = await cartPage.getCartItemCount();
      await cartPage.removeItem(0);
      const finalCount = await cartPage.getCartItemCount();
      expect(finalCount).toBeLessThan(initialCount);
    });

    it('should update cart badge after removing item', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      await cartPage.removeAllItems();
      const isEmpty = await cartPage.isCartEmpty();
      expect(isEmpty).toBe(true);
    });

    it('should show checkout button when cart has items', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const isCheckoutVisible = await cartPage.isCheckoutButtonDisplayed();
      expect(isCheckoutVisible).toBe(true);
    });
  });

  describe('Multiple Items in Cart', () => {
    beforeEach(async () => {
      await catalogPage.addProductToCart(0);
      await catalogPage.addProductToCart(1);
    });

    it('should show multiple items in cart', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const itemCount = await cartPage.getCartItemCount();
      expect(itemCount).toBeGreaterThanOrEqual(2);
    });

    it('should continue shopping and return to catalog', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      await cartPage.tapContinueShopping();
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });
});
