import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { LENT_PACK, packLent } from './src/game/lent-pack';

/** Puts the lent sounds of a build in one file and takes the loose ones away. `public/lent` is not in the repository: without it the game plays its own sounds. */
export function closeLent(out: string, from = 'public/lent'): void {
  rmSync(`${out}/lent`, { recursive: true, force: true }); if (!existsSync(from)) return;
  const files = readdirSync(from).filter((f) => /^mix-\d+\.mp3$/.test(f)).sort().map((f) => [f.slice(0, -4), new Uint8Array(readFileSync(`${from}/${f}`))] as const);
  if (files.length) { mkdirSync(`${out}/sounds`, { recursive: true }); writeFileSync(`${out}/sounds/${LENT_PACK}`, packLent(files)); }
}
