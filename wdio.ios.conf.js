'use strict';

const { config: sharedConfig } = require('./wdio.shared.conf');
const iosCaps = require('./config/capabilities/ios.caps');

require('dotenv').config();

exports.config = {
  ...sharedConfig,

  specs: ['./tests/specs/**/*.spec.js'],

  exclude: [],

  capabilities: [iosCaps],

  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT || '4723'),
  path: '/',
};
