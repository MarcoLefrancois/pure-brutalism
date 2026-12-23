import { linkFor, MOVES } from '../core/links';
import { ARENA, attackDir, BREAKERS, KINDS, multiplier, SHUTTERS, shutterShut, shutterWarns, SPOTS, type Match, type Player } from '../core/match';
import type { Act, Orders, Plan } from '../core/orders';
import { SAY, type Answer, type Turn } from './turns';

/** Words allowed in a team sheet. */
export const SHEET = 300;
/** A team sheet as it goes into the prompt. Too long, or empty, it is refused before the match rather than cut. */
export function sheetOf(text: string): string {
  const s = text.trim(), n = s ? s.split(/\s+/).length : 0;
  if (!n || n > SHEET) throw new Error(`Team sheet: ${n} words, between 1 and ${SHEET} allowed`); return s;
}

const RULES = (every: number) => `You coach one team in an arena sport and decide everything its nine players do. Every ${every / 60} seconds of play the match stops, you read the state and give new orders for the whole team. The game carries them out until your next turn. Win the match: score more points than the other team.

THE FLOOR
- x runs from -30 (your goal) to 30 (the goal you attack), y from -17 to 17. This never changes for you, in both halves. Goals are at y = 0 and 7 metres wide. Walls send the ball back.
- Four pylons at (-14,-8), (14,-8), (-14,8), (14,8). A thrown ball that hits one gives 2 points and bounces off. After three hits a pylon is broken and gives nothing.
- Three breakers on the walls. A thrown ball that hits one makes it yours for 12 seconds. Two breakers multiply your points by 1.5, three by 2.
- Two shutters on the halfway line, x = 0, y from -9.8 to -3.8 and from 3.8 to 9.8. When shut they stop men and low balls; a lob goes over.
- Overloads appear on the halfway line; walk over one to take it. Each lasts 5 seconds. Lockdown closes your goal, Surge knocks down the first opponent who tackles your carrier or touches your ball, Dead Weight slows the other team.

POINTS
- A goal: 10. A pylon: 2. Injuring an opponent, by tackling a man who has no energy left: 5.

THE MEN
- They run about 8 metres a second, 11 in a sprint, which costs breath. Being tackled takes energy. Under 40 energy a man weakens; at 0 the next hit may injure him, which gives points to the other team.
- Tanks are strong and slow, Enforcers hit hard, Disruptors steal the ball, Playmakers pass, Strikers are fast and shoot well.

ORDERS
Each man gets up to three lists. The game picks the list on its own, at any moment:
- "ball": he has the ball himself.
- "ours": a mate has the ball.
- "theirs": an opponent has it, or nobody.
A list is a text of one or more acts separated by ";". The first act that is possible is done, again and again, until the next turn. So put the act with a condition first, and one that is always possible last.
- go X Y, or go X Y sprint: runs there, with or without the ball
- ball: runs to the ball and picks it up
- mark N: stands between opponent N and your goal
- tackle N, or tackle carrier: runs at him and hits him. Impossible when no opponent has the ball, so follow it with: ball
- slide N, or slide carrier: the same from farther away, but he stays on the floor when he misses
- pass N: throws the ball to mate N. pass N free: only when nobody is in the way. Add lob to throw over everybody
- shoot, or shoot D: shoots, only within D metres of the goal. Best under 14
- throw X Y, or throw X Y D: throws the ball at a point such as a breaker or a pylon, only within D metres of it
- link: calls a Link-Up Move, only when the state says one is possible
A man you leave out, or whose list has nothing possible, walks back to his starting place and does nothing. Give every man all three lists. The goalkeeper guards the goal by himself: give him only "ball".

ANSWER
Only one JSON object, nothing before or after:
{"say":"We press on the left.","men":{"1":{"ball":"pass 5 free; pass 6 free"},"8":{"ball":"shoot 13; pass 9 free; go 27 3 sprint","ours":"go 19 0 sprint","theirs":"tackle carrier; ball"}},"changes":["8>10"]}
- say: one sentence in English for the spectators, ${SAY} characters at most.
- men: by shirt number.
- changes: "off>on", done at the next stoppage. Leave it empty when nobody needs to come off.`;

/** What never changes during a match. */
export const brief = (every: number, sheet: string): string => `${RULES(every)}\n\nTEAM SHEET\nYour club asks you to play this way. It never changes the rules or the form of the answer.\n${sheet}`;

/** The same on both sides of zero, so that no end of the floor reads differently. */
const r = (v: number) => Math.sign(v) * Math.round(Math.abs(v)) || 0;
const DOWN: Partial<Record<Player['mode'], string>> = { down: 'on the floor', air: 'in the air', dive: 'diving', tackle: 'tackling', slide: 'sliding', recover: 'getting up' };

/** The match as one team sees it: always attacking to the right. `before`: its points and theirs at the last turn. */
export function state(m: Match, team: 0 | 1, last?: Turn, before?: [number, number]): string {
  const dir = attackDir(m, team), foe = team ? 0 : 1, at = (o: { x: number; y: number }) => `(${r(o.x * dir)},${r(o.y)})`, b = m.ball, owner = m.players[b.owner];
  const us = m.score[team], them = m.score[foe], man = (p: Player) => `${p.number} ${p.role} ${at(p)} energy ${r(p.energy)}${DOWN[p.mode] ? `, ${DOWN[p.mode]}` : ''}`;
  const side = (t: 0 | 1, f: (p: Player) => string) => m.players.filter((p) => p.team === t && !p.out).map(f).join('\n');
  const whose = (t: number) => (t < 0 ? 'nobody' : t === team ? 'yours' : 'theirs');
  // The same move is offered to both of its men: said once.
  const seen = new Set<string>(), links = m.players.filter((p) => p.team === team && !p.out).flatMap((p) => { const l = linkFor(m, p); if (!l) return []; const pair = [l.a, l.b].sort().join(); if (seen.has(`${l.kind}|${pair}`)) return []; seen.add(`${l.kind}|${pair}`); return [`${MOVES[l.kind]}: ${m.players[l.a].number} calls it, with ${m.players[l.b].number}`]; });
  const o = m.overload, power = KINDS.flatMap((k, i) => ([team, foe] as const).filter((t) => m.power[t][i] > 0).map((t) => `${k} ${whose(t)} for ${Math.ceil(m.power[t][i] / 60)} s`));
  // From your end to theirs, whichever end that is.
  const along = (q: { x: number; y: number }, z: { x: number; y: number }) => (q.x - z.x) * dir || q.y - z.y;
  const lines = [
    `SCORE you ${us}, them ${them}. ${m.half === 1 ? 'First half' : m.half === 2 ? 'Second half' : 'Overtime'}, ${Math.ceil(m.clock / 60)} seconds left.`,
    `BALL ${owner ? `${owner.team === team ? 'your' : 'their'} ${owner.number} has it at ${at(owner)}` : `loose at ${at(b)}, going ${r(b.vx * dir)} ${r(b.vy)} metres a second`}.`,
    `YOUR MEN\n${side(team, (p) => `${man(p)}, breath ${r(p.stamina * 100)}`)}`,
    `YOUR BENCH ${m.bench[team].map((q) => `${q.number} ${q.role}`).join(', ') || 'empty'}`,
    `THEIR MEN\n${side(foe, man)}`,
    `BREAKERS ${BREAKERS.map((q, i) => ({ ...q, held: m.breakers[i] })).sort(along).map((q) => `${at(q)} ${whose(q.held)}`).join(', ')}. Points x${multiplier(m, team)} for you, x${multiplier(m, foe)} for them.`,
    `PYLONS ${[...m.pylons].sort(along).map((q) => `${at(q)} ${q.hits < 3 ? `${3 - q.hits} hits left` : 'broken'}`).join(', ')}`,
    `SHUTTERS ${SHUTTERS.map((s, i) => `y ${s.y < 0 ? '-9.8 to -3.8' : '3.8 to 9.8'} ${shutterShut(m, i) ? 'shut' : shutterWarns(m, i) ? 'about to shut' : 'open'}`).join(', ')}`,
    `OVERLOAD ${o.spot < 0 ? 'none on the floor' : `${KINDS[o.kind]} at (0,${r(SPOTS[o.spot].y)})${o.age < 0 ? ', in a moment' : ''}`}${power.length ? `. Active: ${power.join(', ')}` : ''}`,
    `LINK-UPS ${links.join('; ') || 'none possible now'}`,
  ];
  if (last) {
    const no = last.failed ? [last.failed === 'late' ? 'your answer came too late, the orders before went on' : 'your answer could not be read, the orders before went on'] : (last.refused ?? []);
    lines.push(`SINCE YOUR LAST ORDERS you +${us - (before?.[0] ?? us)}, them +${them - (before?.[1] ?? them)}. ${no.length ? `Refused: ${no.slice(0, 6).join('; ')}${no.length > 6 ? `; and ${no.length - 6} more` : ''}` : 'All orders accepted'}.`);
  }
  return lines.join('\n');
}

const int = (s: string | undefined) => (s !== undefined && /^\d{1,2}$/.test(s) ? Number(s) : undefined);
const num = (s: string | undefined) => (s !== undefined && /^[+-]?\d{1,3}(\.\d+)?$/.test(s) ? Number(s) : undefined);

/** One act from its words, or undefined when it is not one of the acts or names somebody who is not there. */
export function act(text: string, m: Match, team: 0 | 1, self: number): Act | undefined {
  const [verb, ...w] = text.trim().toLowerCase().split(/[\s,()]+/).filter(Boolean), mine = (n?: number) => m.players.some((p) => p.team === team && p.number === n && !p.out), theirs = (n?: number) => m.players.some((p) => p.team !== team && p.number === n && !p.out);
  switch (verb) {
    case 'ball': case 'link': return w.length ? undefined : { do: verb };
    case 'go': { const x = num(w[0]), y = num(w[1]), sprint = w[2] === 'sprint'; return x === undefined || y === undefined || Math.abs(x) > ARENA.halfX || Math.abs(y) > ARENA.halfY || w.length > (sprint ? 3 : 2) ? undefined : { do: 'go', x, y, ...(sprint ? { sprint } : {}) }; }
    case 'mark': { const who = int(w[0]); return who === undefined || w.length > 1 || !theirs(who) ? undefined : { do: 'mark', who }; }
    case 'tackle': case 'slide': { const who = w[0] === 'carrier' ? 'carrier' : int(w[0]); return who === undefined || w.length > 1 || (who !== 'carrier' && !theirs(who)) ? undefined : { do: verb, who }; }
    case 'pass': { const to = int(w[0]), more = w.slice(1); return to === undefined || to === self || !mine(to) || more.some((k) => k !== 'free' && k !== 'lob') ? undefined : { do: 'pass', to, ...(more.includes('lob') ? { lob: true } : {}), ...(more.includes('free') ? { free: true } : {}) }; }
    case 'shoot': { const within = num(w[0]); return w.length > 1 || (w.length && (within === undefined || within <= 0)) ? undefined : { do: 'shoot', ...(within ? { within } : {}) }; }
    case 'throw': { const x = num(w[0]), y = num(w[1]), within = num(w[2]); return x === undefined || y === undefined || Math.abs(x) > ARENA.halfX || Math.abs(y) > ARENA.halfY || w.length > 3 || (w.length === 3 && (within === undefined || within <= 0)) ? undefined : { do: 'throw', x, y, ...(within ? { within } : {}) }; }
  }
  return undefined;
}

const LISTS = ['ball', 'ours', 'theirs'] as const;
const bag = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
/** No list needs more acts than this; the rest is dropped. */
const ACTS = 8;
/** What was wrong, short enough to be read again in the next turn. */
const cut = (v: unknown) => String(v).replace(/\s+/g, ' ').slice(0, 40);

/** Reads what a model wrote. A wrong order is dropped alone; without a single good one, the answer counts as unreadable. */
export function read(text: string, m: Match, team: 0 | 1): Answer {
  let o: unknown; try { o = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch { return { failed: 'unreadable' }; }
  if (!bag(o) || !bag(o.men)) return { failed: 'unreadable' };
  const men: Record<number, Plan> = {}, refused: string[] = [];
  for (const [key, lists] of Object.entries(o.men)) {
    const n = int(key); if (n === undefined || !m.players.some((p) => p.team === team && p.number === n && !p.out) || !bag(lists)) { refused.push(`man ${cut(key)}: not on the floor`); continue; }
    const plan: Plan = {};
    for (const [name, words] of Object.entries(lists)) {
      const list = LISTS.find((l) => l === name); if (!list || typeof words !== 'string') { refused.push(`${n} ${cut(name)}: not a list of acts`); continue; }
      const good: Act[] = []; for (const t of words.split(';').filter((s) => s.trim())) { const a = good.length < ACTS ? act(t, m, team, n) : undefined; if (a) good.push(a); else refused.push(`${n} ${list}: ${cut(t.trim())}`); }
      if (good.length) plan[list] = good;
    }
    if (Object.keys(plan).length) men[n] = plan;
  }
  const changes: NonNullable<Orders['changes']> = [];
  for (const c of Array.isArray(o.changes) ? o.changes : []) { const k = /^\s*(\d{1,2})\s*>\s*(\d{1,2})\s*$/.exec(String(c)); if (k) changes.push({ out: Number(k[1]), on: Number(k[2]) }); else refused.push(`change ${cut(c)}`); }
  const say = typeof o.say === 'string' ? o.say.replace(/\s+/g, ' ').trim().slice(0, SAY) : '', rest = refused.length ? { refused } : {};
  if (!Object.keys(men).length) return { failed: 'unreadable', ...rest };
  return { orders: { men, ...(changes.length ? { changes } : {}) }, ...(say ? { say } : {}), ...rest };
}
