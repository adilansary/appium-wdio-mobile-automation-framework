'use strict';

const loginPage = require('../../pages/LoginPage');
const catalogPage = require('../../pages/CatalogPage');
const menuPage = require('../../pages/MenuPage');
const users = require('../data/users');

describe('Login Feature', () => {
  beforeEach(async () => {
    await loginPage.waitForPageLoad();
  });

  describe('Successful Login', () => {
    it('should login with valid standard user credentials', async () => {
      await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
      await catalogPage.waitForPageLoad();
      expect(await catalogPage.isDisplayed('~test-Catalog')).toBe(true);
    });

    it('should display catalog page after successful login', async () => {
      await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
      await catalogPage.waitForPageLoad();
      const productCount = await catalogPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  describe('Failed Login', () => {
    it('should show error for invalid credentials', async () => {
      await loginPage.login(users.INVALID_USER.email, users.INVALID_USER.password);
      const errorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(errorDisplayed).toBe(true);
    });

    it('should show error for locked out user', async () => {
      await loginPage.login(users.LOCKED_OUT_USER.email, users.LOCKED_OUT_USER.password);
      const errorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(errorDisplayed).toBe(true);
    });

    it('should show error for empty credentials', async () => {
      await loginPage.tapLoginButton();
      const errorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(errorDisplayed).toBe(true);
    });

    it('should show error for missing password', async () => {
      await loginPage.enterUsername(users.EMPTY_PASSWORD_USER.email);
      await loginPage.tapLoginButton();
      const errorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(errorDisplayed).toBe(true);
    });

    it('should show error with correct message for invalid credentials', async () => {
      await loginPage.login(users.INVALID_USER.email, users.INVALID_USER.password);
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
      expect(errorMessage.length).toBeGreaterThan(0);
    });
  });

  describe('Logout', () => {
    beforeEach(async () => {
      await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
      await catalogPage.waitForPageLoad();
    });

    it('should logout successfully via menu', async () => {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.logout();
      await loginPage.waitForPageLoad();
      expect(await loginPage.isDisplayed('~test-LOGIN')).toBe(true);
    });

    it('should redirect to login page after logout', async () => {
      await catalogPage.openMenu();
      await menuPage.waitForMenuOpen();
      await menuPage.logout();
      await loginPage.waitForPageLoad();
      const isLoginButtonVisible = await loginPage.isDisplayed('~test-LOGIN');
      expect(isLoginButtonVisible).toBe(true);
    });
  });
});
