import fs from 'node:fs/promises';

fs['readFile'];

setTimeout(async () => {});

/** @deprecated Use `current` instead. */
const legacy = () => 1;

legacy();

export const label = (name?: string) => `${name}`;

export const greet = (name?: string) => 'Hello, ' + name;

throw 'test';
