import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { coached, Purse, Stop, type Price } from './src/agent/model';
import { sheetOf } from './src/agent/prompt';
import { coach, compare, end, FROM, HABITS, margin, result, type Compared, type Habit, type Result } from './src/agent/study';
import { playMatch, Rerun, type MatchFile, type Side } from './src/agent/turns';

const HELP = `npm run benchmark                     the free part: a scripted coach, 200 seeds
npm run benchmark -- --paid --model <name>=<read>,<written> [--model ...] --matches 10 --limit <dollars> [--at-once 6]
The paid part SPENDS REAL MONEY. --limit is the most the benchmark may ever spend in this folder, all runs together.
It needs AGENT_GATEWAY and AGENT_KEY in the environment. Matches already played are kept, not paid again. Add --dry to see what is left to play.`;
const quit = (why: string): never => { console.error(why); process.exit(1); };
const flags = process.argv.slice(2), flag = (n: string, or = '') => { const i = flags.indexOf(`--${n}`); return i < 0 ? or : flags[i + 1] ?? or; }, every = (n: string) => flags.flatMap((f, i) => (f === `--${n}` ? [flags[i + 1] ?? ''] : []));
const build = process.env.BUILD ?? '?', DIR = 'matches/benchmark', LEDGER = 'benchmark-spending.log', AI: Side = { kind: 'ai' };
/** Who the models play. Not the game's AI: eight men running at the ball beat it every time, so it cannot tell a good sheet from a crude one. */
const RIVAL: Side = { kind: 'captain' };
const sides = (me: Side, foe: Side, seed: number) => (end(seed) ? [foe, me] : [me, foe]) as [Side, Side];
const n1 = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : '-'), pc = (v: number) => `${Math.round(v * 100)} %`;
const line = (what: string, c: Compared) => `| ${what} | ${c.pairs} | ${n1(c.a)} | ${n1(c.b)} | ${c.gain > 0 ? '+' : ''}${n1(c.gain)} | ${n1(c.low)} to ${n1(c.high)} | ${pc(c.fooled)} | ${c.pairs < 3 ? '-' : pc(c.fooled3)} | ${Number.isFinite(c.needed) ? c.needed : '-'} | **${c.verdict}** |`;
const HEAD = '| Claim: the first does better | Pairs | First | Second | Gain | 95 % interval | One match misleads | Three matches mislead | Pairs needed | Verdict |\n| :--- | ---: | ---: | ---: | ---: | :--- | ---: | ---: | ---: | :--- |';

/** One share of the free part, in its own process: `free <habit> <foe> <from> <count>`. */
async function free(): Promise<void> {
  const [, habit, foe, from, count] = flags as [string, Habit, 'ai' | Habit, string, string], me: Side = { kind: 'model', model: habit }, out: Result[] = []; let unfaithful = 0;
  for (let seed = Number(from); seed < Number(from) + Number(count); seed++) {
    const f = await playMatch({ seed, every: HABITS[habit].every, sides: sides(me, foe === 'ai' ? AI : { kind: 'model', model: foe }, seed), build, at: '', ask: (m, team) => coach(team === end(seed) || foe === 'ai' ? habit : foe)(m, team) }); out.push(result(f, end(seed)));
    if (seed % 10 === 0) { const r = new Rerun(JSON.parse(JSON.stringify(f))); while (r.g.m.phase !== 'over') r.next(); if (!r.faithful) unfaithful++; }
  }
  console.log(JSON.stringify({ arm: foe === 'ai' ? habit : `${habit}-${foe}`, unfaithful, results: out }));
}

/** Puts the shares together. */
function report(file: string): void {
  const arms: Record<string, Result[]> = {}; let unfaithful = 0;
  for (const l of readFileSync(file, 'utf8').split('\n').filter(Boolean)) { const p = JSON.parse(l) as { arm: string; unfaithful: number; results: Result[] }; (arms[p.arm] ??= []).push(...p.results); unfaithful += p.unfaithful; }
  const full = arms.full, zero = (l: Result[]) => l.map((r) => ({ ...r, own: 0, foe: 0 })), cyan = arms['full-full'].map((r) => (end(r.seed) ? { ...r, own: r.foe, foe: r.own } : r)), rare = compare(full, arms.rare);
  console.log(`Build ${build}, seeds ${FROM} to ${FROM + full.length - 1}, scripted coach against the game's AI. Margin: points scored minus points conceded.\n`);
  console.log(HEAD); console.log(line('Every man has an order with the ball, or every second man has none', compare(full, arms.gaps))); console.log(line('Tired men come off, or never', compare(full, arms.bench))); console.log(line('The same, face to face: he who changes, or he who never does', compare(arms['full-bench'], zero(arms['full-bench'])))); console.log(line('Orders every 3 seconds, or every 8', rare)); console.log(line('A coach who reads the match, or one blind line for everybody', compare(full, arms.rush))); console.log(line('The same, face to face', compare(arms['full-rush'], zero(arms['full-rush']))));
  const fair = compare(cyan, zero(cyan)), avg = (l: Result[], of: (r: Result) => number) => l.reduce((s, r) => s + of(r), 0) / l.length;
  console.log(`\n- Fairness: the same coach on both sides, cyan minus red ${n1(fair.gain)} (${n1(fair.low)} to ${n1(fair.high)}): ${fair.low <= 0 && fair.high >= 0 ? 'no side is favoured' : 'ONE SIDE IS FAVOURED'}.`);
  console.log(`- Replays: ${unfaithful} not identical.`);
  console.log(`- Same seeds: they leave ${pc(rare.paired)} of the noise of different seeds (${pc(compare(full, arms.bench).paired)} for the bench).`);
  console.log(`- Men lost a match: ${avg(full, (r) => r.lost).toFixed(2)} when tired men come off, ${avg(arms.bench, (r) => r.lost).toFixed(2)} when they never do.`);
  console.log(`- Face to face, men lost: ${avg(arms['full-bench'], (r) => r.lost).toFixed(2)} by the one who changes. A change was asked for in ${pc(avg(full, (r) => (r.changes ? 1 : 0)))} of the matches against the game's AI, ${pc(avg(arms['full-bench'], (r) => (r.changes ? 1 : 0)))} face to face.`);
  console.log(`- Calls a match: ${avg(full, (r) => r.turns).toFixed(0)} at 3 seconds, ${avg(arms.rare, (r) => r.turns).toFixed(0)} at 8.`);
  console.log(`- Matches won: ${Object.entries(arms).filter(([k]) => !k.includes('-')).map(([k, l]) => `${k} ${pc(avg(l, (r) => (margin(r) > 0 ? 1 : 0)))}`).join(', ')}.`);
}

/** Share of the lists left empty among the men really on the floor at each turn: the reserves have other numbers, and the men carried off have none to fill. */
function idle(f: MatchFile, team: 0 | 1): number {
  const r = new Rerun(f); let lists = 0, empty = 0;
  while (r.g.m.phase !== 'over') { const at = r.g.m.players.filter((p) => p.team === team && !p.out && p.role !== 'Goalkeeper').map((p) => p.number); for (const t of r.next()) if (t.team === team && t.orders) for (const n of at) for (const k of ['ball', 'ours', 'theirs'] as const) { lists++; if (!t.orders.men[n]?.[k]?.length) empty++; } }
  if (!r.faithful) quit(`Match ${f.seed} does not replay the same: its numbers cannot be trusted`); return lists ? empty / lists : 0;
}

/** Most tokens an answer may take. At 2000, three answers of Claude out of ten came close to being cut. */
const ROOM = 4000;
const SHEETS = ['clear', 'vague', 'cases'] as const;
async function paid(): Promise<void> {
  const models = every('model').map((t) => { const [name, price = ''] = t.split('='), [read, write] = price.split(',').map(Number); if (!name || !(read > 0) || !(write > 0)) quit(HELP); return { name, price: { read, write } as Price }; });
  const count = Number(flag('matches', '10')), limit = Number(flag('limit')), wide = Number(flag('at-once', '6')); if (!models.length || !(count > 0) || !(wide > 0)) quit(HELP);
  const texts = Object.fromEntries(SHEETS.map((s) => [s, sheetOf(readFileSync(`sheets/benchmark/${s}.md`, 'utf8'))])), done: Record<string, Result[]> = {}, long: Record<string, number> = {}, cut: Record<string, number> = {}, key = (m: string, s: string) => `${m}/${s}`;
  // Seed by seed, all arms together: a run that stops early leaves whole comparisons.
  const jobs = Array.from({ length: count }, (_, i) => FROM + i).flatMap((seed) => models.flatMap((m) => SHEETS.map((sheet) => ({ seed, m, sheet, file: `${DIR}/${`${m.name}-${sheet}-${seed}`.replace(/[^\w-]+/g, '-')}.json` }))));
  const keep = (m: string, s: string, f: MatchFile) => { (done[key(m, s)] ??= []).push({ ...result(f, end(f.seed)), empty: idle(f, end(f.seed)) }); for (const t of f.turns) if (t.tokens) { long[key(m, s)] = Math.max(long[key(m, s)] ?? 0, t.tokens[1]); if (t.tokens[1] >= ROOM) cut[key(m, s)] = (cut[key(m, s)] ?? 0) + 1; } };
  const left = jobs.filter((j) => { if (!existsSync(j.file)) return true; const f = JSON.parse(readFileSync(j.file, 'utf8')) as MatchFile, mine = f.sides[end(j.seed)]; if (f.build !== build || mine.sheet !== texts[j.sheet]) quit(`${j.file} was played with another build or sheet: move that folder away before a new series`); keep(j.m.name, j.sheet, f); return false; });
  console.log(`${jobs.length} matches planned, ${left.length} left to play.`);
  if (!flags.includes('--dry') && left.length) {
    if (!(limit > 0)) quit(`--limit is missing: nothing is spent without it.\n${HELP}`); if (build.endsWith('+')) quit('The engine, the agent or the sheets have changes not committed: a paid match must be possible to play again');
    const address = (process.env.AGENT_GATEWAY ?? '').trim(), secret = (process.env.AGENT_KEY ?? '').trim(); if (!address || !secret) quit('AGENT_GATEWAY and AGENT_KEY must be in the environment'); if (!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])/.test(address)) quit('AGENT_GATEWAY: an https address is needed');
    const purse = new Purse({ read: () => (existsSync(LEDGER) ? readFileSync(LEDGER, 'utf8') : ''), add: (l) => appendFileSync(LEDGER, `${l}\n`) }, limit); mkdirSync(DIR, { recursive: true }); let stopped = '';
    await Promise.all(Array.from({ length: wide }, async () => {
      for (let j = left.shift(); j && !stopped; j = left.shift()) {
        const me: Side = { kind: 'model', model: j.m.name, sheet: texts[j.sheet] };
        try { const f = await playMatch({ seed: j.seed, every: 180, sides: sides(me, RIVAL, j.seed), build, at: new Date().toISOString(), ask: coached({ address, key: secret, model: j.m.name, price: j.m.price, purse, room: ROOM }, 180, texts[j.sheet]) }); writeFileSync(j.file, JSON.stringify(f)); keep(j.m.name, j.sheet, f); console.log(`${j.m.name} ${j.sheet} ${j.seed}: ${f.end.score[end(j.seed)]} - ${f.end.score[end(j.seed) ? 0 : 1]}, $${purse.spent.toFixed(2)} spent in all`); }
        catch (e) { if (!(e instanceof Stop)) throw e; stopped = e.message; }
      }
    }));
    if (stopped) console.log(`STOPPED: ${stopped}. The verdicts below rest on fewer matches than planned.`);
  }
  const of = (m: string, s: string) => done[key(m, s)] ?? [], avg = (l: Result[], f: (r: Result) => number) => l.reduce((s, r) => s + f(r), 0) / (l.length || 1);
  console.log(`\n${HEAD}`);
  for (const m of models) { console.log(line(`${m.name}: clear sheet, or vague`, compare(of(m.name, 'clear'), of(m.name, 'vague')))); console.log(line(`${m.name}: cases foreseen, or not`, compare(of(m.name, 'cases'), of(m.name, 'clear')))); }
  models.forEach((a, i) => models.slice(i + 1).forEach((b) => console.log(line(`Same sheet: ${a.name}, or ${b.name}`, compare(of(a.name, 'clear'), of(b.name, 'clear'))))));
  console.log('\n| Model and sheet | Matches | Won | Margin | Men lost | Lists left empty | Answers lost | Answers cut | Longest, in tokens | Dollars a match |\n| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const m of models) for (const s of SHEETS) { const l = of(m.name, s); if (l.length) console.log(`| ${m.name}, ${s} | ${l.length} | ${l.filter((r) => margin(r) > 0).length} | ${n1(avg(l, margin))} | ${avg(l, (r) => r.lost).toFixed(1)} | ${pc(avg(l, (r) => r.empty))} | ${avg(l, (r) => r.failed).toFixed(1)} | ${cut[key(m.name, s)] ?? 0} | ${long[key(m.name, s)] ?? 0} | ${avg(l, (r) => r.cost).toFixed(3)} |`); }
}
(flags[0] === 'free' ? free() : flags[0] === 'report' ? Promise.resolve(report(flags[1])) : flags.includes('--paid') ? paid() : Promise.resolve(quit(HELP))).catch((e: Error) => quit(e.message));
