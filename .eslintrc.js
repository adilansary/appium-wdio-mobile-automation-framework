'use strict';

module.exports = {
  env: {
    node: true,
    es2021: true,
    mocha: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:mocha/recommended',
    'prettier',
  ],
  plugins: ['mocha'],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'commonjs',
  },
  globals: {
    browser: 'readonly',
    driver: 'readonly',
    $: 'readonly',
    $$: 'readonly',
    expect: 'readonly',
  },
  rules: {
    'no-console': 'off',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-var': 'error',
    'prefer-const': 'error',
    'eqeqeq': ['error', 'always'],
    'mocha/no-exclusive-tests': 'error',
    'mocha/no-skipped-tests': 'warn',
    'mocha/no-pending-tests': 'warn',
  },
};
