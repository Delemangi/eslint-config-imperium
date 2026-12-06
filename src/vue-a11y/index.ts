import type { Linter } from 'eslint';

import vueA11yPlugin from 'eslint-plugin-vuejs-accessibility';
import vueParser from 'vue-eslint-parser';

import rules from './rules.js';

const vueA11y: Linter.Config = {
  files: ['**/*.vue'],
  languageOptions: {
    parser: vueParser
  },
  plugins: {
    'vuejs-accessibility': vueA11yPlugin
  },
  rules
};

export default vueA11y;
