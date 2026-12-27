import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** What the built game is made of. */
const SOURCES = ['src', 'public', 'index.html', 'vite.config.ts', 'package-lock.json'];
/** The newest file or folder in there. A folder changes when a file is added to it or taken away. */
function newest(root, name) {
  const at = statSync(join(root, name)); let top = { name, time: at.mtimeMs };
  if (at.isDirectory()) for (const f of readdirSync(join(root, name))) { const q = newest(root, `${name}/${f}`); if (q.time > top.time) top = q; }
  return top;
}
/** Why the game in `dist` must not be packed, or nothing when it can be. */
export function stale(root) {
  const page = join(root, 'dist', 'index.html'); if (!existsSync(page)) return 'There is no game in dist. Run `npm run build` at the root first.';
  const built = statSync(page).mtimeMs, last = SOURCES.filter((f) => existsSync(join(root, f))).map((f) => newest(root, f)).reduce((a, b) => (b.time > a.time ? b : a));
  if (last.time > built) return `The game in dist is older than ${last.name}. Run \`npm run build\` at the root first.`;
  // Lent sounds are not in the repository: a game packed without them would quietly play the old ones.
  const lent = [...new Set(readFileSync(join(root, 'src/game/lent.ts'), 'utf8').match(/mix-\d+/g))].filter((f) => !existsSync(join(root, 'dist', 'lent', `${f}.mp3`)));
  if (lent.length) return `dist/lent has no ${lent.join(', ')}. Run tools/sounds/lent.py, then \`npm run build\`.`;
}
