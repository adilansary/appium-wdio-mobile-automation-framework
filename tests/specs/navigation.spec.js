'use strict';

const loginPage = require('../../pages/LoginPage');
const catalogPage = require('../../pages/CatalogPage');
const menuPage = require('../../pages/MenuPage');
const productDetailPage = require('../../pages/ProductDetailPage');
const cartPage = require('../../pages/CartPage');
const users = require('../data/users');
const { Gestures } = require('../../utils/gestures');

describe('Navigation Feature', () => {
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
      await menuPage.tapCatalog();
      await catalogPage.waitForPageLoad();
    } catch (_e) {
      // Navigation cleanup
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

  describe('Side Menu Navigation', () => {
    it('should open and close the side menu', async () => {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      const isMenuVisible = await menuPage.isDisplayed('~test-Catalog');
      expect(isMenuVisible).toBe(true);
      await menuPage.closeMenu();
      await catalogPage.waitForPageLoad();
    });

    it('should navigate to catalog via menu', async () => {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.tapCatalog();
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  describe('Product Navigation', () => {
    it('should navigate to product detail and back', async () => {
      const titles = await catalogPage.getProductTitles();
      const firstProductTitle = titles[0];
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      const detailTitle = await productDetailPage.getProductTitle();
      expect(detailTitle).toContain(firstProductTitle.substring(0, 10));
      await productDetailPage.goBack();
      await catalogPage.waitForPageLoad();
    });

    it('should navigate from product detail to cart', async () => {
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      await productDetailPage.addToCart();
      await productDetailPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      const itemCount = await cartPage.getCartItemCount();
      expect(itemCount).toBeGreaterThan(0);
    });
  });

  describe('Gesture Navigation', () => {
    it('should scroll down and up on catalog page', async () => {
      const initialTitles = await catalogPage.getProductTitles();
      await Gestures.scrollDown(0.5);
      await browser.pause(500);
      await Gestures.scrollUp(0.5);
      await browser.pause(500);
      const finalTitles = await catalogPage.getProductTitles();
      expect(finalTitles.length).toBeGreaterThan(0);
      expect(initialTitles.length).toBeGreaterThan(0);
    });

    it('should swipe through product images on detail page', async () => {
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      await productDetailPage.swipeProductImages('left');
      const title = await productDetailPage.getProductTitle();
      expect(title).toBeTruthy();
    });
  });

  describe('Cart Navigation', () => {
    it('should navigate to cart and back to catalog', async () => {
      await catalogPage.tapCartIcon();
      await cartPage.waitForPageLoad();
      await cartPage.tapContinueShopping();
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });
});
