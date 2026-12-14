import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const root = fileURLToPath(new URL('.', import.meta.url))

/**
 * Test configuration for the DSH 0.3.0-rc.2 target.
 *
 * The shipped client packages are `window.__ModuleLoader__.load({...})`
 * browser bundles (or, for `dsh-client-ui-slots`, a pure TS source entry the
 * bundler normally emits), so Vitest aliases them to minimal local doubles:
 *
 * - `@deepseek-ai/dsh-client-ui-primitives` → a tiny React shim (the real
 *   bundle pulls the full syntax-highlight/math pipeline);
 * - `@deepseek-ai/dsh-client-locale/client` → the existing locale registry
 *   mirror in `tests/shims/`;
 * - `@deepseek-ai/dsh-client-ui-slots` → the package's pure TS `SlotCore`
 *   source, so the SlotRegistry mirror drives the real target slot core.
 *
 * `@deepseek-ai/dsh-client-store` is a plain ESM package in the target and is
 * intentionally not aliased.
 */
export default defineConfig({
  root,
  resolve: {
    alias: {
      react: resolve(root, 'node_modules/react'),
      'react/jsx-runtime': resolve(root, 'node_modules/react/jsx-runtime.js'),
      'react/jsx-dev-runtime': resolve(root, 'node_modules/react/jsx-dev-runtime.js'),
      'react-dom': resolve(root, 'node_modules/react-dom'),
      'react-dom/client': resolve(root, 'node_modules/react-dom/client.js'),
      '@deepseek-ai/dsh-client-locale/client': resolve(root, 'tests/shims/client-locale.ts'),
      '@deepseek-ai/dsh-client-locale': resolve(root, 'tests/shims/client-locale.ts'),
      '@deepseek-ai/dsh-client-ui-slots/client': resolve(root, 'node_modules/@deepseek-ai/dsh-client-ui-slots/src/client/index.ts'),
      '@deepseek-ai/dsh-client-ui-slots': resolve(root, 'node_modules/@deepseek-ai/dsh-client-ui-slots/src/client/index.ts'),
      '@deepseek-ai/dsh-client-ui-primitives': resolve(root, 'tests/shims/client-ui-primitives.tsx'),
      '@deepseek-ai/dsh-client-ui-primitives/client': resolve(root, 'tests/shims/client-ui-primitives.tsx'),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.spec.tsx'],
  },
})
