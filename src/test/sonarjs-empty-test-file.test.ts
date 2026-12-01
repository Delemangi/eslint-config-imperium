import { ESLint } from 'eslint';
import {
  describe,
  expect,
  it
} from 'vitest';

import base from '../base/index.js';

const ruleId = 'sonarjs/no-empty-test-file';

const eslint = new ESLint({
  overrideConfig: base,
  overrideConfigFile: true
});

const lintForRule = async (filePath: string) => {
  const [result] = await eslint.lintText('export const value = 1;\n', { filePath });

  if (!result) {
    throw new Error('Expected ESLint to return a result');
  }

  expect(result.fatalErrorCount).toBe(0);

  return result.messages.filter((message) => message.ruleId === ruleId);
};

describe('sonarjs/no-empty-test-file', () => {
  it('does not report regular source files', async () => {
    for (const filePath of [
      'src/module.js',
      'src/module.mjs',
      'vitest.config.js'
    ]) {
      await expect(lintForRule(filePath)).resolves.toHaveLength(0);
    }
  });

  it('reports test files without test cases', async () => {
    for (const filePath of [
      'src/module.test.js',
      'src/module.spec.mjs',
      'e2e/login.e2e.js',
      'src/__tests__/module.js'
    ]) {
      await expect(lintForRule(filePath)).resolves.toHaveLength(1);
    }
  });
});
