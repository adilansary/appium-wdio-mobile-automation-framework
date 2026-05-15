'use strict';

const { config: sharedConfig } = require('./wdio.shared.conf');
const androidCaps = require('./config/capabilities/android.caps');

require('dotenv').config();

exports.config = {
  ...sharedConfig,

  specs: ['./tests/specs/**/*.spec.js'],

  exclude: [],

  capabilities: [androidCaps],

  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT || '4723'),
  path: '/',
};
