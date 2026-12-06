import { ESLint } from 'eslint';
import {
  describe,
  expect,
  it
} from 'vitest';

import baseRules from '../base/rules.js';
import {
  astro,
  auto,
  base,
  jsxA11y,
  next,
  playwright,
  prettier,
  react,
  solid,
  svelte,
  tailwind,
  tanstackQuery,
  tanstackRouter,
  testingLibrary,
  typescript,
  vitest,
  vue,
  vueA11y,
  zod
} from '../index.js';

const eslint = new ESLint();

const filterMessages = function(results: ESLint.LintResult[], prefix: string) {
  return results[0]?.messages.filter((m) => m.ruleId?.startsWith(prefix)) ?? [];
};

const filterCoreMessages = function(results: ESLint.LintResult[]) {
  return (
    results[0]?.messages.filter((m) => m.ruleId !== null && !m.ruleId.includes('/')) ?? []
  );
};

describe('Rules', () => {
  it('should verify e18e configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/e18e.ts']);
    const messages = filterMessages(results, 'e18e/');

    expect(messages).toHaveLength(2);

    expect(messages[0]?.ruleId).toBe('e18e/prefer-array-to-sorted');
    expect(messages[1]?.ruleId).toBe('e18e/prefer-array-to-reversed');
  });

  it('should verify base configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/base.ts']);
    const messages = filterCoreMessages(results);

    expect(messages).toHaveLength(4);

    expect(messages[0]?.ruleId).toBe('no-var');
    expect(messages[1]?.ruleId).toBe('no-console');
    expect(messages[2]?.ruleId).toBe('eqeqeq');
    expect(messages[3]?.ruleId).toBe('complexity');
  });

  it('should verify eslint-comments configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/eslint-comments.ts']);
    const messages = filterMessages(results, '@eslint-community/eslint-comments/');

    expect(messages).toHaveLength(4);

    expect(messages[0]?.ruleId).toBe('@eslint-community/eslint-comments/require-description');
    expect(messages[1]?.ruleId).toBe('@eslint-community/eslint-comments/require-description');
    expect(messages[2]?.ruleId).toBe('@eslint-community/eslint-comments/disable-enable-pair');
    expect(messages[3]?.ruleId).toBe('@eslint-community/eslint-comments/no-unused-enable');
  });

  it('should verify unused-imports configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/unused-imports.ts']);
    const messages = filterMessages(results, 'unused-imports/');

    expect(messages).toHaveLength(1);

    expect(messages[0]?.ruleId).toBe('unused-imports/no-unused-imports');
  });

  it('should verify jsdoc configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/jsdoc.ts']);
    const messages = filterMessages(results, 'jsdoc/');

    expect(messages).toHaveLength(4);

    expect(messages[0]?.ruleId).toBe('jsdoc/require-param');
    expect(messages[1]?.ruleId).toBe('jsdoc/require-returns');
    expect(messages[2]?.ruleId).toBe('jsdoc/require-param-description');
    expect(messages[3]?.ruleId).toBe('jsdoc/require-returns');
  });

  it('should verify no-barrel-files configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/no-barrel-files.ts']);
    const messages = filterMessages(results, 'no-barrel-files/');

    expect(messages.length).toBeGreaterThanOrEqual(1);
    expect(messages[0]?.ruleId).toBe('no-barrel-files/no-barrel-files');
  });

  it('should preserve aliases when fixing barrel imports', () => {
    expect(baseRules['no-barrel-files/prefer-source-imports']).toStrictEqual([
      'error',
      { fixStyle: 'preserve-alias' }
    ]);
  });

  it('should verify browser configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/browser.ts']);
    const messages = filterMessages(results, 'unicorn/');

    expect(messages).toHaveLength(3);

    expect(messages[0]?.ruleId).toBe('unicorn/prefer-dom-node-append');
    expect(messages[1]?.ruleId).toBe('unicorn/prefer-dom-node-text-content');
    expect(messages[2]?.ruleId).toBe('unicorn/prefer-query-selector');
  });

  it('should verify import-x configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/import-x.ts']);
    const messages = filterMessages(results, 'import-x/');

    expect(messages).toHaveLength(8);

    expect(messages[0]?.ruleId).toBe('import-x/first');
    expect(messages[1]?.ruleId).toBe('import-x/no-duplicates');
    expect(messages[2]?.ruleId).toBe('import-x/first');
    expect(messages[3]?.ruleId).toBe('import-x/no-duplicates');
    expect(messages[4]?.ruleId).toBe('import-x/first');
    expect(messages[5]?.ruleId).toBe('import-x/newline-after-import');
    expect(messages[6]?.ruleId).toBe('import-x/no-empty-named-blocks');
    expect(messages[7]?.ruleId).toBe('import-x/no-mutable-exports');
  });

  it('should verify jsx-a11y configuration rules', async () => {
    const jsxA11yEslint = new ESLint({
      overrideConfig: [jsxA11y]
    });
    const results = await jsxA11yEslint.lintFiles(['src/test/cases/jsx-a11y.tsx']);
    const messages = filterMessages(results, 'jsx-a11y-x/');

    expect(messages).toHaveLength(5);

    expect(messages[0]?.ruleId).toBe('jsx-a11y-x/alt-text');
    expect(messages[1]?.ruleId).toBe('jsx-a11y-x/click-events-have-key-events');
    expect(messages[2]?.ruleId).toBe('jsx-a11y-x/no-static-element-interactions');
    expect(messages[3]?.ruleId).toBe('jsx-a11y-x/no-noninteractive-tabindex');
    expect(messages[4]?.ruleId).toBe('jsx-a11y-x/tabindex-no-positive');
  });

  it('should verify Node configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/node.ts']);
    const messages = filterMessages(results, 'n/');

    expect(messages).toHaveLength(4);

    expect(messages[0]?.ruleId).toBe('n/no-exports-assign');
    expect(messages[1]?.ruleId).toBe('n/exports-style');
    expect(messages[2]?.ruleId).toBe('n/no-path-concat');
    expect(messages[3]?.ruleId).toBe('n/no-process-exit');
  });

  it('should verify Perfectionist configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/perfectionist.ts']);
    const messages = filterMessages(results, 'perfectionist/');

    expect(messages).toHaveLength(3);

    expect(messages[0]?.ruleId).toBe('perfectionist/sort-enums');
    expect(messages[1]?.ruleId).toBe('perfectionist/sort-enums');
    expect(messages[2]?.ruleId).toBe('perfectionist/sort-object-types');
  });

  it('should verify Playwright configuration rules', async () => {
    const playwrightEslint = new ESLint({ overrideConfig: [playwright] });
    const results = await playwrightEslint.lintFiles(['src/test/cases/playwright.e2e.ts']);
    const messages = filterMessages(results, 'playwright/');

    expect(results[0]?.fatalErrorCount).toBe(0);
    expect(messages.map(({ ruleId, severity }) => ({
      ruleId,
      severity
    }))).toStrictEqual([
      {
        ruleId: 'playwright/no-focused-test',
        severity: 2
      },
      {
        ruleId: 'playwright/missing-playwright-await',
        severity: 2
      },
      {
        ruleId: 'playwright/missing-playwright-await',
        severity: 2
      },
      {
        ruleId: 'playwright/require-annotation-reason',
        severity: 2
      },
      {
        ruleId: 'playwright/prefer-strict-equal',
        severity: 2
      },
      {
        ruleId: 'playwright/no-skipped-test',
        severity: 2
      },
      {
        ruleId: 'playwright/no-skipped-test',
        severity: 2
      }
    ]);
    expect(results[0]?.messages.filter(({ ruleId }) => ruleId === 'no-empty-pattern')).toMatchObject([
      {
        severity: 2
      }
    ]);

    const ordinaryConfig: unknown =
      await playwrightEslint.calculateConfigForFile('src/app.spec.ts');

    expect(ordinaryConfig).not.toHaveProperty('rules.playwright/no-focused-test');

    const e2eConfig: unknown =
      await playwrightEslint.calculateConfigForFile('src/test/cases/playwright.e2e.ts');

    expect(e2eConfig).toHaveProperty([
      'rules',
      'max-lines-per-function',
      0
    ], 0);
    expect(e2eConfig).toHaveProperty([
      'rules',
      'max-nested-callbacks',
      0
    ], 0);

    const customEslint = new ESLint({
      overrideConfig: [
        {
          ...playwright,
          files: ['custom/**/*.js']
        }
      ],
      overrideConfigFile: true
    });
    const customResults = await customEslint.lintText(`
      import { test, expect } from '@playwright/test';

      test.only('custom', async ({ page }) => {
        await expect(page).toHaveTitle('Custom');
      });
    `, { filePath: 'custom/example.js' });

    expect(filterMessages(customResults, 'playwright/')[0]?.ruleId).toBe('playwright/no-focused-test');
  });

  it('should isolate Playwright files from explicitly excluded Vitest scopes', async () => {
    const composedEslint = new ESLint({
      overrideConfig: [
        {
          ...vitest,
          ignores: [
            '**/e2e/**',
            '**/playwright/**',
            '**/*.e2e.*'
          ]
        },
        playwright
      ],
      overrideConfigFile: true
    });

    for (const filePath of [
      'e2e/example.spec.js',
      'playwright/example.spec.js',
      'example.e2e.js'
    ]) {
      const results = await composedEslint.lintText(`
        import { test, expect } from '@playwright/test';

        test.only('example', async ({ page }) => {
          await expect(page).toHaveTitle('Example');
        });
      `, { filePath });
      const config: unknown =
        await composedEslint.calculateConfigForFile(filePath);

      expect(results[0]?.fatalErrorCount).toBe(0);
      expect(filterMessages(results, 'vitest/')).toHaveLength(0);
      expect(config).not.toHaveProperty('rules.vitest/prefer-importing-vitest-globals');
      expect(filterMessages(results, 'playwright/')).toMatchObject([
        {
          ruleId: 'playwright/no-focused-test',
          severity: 2
        }
      ]);
    }
  });

  it('should verify Prettier configuration rules', async () => {
    const prettierEslint = new ESLint({
      overrideConfig: [prettier]
    });
    const results = await prettierEslint.lintFiles(['src/test/cases/prettier.ts']);
    const messages = filterMessages(results, 'prettier/');

    expect(messages).toHaveLength(2);

    expect(messages[0]?.ruleId).toBe('prettier/prettier');
    expect(messages[1]?.ruleId).toBe('prettier/prettier');
  });

  it('should verify React configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/react.tsx']);
    const messages = filterMessages(results, '@eslint-react/');

    expect(messages).toHaveLength(2);

    expect(messages[0]?.ruleId).toBe('@eslint-react/jsx-no-children-prop');
    expect(messages[1]?.ruleId).toBe('@eslint-react/no-nested-component-definitions');

    const jsxEslint = new ESLint({
      overrideConfig: [...base, react],
      overrideConfigFile: true
    });
    const [jsxResult] = await jsxEslint.lintText(
      'export const Greeting = ({ name }) => <p>{name}</p>;\n',
      { filePath: 'greeting.jsx' }
    );

    expect(jsxResult?.fatalErrorCount).toBe(0);
  });

  it('should verify React hooks configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/react-hooks.tsx']);
    const messages = filterMessages(results, 'react-hooks/');

    expect(messages.map((message) => message.ruleId)).toStrictEqual([
      'react-hooks/purity',
      'react-hooks/refs',
      'react-hooks/globals',
      'react-hooks/set-state-in-render',
      'react-hooks/set-state-in-effect',
      'react-hooks/void-use-memo',
      'react-hooks/globals'
    ]);
  });

  it('should verify security configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/security.ts']);
    const messages = filterMessages(results, 'security/');

    expect(messages).toHaveLength(5);

    expect(messages[0]?.ruleId).toBe('security/detect-non-literal-require');
    expect(messages[1]?.ruleId).toBe('security/detect-child-process');
    expect(messages[2]?.ruleId).toBe('security/detect-eval-with-expression');
    expect(messages[3]?.ruleId).toBe('security/detect-non-literal-fs-filename');
    expect(messages[4]?.ruleId).toBe('security/detect-non-literal-regexp');
  });

  it('should verify sonarjs configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/sonarjs.ts']);
    const messages = filterMessages(results, 'sonarjs/');

    expect(messages).toHaveLength(7);

    expect(messages[0]?.ruleId).toBe('sonarjs/no-duplicated-branches');
    expect(messages[1]?.ruleId).toBe('sonarjs/no-collapsible-if'); // eslint-disable-line sonarjs/no-duplicate-string -- rule IDs are necessarily repeated
    expect(messages[2]?.ruleId).toBe('sonarjs/no-collapsible-if');
    expect(messages[3]?.ruleId).toBe('sonarjs/no-collapsible-if');
    expect(messages[4]?.ruleId).toBe('sonarjs/no-collapsible-if');
    expect(messages[5]?.ruleId).toBe('sonarjs/nested-control-flow');
    expect(messages[6]?.ruleId).toBe('sonarjs/no-collapsible-if');
  });

  it('should verify Solid configuration rules', async () => {
    const solidEslint = new ESLint({
      overrideConfig: [solid]
    });
    const results = await solidEslint.lintFiles(['src/test/cases/solid.tsx']);
    const messages = filterMessages(results, 'solid/');

    expect(messages).toHaveLength(2);

    expect(messages[0]?.ruleId).toBe('solid/no-destructure');
    expect(messages[1]?.ruleId).toBe('solid/no-react-specific-props');
  });

  it('should verify Stylistic configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/stylistic.ts']);
    const messages = filterMessages(results, '@stylistic/');

    expect(messages).toHaveLength(5);

    expect(messages[0]?.ruleId).toBe('@stylistic/comma-dangle');
    expect(messages[1]?.ruleId).toBe('@stylistic/comma-dangle');
    expect(messages[2]?.ruleId).toBe('@stylistic/list-style');
    expect(messages[3]?.ruleId).toBe('@stylistic/list-style');
    expect(messages[4]?.ruleId).toBe('@stylistic/semi');
  });

  it('should verify TypeScript configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/typescript.ts']);
    const messages = filterMessages(results, '@typescript-eslint/');

    expect(messages.map(({ ruleId, severity }) => ({
      ruleId,
      severity
    }))).toStrictEqual([
      {
        ruleId: '@typescript-eslint/no-unused-expressions',
        severity: 2
      },
      {
        ruleId: '@typescript-eslint/dot-notation',
        severity: 2
      },
      {
        ruleId: '@typescript-eslint/no-deprecated',
        severity: 2
      },
      {
        ruleId: '@typescript-eslint/restrict-template-expressions',
        severity: 2
      },
      {
        ruleId: '@typescript-eslint/restrict-plus-operands',
        severity: 2
      },
      {
        ruleId: '@typescript-eslint/only-throw-error',
        severity: 2
      }
    ]);

    const config: unknown = await eslint.calculateConfigForFile('src/test/cases/typescript.ts');

    expect(config).toHaveProperty([
      'rules',
      '@typescript-eslint/consistent-return',
      0
    ], 2);
    expect(config).toHaveProperty([
      'rules',
      'consistent-return',
      0
    ], 0);
  });

  it.each(['mts', 'cts'])('should apply typed and base rules to .%s modules', async (extension) => {
    for (const config of [[...base, typescript], auto]) {
      const checker = new ESLint({
        overrideConfig: config,
        overrideConfigFile: true
      });
      const filePath = `src/test/cases/typescript.${extension}`;
      const results = await checker.lintFiles([filePath]);

      expect(results[0]?.fatalErrorCount).toBe(0);
      expect(filterMessages(results, '@typescript-eslint/await-thenable')).toHaveLength(1);
      expect(filterMessages(results, 'jsdoc/no-types')).toHaveLength(1);
      expect(filterCoreMessages(results).map(({ ruleId }) => ruleId)).toContain('no-var');

      const effectiveConfig: unknown =
        await checker.calculateConfigForFile(filePath);

      expect(effectiveConfig).toHaveProperty('rules.no-undef.0', 2);
      expect(effectiveConfig).toHaveProperty('languageOptions.parserOptions.projectService', true);

      const clean = await checker.lintFiles([`src/test/cases/typescript-clean.${extension}`]);

      expect(clean[0]?.fatalErrorCount).toBe(0);
      expect(clean[0]?.messages).toStrictEqual([]);
    }
  });

  it('should verify Vitest configuration rules', async () => {
    const results = await eslint.lintFiles(['src/test/cases/vitest.ts']);
    const messages = filterMessages(results, 'vitest/');

    expect(messages).toHaveLength(12);

    expect(messages[0]?.ruleId).toBe('vitest/no-import-node-test');
    expect(messages[1]?.ruleId).toBe('vitest/prefer-importing-vitest-globals');
    expect(messages[2]?.ruleId).toBe('vitest/prefer-spy-on');
    expect(messages[3]?.ruleId).toBe('vitest/require-mock-type-parameters');
    expect(messages[4]?.ruleId).toBe('vitest/padding-around-all');
    expect(messages[5]?.ruleId).toBe('vitest/padding-around-before-all-blocks');
    expect(messages[6]?.ruleId).toBe('vitest/padding-around-test-blocks');
    expect(messages[7]?.ruleId).toBe('vitest/prefer-importing-vitest-globals');
    expect(messages[8]?.ruleId).toBe('vitest/no-standalone-expect');
    expect(messages[9]?.ruleId).toBe('vitest/prefer-strict-boolean-matchers');
    expect(messages[10]?.ruleId).toBe('vitest/prefer-todo');
    expect(messages[11]).toMatchObject({
      ruleId: 'vitest/no-disabled-tests',
      severity: 2
    });
  });

  it('should verify Next.js configuration rules', async () => {
    const nextEslint = new ESLint({
      overrideConfig: [next]
    });
    const results = await nextEslint.lintFiles(['src/test/cases/next.tsx']);
    const messages = filterMessages(results, '@next/next/');

    expect(messages.length).toBeGreaterThanOrEqual(2);

    expect(messages[0]?.ruleId).toBe('@next/next/no-img-element');
    expect(messages[1]?.ruleId).toBe('@next/next/no-sync-scripts');
  });

  it('should verify Zod configuration rules', async () => {
    const zodEslint = new ESLint({
      overrideConfig: [zod]
    });
    const results = await zodEslint.lintFiles(['src/test/cases/zod.ts']);
    const messages = filterMessages(results, 'zod/');

    expect(messages).toHaveLength(3);

    expect(messages[0]?.ruleId).toBe('zod/no-number-schema-with-int');
    expect(messages[1]?.ruleId).toBe('zod/no-native-enum');
    expect(messages[2]?.ruleId).toBe('zod/prefer-nullish');
  });

  it('should verify TanStack Query configuration rules', async () => {
    const tanstackQueryEslint = new ESLint({
      overrideConfig: [tanstackQuery]
    });
    const results = await tanstackQueryEslint.lintFiles(['src/test/cases/tanstack-query.tsx']);
    const messages = filterMessages(results, '@tanstack/query/');

    expect(messages.length).toBeGreaterThanOrEqual(1);

    expect(messages[0]?.ruleId).toBe('@tanstack/query/stable-query-client');
  });

  it('should verify TanStack Router configuration rules', async () => {
    const routerEslint = new ESLint({ overrideConfig: [tanstackRouter] });
    const results = await routerEslint.lintFiles(['src/test/cases/tanstack-router.ts']);
    const messages = filterMessages(results, '@tanstack/router/');

    expect(results[0]?.fatalErrorCount).toBe(0);
    expect(messages).toHaveLength(2);
    expect(messages[0]).toMatchObject({
      line: 4,
      ruleId: '@tanstack/router/create-route-property-order',
      severity: 2
    });
    expect(messages[1]).toMatchObject({
      ruleId: '@tanstack/router/route-param-names',
      severity: 2
    });
  });

  it('should verify Testing Library configuration rules', async () => {
    const testingLibraryEslint = new ESLint({
      overrideConfig: [
        {
          ...testingLibrary,
          files: ['src/test/cases/testing-library.tsx']
        }
      ]
    });
    const results = await testingLibraryEslint.lintFiles(['src/test/cases/testing-library.tsx']);
    const messages = filterMessages(results, 'testing-library/');

    expect(messages).toHaveLength(14);

    expect(messages[0]?.ruleId).toBe('testing-library/no-render-in-lifecycle');
    expect(messages[1]?.ruleId).toBe('testing-library/no-await-sync-events');
    expect(messages[2]?.ruleId).toBe('testing-library/prefer-user-event');
    expect(messages[3]?.ruleId).toBe('testing-library/prefer-screen-queries');
    expect(messages[4]?.ruleId).toBe('testing-library/no-global-regexp-flag-in-query');
    expect(messages[5]?.ruleId).toBe('testing-library/no-await-sync-queries');
    expect(messages[6]?.ruleId).toBe('testing-library/await-async-utils');
    expect(messages[7]?.ruleId).toBe('testing-library/no-wait-for-side-effects');
    expect(messages[8]?.ruleId).toBe('testing-library/prefer-user-event');
    expect(messages[9]?.ruleId).toBe('testing-library/no-unnecessary-act');
    expect(messages[10]?.ruleId).toBe('testing-library/await-async-utils');
    expect(messages[11]?.ruleId).toBe('testing-library/no-node-access');
    expect(messages[12]?.ruleId).toBe('testing-library/no-wait-for-snapshot');
    expect(messages[13]?.ruleId).toBe('testing-library/no-node-access');
  });

  it('should verify Vue configuration rules', async () => {
    const vueEslint = new ESLint({
      overrideConfig: [vue]
    });
    const results = await vueEslint.lintFiles(['src/test/cases/vue.vue']);
    const messages = filterMessages(results, 'vue/');

    expect(results[0]?.fatalErrorCount).toBe(0);
    expect(messages.length).toBeGreaterThanOrEqual(5);

    expect(messages[0]?.ruleId).toBe('vue/multi-word-component-names');
    expect(messages[1]?.ruleId).toBe('vue/html-button-has-type');

    const ruleIds = messages.map(({ ruleId }) => ruleId);

    expect(ruleIds).toContain('vue/no-content-outside-block');
    expect(ruleIds).toContain('vue/no-define-model-default');
    expect(ruleIds).toContain('vue/no-props-shadow');
    expect(ruleIds).toContain('vue/no-undef-properties');
  });

  it('should verify Vue accessibility configuration rules', async () => {
    // Without the `vue` preset, to check that the preset parses TypeScript on its own.
    const vueA11yEslint = new ESLint({
      overrideConfig: [vueA11y]
    });
    const results = await vueA11yEslint.lintFiles(['src/test/cases/vue-a11y.vue']);
    const messages = filterMessages(results, 'vuejs-accessibility/');

    expect(results[0]?.fatalErrorCount).toBe(0);

    // The nested label is accepted, so only the image without alt text is reported.
    expect(messages).toHaveLength(1);
    expect(messages[0]?.ruleId).toBe('vuejs-accessibility/alt-text');
  });

  it('should verify Svelte configuration rules', async () => {
    const svelteEslint = new ESLint({
      overrideConfig: svelte
    });
    const results = await svelteEslint.lintFiles(['src/test/cases/svelte.svelte']);
    const messages = filterMessages(results, 'svelte/');

    expect(messages).toHaveLength(4);

    expect(messages[0]?.ruleId).toBe('svelte/prefer-const');
    expect(messages[1]?.ruleId).toBe('svelte/button-has-type');
    expect(messages[2]?.ruleId).toBe('svelte/no-at-html-tags');
    expect(messages[3]?.ruleId).toBe('svelte/require-each-key');
  });

  it('should verify Astro configuration rules', async () => {
    const astroEslint = new ESLint({
      overrideConfig: astro
    });
    const results = await astroEslint.lintFiles(['src/test/cases/astro.astro']);
    const messages = filterMessages(results, 'astro/');

    const ruleIds = messages.map(({ ruleId }) => ruleId);

    expect(ruleIds).toContain('astro/jsx-a11y/alt-text');
    expect(ruleIds).toContain('astro/no-deprecated-astro-resolve');
    expect(ruleIds).toContain('astro/no-set-html-directive');
    expect(ruleIds).toContain('astro/no-set-text-directive');
  });

  it('should verify Tailwind configuration rules', async () => {
    const tailwindEslint = new ESLint({
      overrideConfig: [
        tailwind,
        {
          settings: {
            tailwindcss: {
              cssConfigPath: 'src/test/cases/tailwind.css'
            }
          }
        }
      ]
    });
    const results = await tailwindEslint.lintFiles(['src/test/cases/tailwind.tsx']);
    const messages = filterMessages(results, 'tailwindcss/');
    const ruleIds = messages.map((message) => message.ruleId);

    expect(messages.length).toBeGreaterThanOrEqual(3);

    expect(ruleIds).toContain('tailwindcss/classnames-order');
    expect(ruleIds).toContain('tailwindcss/no-contradicting-classname');
    expect(ruleIds).toContain('tailwindcss/enforces-shorthand');
  });
});
