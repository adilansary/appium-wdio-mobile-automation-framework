'use strict';

const path = require('path');
const { Logger } = require('./utils/logger');

require('dotenv').config();

const log = new Logger('wdio.shared.conf');

exports.config = {
  runner: 'local',

  maxInstances: parseInt(process.env.MAX_INSTANCES || '1'),

  logLevel: process.env.LOG_LEVEL || 'info',

  bail: 0,

  waitforTimeout: 30000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 3,

  services: [
    [
      'appium',
      {
        command: 'appium',
        args: {
          address: process.env.APPIUM_HOST || 'localhost',
          port: parseInt(process.env.APPIUM_PORT || '4723'),
          relaxedSecurity: true,
          log: path.join(process.cwd(), 'logs', 'appium.log'),
        },
      },
    ],
  ],

  framework: 'mocha',

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
        useCucumberStepReporter: false,
      },
    ],
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
    retries: parseInt(process.env.TEST_RETRIES || '1'),
  },

  before: async function () {
    log.info('Test suite starting');
  },

  beforeTest: async function (test) {
    log.info(`Starting test: ${test.fullTitle}`);
  },

  afterTest: async function (test, _context, { error, passed }) {
    if (!passed) {
      log.error(`Test failed: ${test.fullTitle} — ${error ? error.message : 'unknown error'}`);
      try {
        const screenshotPath = path.join(
          process.cwd(),
          'screenshots',
          `${test.fullTitle.replace(/\s+/g, '_')}_${Date.now()}.png`
        );
        await browser.saveScreenshot(screenshotPath);
        log.info(`Screenshot saved: ${screenshotPath}`);
      } catch (screenshotError) {
        log.warn(`Could not capture screenshot: ${screenshotError.message}`);
      }
    }
  },

  after: async function (_result, _capabilities) {
    log.info('Test suite completed');
  },
};
