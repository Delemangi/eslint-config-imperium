import type { Linter } from 'eslint';

import zodPlugin from 'eslint-plugin-zod';

import rules from './rules.js';

const zod: Linter.Config = {
  files: ['**/*.{js,ts,jsx,tsx,mjs,cjs,mts,cts}'],
  plugins: {
    zod: zodPlugin
  },
  rules
};

export default zod;
