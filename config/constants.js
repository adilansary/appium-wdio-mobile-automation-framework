'use strict';

module.exports = {
  TIMEOUTS: {
    SHORT: 5000,
    MEDIUM: 15000,
    LONG: 30000,
    EXTRA_LONG: 60000,
    ANIMATION: 1000,
  },

  SWIPE_DIRECTIONS: {
    UP: 'up',
    DOWN: 'down',
    LEFT: 'left',
    RIGHT: 'right',
  },

  USERS: {
    STANDARD: {
      email: process.env.STANDARD_USER_EMAIL || 'bob@example.com',
      password: process.env.STANDARD_USER_PASSWORD || '10203040',
    },
    LOCKED_OUT: {
      email: process.env.LOCKED_USER_EMAIL || 'alice@example.com',
      password: process.env.LOCKED_USER_PASSWORD || '10203040',
    },
    PROBLEM_USER: {
      email: 'problem_user@example.com',
      password: '10203040',
    },
  },

  SORT_OPTIONS: {
    NAME_ASC: 'Name - A to Z',
    NAME_DESC: 'Name - Z to A',
    PRICE_ASC: 'Price - Low to High',
    PRICE_DESC: 'Price - High to Low',
  },

  PLATFORM: {
    ANDROID: 'Android',
    IOS: 'iOS',
  },
};
