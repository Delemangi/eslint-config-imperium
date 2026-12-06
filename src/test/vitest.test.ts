import { ESLint } from 'eslint';
import {
  describe,
  expect,
  it
} from 'vitest';

import base from '../base/index.js';
import vitest from '../vitest/index.js';

const source = `import { test } from 'vitest';

class Counter {
  count = 0;

  increment() {
    this.count += 1;
  }
}

test('unbound', () => {
  const { increment } = new Counter();

  increment();
});
`;

describe('Vitest preset', () => {
  it('should lint JavaScript test files without type information', async () => {
    const eslint = new ESLint({
      overrideConfig: [...base, vitest],
      overrideConfigFile: true
    });
    const [result] = await eslint.lintText(source, { filePath: 'unbound.test.js' });

    expect(result?.fatalErrorCount).toBe(0);
  });

  it('should not limit the size of test suites', async () => {
    const eslint = new ESLint({
      overrideConfig: [...base, vitest],
      overrideConfigFile: true
    });
    const config: unknown = await eslint.calculateConfigForFile('src/app.test.ts');

    expect(config).toHaveProperty([
      'rules',
      'max-lines-per-function',
      0
    ], 0);
    expect(config).toHaveProperty([
      'rules',
      'max-nested-callbacks',
      0
    ], 0);
  });
});
