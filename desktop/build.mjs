// Puts the built game and Electron together: a .zip for Windows, a .tar.gz for Linux and the Steam Deck.
// `npm run package` in this folder, after `npm run build` at the root. Both can be made from any system.
import { packager } from '@electron/packager';
import { ZipArchive, TarArchive } from 'archiver';
import { cpSync, createWriteStream, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), out = join(root, 'release'), stage = join(here, 'stage');
if (!existsSync(join(root, 'dist', 'index.html'))) { console.error('Run `npm run build` at the root first.'); process.exit(1); }
const version = /^## (\d+\.\d+\.\d+) · /m.exec(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'))[1];
const own = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8'));

rmSync(stage, { recursive: true, force: true }); mkdirSync(stage); mkdirSync(out, { recursive: true });
// Only what the player needs. The clips of the site (dist/replays, added by the deploy) stay out.
cpSync(join(root, 'dist'), join(stage, 'game'), { recursive: true, filter: (f) => basename(f) !== 'replays' });
cpSync(join(root, 'node_modules', 'three', 'LICENSE'), join(stage, 'game', 'three-license.txt'));
for (const f of ['main.mjs', 'icon.png']) cpSync(join(here, f), join(stage, f));
writeFileSync(join(stage, 'package.json'), JSON.stringify({ name: 'pure-brutalism', productName: own.productName, version, type: 'module', main: own.main }));

const pack = (from, to, archive) => new Promise((ok, no) => {
  const file = createWriteStream(to); file.on('close', ok); archive.on('error', no); archive.pipe(file);
  // Windows has no "may be run" mark on files: Linux needs it on the game, so every file gets it.
  archive.directory(from, basename(to).replace(/\.(zip|tar\.gz)$/, ''), (e) => ({ ...e, mode: 0o755 })); void archive.finalize();
});
await Promise.all(['win32', 'linux'].map(async (platform) => {
  const [dir] = await packager({ dir: stage, out: join(here, 'out'), platform, arch: 'x64', overwrite: true, prune: false, asar: false,
    electronVersion: own.devDependencies.electron, name: platform === 'linux' ? 'pure-brutalism' : own.productName, icon: join(here, 'icon.ico') });
  const to = join(out, `pure-brutalism-${version}-${platform === 'win32' ? 'windows.zip' : 'linux.tar.gz'}`);
  await pack(dir, to, platform === 'win32' ? new ZipArchive({ zlib: { level: 6 } }) : new TarArchive({ gzip: true, gzipOptions: { level: 6 } }));
  console.log(`${to}  ${(statSync(to).size / 1e6).toFixed(0)} MB`);
}));
rmSync(stage, { recursive: true, force: true });
