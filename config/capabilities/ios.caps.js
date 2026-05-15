'use strict';

const path = require('path');
require('dotenv').config();

const appPath = process.env.IOS_APP_PATH
  ? path.resolve(process.env.IOS_APP_PATH)
  : path.join(process.cwd(), 'app', 'MyDemoAppRN.app');

module.exports = {
  platformName: 'iOS',
  'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 14',
  'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '16.0',
  'appium:automationName': 'XCUITest',
  'appium:app': appPath,
  'appium:bundleId': 'com.saucelabs.mydemoapp.rn',
  'appium:noReset': false,
  'appium:fullReset': false,
  'appium:newCommandTimeout': 240,
  'appium:wdaLaunchTimeout': 120000,
  'appium:wdaConnectionTimeout': 120000,
  'appium:shouldUseSingletonTestManager': false,
  'appium:usePrebuiltWDA': false,
};
