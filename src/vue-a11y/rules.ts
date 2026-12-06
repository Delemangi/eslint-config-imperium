import type { Linter } from 'eslint';

const vueA11yRules = {
  'vuejs-accessibility/alt-text': ['error'],
  'vuejs-accessibility/anchor-has-content': ['error'],
  'vuejs-accessibility/aria-props': ['error'],
  'vuejs-accessibility/aria-role': ['error'],
  'vuejs-accessibility/aria-unsupported-elements': ['error'],
  'vuejs-accessibility/click-events-have-key-events': ['error'],
  'vuejs-accessibility/form-control-has-label': ['error'],
  'vuejs-accessibility/heading-has-content': ['error'],
  'vuejs-accessibility/iframe-has-title': ['error'],
  'vuejs-accessibility/interactive-supports-focus': ['error'],
  // Accept a label that either wraps its control or points to it by id.
  'vuejs-accessibility/label-has-for': [
    'error',
    {
      required: {
        some: ['nesting', 'id']
      }
    }
  ],
  'vuejs-accessibility/media-has-caption': ['error'],
  'vuejs-accessibility/mouse-events-have-key-events': ['error'],
  'vuejs-accessibility/no-access-key': ['error'],
  'vuejs-accessibility/no-aria-hidden-on-focusable': ['error'],
  'vuejs-accessibility/no-autofocus': ['error'],
  'vuejs-accessibility/no-distracting-elements': ['error'],
  'vuejs-accessibility/no-redundant-roles': ['error'],
  'vuejs-accessibility/no-role-presentation-on-focusable': ['error'],
  'vuejs-accessibility/no-static-element-interactions': ['error'],
  'vuejs-accessibility/role-has-required-aria-props': ['error'],
  'vuejs-accessibility/tabindex-no-positive': ['error']
} satisfies Linter.Config['rules'];

export default vueA11yRules;
