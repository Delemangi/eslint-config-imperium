import { ESLint } from 'eslint';
import {
  describe,
  expect,
  it
} from 'vitest';

const eslint = new ESLint();

const getErrorsCount = async (files: string[]) => {
  const results = await eslint.lintFiles(files);

  return results.reduce((count, result) => count + result.errorCount, 0);
};

describe('Configurations', () => {
  it('should lint Astro configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/astro/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint base configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/base/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint browser configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/browser/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint jsx-a11y configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/jsx-a11y/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Next.js configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/next/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Node configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/node/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Perfectionist configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/perfectionist/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Playwright configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/playwright/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Prettier configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/prettier/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint React configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/react/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Solid configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/solid/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Stylistic configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/stylistic/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Svelte configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/svelte/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Tailwind configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/tailwind/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint TanStack Query configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/tanstack-query/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint TanStack Router configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/tanstack-router/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Testing Library configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/testing-library/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint TypeScript configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/typescript/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Vitest configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/vitest/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Vue configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/vue/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Vue accessibility configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/vue-a11y/*.ts']);

    expect(errors).toBe(0);
  });

  it('should lint Zod configuration code without errors', async () => {
    const errors = await getErrorsCount(['src/zod/*.ts']);

    expect(errors).toBe(0);
  });
});
