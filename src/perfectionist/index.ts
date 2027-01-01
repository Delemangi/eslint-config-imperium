import type { Linter } from 'eslint';

import perfectionistPlugin from 'eslint-plugin-perfectionist';

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-annotations -- Keeps the emitted declaration as Linter.Config instead of inlining @eslint/core's RulesConfig.
const perfectionist: Linter.Config = perfectionistPlugin.configs['recommended-natural'];

export default perfectionist;
