'use strict';

const path = require('path');
require('dotenv').config();

const appPath = process.env.ANDROID_APP_PATH
  ? path.resolve(process.env.ANDROID_APP_PATH)
  : path.join(process.cwd(), 'app', 'Android.MyDemoAppRN.apk');

module.exports = {
  platformName: 'Android',
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Pixel_4_API_30',
  'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '11.0',
  'appium:automationName': 'UiAutomator2',
  'appium:app': appPath,
  'appium:appWaitActivity': 'com.saucelabs.mydemoapp.rn.MainActivity',
  'appium:autoGrantPermissions': true,
  'appium:noReset': false,
  'appium:fullReset': false,
  'appium:newCommandTimeout': 240,
  'appium:androidInstallTimeout': 90000,
  'appium:adbExecTimeout': 60000,
  'appium:uiautomator2ServerLaunchTimeout': 60000,
  'appium:uiautomator2ServerInstallTimeout': 60000,
  'appium:disableWindowAnimation': true,
  'appium:ignoreHiddenApiPolicyError': true,
};
