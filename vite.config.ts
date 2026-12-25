import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vitest/config';

const git = (...a: string[]) => { try { return execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
/** Written next to every match in the log. A + means the files were not committed. */
const build = `${git('rev-parse', '--short', 'HEAD') || 'unknown'}${git('status', '--porcelain', '--', 'src') ? '+' : ''}`;
// Only the game is built. The other pages (bench, sounds, sheet, celebrations) run from the dev server.
export default defineConfig({
  base: './', define: { __BUILD__: JSON.stringify(build) },
  // Some rules are proved on whole matches: on a busy machine they need more than the usual five seconds.
  // One style sheet is read by a test (tests/compass.test.ts): without this it would come empty.
  test: { testTimeout: 60_000, css: { include: [/season\.css/] } },
});
