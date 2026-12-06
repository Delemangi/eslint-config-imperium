import { ESLint } from 'eslint';
import {
  describe,
  expect,
  it
} from 'vitest';

import base from '../base/index.js';
import typescript from '../typescript/index.js';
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
  it('should run unbound-method only where type information exists', async () => {
    const jsEslint = new ESLint({
      overrideConfig: [vitest],
      overrideConfigFile: true
    });
    const [jsResult] = await jsEslint.lintText(source, { filePath: 'unbound.test.js' });

    expect(jsResult?.fatalErrorCount).toBe(0);
    expect(jsResult?.messages.filter(({ ruleId }) => ruleId === 'vitest/unbound-method')).toHaveLength(0);

    const tsEslint = new ESLint({
      overrideConfig: [
        ...base,
        typescript,
        vitest
      ],
      overrideConfigFile: true
    });
    const [tsResult] = await tsEslint.lintText(source, { filePath: 'src/test/vitest.test.ts' });

    expect(tsResult?.fatalErrorCount).toBe(0);
    expect(tsResult?.messages.filter(({ ruleId }) => ruleId === 'vitest/unbound-method')).toHaveLength(1);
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
