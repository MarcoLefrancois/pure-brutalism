import { copyFileSync, cpSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { defineConfig } from 'vite';

/** A flat trial alone, for a television: `npx vite build -c vite.retro.config.ts`, then `gradlew assembleRelease -Pretro`. The finer one: `--mode fine`, then `-Pretro=16`. */
export default defineConfig(({ mode }) => { const it = mode === 'fine' ? 'retro16' : 'retro', out = `dist-${it}`; return {
  base: './', publicDir: false,
  build: { outDir: out, rollupOptions: { input: `${it}.html` }, target: 'esnext' },
  plugins: [{ name: 'retro', closeBundle() { renameSync(`${out}/${it}.html`, `${out}/index.html`); cpSync(`public/${it}`, `${out}/${it}`, { recursive: true }); /* `lent` is not in the repository: without it the game plays its own sounds. */ for (const d of ['sounds', 'lent', 'logos']) if (existsSync(`public/${d}`)) cpSync(`public/${d}`, `${out}/${d}`, { recursive: true }); cpSync('public/music', `${out}/music`, { recursive: true, filter: (f) => !f.includes('meltdown') }); mkdirSync(`${out}/fonts`, { recursive: true }); copyFileSync('public/fonts/heavy-900.woff2', `${out}/fonts/heavy-900.woff2`); } }],
}; });
