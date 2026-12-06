import type { Linter } from 'eslint';

import vueA11yPlugin from 'eslint-plugin-vuejs-accessibility';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

import rules from './rules.js';

const vueA11y: Linter.Config = {
  files: ['**/*.vue'],
  // Same parser setup as the `vue` preset, so this preset also works on its own.
  languageOptions: {
    parser: vueParser,
    parserOptions: {
      extraFileExtensions: ['.vue'],
      parser: tseslint.parser
    }
  },
  plugins: {
    'vuejs-accessibility': vueA11yPlugin
  },
  rules
};

export default vueA11y;
