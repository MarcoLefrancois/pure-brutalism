import { chemistry } from '../core/bond';
import { form, harvest, ready } from '../core/growth';
import { crew, payroll, refusal, PRICE } from '../core/purse';
import { endOf, scarsOf } from '../core/scars';
import { QUOTA, isFinal, locals, needed, states, type Club, type Season } from '../core/season';
import { PLAYABLE } from '../core/invited';
import { ageOf } from '../core/years';
import { overall } from '../core/overall';
import { leaving } from '../core/relief';
import { numb } from '../core/underworld';
import type { Attributes, Member } from '../core/squads';
import { NO, changes, checks, figures, plates, schooling, stuck, type Change, type Check, type Figure, type Plate } from './choices';
import { NAMES, el, gauge, keyed, many, money, shut, signed, tone } from './parts';
import { fuel, portrait, toll, type SmallBadge } from './roster';
import { painting } from './poster';
import { snubbed } from '../core/sagas';
import { about } from '../core/women';
import { paying, type Question } from './ask';

/** LOCKER: the twelve in their lockers, what waits before the match under them, and one man in large beside them. Drawn here, dressed by lockers.css. What can be done comes from choices.ts, and season.ts does it. */
export interface Room {
  s: Season; me: Club; /** A single match: no wages, no points, no tomorrow. */ single: boolean; foe: Club; nine: number[]; /** The one in large. There is always one. */ man: Member; swapping: boolean; /** While he trades places: with whom, by number. The one the staff would choose until I press another. */ with?: number;
  badge(n: number): SmallBadge | undefined;
  /** A button that ticks, and that a double press does not go through twice. */
  button(text: string, go: () => void, cls?: string): HTMLElement;
  /** A button that asks first. */
  ask(key: string, q: Question, cls?: string): HTMLElement;
  pick(n: number): void; /** Another man to trade places with. */ weigh(n: number): void; trade(n: number, next: number[]): void; swap(on: boolean): void; place(k: keyof Attributes): void; drill(n?: number): void; heal(n: number, back: string): void; fit(deal: Plate['deal'], n: number): void; /** His whole card, over the screen: his career, his stories, the other men. */ card(n: number): void;
}

/** Whom the page opens on: a man the clinic can give back, then the most tired of the nine, then the first striker. */
export function firstOf(s: Season, c: Club, nine: number[], single = false): Member {
  const l = checks(s, c, nine, single), who = l.find((q) => q.kind === 'heal') ?? l.find((q) => q.kind === 'tired'), men = nine.map((n) => crew(s, c).find((p) => p.number === n)!);
  return who?.man ?? men.find((p) => p.role === 'Striker') ?? men[men.length - 1];
}
/** The one he would trade places with now: the one I pressed, or the best. None when nobody can. */
export const facing = (l: Change[], n?: number): Change | undefined => l.find((c) => c.man.number === n && !c.no) ?? l.find((c) => c.best && !c.no) ?? l.find((c) => !c.no);

/** His name on a tile. On a phone a long family name is cut short, never the II or III that tells the son from his father. */
export function called(name = ''): HTMLElement { const b = el('b'), [, family, rank] = /^(.+?)( [IVX]+)?$/.exec(name) ?? [, name]; /* Its length, for the letters to shrink in time. */ b.style.setProperty('--len', String(name.length)); b.append(el('span', family), rank ?? ''); return b; }

/** The twelve by the line they play in, the bench apart. The market stands them in the same places. */
export function byLine(s: Season, me: Club, nine: number[], tile: (p: Member) => HTMLElement): HTMLElement {
  const all = crew(s, me), box = el('div', '', 'lk-twelve'), line = (name: string, men: Member[]) => { const r = el('div', '', `lk-line${name === 'Bench' ? ' bench' : ''}`), row = el('div'); row.append(...men.map(tile)); const cut = name === 'Bench' ? 5 : 3, h = el('h3', name.slice(0, cut)); /* A low line keeps DEF, MID and ATT. */ h.append(el('span', name.slice(cut))); r.append(h, row); return r; };
  box.append(...['Defense', 'Midfield', 'Attack'].map((r, i) => line(r, nine.slice(i * 3, i * 3 + 3).map((n) => all.find((p) => p.number === n)!))), line('Bench', all.filter((p) => !nine.includes(p.number)))); return box;
}
/** While two men trade places, only those who can are lit. */
function lockers(q: Room, l: Change[], other?: Change): HTMLElement {
  const { s, me, nine, man } = q, got = harvest(s);
  const tile = (p: Member) => {
    const n = p.number, to = q.swapping ? l.find((v) => v.man.number === n) : undefined, can = to && !to.no, mine = man.number === n, b = keyed(q.button('', () => (can ? q.weigh(n) : q.pick(n)), 'lk-tile'), String(n)), name = el('span', '', 'lk-name'), tag = q.badge(n), points = q.single || q.swapping ? 0 : ready(s, p, got), worth = el('strong', String(overall(p)));
    worth.setAttribute('aria-label', `Overall ${overall(p)}`); name.append(called(p.name), el('small', p.role), gauge(s.men[me][n].energy)); b.append(portrait(p, me, s), worth);
    if (can && to.move) b.append(el('em', 'Move', 'good')); else if (can) b.append(el('em', `Chem ${signed(to.chem)}`, to.chem < 0 ? 'bad' : 'good')); else if (tag) b.append(el('em', tag.text, tag.kind === 'warn' ? 'pts' : 'bad')); else if (points) { const d = el('em', `+${points}`, 'pts'); d.setAttribute('aria-label', `${many(points, 'point', 'points')} to place`); b.append(d); }
    b.append(name); b.setAttribute('aria-pressed', String(mine)); b.classList.toggle('out', stuck(s, me, n));
    if (q.swapping && !mine) { b.classList.add(can ? 'can' : 'off'); b.classList.toggle('best', to === other); if (!can) { shut(b); if (to?.no) b.title = to.no; } } return b;
  };
  return byLine(s, me, nine, tile);
}

/** Paid to the clinic. `back`: the button that is lit afterwards. */
const healing = (q: Room, p: Member, back: string): Question => ({ head: `Heal ${p.name}?`, text: `${q.s.men[q.me][p.number].miss > 1 ? about(p.name, 'He has one match less to sit out.') : about(p.name, 'He is back for the next match.')} Nothing is paid back.`, facts: paying(q.s.purse[q.me], PRICE.heal), go: `Heal, ${PRICE.heal}`, then: () => q.heal(p.number, back) });

/** There is room for three. The points and the tired man always have theirs: the hurt who wait show it on their own locker. */
const SHOWN = 3;
export const shortlist = (l: Check[]): Check[] => { const rest = l.filter((c) => c.kind !== 'heal'), hurt = l.filter((c) => c.kind === 'heal').slice(0, SHOWN - rest.length); return l.filter((c) => c.kind !== 'heal' || hurt.includes(c)); };
/** What is worth doing before the match, each settled by one press. Nothing: the club is ready. */
function todo(q: Room): HTMLElement {
  const { s, me, nine, single } = q, box = el('div', '', 'lk-todo'), l = shortlist(checks(s, me, nine, single)), foe = isFinal(s) && !single ? 'the final' : PLAYABLE[q.foe].short;
  const job = (b: HTMLElement, head: string, note: string, go: string, cls: string, says: string) => { const t = el('span'); t.append(el('b', head), el('small', note)); b.classList.add(cls); b.replaceChildren(t, el('strong', go)); b.title = says; box.append(b); };
  for (const c of l) {
    if (c.kind === 'points') job(keyed(q.button('', () => q.drill(), 'lk-job'), 'drill'), many(c.points, 'point', 'points'), 'to place', 'Place all', 'pts', 'Each goes to what the man needs most');
    else if (c.kind === 'heal') { const b = q.ask(`wait-${c.man.number}`, healing(q, c.man, 'todo'), 'lk-job'); job(b, c.man.name!, 'hurt', `Heal, ${PRICE.heal}`, 'bad', c.no ?? about(c.man.name, 'Healed, he is back for the next match')); if (c.no) shut(b); }
    else job(keyed(q.button('', () => q.trade(c.on.man.number, c.on.next), 'lk-job'), 'fresh'), c.man.name!, 'tired', `Send in ${c.on.man.name}`, 'low', `${c.on.man.name} is fresher, same role`);
  }
  if (!l.length) { const p = el('p', '', 'lk-ok'); p.append(el('b', `Ready for ${foe}`), el('small', single ? `For this match only. What you spend, they spend too.` : 'Nothing left to settle before the match.')); box.append(p); } return box;
}
/** The nine and the twelve in five figures. */
function team(q: Room): HTMLElement {
  const { s, me, nine, single } = q, all = crew(s, me), least = needed(s, me), facts = el('dl', '', 'lk-team'), fact = (name: string, v: string, says = '') => { const d = el('div'); d.title = says; d.append(el('dt', name), el('dd', v)); facts.append(d); }, few = (n: number, min: number) => `${many(n, 'local man', 'local men')}, at least ${min}`;
  fact('Chemistry', String(chemistry(s, me, nine))); fact('Team INT', String(Math.round(nine.reduce((sum, n) => sum + all.find((p) => p.number === n)!.attr.INT, 0) / nine.length)), 'The average Intelligence of the nine');
  fact('Local, nine', `${locals(s, me, nine)}/${least}`, few(locals(s, me, nine), least)); fact('Local, twelve', `${locals(s, me)}/${QUOTA.twelve}`, few(locals(s, me), QUOTA.twelve)); if (!single) fact('Wages', money(payroll(s, me)), 'Credits a match'); return facts;
}

/** Why this one and not another, in one line: his trade, then what set him apart from the others of that trade. */
export function reason(s: Season, me: Club, l: Change[], man: Member, on: boolean): string {
  const c = l.find((v) => v.best && !v.no); if (!c) return ''; const same = c.man.role === man.role, all = l.filter((v) => !v.no && !v.move && (v.man.role === man.role) === same), hurt = (v: Change) => !!s.men[me][v.man.number].miss, low = fuel(c.energy) !== 'fresh';
  // Whoever comes in more tired than the one he replaces is worth a warning.
  const mine = s.men[me][man.number].energy, comes = on ? { name: man.name, energy: mine } : { name: c.man.name, energy: c.energy }, worse = fuel(comes.energy) !== 'fresh' && comes.energy < (on ? c.energy : mine) ? comes : undefined;
  const why = on && hurt(c) ? 'plays hurt' : on && low ? `tired, energy ${c.energy}` : all.length < 2 ? '' : on ? 'the lowest Overall' : 'the best Overall';
  return `${same ? 'Same role' : `No other ${man.role.toLowerCase()} can trade places`}${why ? `, ${why}` : ''}.${worse ? ` But ${worse.name} is tired, energy ${worse.energy}.` : ''}`;
}
/** What is wrong with him, or special about him. For a man like any other: how his last match went, and when his next point comes. */
function notes(q: Room, p: Member): HTMLElement {
  const { s, me } = q, n = p.number, m = s.men[me][n], st = states(s, me)[n], l: HTMLElement[] = [], add = (t: string, cls: string) => l.push(el('span', about(p.name, t), cls));
  if (st === 'over') add('His career is over', 'loss'); else if (st === 'banned') add('Suspended for the next match', 'loss'); else if (st === 'kept') add('Out of the lights, as you promised', 'due'); else if (st === 'grave') add(`Out for ${many(m.miss, 'match', 'matches')}`, 'loss'); else if (numb(s, me, p.name)) add('On Stims. He feels nothing', 'due'); else if (st === 'forced') add('Hurt, and nobody can replace him', 'loss'); else if (st === 'light') add('Hurt. He can still play', 'loss');
  if (!q.single && leaving(s, p) && !endOf(s, p.name)) add(snubbed(s, p.name) ? 'He leaves us this winter' : 'His last season', 'due'); if (p.papers) add('False papers: he counts as a local man', 'due');
  for (const v of scarsOf(s, p.name)) { const d = el('span', `Bad ${v.place}: ${toll(v)}`, 'loss'); d.title = `${v.by}, ${PLAYABLE[v.foe].short}, ${2075 + v.year}`; l.push(d); }
  if (!l.length && !q.single) { const f = form(s, me, n), more = endOf(s, p.name) ? '' : schooling(s, p); if (f.last !== undefined) add(`Last match ${f.last.toFixed(1)}`, ''); if (more) l.push(el('span', more)); }
  const box = el('p', '', 'lk-state'); box.append(...l); return box;
}

/** One of his numbers. When a point can go there, the whole line is the button. */
function figure(q: Room, f: Figure): HTMLElement {
  const b = f.cost ? keyed(q.button('', () => q.place(f.key), 'lk-stat'), `up-${f.key}`) : el('div', '', 'lk-stat'), i = el('i', '', 'lk-bar'), more = [f.worn && `${signed(f.worn)} from what ${about(q.man.name, 'he')} wears`, f.placed && `${many(f.placed, 'point', 'points')} placed`].filter(Boolean).join(', ');
  i.style.setProperty('--n', `${Math.min(100, f.value / 1.2)}%`); b.classList.toggle('strong', f.strong); b.append(el('span', f.name)); if (f.cost) b.append(el('u', f.cost === 1 ? '+1' : '+1 for 2')); b.append(el('b', String(f.value), tone(f.worn)), i);
  if (more) b.title = more; if (f.cost) b.setAttribute('aria-label', `${f.name}, ${f.value}${more ? ` (${more})` : ''}: one more for ${many(f.cost, 'point', 'points')}`); return b;
}

/** One implant on its plate: its picture, what it is worth, what it costs. The plate is the button, and the question it asks says what it does. */
function plaque(q: Room, p: Member, v: Plate): HTMLElement {
  const gives = v.effects.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', '), open = v.state === 'open', key = `${v.deal}-${p.number}`, b = open ? q.ask(key, { head: `${v.name} for ${p.name}?`, text: `${gives}. ${q.single ? 'For this match only' : 'It stays in for good'}. Nothing is paid back.`, facts: [...paying(q.s.purse[q.me], v.price), ['Overall', `${v.from} › ${v.to}`]], go: `Fit it, ${money(v.price)}`, then: () => q.fit(v.deal, p.number) }, 'lk-plate') : el('div', '', `lk-plate ${v.state}`);
  const img = document.createElement('img'), t = el('span'), worth = el('small'); img.src = `./relics/${v.name.toLowerCase().replace(/ /g, '-')}.webp`; img.alt = '';
  if (v.state === 'shut') worth.textContent = v.why ?? ''; else worth.append(el('b', signed(v.to - v.from), v.to < v.from ? 'loss' : 'gain'), ` Overall${open ? `, ${v.from} › ${v.to}` : ''}`);
  t.append(el('b', v.name), worth); b.replaceChildren(img, t, el('strong', v.state === 'worn' ? v.word : money(v.price)));
  b.title = [v.says, gives, v.heirs && `From ${v.heirs.names.join(', then ')}: ${v.heirs.gives.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}`].filter(Boolean).join('. '); return b;
}

/** A man in the light of his club, with what he is worth on the corner. */
export function large(s: Season, c: Club, p: Member, ...more: HTMLElement[]): HTMLElement { const d = el('div', '', 'lk-pic'), n = el('strong', String(overall(p)), 'lk-ov'); n.append(el('small', 'Overall')); d.style.setProperty('--len', String((p.name ?? '').length)); d.append(painting(s, c, p), n, ...more); return d; }

/** Everything about the man in large. A point goes in by pressing the number, an implant by pressing its plate. */
function dossier(q: Room, l: Change[]): HTMLElement[] {
  const { s, me, single, nine, man: p } = q, n = p.number, m = s.men[me][n], who = el('div', '', 'lk-who'), head = el('header'), left = el('p', '', 'lk-energy'), stats = el('div', '', 'lk-stats'), kit = el('div', '', 'lk-plates'), acts = el('div', '', 'lk-jobs'), free = single ? 0 : ready(s, p);
  const card = keyed(q.button('Whole card', () => q.card(n), 'lk-card'), 'card'); card.setAttribute('aria-label', `${p.name}, ${about(p.name, 'his')} whole card`);
  head.append(el('h3', p.name), el('small', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', '))); left.append(el('span', 'Energy'), gauge(m.energy), el('b', String(m.energy))); who.append(large(s, me, p, card), head, notes(q, p), left);
  stats.append(...figures(s, me, p, single).map((f) => figure(q, f))); kit.append(...plates(s, me, p, single).map((v) => plaque(q, p, v)));
  if (m.miss) { const no = refusal(s, me, 'heal', n), b = q.ask(`heal-${n}`, healing(q, p, 'swap'), 'lk-act heal'); b.textContent = no === 'done' ? 'Healed once' : `Heal, ${PRICE.heal}`; b.title = no ? (no === 'done' ? 'The clinic has done what it can' : about(p.name, NO[no])) : m.miss > 1 ? 'One match less to sit out' : 'Back for the next match'; acts.append(no ? shut(b) : b); }
  if (free) acts.append(keyed(q.button(`Place ${many(free, 'point', 'points')}`, () => q.drill(n), 'lk-act pts'), 'place'));
  if (!stuck(s, me, n)) { const some = l.some((c) => !c.no), b = keyed(q.button(nine.includes(n) ? 'Swap' : 'Send in', () => q.swap(true), 'lk-act'), 'swap'); b.title = !some ? about(p.name, 'Nobody can trade places with him') : nine.includes(n) ? 'Someone from the bench plays, or two starters trade posts' : 'Choose who sits down'; acts.append(some ? b : shut(b)); }
  return [who, stats, kit, ...(acts.childElementCount ? [acts] : [])];
}

/** The line of a place among the nine. */
const LINES = ['defense', 'midfield', 'attack'] as const, lineOf = (nine: number[], n: number) => LINES[Math.floor(nine.indexOf(n) / 3)];
/** Two starters, each on the post of the other. They keep their role and their numbers: only the ground they hold changes. */
function posts(q: Room, c: Change): HTMLElement[] {
  const { s, me, nine, man } = q, two = el('div', '', 'lk-duo both'), why = el('div', '', 'lk-why'), acts = el('div', '', 'lk-jobs'), [from, to] = [lineOf(nine, man.number), lineOf(nine, c.man.number)], same = from === to;
  for (const [p, line] of [[man, to], [c.man, from]] as const) two.append(large(s, me, p, el('em', same ? 'Changes post' : `To ${line}`, 'good'), el('h3', p.name)));
  why.append(el('b', 'Both start'), el('p', same ? `They trade posts in ${from}.` : `${man.name} plays in ${to}, ${c.man.name} in ${from}.`), el('p', 'They keep their role. Chemistry stays the same.'));
  acts.append(keyed(q.button('Cancel', () => q.swap(false), 'lk-act'), 'keep'), keyed(q.button('Trade posts', () => q.trade(man.number, c.next), 'lk-act go'), 'send'));
  return [two, why, el('p', OTHER, 'lk-hint'), acts];
}
const OTHER = 'Or press another man: one of the bench comes in, one of the nine trades posts.';

/** The two who trade places, face to face, and what it does. Another one is a press on his locker away. */
function duel(q: Room, l: Change[], c: Change): HTMLElement[] {
  if (c.move) return posts(q, c);
  const { s, me, nine, man } = q, starts = nine.includes(man.number), on = starts ? c.man : man, off = starts ? man : c.man, two = el('div', '', 'lk-duo'), why = el('div', '', 'lk-why'), gain = el('p', '', 'lk-gain'), acts = el('div', '', 'lk-jobs'), tag = (name: string, n: number) => { const d = el('span', `${name} `); d.append(el('b', signed(n), tone(n))); return d; };
  for (const [p, comes] of [[off, false], [on, true]] as const) { const hurt = comes && s.men[me][p.number].miss; two.append(large(s, me, p, el('em', hurt ? 'Comes in hurt' : comes ? 'Comes in' : 'Sits down', hurt ? 'bad' : comes ? 'good' : ''), el('h3', p.name))); }
  const low = s.men[me][on.number].energy, plain = `${on.role} for ${off.role.toLowerCase()}, energy ${low}.`; gain.append(tag('Overall', overall(on) - overall(off)), tag('Chemistry', c.chem));
  why.append(el('b', c.best ? 'Suggested' : 'Your choice'), el('p', c.best ? reason(s, me, l, man, !starts) : plain), gain);
  acts.append(keyed(q.button(`Keep ${off.name}`, () => q.swap(false), 'lk-act'), 'keep'), keyed(q.button(`Send in ${on.name}`, () => q.trade(c.man.number, c.next), 'lk-act go'), 'send'));
  return [two, why, ...(l.filter((v) => !v.no).length > 1 ? [el('p', !starts ? 'Or press another man of the nine.' : l.some((v) => v.move && !v.no) ? OTHER : 'Or press another man of the bench.', 'lk-hint')] : []), acts];
}

export function lockerRoom(q: Room): HTMLElement {
  const l = changes(q.s, q.me, q.nine, q.man.number), other = q.swapping ? facing(l, q.with) : undefined, page = el('section', '', 'lk'), left = el('div', '', 'lk-left'), side = el('div', '', 'lk-side');
  page.dataset.club = String(q.me); page.dataset.swapping = String(!!other); left.append(lockers(q, l, other), todo(q), team(q)); side.append(...(other ? duel(q, l, other) : dossier(q, l))); page.append(left, side); return page;
}
