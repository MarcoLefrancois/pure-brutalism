import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { coached, LIMIT, models, Purse, Stop, type Gateway } from './src/agent/model';
import { sheetOf } from './src/agent/prompt';
import { EVEN, playMatch, Rerun, type Kind, type MatchFile, type Side } from './src/agent/turns';
import { createMatch } from './src/core/match';

const HELP = `npm run agent -- --player captain|naive|ai|model --foe naive|ai|captain --matches 5 --from 1 --seconds 3 [--save]
A model also needs: --model <name> --price <read>,<written> in dollars per million tokens, [--sheet default] [--room 2000]
and AGENT_GATEWAY (address up to /v1) and AGENT_KEY in the environment. With --probe, a single turn instead of matches.
Two models face each other with --foe model --foe-model <name> --foe-price <read>,<written> [--foe-sheet default].
npm run agent -- --models [part of a name]   the models of the gateway and their prices, for free`;
const quit = (why: string): never => { console.error(why); process.exit(1); };
const flags = process.argv.slice(2), flag = (name: string, or: string) => { const i = flags.indexOf(`--${name}`); return i < 0 ? or : flags[i + 1] ?? or; };
const player = flag('player', 'captain') as Kind, foe = flag('foe', 'naive') as Kind, n = Number(flag('matches', '5')), from = Number(flag('from', '1')), every = Math.round(Number(flag('seconds', '3')) * 60), build = process.env.BUILD ?? '?', LEDGER = 'spending.log';
if (!['captain', 'naive', 'ai', 'model'].includes(player) || !['captain', 'naive', 'ai', 'model'].includes(foe) || (foe === 'model' && player !== 'model') || !(n > 0) || !(every > 0)) quit(HELP);

const purse = new Purse({ read: () => (existsSync(LEDGER) ? readFileSync(LEDGER, 'utf8') : ''), add: (l) => appendFileSync(LEDGER, `${l}\n`) });
function access(): { address: string; key: string } {
  const address = (process.env.AGENT_GATEWAY ?? '').trim(), key = (process.env.AGENT_KEY ?? '').trim();
  if (!address || !key) quit('AGENT_GATEWAY and AGENT_KEY must be in the environment');
  if (!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])/.test(address)) quit('AGENT_GATEWAY: an https address is needed');
  return { address, key };
}
/** Everything a model needs, or a word on what is missing. Never the key nor the address. */
function gateway(who: '' | 'foe-' = ''): { g: Gateway; sheet: string; sheetName: string } {
  const model = flag(`${who}model`, ''), [read, write] = flag(`${who}price`, '').split(',').map(Number), room = Number(flag('room', '2000')), sheetName = flag(`${who}sheet`, 'default');
  if (!model || !(read > 0) || !(write > 0) || !(room > 0)) quit(HELP);
  const { address, key } = access();
  if (!/^[\w-]+$/.test(sheetName) || !existsSync(`sheets/${sheetName}.md`)) quit('--sheet: the name of a file in sheets/, without .md');
  return { g: { address, key, model, price: { read, write }, purse, room }, sheet: sheetOf(readFileSync(`sheets/${sheetName}.md`, 'utf8')), sheetName };
}

async function main(): Promise<void> {
  if (flags.includes('--models')) {
    const part = flag('models', '').toLowerCase();
    for (const { name, price } of await models(access())) if (name.toLowerCase().includes(part)) console.log(`${name}  ${price ? `${+price.read.toFixed(4)},${+price.write.toFixed(4)}` : 'price unknown'}`);
    return;
  }
  if (flags.includes('--probe')) {
    const { g, sheet } = gateway(), m = createMatch(1, EVEN); m.phase = 'play'; const a = await coached(g, every, sheet)(m, 0, undefined);
    console.log(`${g.model}: ${a.failed ?? 'readable'}, ${((a.ms ?? 0) / 1000).toFixed(1)} s, tokens ${a.tokens?.join(' + ') ?? '?'}, cost $${a.cost?.toFixed(6)}, gateway says ${a.billed === undefined ? 'nothing' : `$${a.billed}`}`);
    console.log(`  men with orders: ${Object.keys(a.orders?.men ?? {}).length}, refused: ${a.refused?.join(' | ') ?? 'none'}, "${a.say ?? ''}"`);
    console.log(`  $${purse.spent.toFixed(4)} spent in all`); return;
  }
  const paid = player === 'model' ? gateway() : undefined, me: Side = paid ? { kind: 'model', model: paid.g.model, sheet: paid.sheet } : { kind: player }, name = paid?.g.model ?? player, rival = foe === 'model' ? gateway('foe-') : undefined, them: Side = rival ? { kind: 'model', model: rival.g.model, sheet: rival.sheet } : { kind: foe }, other = rival?.g.model ?? foe, start = paid ? purse.spent : 0;
  let played = 0, asked = 0, won = 0, drawn = 0, lost = 0, pts = [0, 0], turns = 0, wrong = 0, stopped = ''; const faults: string[] = [], sum = { late: 0, unreadable: 0, error: 0, refused: 0, ms: 0, read: 0, written: 0 };
  for (let i = 0; i < n; i++) {
    // The ends change from one match to the next.
    const seed = from + i, own = (i % 2) as 0 | 1, sides = (own ? [them, me] : [me, them]) as [Side, Side]; let f: MatchFile;
    try { f = await playMatch({ seed, every, sides, build, at: new Date().toISOString(), ask: paid && ((mine, theirs) => (m, team, last) => (team === own || !theirs ? mine : theirs)(m, team, last))(coached(paid.g, every, paid.sheet), rival && coached(rival.g, every, rival.sheet)) }); } catch (e) { if (!(e instanceof Stop)) throw e; stopped = e.message; break; }
    const a = f.end.score[own], b = f.end.score[own ? 0 : 1]; played++;
    if (a > b) won++; else if (a === b) drawn++; else lost++; pts = [pts[0] + a, pts[1] + b]; turns += f.turns.length; faults.push(...f.faults);
    // With two models, these numbers are those of the first one. The other has its own in the file.
    for (const t of f.turns.filter((u) => u.team === own)) { asked++; if (t.failed) sum[t.failed]++; sum.refused += t.refused?.length ?? 0; sum.ms += t.ms ?? 0; sum.read += t.tokens?.[0] ?? 0; sum.written += t.tokens?.[1] ?? 0; }
    const r = new Rerun(JSON.parse(JSON.stringify(f))); while (r.g.m.phase !== 'over') r.next(); if (!r.faithful) wrong++;
    if (n <= 10 || paid) console.log(`match ${seed}  ${name} ${a} - ${b} ${other}  ${f.turns.length} turns, stands at ${f.stand[own]} m${paid ? `, $${f.turns.reduce((s, t) => s + (t.cost ?? 0), 0).toFixed(4)}` : ''}`);
    // A paid match is always kept.
    if (paid || flags.includes('--save')) { mkdirSync('matches', { recursive: true }); const file = `matches/${(paid ? `${name}-${other}-${paid.sheetName}-${rival ? `${rival.sheetName}-` : ''}${every / 60}s-${seed}` : `${player}-${foe}-${seed}`).replace(/[^\w-]+/g, '-')}.json`; writeFileSync(file, JSON.stringify(f)); console.log(`  ${file}`); }
  }
  if (played) console.log(`${name} v ${other}: ${won} won, ${drawn} drawn, ${lost} lost of ${played}; ${(pts[0] / played).toFixed(1)} - ${(pts[1] / played).toFixed(1)} on average; ${(turns / played).toFixed(0)} turns a match; ${wrong} not replayed the same; faults: ${faults.length ? [...new Set(faults)].slice(0, 6).join(', ') + ` (${faults.length})` : 'none'}`);
  if (paid) {
    if (played) console.log(`answers of ${name}: ${sum.late} late, ${sum.unreadable} unreadable, ${sum.error} failed, ${sum.refused} orders refused; per turn ${(sum.ms / asked / 1000).toFixed(1)} s, ${Math.round(sum.read / asked)} tokens read, ${Math.round(sum.written / asked)} written`);
    console.log(`spent $${(purse.spent - start).toFixed(4)} now, $${purse.spent.toFixed(4)} of $${LIMIT} in all`);
  }
  if (stopped) quit(`Stopped: ${stopped}`);
}
main().catch((e: Error) => quit(e.message));
