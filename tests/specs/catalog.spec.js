'use strict';

const loginPage = require('../../pages/LoginPage');
const catalogPage = require('../../pages/CatalogPage');
const productDetailPage = require('../../pages/ProductDetailPage');
const menuPage = require('../../pages/MenuPage');
const users = require('../data/users');
const { SORT_OPTIONS } = require('../../config/constants');

describe('Catalog Feature', () => {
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
      // Reset may fail if not on catalog page
    }
  });

  after(async () => {
    try {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.logout();
      await loginPage.waitForPageLoad();
    } catch (_e) {
      // Cleanup logout
    }
  });

  describe('Product Listing', () => {
    it('should display products on catalog page', async () => {
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });

    it('should display product titles and prices', async () => {
      const titles = await catalogPage.getProductTitles();
      const prices = await catalogPage.getProductPrices();
      expect(titles.length).toBeGreaterThan(0);
      expect(prices.length).toBeGreaterThan(0);
      expect(titles.length).toEqual(prices.length);
    });

    it('should display add-to-cart button for each product', async () => {
      const isAddToCartVisible = await catalogPage.isAddToCartDisplayed();
      expect(isAddToCartVisible).toBe(true);
    });
  });

  describe('Product Sorting', () => {
    it('should sort products by name A to Z', async () => {
      await catalogPage.sortBy(SORT_OPTIONS.NAME_ASC);
      const titles = await catalogPage.getProductTitles();
      const sortedTitles = [...titles].sort((a, b) => a.localeCompare(b));
      expect(titles).toEqual(sortedTitles);
    });

    it('should sort products by name Z to A', async () => {
      await catalogPage.sortBy(SORT_OPTIONS.NAME_DESC);
      const titles = await catalogPage.getProductTitles();
      const sortedTitles = [...titles].sort((a, b) => b.localeCompare(a));
      expect(titles).toEqual(sortedTitles);
    });

    it('should sort products by price low to high', async () => {
      await catalogPage.sortBy(SORT_OPTIONS.PRICE_ASC);
      const prices = await catalogPage.getProductPrices();
      const numericPrices = prices.map((p) => parseFloat(p.replace('$', '')));
      const sortedPrices = [...numericPrices].sort((a, b) => a - b);
      expect(numericPrices).toEqual(sortedPrices);
    });

    it('should sort products by price high to low', async () => {
      await catalogPage.sortBy(SORT_OPTIONS.PRICE_DESC);
      const prices = await catalogPage.getProductPrices();
      const numericPrices = prices.map((p) => parseFloat(p.replace('$', '')));
      const sortedPrices = [...numericPrices].sort((a, b) => b - a);
      expect(numericPrices).toEqual(sortedPrices);
    });
  });

  describe('Product Detail Navigation', () => {
    it('should open product detail page when tapping a product', async () => {
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      const title = await productDetailPage.getProductTitle();
      expect(title).toBeTruthy();
      expect(title.length).toBeGreaterThan(0);
    });

    it('should display product price on detail page', async () => {
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      const price = await productDetailPage.getProductPrice();
      expect(price).toMatch(/\$/);
    });

    it('should navigate back to catalog from product detail', async () => {
      await catalogPage.tapProduct(0);
      await productDetailPage.waitForPageLoad();
      await productDetailPage.goBack();
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  describe('Add to Cart from Catalog', () => {
    it('should add product to cart from catalog', async () => {
      await catalogPage.addProductToCart(0);
      const badgeCount = await catalogPage.getCartBadgeCount();
      expect(badgeCount).toBeGreaterThanOrEqual(1);
    });

    it('should increment cart badge when adding multiple products', async () => {
      await catalogPage.addProductToCart(0);
      await catalogPage.addProductToCart(1);
      const badgeCount = await catalogPage.getCartBadgeCount();
      expect(badgeCount).toBeGreaterThanOrEqual(2);
    });
  });
});
