import type { Linter } from 'eslint';

const tanstackRouterRules = {
  '@tanstack/router/create-route-property-order': ['error'],
  '@tanstack/router/no-unselected-router-state': ['error'],
  '@tanstack/router/prefer-structural-sharing': ['error'],
  '@tanstack/router/route-param-names': ['error']
} satisfies Linter.Config['rules'];

export default tanstackRouterRules;
