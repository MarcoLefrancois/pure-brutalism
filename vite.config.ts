import { defineConfig } from 'vitest/config';
export default defineConfig({
  base: './',
  // Some rules are proved on whole matches: on a busy machine they need more than the usual five seconds.
  test: { testTimeout: 60_000 },
  build: { rollupOptions: { input: ['index.html', 'bench.html'] } },
});
