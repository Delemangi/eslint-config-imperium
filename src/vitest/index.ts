import type {
  Linter,
  Rule
} from 'eslint';

import vitestPlugin from '@vitest/eslint-plugin';

import rules from './rules.js';

const unboundMethod = vitestPlugin.rules['unbound-method'] as unknown as Rule.RuleModule;

/*
 * `vitest/unbound-method` throws without type information, which JavaScript
 * test files do not have. Skip it there, as the other typed rules do.
 */
const hasTypeInformation = (context: Rule.RuleContext): boolean => {
  const services: unknown = context.sourceCode.parserServices;

  return typeof services === 'object' &&
    services !== null &&
    'program' in services &&
    services.program !== null &&
    services.program !== undefined;
};

const typeAwareUnboundMethod: Rule.RuleModule = {
  ...unboundMethod,
  create(context) {
    return hasTypeInformation(context) ? unboundMethod.create(context) : {};
  }
};

const vitest: Linter.Config = {
  files: [
    '**/*.test.{ts,tsx,js,jsx}',
    '**/*.spec.{ts,tsx,js,jsx}'
  ],
  plugins: {
    vitest: {
      ...vitestPlugin,
      rules: {
        ...vitestPlugin.rules,
        'unbound-method': typeAwareUnboundMethod
      }
    }
  },
  rules
};

export default vitest;
