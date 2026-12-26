import { chemistry } from '../core/bond';
import { form, harvest, ready } from '../core/growth';
import { crew, payroll, refusal, PRICE } from '../core/purse';
import { endOf, scarsOf } from '../core/scars';
import { QUOTA, isFinal, locals, needed, states, type Club, type Season } from '../core/season';
import { PLAYABLE } from '../core/invited';
import { ageOf } from '../core/years';
import { leaving } from '../core/relief';
import { numb } from '../core/underworld';
import type { Attributes, Member } from '../core/squads';
import { NO, changes, checks, figures, plates, schooling, stuck, type Change, type Figure, type Plate } from './choices';
import { overall } from './overall';
import { ROWS, fuel, portrait, toll, type SmallBadge } from './roster';
import { STATS } from './versus';

/** The locker room: the twelve on one side; on the other, what waits before the match, or everything about the man chosen. Drawn here. What can be done comes from choices.ts, and season.ts does it. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
const money = (n: number) => n.toLocaleString('en-US'), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`, signed = (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : '±'}${Math.abs(n)}`;
const NAMES = Object.fromEntries(STATS) as Record<keyof Attributes, string>;

export interface Room {
  s: Season; me: Club; /** A single match: no wages, no points, no tomorrow. */ single: boolean; foe: Club; nine: number[]; man?: Member; swapping: boolean; /** The button pressed once, that wants a second press. */ sure: string;
  badge(n: number): SmallBadge | undefined;
  /** A button that ticks, and that a double press does not go through twice. */
  button(text: string, go: () => void, cls?: string): HTMLElement;
  /** The first press asks, the second one goes. */
  ask(key: string, go: () => void, cls?: string): HTMLElement;
  pick(n: number): void; trade(n: number, next: number[]): void; swap(): void; place(k: keyof Attributes): void; drill(n?: number): void; heal(n: number, back: string): void; fit(deal: Plate['deal'], n: number): void; /** His whole card, over the screen: his career, his stories, the other men. */ card(n: number): void; /** The nine as the staff would send it out, or the room as it was before I touched it. */ again(): void;
}

const keyed = <T extends HTMLElement>(b: T, key: string): T => { b.dataset.key = key; return b; };
const shut = (b: HTMLElement): HTMLElement => { (b as HTMLButtonElement).disabled = true; return b; };
function gauge(energy: number): HTMLElement { const i = el('i', '', 'gauge-bar'); i.style.setProperty('--now', `${energy}%`); i.dataset.state = fuel(energy); i.setAttribute('role', 'img'); i.setAttribute('aria-label', `Energy ${energy}`); return i; }
/** His face, with what he is worth on the corner. */
function rated(p: Member, club: Club): HTMLElement { const f = el('span', '', 'photo'), n = el('b', String(overall(p)), 'ov'); n.setAttribute('aria-label', `Overall ${overall(p)}`); f.append(portrait(p, club), n); return f; }

/** The nine by the place they hold, a line each, and the bench. */
function lineup(q: Room, l: Change[]): HTMLElement {
  const { s, me, nine, man } = q, all = crew(s, me), got = harvest(s), box = el('section', '', 'panel-steel lineup'), bench = all.filter((p) => !nine.includes(p.number));
  const card = (p: Member) => {
    const n = p.number, to = q.swapping ? l.find((v) => v.man.number === n) : undefined, mine = man?.number === n, b = keyed(q.button('', () => (to && !to.no ? q.trade(n, to.next) : q.pick(n)), 'mate'), String(n)), t = el('span', '', 'in'), tag = q.badge(n);
    t.append(el('b', p.name), el('small', p.role)); if (tag) t.append(el('em', tag.text, `mini-tag ${tag.kind}`)); t.append(gauge(s.men[me][n].energy)); b.append(rated(p, me), t);
    const points = !q.single && !q.swapping ? ready(s, p, got) : 0; if (points) { const d = el('i', '', 'dot'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', `${many(points, 'point', 'points')} to place`); b.append(d); }
    b.setAttribute('aria-pressed', String(mine)); b.classList.toggle('out', stuck(s, me, n)); if (q.swapping && !mine) { b.classList.add(to && !to.no ? 'can' : 'off'); if (!to || to.no) shut(b); } return b;
  };
  const line = (name: string, men: Member[]) => { const r = el('div', '', 'rank'); r.append(el('h4', name), ...men.map(card)); return r; };
  box.append(...ROWS.map((r, i) => line(r, nine.slice(i * 3, i * 3 + 3).map((n) => all.find((p) => p.number === n)!))), line('BENCH', bench)); return box;
}

/** Nobody chosen: what is worth doing before the match, each with its button, then the nine in three figures. */
function before(q: Room): HTMLElement[] {
  const { s, me, nine, single } = q, foe = PLAYABLE[q.foe].short, l = checks(s, me, nine, single), list = el('div', '', 'waits');
  const item = (head: string, note: string, b: HTMLElement) => { const d = el('div', '', 'wait'), t = el('div'); t.append(el('b', head), el('small', note)); d.append(t, b); return d; };
  for (const c of l) {
    if (c.kind === 'points') list.append(item(`${many(c.points, 'point', 'points')} to place`, 'Each goes to what the man needs most', keyed(q.button('Place all', () => q.drill()), 'drill')));
    else if (c.kind === 'heal') { const key = `heal-${c.man.number}`, b = q.ask(key, () => q.heal(c.man.number, ''), 'btn-secondary'); b.textContent = q.sure === key ? `Sure? Pay ${PRICE.heal}` : `Heal, ${PRICE.heal}`; if (c.no) shut(b); list.append(item(`${c.man.name} is hurt`, c.no ?? 'Healed, he is back for the next match', b)); }
    else list.append(item(`${c.man.name} is tired`, `${c.on.man.name} is fresher, same role`, keyed(q.button(`Send in ${c.on.man.name}`, () => q.trade(c.on.man.number, c.on.next)), 'fresh')));
  }
  const least = needed(s, me), facts = el('dl', '', 'facts'), fact = (name: string, v: string) => { const d = el('div'); d.append(el('dt', name), el('dd', v)); facts.append(d); };
  fact('Team chemistry', String(chemistry(s, me, nine))); fact('Local men', `${locals(s, me, nine)}, minimum ${least}`); if (!single) fact('Wages', `${money(payroll(s, me))} a match`);
  facts.title = `Local men among your nine: at least ${least}. Among your twelve: at least ${QUOTA.twelve}, and you have ${locals(s, me)}.`;
  const again = single || s.nine ? [keyed(q.button(single ? 'Start again' : 'Proposed nine', () => q.again(), 'btn-secondary quiet'), 'reset')] : [];
  return [el('h3', l.length ? `Before ${isFinal(s) && !single ? 'the final' : foe}` : `Ready for ${isFinal(s) && !single ? 'the final' : foe}`, l.length ? 'head' : 'head well'), ...(single ? [el('p', `For this match only. What you spend, ${foe} spend too.`)] : []), ...(l.length ? [list] : []), facts, el('p', 'Press a man to change something.', 'hint'), ...again];
}

/** Who takes his place, or whose place he takes. */
function trading(q: Room, l: Change[]): HTMLElement[] {
  const { man, nine, me, s } = q, list = el('div', '', 'waits');
  for (const c of l) {
    const n = c.man.number, b = keyed(q.button('', () => q.trade(n, c.next), 'btn-secondary choice'), `to-${n}`), t = el('span', '', 'in'), end = el('span', '', 'end');
    t.append(el('b', c.man.name), el('small', `${c.man.role}${c.best && !c.no ? ' · Best fit' : ''}`)); end.append(...(c.no ? [el('small', c.no)] : [el('b', `Chem ${signed(c.chem)}`, c.chem > 0 ? 'gain' : c.chem < 0 ? 'loss' : ''), el('small', `Energy ${c.energy}`)])); b.append(rated(c.man, me), t, end); if (c.no) shut(b); list.append(b);
  }
  return [el('h3', nine.includes(man!.number) ? `Who replaces ${man!.name}?` : `Whose place does ${man!.name} take?`, 'head'), el('p', `Team chemistry is ${chemistry(s, me, nine)} now. A change costs nothing.`), list];
}

/** What is wrong with him, or special about him: a line each, and none for a man like any other. */
function notes(q: Room, p: Member): HTMLElement[] {
  const { s, me } = q, n = p.number, m = s.men[me][n], st = states(s, me)[n], l: HTMLElement[] = [], add = (t: string, cls: string) => l.push(el('p', t, cls));
  if (st === 'over') add('His career is over', 'loss'); else if (st === 'banned') add('Suspended for the next match', 'loss'); else if (st === 'grave') add(`Out for ${many(m.miss, 'match', 'matches')}`, 'loss'); else if (numb(s, me, p.name)) add('On Stims. He feels nothing', 'due'); else if (st === 'forced') add('Hurt, and nobody can replace him', 'loss'); else if (st === 'light') add('Hurt. He can still play', 'loss');
  if (!q.single && leaving(s, p) && !endOf(s, p.name)) add('His last season', 'due'); if (p.papers) add('False papers: he counts as a local man', 'due');
  for (const v of scarsOf(s, p.name)) { const d = el('p', `Bad ${v.place}: ${toll(v)}`, 'loss'); d.title = `${v.by}, ${PLAYABLE[v.foe].short}, ${2075 + v.year}`; l.push(d); } return l;
}

/** One of his numbers. When a point can go there, the whole line is the button. */
function figure(q: Room, f: Figure): HTMLElement {
  const b = f.cost ? keyed(q.button('', () => q.place(f.key), 'stat'), `up-${f.key}`) : el('div', '', 'stat'), more = [f.worn && `${signed(f.worn)} from what he wears`, f.placed && `${many(f.placed, 'point', 'points')} placed`].filter(Boolean).join(', ');
  b.classList.toggle('strong', f.strong); b.append(el('span', f.name)); if (f.cost) b.append(el('u', f.cost === 1 ? '+1' : '+1 for 2')); b.append(el('b', String(f.value), f.worn > 0 ? 'gain' : f.worn < 0 ? 'loss' : ''));
  if (f.strong) { const i = el('i', '', 'gauge-bar'), top = Math.min(100, f.value); i.style.setProperty('--now', `${top}%`); i.style.setProperty('--man', `${Math.max(0, top - Math.max(0, f.worn))}%`); b.append(i); }
  if (more) b.title = more; if (f.cost) b.setAttribute('aria-label', `${f.name}, ${f.value}${more ? ` (${more})` : ''}: one more for ${many(f.cost, 'point', 'points')}`); return b;
}

/** One implant on its plate: what it does, what it is worth, what it costs. The plate is the button. */
function plaque(q: Room, p: Member, v: Plate): HTMLElement {
  const key = `${v.deal}-${p.number}`, sure = q.sure === key, open = v.state === 'open', b = open ? q.ask(key, () => q.fit(v.deal, p.number), 'plaque') : el('div', '', `plaque ${v.state}`), by = v.to - v.from;
  b.replaceChildren(el('b', sure ? `Sure? Pay ${v.price}` : v.name), el('strong', v.state === 'worn' ? v.word : money(v.price)));
  // A second one he cannot have yet takes a single line: its name, and the one thing it waits for.
  if (v.deal === 'second' && v.state === 'shut') { b.classList.add('later'); b.insertBefore(el('small', v.why), b.lastChild); return b; }
  const does = el('span', '', 'does'), worth = el('span', '', 'worth'); does.append(...v.effects.map(([k, n]) => el('span', `${signed(n)} ${NAMES[k]}`, n > 0 ? 'gain' : 'loss')));
  worth.append(el('b', signed(by), by < 0 ? 'loss' : 'gain'), ' Overall', ...(v.state === 'worn' ? [] : [el('i', `${v.from} › ${v.to}`)]));
  b.append(el('small', sure ? `Leaves ${money(q.s.purse[q.me] - v.price)}. ${q.single ? 'For this match only' : 'It stays in for good'}` : v.why ?? v.says, v.why ? 'due' : ''), worth, does);
  if (v.heirs) b.append(el('small', `From ${v.heirs.names.join(', then ')}: ${v.heirs.gives.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}`, 'due')); return b;
}

/** Everything about one man, on one panel. A point goes in by pressing the number, an implant by pressing its plate. */
function dossier(q: Room, l: Change[]): HTMLElement[] {
  const { s, me, single, nine } = q, p = q.man!, n = p.number, m = s.men[me][n], who = el('div', '', 'who'), id = el('div'), big = el('p', '', 'big'), energy = el('div', '', 'nrg'), stats = el('div', '', 'stats'), acts = el('div', '', 'jobs');
  const photo = keyed(q.button('', () => q.card(n), 'portrait'), 'card'); photo.setAttribute('aria-label', `${p.name}, his whole card`); photo.append(portrait(p, me), el('span', 'Card'));
  id.append(el('h3', p.name), el('p', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', ')), ...notes(q, p), energy); big.append(el('b', String(overall(p))), el('span', 'Overall')); energy.append(el('span', 'Energy'), gauge(m.energy), el('b', String(m.energy))); who.append(photo, id, big);
  const free = single ? 0 : ready(s, p), top: HTMLElement[] = []; if (free) { const d = el('div', '', 'free'); d.append(el('b', `${many(free, 'point', 'points')} to place`), keyed(q.button(free === 1 ? 'Place it' : 'Place all', () => q.drill(n)), 'drill')); top.push(d); }
  stats.append(...figures(s, me, p, single).map((f) => figure(q, f)));
  const f = form(s, me, n), learned = single ? '' : [f.last !== undefined && `Last match ${f.last.toFixed(1)}`, f.season !== undefined && `Season ${f.season.toFixed(1)}`, !free && !endOf(s, p.name) && schooling(s, p)].filter(Boolean).join(' · ');
  const job = (b: HTMLElement, head: string, note: string, end: string, cls = '') => { b.replaceChildren(el('b', head), el('small', note), el('strong', end, cls)); return b; };
  if (!stuck(s, me, n)) { const some = l.some((c) => !c.no), b = job(keyed(q.button('', () => q.swap(), 'job'), 'swap'), nine.includes(n) ? 'Swap' : 'Send in', !some ? 'Nobody can trade places with him' : nine.includes(n) ? 'Someone from the bench plays' : 'Choose who sits down', '›'); acts.append(some ? b : shut(b)); }
  if (m.miss) { const no = refusal(s, me, 'heal', n), key = `heal-${n}`, sure = q.sure === key, b = job(q.ask(key, () => q.heal(n, 'swap'), 'job'), sure ? `Sure? Pay ${PRICE.heal}` : 'Heal', no ? (no === 'done' ? 'The clinic has done what it can' : NO[no]) : m.miss > 1 ? 'One match less to sit out' : 'Back for the next match', no === 'done' ? '' : String(PRICE.heal), 'due'); acts.append(no ? shut(b) : b); }
  return [who, ...top, stats, ...plates(s, me, p, single).map((v) => plaque(q, p, v)), ...(learned ? [el('p', learned, 'learned')] : []), ...(acts.childElementCount ? [acts] : [])];
}

export function lockerRoom(q: Room): HTMLElement[] {
  const l = q.man ? changes(q.s, q.me, q.nine, q.man.number) : [], side = el('section', '', `panel-steel dossier${q.man ? ' open' : ''}`);
  side.append(...(!q.man ? before(q) : q.swapping ? trading(q, l) : dossier(q, l))); return [lineup(q, l), side];
}
