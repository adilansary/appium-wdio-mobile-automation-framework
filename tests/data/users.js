'use strict';

require('dotenv').config();

module.exports = {
  STANDARD_USER: {
    email: process.env.STANDARD_USER_EMAIL || 'bob@example.com',
    password: process.env.STANDARD_USER_PASSWORD || '10203040',
    name: 'Standard User',
  },
  LOCKED_OUT_USER: {
    email: process.env.LOCKED_USER_EMAIL || 'alice@example.com',
    password: process.env.LOCKED_USER_PASSWORD || '10203040',
    name: 'Locked Out User',
  },
  PROBLEM_USER: {
    email: 'problem_user@example.com',
    password: '10203040',
    name: 'Problem User',
  },
  INVALID_USER: {
    email: 'invalid@example.com',
    password: 'wrongpassword',
    name: 'Invalid User',
  },
  EMPTY_USER: {
    email: '',
    password: '',
    name: 'Empty Credentials',
  },
  EMPTY_PASSWORD_USER: {
    email: 'bob@example.com',
    password: '',
    name: 'Missing Password',
  },
};
