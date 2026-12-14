import type { Linter } from 'eslint';

const zodRules = {
  // Style preference; both forms are equivalent.
  'zod/array-style': ['off'],
  // Style preference; both import forms are equivalent.
  'zod/consistent-import': ['off'],
  // Needs a project-specific list of allowed sources.
  'zod/consistent-import-source': ['off'],
  // Style preferences without a correctness benefit.
  'zod/consistent-object-property-key-style': ['off'],
  'zod/consistent-object-schema-type': ['off'],
  // Style preference; `z.infer` and `z.output` are equivalent.
  'zod/consistent-schema-output-type-style': ['off'],
  // Naming is left to the project.
  'zod/consistent-schema-var-name': ['off'],
  'zod/no-any-schema': ['error'],
  'zod/no-coerce-boolean': ['error'],
  'zod/no-conflicting-checks': ['error'],
  'zod/no-duplicate-schema-methods': ['error'],
  'zod/no-duplicate-union-members': ['error'],
  // Schemas built from runtime values (e.g. enums from constants) are common and valid.
  'zod/no-dynamic-schema-value': ['off'],
  'zod/no-empty-custom-schema': ['error'],
  // Schemas built from arguments (e.g. translated messages) must live in functions.
  'zod/no-function-scoped-schema': ['off'],
  'zod/no-native-enum': ['error'],
  'zod/no-number-schema-with-finite': ['error'],
  'zod/no-number-schema-with-int': ['error'],
  'zod/no-number-schema-with-is-finite': ['error'],
  'zod/no-number-schema-with-is-int': ['error'],
  'zod/no-number-schema-with-safe': ['error'],
  'zod/no-number-schema-with-step': ['error'],
  'zod/no-optional-and-default-together': ['error'],
  'zod/no-promise-schema': ['error'],
  'zod/no-reshape-on-refined-object': ['error'],
  'zod/no-schema-with-is-nullable': ['error'],
  'zod/no-schema-with-is-optional': ['error'],
  'zod/no-throw-in-refine': ['error'],
  'zod/no-transform-in-record-key': ['error'],
  // `z.unknown()` is the safe choice for data that is validated later.
  'zod/no-unknown-schema': ['off'],
  'zod/no-unnecessary-readonly': ['error'],
  'zod/prefer-enum-over-literal-union': ['error'],
  'zod/prefer-loose-object': ['error'],
  'zod/prefer-map-set-size-over-min-max': ['error'],
  'zod/prefer-meta': ['error'],
  // Style preference; the position of `.meta()` does not change behavior.
  'zod/prefer-meta-last': ['off'],
  'zod/prefer-nullish': ['error'],
  'zod/prefer-strict-object': ['error'],
  'zod/prefer-string-length-over-min-max': ['error'],
  // Trimming is wrong for values where whitespace matters, such as passwords.
  'zod/prefer-string-schema-with-trim': ['off'],
  'zod/prefer-top-level-string-formats': ['error'],
  // Same as above: trimming is not always wanted.
  'zod/prefer-trim-before-string-length-checks': ['off'],
  // Also flags plain `.min(n)` checks on arrays, such as non-empty lists.
  'zod/prefer-tuple-over-array-length': ['off'],
  // Readability preference; `safeParse(...).success` is equally correct.
  'zod/prefer-validate': ['off'],
  'zod/require-brand-type-parameter': ['error'],
  'zod/require-error-message': ['error'],
  // Needs a project-specific selector.
  'zod/schema-error-property-style': ['off'],
  // Style preference; chained `.or()`/`.and()` and `z.union()`/`z.intersection()` are equivalent.
  'zod/union-intersection-style': ['off']
} satisfies Linter.Config['rules'];

export default zodRules;
