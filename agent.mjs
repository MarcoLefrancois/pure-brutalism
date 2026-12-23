// Builds once, then plays matches with orders: npm run agent -- --player captain --foe naive --matches 5
import { execFileSync, spawnSync } from 'node:child_process';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--ssr', 'agent.ts', '--outDir', 'node_modules/.agent', '--logLevel', 'error'], { stdio: 'inherit' });
const BUILD = git('rev-parse', '--short', 'HEAD') + (git('status', '--porcelain', '--', 'src/core', 'src/agent') ? '+' : '');
process.exit(spawnSync(process.execPath, ['node_modules/.agent/agent.js', ...process.argv.slice(2)], { stdio: 'inherit', env: { ...process.env, BUILD } }).status ?? 1);
