import { defineConfig } from 'vitest/config';
// Only the game is built. The other pages (bench, sounds, sheet, celebrations) run from the dev server.
export default defineConfig({
  base: './',
  // Some rules are proved on whole matches: on a busy machine they need more than the usual five seconds.
  test: { testTimeout: 60_000 },
});
