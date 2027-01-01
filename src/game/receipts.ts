import { CLUBS, ours, propose, type Club, type Result, type Season } from '../core/season';
import { GATE, PRICE, bill, crew, everybody, paid, refusal, type Line } from '../core/purse';
import { airOf } from '../core/air';
import { heel } from '../core/underworld';
import type { Member } from '../core/squads';
import { painting, pose, poster } from './poster';
import { pictured } from './versus';

/* What the evening paid (receipts.css): the man who brought the most and what the club has now, one picture for each thing the crowd paid, the wages, and who the clinic could have back. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const money = (n: number) => Math.abs(n).toLocaleString('en-US'), signed = (n: number) => `${n < 0 ? '−' : '+'}${money(n)}`, many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
const said = (c: Club) => { const w = CLUBS[c].short; return w[0] + w.slice(1).toLowerCase(); };

export interface Evening { r: Result; lines: Line[]; /** What the crowd paid, before the wages. */ gross: number; net: number; before: number; /** The purse at the end of that evening. */ after: number; /** The purse today: LOCKER comes before this page, and a story may sell a man. */ now: number; home: Club; hype: number }
/** The money of my last match. A purse never goes below zero: `before` and `net` do not always make `after`. */
export function takings(s: Season): Evening {
  const me = ours(s), r = s.results.find((q) => q.day === s.day - 1 && q.clubs[0] === me)!, air = airOf(s, r.clubs, r.day, r.said?.tone), lines = bill(r, 0, air, heel(s, r.day)), net = paid(lines), now = s.purse[me], had = r.had?.[0], after = had === undefined ? now : Math.max(0, had + net);
  return { r, lines, gross: paid(lines.filter((q) => q[2] > 0)), net, before: had ?? Math.max(0, after - net), after, now, home: air.home, hype: air.hype };
}
export interface Showman { man: Member; goals: number; blows: number }
/** Whose goals and blows the crowd paid the most for, among mine. Nobody on a quiet evening. */
export function showman(s: Season, r: Result): Showman | undefined {
  const all = everybody(s, ours(s)), l = new Map<string, Showman>(), of = (man?: Member) => { if (!man?.name) return; if (!l.has(man.name)) l.set(man.name, { man, goals: 0, blows: 0 }); return l.get(man.name); };
  for (const g of r.scorers) if (g.team === 0) { const q = of(all.find((p) => p.number === g.number)); if (q) q.goals += g.goals; }
  for (const h of r.hurt) if (h.team === 1 && h.by) { const q = of(all.find((p) => p.name === h.by.name)); if (q) q.blows++; }
  const worth = (q: Showman) => q.goals * GATE.goal + q.blows * GATE.hurt; return [...l.values()].sort((a, b) => worth(b) - worth(a))[0];
}
/** My men who miss a match and whom the clinic would still take, whether I can pay for it or not. */
export const patients = (s: Season): { man: Member; miss: number; poor: boolean }[] => { const me = ours(s); return crew(s, me).flatMap((man) => { const { miss } = s.men[me][man.number], no = miss ? refusal(s, me, 'heal', man.number) : 'needless'; return no && no !== 'money' ? [] : [{ man, miss, poor: no === 'money' }]; }); };
/** One visit takes one match off, no more. */
export const cure = (miss: number): string => `Out ${many(miss, 'match', 'matches')}, ${PRICE.heal} ${miss === 1 ? 'to heal' : 'for one less'}`;
/** How wide each of `n` pictures is, in sixths of a row, so that no row is left with a hole. */
export const spans = (n: number): number[] => Array.from({ length: n }, (_, i) => (n === 1 ? 6 : n === 2 || n === 4 ? 3 : n % 3 === 1 ? (i >= n - 4 ? 3 : 2) : n % 3 === 2 ? (i >= n - 2 ? 3 : 2) : 2));
/** The count of the evening, in ms: the pictures land, then each sum goes into the purse, one after the other, and never longer than `most` in all. */
export const COUNT = { wait: 600, each: 420, most: 2400 };
/** What the evening has brought so far, after each gain, then once the men are paid. */
export const stops = (t: Pick<Evening, 'lines' | 'net'>): number[] => { let n = 0; const l = [0, ...t.lines.filter((q) => q[2] > 0).map((q) => (n += q[2]))]; return n === t.net ? l : [...l, t.net]; };
/** Where the count is, `ms` after the first sum left: the evening so far, and how many sums have started. Each one goes fast, then settles. */
export function tally(l: readonly number[], ms: number): { run: number; begun: number; done: boolean } {
  const n = l.length - 1, each = Math.min(COUNT.each, COUNT.most / Math.max(1, n)), k = Math.floor(ms / each); if (ms < 0) return { run: 0, begun: 0, done: false }; if (k >= n) return { run: l[n], begun: n, done: true };
  const part = 1 - (1 - (ms / each - k)) ** 3; return { run: Math.round(l[k] + (l[k + 1] - l[k]) * part), begun: k + 1, done: false };
}
/** How many faces the clinic shows. */
export const BEDS = 3;

export function receiptsPage(s: Season): HTMLElement {
  const me = ours(s), t = takings(s), { r } = t, root = el('section', '', 'receipts'), tint = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; }, crest = (c: Club) => tint(el('i', '', 'rc-logo'), c), face = (name: string, c: Club) => pose(tint(el('i'), c), name, c, s);
  const best = showman(s, r), man = best?.man ?? poster(s, me, propose(s, me)), till = tint(el('article', '', 'rc-till'), me), sum = el('div', '', 'rc-sum'), big = el('div', '', 'rc-big'), bar = el('div', '', t.net < 0 ? 'rc-bar down' : 'rc-bar'), flow = el('div', '', 'rc-flow');
  if (man && pictured(man, me)) till.append(painting(s, me, man)); else till.append(crest(me));
  if (man) { const who = el('div', '', 'rc-who'); who.append(el('b', man.name), el('small', best ? [best.goals && many(best.goals, 'goal', 'goals'), best.blows && `${best.blows} to the crane`].filter(Boolean).join(', ') : man.role)); till.append(who); }
  const [low, high] = [t.before, t.after].sort((a, b) => a - b); bar.style.setProperty('--at', `${high ? (low / high) * 100 : 100}%`); bar.append(el('i'));
  const was = el('span', 'Before '), now = el('span', 'Tonight ', t.net < 0 ? 'down' : 'up'); was.append(el('b', money(t.before))); now.append(el('b', signed(t.net))); flow.append(was, now);
  big.append(el('strong', money(t.after)), el('span', 'credits')); sum.append(big, bar, flow); if (t.before + t.net < 0) sum.append(el('p', 'A purse never goes below zero.')); if (t.now !== t.after) { const p = el('p', `Since the match ${signed(t.now - t.after)}. You have `, 'rc-since'); p.append(el('b', money(t.now))); sum.append(p); } till.append(sum);

  const side = el('div', '', 'rc-side'), head = el('h3'), up = t.lines.filter((q) => q[2] > 0), wages = t.lines.find((q) => q[0] === 'wages'), list = el('ul', '', up.length > 4 ? 'rc-in rows' : 'rc-in'), wide = spans(up.length);
  head.append(el('span', 'What the evening paid'), el('span', signed(t.gross))); if (up.length % 2) list.classList.add('odd');
  // One each while they can be counted at a glance; past four, or in a low row, a single large one and how many.
  const art = (name: 'ball' | 'coin' | 'promise'): HTMLImageElement => { const i = document.createElement('img'); i.src = `./receipts/${name}.webp`; i.alt = ''; return i; };
  const some = (n: number, name: 'ball' | 'coin'): HTMLElement => { const d = el('div', '', n > 4 ? 'rc-some lots' : 'rc-some'); d.style.setProperty('--n', String(Math.min(n, 4))); d.append(...Array.from({ length: n > 4 ? 1 : n }, () => art(name))); if (n > 1) d.append(el('b', `×${n}`)); return d; };
  const ART: Record<Exclude<Line[0], 'wages'>, (n: number) => [string, string, ...HTMLElement[]]> = {
    door: () => { const g = tint(el('i', '', 'rc-gate'), t.home); g.style.setProperty('--at', `${t.hype}%`); return ['door', `${t.home === me ? 'Our' : said(t.home)} crowd, ${t.hype}`, crest(t.home), g]; },
    goal: (n) => ['many', many(n, 'goal', 'goals'), some(n, 'ball')],
    hurt: (n) => ['men', `${n} carried off`, ...r.hurt.slice(0, 4).map((h) => face(h.man.name, r.clubs[h.team]))],
    rivalry: () => ['pair', 'Rivalry Night', crest(r.clubs[0]), crest(r.clubs[1])],
    heel: () => ['grey', 'They came to see you lose', crest(me)],
    late: () => ['clock', 'Late winner', el('b', `0:${String(Math.round(r.turn!.left)).padStart(2, '0')}`)],
    win: () => ['score', 'Win', el('b', String(r.score[0])), el('span', '–'), el('b', String(r.score[1]))],
    promise: () => ['says', 'Promise kept', art('promise'), el('b', r.said!.promise)],
    coins: (n) => ['many', `${many(n, 'coin', 'coins')} picked up`, some(n, 'coin')],
  };
  up.forEach(([what, n, sum], i) => { const [cls, words, ...e] = ART[what as Exclude<Line[0], 'wages'>](n), li = el('li'), art = el('div', '', `rc-art rc-${cls}`), cap = el('div', '', 'rc-cap'); li.style.setProperty('--w', String(wide[i])); li.style.setProperty('--i', String(i)); art.setAttribute('aria-hidden', 'true'); art.append(...e); cap.append(el('span', words), el('b', signed(sum))); li.append(art, cap); list.append(li); });
  side.append(head, list);
  if (wages) { const out = el('div', '', 'rc-out'), row = el('div', '', 'rc-crew'); row.setAttribute('aria-hidden', 'true'); row.append(...crew(s, me).map((p) => face(p.name!, me))); out.append(el('span', 'Wages'), row, el('b', signed(wages[2]))); side.append(out); }
  const beds = patients(s); if (beds.length) { const fix = el('div', '', 'rc-fix'); fix.append(el('b', 'The clinic')); for (const q of beds.slice(0, BEDS)) { const d = el('div', '', q.poor ? 'poor' : ''), w = el('span'); w.append(el('b', q.man.name), el('small', cure(q.miss))); d.append(face(q.man.name!, me), w); fix.append(d); } if (beds.length > BEDS) fix.append(el('small', `+${beds.length - BEDS}`)); side.append(fix); }
  root.append(till, side); pour(t, root); return root;
}
/** The money goes into the purse under the eyes of the player: the figure, the bar and TONIGHT together, and what pays lights up in turn. GO ON never waits for it. */
function pour(t: Evening, root: HTMLElement): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const l = stops(t), from = performance.now() + COUNT.wait, big = root.querySelector<HTMLElement>('.rc-big strong')!, bar = root.querySelector<HTMLElement>('.rc-bar')!, now = root.querySelector<HTMLElement>('.rc-flow span:last-child')!, sum = now.querySelector('b')!, payers = [...root.querySelectorAll('.rc-in li'), ...root.querySelectorAll('.rc-out')]; let at = 0;
  const show = (): boolean => {
    const { run, begun, done } = tally(l, performance.now() - from), purse = done ? t.after : Math.max(0, t.before + run), way = t.after - t.before; big.textContent = money(purse); sum.textContent = signed(run); now.className = run < 0 ? 'down' : 'up'; bar.style.setProperty('--got', String(way ? Math.min(1, Math.max(0, (purse - t.before) / way)) : 1));
    while (at < begun) { const loss = l[at + 1] < l[at]; payers[at]?.classList.add('now'); at++; big.classList.remove('hit', 'loss'); void big.offsetWidth; big.classList.add(loss ? 'loss' : 'hit'); } return done;
  };
  /* What changed since is said once the evening is counted. */ root.classList.add('counting'); const step = () => { if (!root.isConnected) return; if (show()) root.classList.remove('counting'); else requestAnimationFrame(step); }; show(); requestAnimationFrame(step);
}
