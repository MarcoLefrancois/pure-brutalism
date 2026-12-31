import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** What the built game is made of. */
const SOURCES = ['src', 'public', 'index.html', 'vite.config.ts', 'lent-build.ts', 'package-lock.json'];
/** The newest file or folder in there. A folder changes when a file is added to it or taken away. */
function newest(root, name) {
  const at = statSync(join(root, name)); let top = { name, time: at.mtimeMs };
  if (at.isDirectory()) for (const f of readdirSync(join(root, name))) { const q = newest(root, `${name}/${f}`); if (q.time > top.time) top = q; }
  return top;
}
/** What is wrong with the lent sounds of a built game, or nothing. They travel in one file, all of them, and never loose: their licence forbids handing them on alone. */
export function lentTrouble(root, out = 'dist') {
  const file = join(root, out, 'sounds', 'lent.bin'), b = existsSync(file) ? readFileSync(file) : undefined, has = new Set(b ? JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0)).toString('utf8')).map((e) => e[0]) : []);
  const lack = [...new Set(readFileSync(join(root, 'src/game/lent.ts'), 'utf8').match(/mix-\d+/g))].filter((f) => !has.has(f));
  if (lack.length) return `${out}/sounds/lent.bin has no ${lack.join(', ')}. Run tools/sounds/lent.py, then build again.`;
  const loose = readdirSync(join(root, out), { recursive: true }).filter((f) => /mix-\d+\.\w+$/.test(String(f)));
  if (loose.length) return `${out} holds lent sounds as loose files: ${loose.join(', ')}.`;
}
/** Why the game in `dist` must not be packed, or nothing when it can be. */
export function stale(root) {
  const page = join(root, 'dist', 'index.html'); if (!existsSync(page)) return 'There is no game in dist. Run `npm run build` at the root first.';
  const built = statSync(page).mtimeMs, last = SOURCES.filter((f) => existsSync(join(root, f))).map((f) => newest(root, f)).reduce((a, b) => (b.time > a.time ? b : a));
  if (last.time > built) return `The game in dist is older than ${last.name}. Run \`npm run build\` at the root first.`;
  // Lent sounds are not in the repository: a game packed without them would quietly play the old ones.
  return lentTrouble(root);
}
