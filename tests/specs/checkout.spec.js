'use strict';

const loginPage = require('../../pages/LoginPage');
const catalogPage = require('../../pages/CatalogPage');
const cartPage = require('../../pages/CartPage');
const checkoutAddressPage = require('../../pages/CheckoutAddressPage');
const checkoutReviewPage = require('../../pages/CheckoutReviewPage');
const checkoutCompletePage = require('../../pages/CheckoutCompletePage');
const menuPage = require('../../pages/MenuPage');
const users = require('../data/users');
const products = require('../data/products');

describe('Checkout Feature', () => {
  before(async () => {
    await loginPage.waitForPageLoad();
    await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
    await catalogPage.waitForPageLoad();
  });

  beforeEach(async () => {
    await catalogPage.addProductToCart(0);
    await catalogPage.tapCartIcon();
    await cartPage.waitForPageLoad();
    await cartPage.tapCheckout();
    await checkoutAddressPage.waitForPageLoad();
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

  describe('Shipping Information', () => {
    it('should display shipping info form', async () => {
      const isFirstNameVisible = await checkoutAddressPage.isDisplayed('~test-First Name');
      expect(isFirstNameVisible).toBe(true);
    });

    it('should show error when first name is missing', async () => {
      const { MISSING_FIRSTNAME } = products.INVALID_CHECKOUT_INFO;
      await checkoutAddressPage.fillShippingInfo(MISSING_FIRSTNAME);
      await checkoutAddressPage.tapContinue();
      const isErrorVisible = await checkoutAddressPage.isErrorMessageDisplayed();
      expect(isErrorVisible).toBe(true);
    });

    it('should show error when last name is missing', async () => {
      const { MISSING_LASTNAME } = products.INVALID_CHECKOUT_INFO;
      await checkoutAddressPage.fillShippingInfo(MISSING_LASTNAME);
      await checkoutAddressPage.tapContinue();
      const isErrorVisible = await checkoutAddressPage.isErrorMessageDisplayed();
      expect(isErrorVisible).toBe(true);
    });

    it('should show error when postal code is missing', async () => {
      const { MISSING_POSTAL } = products.INVALID_CHECKOUT_INFO;
      await checkoutAddressPage.fillShippingInfo(MISSING_POSTAL);
      await checkoutAddressPage.tapContinue();
      const isErrorVisible = await checkoutAddressPage.isErrorMessageDisplayed();
      expect(isErrorVisible).toBe(true);
    });

    it('should proceed to order review with valid shipping info', async () => {
      const info = products.VALID_CHECKOUT_INFO;
      await checkoutAddressPage.submitShippingInfo(
        info.firstName,
        info.lastName,
        info.postalCode
      );
      await checkoutReviewPage.waitForPageLoad();
      const isFinishVisible = await checkoutReviewPage.isFinishButtonDisplayed();
      expect(isFinishVisible).toBe(true);
    });

    it('should cancel checkout and return to cart', async () => {
      await checkoutAddressPage.tapCancel();
      await cartPage.waitForPageLoad();
      const isCheckoutVisible = await cartPage.isCheckoutButtonDisplayed();
      expect(isCheckoutVisible).toBe(true);
    });
  });

  describe('Order Review', () => {
    beforeEach(async () => {
      const info = products.VALID_CHECKOUT_INFO;
      await checkoutAddressPage.submitShippingInfo(
        info.firstName,
        info.lastName,
        info.postalCode
      );
      await checkoutReviewPage.waitForPageLoad();
    });

    it('should display order summary with items', async () => {
      const itemCount = await checkoutReviewPage.getOrderItemCount();
      expect(itemCount).toBeGreaterThan(0);
    });

    it('should display order total', async () => {
      const total = await checkoutReviewPage.getOrderTotal();
      expect(total).toBeTruthy();
      expect(total).toMatch(/\$/);
    });

    it('should complete order successfully', async () => {
      await checkoutReviewPage.tapFinish();
      await checkoutCompletePage.waitForPageLoad();
      const isConfirmed = await checkoutCompletePage.isOrderConfirmed();
      expect(isConfirmed).toBe(true);
    });

    it('should navigate back home after order completion', async () => {
      await checkoutReviewPage.tapFinish();
      await checkoutCompletePage.waitForPageLoad();
      await checkoutCompletePage.tapBackHome();
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  describe('Full Checkout Flow', () => {
    it('should complete end-to-end checkout with one item', async () => {
      const info = products.VALID_CHECKOUT_INFO;
      await checkoutAddressPage.submitShippingInfo(
        info.firstName,
        info.lastName,
        info.postalCode
      );
      await checkoutReviewPage.waitForPageLoad();
      await checkoutReviewPage.tapFinish();
      await checkoutCompletePage.waitForPageLoad();
      const isConfirmed = await checkoutCompletePage.isOrderConfirmed();
      expect(isConfirmed).toBe(true);
    });
  });
});
