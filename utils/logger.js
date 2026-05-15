'use strict';

const path = require('path');
const fs = require('fs');

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

class Logger {
  constructor(context = 'default') {
    this.context = context;
    this.logLevel = LOG_LEVELS[process.env.LOG_LEVEL] ?? LOG_LEVELS.info;

    const logsDir = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    const screenshotsDir = path.join(process.cwd(), 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    this.logFile = path.join(logsDir, `test-run-${new Date().toISOString().split('T')[0]}.log`);
  }

  _formatMessage(level, message) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] [${this.context}] ${message}`;
  }

  _writeToFile(formatted) {
    try {
      fs.appendFileSync(this.logFile, formatted + '\n');
    } catch (_err) {
      // Silently fail file writes — don't interrupt test execution
    }
  }

  _log(level, color, message) {
    if (LOG_LEVELS[level] <= this.logLevel) {
      const formatted = this._formatMessage(level, message);
      console.log(`${color}${formatted}${COLORS.reset}`);
      this._writeToFile(formatted);
    }
  }

  error(message) {
    this._log('error', COLORS.red, message);
  }

  warn(message) {
    this._log('warn', COLORS.yellow, message);
  }

  info(message) {
    this._log('info', COLORS.green, message);
  }

  debug(message) {
    this._log('debug', COLORS.cyan, message);
  }

  step(message) {
    this._log('info', COLORS.blue, `STEP: ${message}`);
  }
}

module.exports = { Logger };
