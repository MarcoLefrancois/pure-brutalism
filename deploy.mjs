// Builds the game and puts it on the gh-pages branch, which GitHub Pages serves.
// `npm run deploy -- --dry` does everything except the push.
// `npm run deploy -- --quiet` publishes a changed game without a new version in CHANGELOG.md: only for what no player can notice.
import { execFileSync, execSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { lentTrouble } from './desktop/stale.mjs';

const OWNER = 'MarcoLefrancois', REPO = `${OWNER}/pure-brutalism`, BRANCH = 'gh-pages';
const dry = process.argv.includes('--dry');
const run = (cmd, args, env) => execFileSync(cmd, args, { encoding: 'utf8', env: { ...process.env, ...env } }).trim();
const git = (...args) => run('git', args);
const stop = (why) => { console.error(`Not published: ${why}`); process.exit(1); };

if (!new RegExp(`github\\.com/${REPO}(\\.git)?$`).test(git('remote', 'get-url', '--push', 'origin'))) stop(`origin is not ${REPO}.`);
if (git('status', '--porcelain')) stop('there are uncommitted changes.');
const head = git('rev-parse', 'HEAD');
if (!dry && head !== git('rev-parse', 'refs/remotes/origin/main')) stop('this commit is not the main branch on GitHub. Push main first.');

// Each version is added on top of the previous one, so the push never needs --force.
const last = git('ls-remote', 'origin', `refs/heads/${BRANCH}`).split('\t')[0];
if (last) git('fetch', '--quiet', 'origin', last);

// A game that changed comes with a version the players can read about.
const newest = (md) => /^## (\d+\.\d+\.\d+) · /m.exec(md)?.[1], version = newest(readFileSync('CHANGELOG.md', 'utf8'));
if (!version) stop('CHANGELOG.md has no version.');
const online = last && /built from (\w+)/.exec(git('log', '-1', '--format=%s', last))?.[1];
if (online && !process.argv.includes('--quiet') && git('ls-tree', '--name-only', online, 'CHANGELOG.md') && newest(git('show', `${online}:CHANGELOG.md`)) === version
  && git('diff', '--name-only', online, head, '--', 'src', 'public', 'index.html')) stop(`the game changed since version ${version}. Write the next one at the top of CHANGELOG.md.`);

// Lent sounds are not in the repository: a site published without them would quietly play the old ones.
const lent = [...new Set(readFileSync('src/game/lent.ts', 'utf8').match(/mix-\d+/g))].filter((f) => !existsSync(`public/lent/${f}.mp3`));
if (lent.length) stop(`public/lent has no ${lent.join(', ')}. Run tools/sounds/lent.py first.`);
execSync('npm run check && npm run build', { stdio: 'inherit' });
const trouble = lentTrouble('.'); if (trouble) stop(trouble);
writeFileSync('dist/.nojekyll', '');
copyFileSync('node_modules/three/LICENSE', 'dist/three-license.txt');
// A page left open reads it to learn that a newer version is out.
copyFileSync('CHANGELOG.md', 'dist/CHANGELOG.md');
// The page of the clips and its videos. The README next to them is for GitHub.
cpSync('replays', 'dist/replays', { recursive: true, filter: (f) => !f.endsWith('.md') });

// A temporary index writes dist/ as a commit without touching the checked-out branch.
const temp = mkdtempSync(join(tmpdir(), 'pure-brutalism-'));
let commit;
try {
  const env = { GIT_DIR: resolve(git('rev-parse', '--absolute-git-dir')), GIT_WORK_TREE: resolve('dist'), GIT_INDEX_FILE: join(temp, 'index') };
  // Byte for byte: Git on Windows would change the ends of lines, and the worker of the home screen refuses a file that is not the one it knows.
  run('git', ['-c', 'core.autocrlf=false', '-c', 'core.safecrlf=false', 'add', '--all', '--force', '.'], env);
  const tree = run('git', ['write-tree'], env);
  const weights = new Map(git('ls-tree', '-r', '-l', tree).split('\n').map((l) => { const [head, file] = l.split('\t'); return [file, Number(head.split(/ +/)[3])]; }));
  const odd = Object.entries(JSON.parse(/^const FILES = (.*);$/m.exec(readFileSync('dist/sw.js', 'utf8'))[1])).filter(([f, [, size]]) => weights.get(f) !== size).map(([f]) => f);
  if (odd.length) stop(`${odd.slice(0, 5).join(', ')} would not be the file the home screen expects.`);
  const [name, email] = git('log', '-1', '--format=%an%n%ae').split('\n');
  const who = { GIT_AUTHOR_NAME: name, GIT_AUTHOR_EMAIL: email, GIT_COMMITTER_NAME: name, GIT_COMMITTER_EMAIL: email };
  commit = run('git', ['commit-tree', tree, ...(last ? ['-p', last] : []), '-m', `Game ${version} built from ${head.slice(0, 7)}`], who);
} finally { rmSync(temp, { recursive: true, force: true }); }
console.log(`\n${git('log', '-1', '--format=%h %an <%ae> %s', commit)}\n${git('ls-tree', '-r', '--name-only', commit)}\n`);
if (dry) { console.log('Dry run: nothing was pushed.'); process.exit(0); }

// The push needs the owner's gh account; the account that was active comes back afterwards.
const before = run('gh', ['api', 'user', '--jq', '.login']);
try {
  if (before !== OWNER) run('gh', ['auth', 'switch', '--hostname', 'github.com', '--user', OWNER]);
  execFileSync('git', ['push', 'origin', `${commit}:refs/heads/${BRANCH}`], { stdio: 'inherit' });
} finally {
  if (before !== OWNER) run('gh', ['auth', 'switch', '--hostname', 'github.com', '--user', before]);
}
console.log(`Published. In a minute or two: https://${OWNER.toLowerCase()}.github.io/pure-brutalism/`);
