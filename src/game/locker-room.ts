import { chemistry } from '../core/bond';
import { form, harvest, ready } from '../core/growth';
import { crew, payroll, refusal, PRICE } from '../core/purse';
import { endOf, scarsOf } from '../core/scars';
import { QUOTA, isFinal, locals, needed, states, type Club, type Season } from '../core/season';
import { PLAYABLE } from '../core/invited';
import { defaultTactics } from '../core/tactics';
import { fitNine, shortPlanLabel } from './tactics-room';
import { ageOf } from '../core/years';
import { overall } from '../core/overall';
import { leaving } from '../core/relief';
import { numb } from '../core/underworld';
import type { Attributes, Member } from '../core/squads';
import { NO, changes, checks, figures, plates, schooling, stuck, type Change, type Figure, type Plate } from './choices';
import { NAMES, el, gauge, heading, keyed, many, money, rated, shut, signed, tone } from './parts';
import { ROWS, fuel, toll, type SmallBadge } from './roster';
import { about } from '../core/women';
import { paying, type Question } from './ask';

/** The locker room: the twelve on one side; on the other, what waits before the match, or everything about the man chosen. Drawn here. What can be done comes from choices.ts, and season.ts does it. */
export interface Room {
  s: Season; me: Club; /** A single match: no wages, no points, no tomorrow. */ single: boolean; foe: Club; nine: number[]; man?: Member; swapping: boolean;
  badge(n: number): SmallBadge | undefined;
  /** A button that ticks, and that a double press does not go through twice. */
  button(text: string, go: () => void, cls?: string): HTMLElement;
  /** A button that asks first. */
  ask(key: string, q: Question, cls?: string): HTMLElement;
  pick(n: number): void; trade(n: number, next: number[]): void; swap(): void; place(k: keyof Attributes): void; drill(n?: number): void; heal(n: number, back: string): void; fit(deal: Plate['deal'], n: number): void; /** His whole card, over the screen: his career, his stories, the other men. */ card(n: number): void; /** The nine as the staff would send it out, or the room as it was before I touched it. */ again(): void;
}

/** The nine by the place they hold, a line each, and the bench. */
function lineup(q: Room, l: Change[]): HTMLElement {
  const { s, me, nine, man } = q, all = crew(s, me), got = harvest(s), box = el('section', '', 'panel-steel lineup'), bench = all.filter((p) => !nine.includes(p.number));
  const card = (p: Member) => {
    const n = p.number, to = q.swapping ? l.find((v) => v.man.number === n) : undefined, mine = man?.number === n, b = keyed(q.button('', () => (to && !to.no ? q.trade(n, to.next) : q.pick(n)), 'mate'), String(n)), t = el('span', '', 'in'), tag = q.badge(n);
    t.append(el('b', p.name), el('small', p.role)); if (tag) t.append(el('em', tag.text, `mini-tag ${tag.kind}`)); t.append(gauge(s.men[me][n].energy)); b.append(rated(s, p, me), t);
    const points = !q.single && !q.swapping ? ready(s, p, got) : 0; if (points) { const d = el('i', '', 'dot'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', `${many(points, 'point', 'points')} to place`); b.append(d); }
    b.setAttribute('aria-pressed', String(mine)); b.classList.toggle('out', stuck(s, me, n)); if (q.swapping && !mine) { b.classList.add(to && !to.no ? 'can' : 'off'); if (to?.best && !to.no) b.classList.add('best'); if (!to || to.no) shut(b); } return b;
  };
  const line = (name: string, men: Member[]) => { const r = el('div', '', 'rank'); r.append(el('h4', name), ...men.map(card)); return r; };
  box.append(...ROWS.map((r, i) => line(r, nine.slice(i * 3, i * 3 + 3).map((n) => all.find((p) => p.number === n)!))), line('BENCH', bench)); return box;
}

/** Paid to the clinic. `back`: the button that is lit afterwards. */
const healing = (q: Room, p: Member, back: string): Question => ({ head: `Heal ${p.name}?`, text: `${q.s.men[q.me][p.number].miss > 1 ? about(p.name, 'He has one match less to sit out.') : about(p.name, 'He is back for the next match.')} Nothing is paid back.`, facts: paying(q.s.purse[q.me], PRICE.heal), go: `Heal, ${PRICE.heal}`, then: () => q.heal(p.number, back) });

/** Nobody chosen: what is worth doing before the match, each with its button, then the nine in three figures. */
function before(q: Room): HTMLElement[] {
  const { s, me, nine, single } = q, foe = PLAYABLE[q.foe].short, l = checks(s, me, nine, single), list = el('div', '', 'waits');
  const item = (head: string, note: string, b: HTMLElement) => { const d = el('div', '', 'wait'), t = el('div'); t.append(el('b', head), el('small', note)); d.append(t, b); return d; };
  for (const c of l) {
    if (c.kind === 'points') list.append(item(`${many(c.points, 'point', 'points')} to place`, 'Each goes to what the man needs most', keyed(q.button('Place all', () => q.drill()), 'drill')));
    else if (c.kind === 'heal') { const key = `heal-${c.man.number}`, b = q.ask(key, healing(q, c.man, ''), 'btn-secondary'); b.textContent = `Heal, ${PRICE.heal}`; if (c.no) shut(b); list.append(item(`${c.man.name} is hurt`, c.no ?? about(c.man.name, 'Healed, he is back for the next match'), b)); }
    else list.append(item(`${c.man.name} is tired`, `${c.on.man.name} is fresher, same role`, keyed(q.button(`Send in ${c.on.man.name}`, () => q.trade(c.on.man.number, c.on.next)), 'fresh')));
  }
  const all = crew(s, me), avgInt = Math.round(nine.reduce((sum, n) => sum + all.find((p) => p.number === n)!.attr.INT, 0) / nine.length);
  const curPlan = s.tactics ?? defaultTactics(PLAYABLE[me].style);
  const least = needed(s, me), facts = el('dl', '', 'facts'), fact = (name: string, v: string) => { const d = el('div'); d.append(el('dt', name), el('dd', v)); facts.append(d); };
  fact('Game plan', shortPlanLabel(curPlan, single, fitNine(s, me, nine))); fact('Team chemistry', String(chemistry(s, me, nine))); fact('Team INT', String(avgInt)); fact('Local men, nine', `${locals(s, me, nine)}, min ${least}`); fact('Local men, twelve', `${locals(s, me)}, min ${QUOTA.twelve}`); if (!single) fact('Wages', `${money(payroll(s, me))} a match`);
  const again = single || s.nine ? [keyed(q.button(single ? 'Start again' : 'Proposed nine', () => q.again(), 'btn-secondary quiet'), 'reset')] : [];
  return [el('h3', l.length ? `Before ${isFinal(s) && !single ? 'the final' : foe}` : `Ready for ${isFinal(s) && !single ? 'the final' : foe}`, l.length ? 'head' : 'head well'), ...(single ? [el('p', `For this match only. What you spend, ${foe} spend too.`)] : []), ...(l.length ? [list] : []), facts, el('p', 'Press a man to change something.', 'hint'), ...again];
}

/** Why this one and not another, in one line: his trade, then what set him apart from the others of that trade. */
export function reason(s: Season, me: Club, l: Change[], man: Member, on: boolean): string {
  const c = l.find((v) => v.best && !v.no); if (!c) return ''; const same = c.man.role === man.role, all = l.filter((v) => !v.no && (v.man.role === man.role) === same), hurt = (v: Change) => !!s.men[me][v.man.number].miss, low = fuel(c.energy) !== 'fresh';
  // Whoever comes in more tired than the one he replaces is worth a warning.
  const mine = s.men[me][man.number].energy, comes = on ? { name: man.name, energy: mine } : { name: c.man.name, energy: c.energy }, worse = fuel(comes.energy) !== 'fresh' && comes.energy < (on ? c.energy : mine) ? comes : undefined;
  const why = on && hurt(c) ? 'plays hurt' : on && low ? `tired, energy ${c.energy}` : all.length < 2 ? '' : on ? 'the lowest Overall' : 'the best Overall';
  return `${same ? 'Same role' : `No other ${man.role.toLowerCase()} can trade places`}${why ? `, ${why}` : ''}.${worse ? ` But ${worse.name} is tired, energy ${worse.energy}.` : ''}`;
}
/** Who takes his place, or whose place he takes: the one the staff would choose, then everybody by the place they hold. */
function trading(q: Room, l: Change[]): HTMLElement[] {
  const { nine, me, s } = q, man = q.man!, starts = nine.includes(man.number), best = l.find((c) => c.best && !c.no), by = (c: Change) => (starts ? overall(c.man) - overall(man) : overall(man) - overall(c.man)), tag = (name: string, n: number) => { const d = el('span', `${name} `); d.append(el('b', signed(n), tone(n))); return d; };
  const spot = (c: Change) => {
    const n = c.man.number, b = keyed(q.button('', () => q.trade(n, c.next), 'spot'), `at-${n}`), t = el('span', '', 'in'); t.append(...(c.no ? [el('small', c.no, 'due')] : [tag('Chem', c.chem)]), gauge(c.energy));
    b.append(el('b', c.man.name), el('small', c.man.role), rated(s, c.man, me), t); b.classList.toggle('best', c === best); if (c.no) shut(b); return b;
  };
  const place = (name: string, men: Change[]) => { const r = el('div', '', 'place'); r.append(el('h4', name), ...men.map(spot)); return r; }, of = (n: number) => l.find((c) => c.man.number === n)!;
  const out: HTMLElement[] = [el('h3', starts ? `Who replaces ${man.name}?` : `Whose place does ${man.name} take?`, 'head')];
  if (best) {
    const b = keyed(q.button('', () => q.trade(best.man.number, best.next), 'advice'), `to-${best.man.number}`), t = el('span', '', 'in'), end = el('span', '', 'end'); end.append(tag('Overall', by(best)), tag('Chem', best.chem));
    t.append(el('em', 'Suggested'), el('b', starts ? `${best.man.name} comes in` : `${best.man.name} sits down`), el('small', reason(s, me, l, man, !starts))); b.append(rated(s, best.man, me), t, end); out.push(b);
  }
  out.push(...(starts ? [place('Bench', l)] : ROWS.map((r, i) => place(r, nine.slice(i * 3, i * 3 + 3).map(of))))); return out;
}

/** What is wrong with him, or special about him: a line each, and none for a man like any other. */
function notes(q: Room, p: Member): HTMLElement[] {
  const { s, me } = q, n = p.number, m = s.men[me][n], st = states(s, me)[n], l: HTMLElement[] = [], add = (t: string, cls: string) => l.push(el('p', about(p.name, t), cls));
  if (st === 'over') add('His career is over', 'loss'); else if (st === 'banned') add('Suspended for the next match', 'loss'); else if (st === 'grave') add(`Out for ${many(m.miss, 'match', 'matches')}`, 'loss'); else if (numb(s, me, p.name)) add('On Stims. He feels nothing', 'due'); else if (st === 'forced') add('Hurt, and nobody can replace him', 'loss'); else if (st === 'light') add('Hurt. He can still play', 'loss');
  if (!q.single && leaving(s, p) && !endOf(s, p.name)) add('His last season', 'due'); if (p.papers) add('False papers: he counts as a local man', 'due');
  for (const v of scarsOf(s, p.name)) { const d = el('p', `Bad ${v.place}: ${toll(v)}`, 'loss'); d.title = `${v.by}, ${PLAYABLE[v.foe].short}, ${2075 + v.year}`; l.push(d); } return l;
}

/** One of his numbers. When a point can go there, the whole line is the button. */
function figure(q: Room, f: Figure): HTMLElement {
  const b = f.cost ? keyed(q.button('', () => q.place(f.key), 'stat'), `up-${f.key}`) : el('div', '', 'stat'), more = [f.worn && `${signed(f.worn)} from what ${about(q.man?.name, 'he')} wears`, f.placed && `${many(f.placed, 'point', 'points')} placed`].filter(Boolean).join(', ');
  b.classList.toggle('strong', f.strong); b.append(el('span', f.name)); if (f.cost) b.append(el('u', f.cost === 1 ? '+1' : '+1 for 2')); b.append(el('b', String(f.value), tone(f.worn)));
  if (f.strong) { const i = el('i', '', 'gauge-bar'), top = Math.min(100, f.value); i.style.setProperty('--now', `${top}%`); i.style.setProperty('--man', `${Math.max(0, top - Math.max(0, f.worn))}%`); b.append(i); }
  if (more) b.title = more; if (f.cost) b.setAttribute('aria-label', `${f.name}, ${f.value}${more ? ` (${more})` : ''}: one more for ${many(f.cost, 'point', 'points')}`); return b;
}

/** One implant on its plate: what it does, what it is worth, what it costs. The plate is the button. */
function plaque(q: Room, p: Member, v: Plate): HTMLElement {
  const key = `${v.deal}-${p.number}`, open = v.state === 'open', b = open ? q.ask(key, { head: `${v.name} for ${p.name}?`, text: `${q.single ? 'For this match only' : 'It stays in for good'}. Nothing is paid back.`, facts: [...paying(q.s.purse[q.me], v.price), ['Overall', `${v.from} › ${v.to}`]], go: `Fit it, ${money(v.price)}`, then: () => q.fit(v.deal, p.number) }, 'plaque') : el('div', '', `plaque ${v.state}`), by = v.to - v.from;
  b.replaceChildren(el('b', v.name), el('strong', v.state === 'worn' ? v.word : money(v.price)));
  // A second one he cannot have yet takes a single line: its name, and the one thing it waits for.
  if (v.deal === 'second' && v.state === 'shut') { b.classList.add('later'); b.insertBefore(el('small', v.why), b.lastChild); return b; }
  const does = el('span', '', 'does'), worth = el('span', '', 'worth'); does.append(...v.effects.map(([k, n]) => el('span', `${signed(n)} ${NAMES[k]}`, n > 0 ? 'gain' : 'loss')));
  worth.append(el('b', signed(by), by < 0 ? 'loss' : 'gain'), ' Overall', ...(v.state === 'worn' ? [] : [el('i', `${v.from} › ${v.to}`)]));
  b.append(el('small', v.why ?? v.says, v.why ? 'due' : ''), worth, does);
  if (v.heirs) b.append(el('small', `From ${v.heirs.names.join(', then ')}: ${v.heirs.gives.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}`, 'due')); return b;
}

/** Everything about one man, on one panel. A point goes in by pressing the number, an implant by pressing its plate. */
function dossier(q: Room, l: Change[]): HTMLElement[] {
  const { s, me, single, nine } = q, p = q.man!, n = p.number, m = s.men[me][n], stats = el('div', '', 'stats'), acts = el('div', '', 'jobs');
  const who = heading(s, p, me, m.energy, [el('p', [p.role, ageOf(s, p.name), p.from].filter(Boolean).join(', ')), ...notes(q, p)], q.button('', () => q.card(n), 'portrait'));
  const free = single ? 0 : ready(s, p), top: HTMLElement[] = []; if (free) { const d = el('div', '', 'free'); d.append(el('b', `${many(free, 'point', 'points')} to place`), keyed(q.button(free === 1 ? 'Place it' : 'Place all', () => q.drill(n)), 'drill')); top.push(d); }
  stats.append(...figures(s, me, p, single).map((f) => figure(q, f)));
  const f = form(s, me, n), learned = single ? '' : [f.last !== undefined && `Last match ${f.last.toFixed(1)}`, f.season !== undefined && `Season ${f.season.toFixed(1)}`, !free && !endOf(s, p.name) && schooling(s, p)].filter(Boolean).join(' · ');
  const job = (b: HTMLElement, head: string, note: string, end: string, cls = '') => { b.replaceChildren(el('b', head), el('small', note), el('strong', end, cls)); return b; };
  if (!stuck(s, me, n)) { const some = l.some((c) => !c.no), b = job(keyed(q.button('', () => q.swap(), 'job'), 'swap'), nine.includes(n) ? 'Swap' : 'Send in', !some ? about(p.name, 'Nobody can trade places with him') : nine.includes(n) ? 'Someone from the bench plays' : 'Choose who sits down', '›'); acts.append(some ? b : shut(b)); }
  if (m.miss) { const no = refusal(s, me, 'heal', n), b = job(q.ask(`heal-${n}`, healing(q, p, 'swap'), 'job'), 'Heal', no ? (no === 'done' ? 'The clinic has done what it can' : about(p.name, NO[no])) : m.miss > 1 ? 'One match less to sit out' : 'Back for the next match', no === 'done' ? '' : String(PRICE.heal), 'due'); acts.append(no ? shut(b) : b); }
  return [who, ...top, stats, ...plates(s, me, p, single).map((v) => plaque(q, p, v)), ...(learned ? [el('p', learned, 'learned')] : []), ...(acts.childElementCount ? [acts] : [])];
}

export function lockerRoom(q: Room): HTMLElement[] {
  const l = q.man ? changes(q.s, q.me, q.nine, q.man.number) : [], side = el('section', '', `panel-steel dossier${q.man ? ' open' : ''}`);
  side.append(...(!q.man ? before(q) : q.swapping ? trading(q, l) : dossier(q, l))); return [lineup(q, l), side];
}
