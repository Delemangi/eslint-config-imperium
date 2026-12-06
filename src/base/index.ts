import type { ESLint, Linter } from 'eslint';

import e18ePlugin from '@e18e/eslint-plugin';
import eslintCommentsPlugin from '@eslint-community/eslint-plugin-eslint-comments';
import { importX as importXPlugin } from 'eslint-plugin-import-x';
import jsdocPlugin from 'eslint-plugin-jsdoc';
import noBarrelFilesPlugin from 'eslint-plugin-no-barrel-files';
// @ts-expect-error -- untyped plugin
import promisePlugin from 'eslint-plugin-promise';
import regexpPlugin from 'eslint-plugin-regexp';
import securityPlugin from 'eslint-plugin-security';
import sonarjsPlugin from 'eslint-plugin-sonarjs';
import unicornPlugin from 'eslint-plugin-unicorn';
import unusedImportsPlugin from 'eslint-plugin-unused-imports';
import globals from 'globals';

import rules from './rules.js';

const base: Linter.Config = {
  files: ['**/*.{js,ts,jsx,tsx,mjs,cjs,mts,cts}'],
  languageOptions: {
    globals: {
      ...globals['shared-node-browser']
    }
  },
  plugins: {
    '@eslint-community/eslint-comments': eslintCommentsPlugin,
    e18e: e18ePlugin,
    'import-x': importXPlugin,
    jsdoc: jsdocPlugin,
    'no-barrel-files': noBarrelFilesPlugin as ESLint.Plugin,
    promise: promisePlugin as ESLint.Plugin,
    regexp: regexpPlugin,
    security: securityPlugin,
    sonarjs: sonarjsPlugin,
    unicorn: unicornPlugin,
    'unused-imports': unusedImportsPlugin
  },
  rules,
  settings: {
    'import-x/extensions': [
      '.ts',
      '.tsx',
      '.cts',
      '.mts',
      '.js',
      '.jsx',
      '.cjs',
      '.mjs'
    ],
    'import-x/external-module-folders': ['node_modules', 'node_modules/@types'],
    'import-x/parsers': {
      '@typescript-eslint/parser': [
        '.ts',
        '.tsx',
        '.cts',
        '.mts'
      ]
    },
    'import-x/resolver': {
      typescript: true
    },
    jsdoc: {
      mode: 'typescript'
    }
  }
};

const jsdocJsOverrides: Linter.Config = {
  files: ['**/*.{js,jsx,mjs,cjs}'],
  rules: {
    'jsdoc/no-undefined-types': ['error'],
    'jsdoc/require-param-type': ['error'],
    'jsdoc/require-property-type': ['error'],
    'jsdoc/require-returns-type': ['error'],
    'jsdoc/ts-ban-ts-comment': [
      'error',
      {
        minimumDescriptionLength: 10,
        'ts-check': false,
        'ts-expect-error': 'allow-with-description',
        'ts-ignore': false,
        'ts-nocheck': false
      }
    ]
  }
};

const jsdocTsOverrides: Linter.Config = {
  files: ['**/*.{ts,tsx,mts,cts}'],
  rules: {
    'jsdoc/no-types': ['error']
  }
};

// sonarjs/no-empty-test-file reports every file it runs on, so it must be scoped to test files.
const testFileOverrides: Linter.Config = {
  files: [
    '**/*.{test,spec,e2e}.{js,ts,jsx,tsx,mjs,cjs,mts,cts}',
    '**/__tests__/**/*.{js,ts,jsx,tsx,mjs,cjs,mts,cts}'
  ],
  rules: {
    'sonarjs/no-empty-test-file': ['error']
  }
};

export default [
  base,
  jsdocJsOverrides,
  jsdocTsOverrides,
  testFileOverrides
] satisfies Linter.Config[];
