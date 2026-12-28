import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { spelled } from './src/game/formats';
import { closeLent } from './lent-build';
import { FILE, honest, merge, VERDICTS, type Answers } from './src/game/verdicts';

const git = (...a: string[]) => { try { return execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
/** Written next to every match in the log. A + means the files were not committed. */
const build = `${git('rev-parse', '--short', 'HEAD') || 'unknown'}${git('status', '--porcelain', '--', 'src') ? '+' : ''}`;
/** The listening page leaves each verdict here, so that none is lost with a browser. Development only: nothing of it is built. */
const verdicts: Plugin = {
  name: 'verdicts', apply: 'serve',
  configureServer(server) {
    const file = resolve(server.config.root, process.env.VERDICTS_FILE ?? FILE), read = (): Answers => { try { const x: unknown = JSON.parse(readFileSync(file, 'utf8')); return honest(x) ? x : {}; } catch { return {}; } };
    server.middlewares.use(VERDICTS, (req, res) => {
      const say = (code: number, body: unknown) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
      if (req.method === 'GET') return say(200, read());
      // Another site cannot send JSON here without asking first, and it is never told yes.
      if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) return say(405, {});
      let text = ''; req.setEncoding('utf8'); req.on('data', (d: string) => { text += d; if (text.length > 1e6) req.destroy(); });
      req.on('end', () => { try { const x: unknown = JSON.parse(text); if (!honest(x)) return say(400, {}); mkdirSync(dirname(file), { recursive: true }); writeFileSync(`${file}.new`, JSON.stringify(merge(read(), x), null, 1)); renameSync(`${file}.new`, file); say(200, {}); } catch { say(500, {}); } });
    });
  },
};
/** The pictures of the flat versions weigh 65 MB and only their own apps draw them (`vite.retro.config.ts`): the site and the full apps go without. */
let out = 'dist'; const flat: Plugin = { name: 'flat', apply: 'build', configResolved(c) { out = resolve(c.root, c.build.outDir); }, closeBundle() { for (const d of ['retro', 'retro16']) rmSync(resolve(out, d), { recursive: true, force: true }); closeLent(out); } };
/** The worker of the home screen (src/offline), with the print and the weight of every file of this build. It comes last: what `flat` takes away is not in the list. */
const offline: Plugin = { name: 'offline', apply: 'build', closeBundle() {
  const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && f.name !== 'sw.js').map((f) => resolve(f.parentPath, f.name)).sort();
  const list = Object.fromEntries(files.map((f) => { const b = readFileSync(f); return [relative(out, f).replaceAll('\\', '/'), [createHash('sha256').update(b).digest('hex').slice(0, 16), b.length]]; }));
  writeFileSync(resolve(out, 'sw.js'), `const FILES = ${JSON.stringify(list)};\n${readFileSync(resolve(import.meta.dirname, 'src/offline/worker.js'), 'utf8')}`);
} };
/** `@media --phone` in a style sheet: the name gives way to its condition (src/game/formats.ts), in development and in the build. */
const formats = { postcssPlugin: 'formats', AtRule: { media(rule: { params: string }) { const p = spelled(rule.params); if (p !== rule.params) rule.params = p; } } };
// Only the game is built. The other pages (bench, sounds, sheet, celebrations) run from the dev server.
export default defineConfig({
  base: './', plugins: [verdicts, flat, offline], css: { postcss: { plugins: [formats] } }, define: { __BUILD__: JSON.stringify(build) },
  // Some rules are proved on whole matches. The longest took from 45 to 150 seconds on the same machine, by how busy it was: the limit is set here, for every test.
  // The style sheets are read by tests (tests/compass.test.ts, tests/palette.test.ts): without this they would come empty.
  test: { testTimeout: 300_000, css: { include: [/src\/game\/[\w-]+\.css/] } },
});
