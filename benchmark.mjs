// Builds once. Without --paid: the free part, spread over a few processes. With --paid: see benchmark.ts.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
const OUT = 'node_modules/.benchmark', MAIN = `${OUT}/benchmark.js`, args = process.argv.slice(2);
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--ssr', 'benchmark.ts', '--outDir', OUT, '--logLevel', 'error'], { stdio: 'inherit' });
// What decides a match, and nothing else: a note or a screen may change without throwing paid matches away.
const hash = createHash('sha256'), WHAT = ['src/core', 'src/agent', 'sheets/benchmark'];
for (const d of WHAT) for (const f of readdirSync(d).sort()) hash.update(f).update(readFileSync(`${d}/${f}`, 'utf8').replace(/\r\n/g, '\n'));
const BUILD = hash.digest('hex').slice(0, 10) + (execFileSync('git', ['status', '--porcelain', '--', ...WHAT], { encoding: 'utf8' }).trim() ? '+' : ''), env = { ...process.env, BUILD };
if (args.length) process.exit(spawnSync(process.execPath, [MAIN, ...args], { stdio: 'inherit', env }).status ?? 1);
const COUNT = 200, SHARE = 50, FROM = 1001, jobs = [['full', 'ai'], ['gaps', 'ai'], ['bench', 'ai'], ['rare', 'ai'], ['full', 'full'], ['full', 'bench'], ['rush', 'ai'], ['full', 'rush']].flatMap((a) => Array.from({ length: COUNT / SHARE }, (_, i) => ['free', ...a, String(FROM + i * SHARE), String(SHARE)])), lines = [];
const run = (a) => new Promise((ok, no) => { const p = spawn(process.execPath, [MAIN, ...a], { stdio: ['ignore', 'pipe', 'inherit'], env }); let s = ''; p.stdout.on('data', (d) => { s += d; }); p.on('close', (c) => (c ? no(new Error(`${a.join(' ')} failed`)) : ok(s.trim()))); });
await Promise.all(Array.from({ length: Math.max(1, Math.min(8, availableParallelism() - 2)) }, async () => { for (let j = jobs.shift(); j; j = jobs.shift()) lines.push(await run(j)); }));
// In the order of the seeds, whoever finished first: the report must come out the same.
writeFileSync(`${OUT}/free.jsonl`, lines.sort().join('\n'));
process.exit(spawnSync(process.execPath, [MAIN, 'report', `${OUT}/free.jsonl`], { stdio: 'inherit', env }).status ?? 1);
