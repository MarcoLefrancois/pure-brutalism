import { chemistry } from '../core/bond';
import { PLAYABLE } from '../core/invited';
import { LAYOUTS } from '../core/match';
import { crew } from '../core/purse';
import { lastSeen } from '../core/rival-plan';
import { CLUBS, REST, foeOf, ours, states, today, type Club, type Season } from '../core/season';
import type { Style } from '../core/squads';
import {
  REST_FIELD,
  REST_FILM,
  TACTICS,
  canRunFieldTraining,
  defaultTactics,
  isFieldTraining,
  pressLoadOf,
  pressShareOf,
  styleFromTactics,
  zonePullFactor,
  type BaseStrategy,
  type Formation,
  type Tactics,
  type TrailingPlan,
  type TrainingSession,
} from '../core/tactics';
import { el, keyed, shut } from './parts';

const SVG_NS = 'http://www.w3.org/2000/svg';
function svgEl<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, text?: string): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Live top-down arena diagram showing exact player posts, Zone coverage / Man marking, Press / Tempo / Long overlays and Trailing shift. */
function pitchDiagram(q: TacticsRoom, cur: Tactics, effBonus: number): HTMLElement {
  const { s, me, nine } = q, club = PLAYABLE[me], all = crew(s, me);
  const st = styleFromTactics(club.style, cur);
  const posts = st.posts ?? club.style?.posts ?? [[-17, -6], [-17, 6], [-5, -10.5], [-7, 0], [-5, 10.5], [11, -9.5], [13, 0], [11, 9.5]];
  const line = st.line ?? 0;
  const clampX = (x: number) => Math.max(-26, Math.min(26, x));
  const men = nine.map((n, i) => {
    const m = all.find((p) => p.number === n)!;
    const [bx, by] = i === 0 ? [-28, 0] : posts[i - 1];
    const x = i === 0 ? -28 : clampX(bx + line);
    return { num: n, role: m.role, int: Math.min(99, m.attr.INT + effBonus), x, y: by };
  });

  const wrap = el('div', '', 't-pitch');
  const svg = svgEl('svg', { viewBox: '-32 -18 64 36', role: 'img', 'aria-label': `Arena formation diagram: ${cur.formation}, ${cur.strategy}, trailing ${cur.trailing}` });

  // Arena floor, borders, halfway line, goals and 4 concrete pylons
  svg.append(
    svgEl('rect', { x: -30, y: -16, width: 60, height: 32, class: 'p-floor' }),
    svgEl('line', { x1: 0, y1: -16, x2: 0, y2: 16, class: 'p-mid' }),
    svgEl('circle', { cx: 0, cy: 0, r: 4, class: 'p-mid' }),
    svgEl('rect', { x: -31.5, y: -4.2, width: 1.5, height: 8.4, class: 'p-goal own' }),
    svgEl('rect', { x: 30, y: -4.2, width: 1.5, height: 8.4, class: 'p-goal foe' }),
    ...[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([kx, ky]) => [kx * LAYOUTS.usual[0], ky * LAYOUTS.usual[1]]).map(([px, py]) => svgEl('circle', { cx: px, cy: py, r: 1.0, class: 'p-pylon' })),
  );

  // Trap & Counter low zone shading + long outlet lines
  if (cur.formation === 'trap-counter') {
    svg.append(svgEl('rect', { x: -24, y: -15, width: 16, height: 30, class: 'p-trap' }));
    for (const fwd of men.slice(6)) {
      svg.append(svgEl('line', { x1: men[4].x, y1: men[4].y, x2: fwd.x, y2: fwd.y, class: 'p-long' }));
    }
  }

  // Compact Zone coverage rings scaled by each player's INT
  if (cur.formation === 'compact-zone') {
    for (const p of men.slice(1)) {
      const r = 3.2 * zonePullFactor(p.int);
      svg.append(svgEl('circle', { cx: p.x, cy: p.y, r: r.toFixed(1), class: 'p-zone' }));
    }
  }

  // Man-to-Man ghost opponents and direct marking tethers
  if (cur.formation === 'man-to-man') {
    for (const p of men.slice(1, 6)) {
      const ox = clampX(p.x + 3.2), oy = p.y * 0.92;
      svg.append(
        svgEl('line', { x1: p.x, y1: p.y, x2: ox, y2: oy, class: 'p-mark' }),
        svgEl('circle', { cx: ox, cy: oy, r: 1.15, class: 'p-foe' }),
      );
    }
  }

  // Tempo one-timer passing triangles
  if (cur.strategy === 'tempo') {
    const links: [number, number][] = [[4, 6], [4, 7], [4, 8], [6, 7], [7, 8]];
    for (const [a, b] of links) {
      svg.append(svgEl('line', { x1: men[a].x, y1: men[a].y, x2: men[b].x, y2: men[b].y, class: 'p-tempo' }));
    }
  }

  // Pack Press: 2 men hunting a ball carrier high up the floor
  if (cur.strategy === 'pack-press') {
    const cx = 8, cy = 0;
    svg.append(
      svgEl('circle', { cx, cy, r: 1.4, class: 'p-foe hot' }),
      svgEl('line', { x1: men[6].x, y1: men[6].y, x2: cx, y2: cy, class: 'p-press' }),
      svgEl('line', { x1: men[7].x, y1: men[7].y, x2: cx, y2: cy, class: 'p-press' }),
    );
  }

  // Trailing Plan indicator (amber shift arrows when behind)
  if (cur.trailing === 'unleash-pack') {
    for (const p of [men[3], men[4], men[5]]) {
      svg.append(svgEl('line', { x1: p.x + 1.5, y1: p.y, x2: clampX(p.x + 6), y2: p.y, class: 'p-trail' }));
    }
  } else if (cur.trailing === 'direct-play') {
    svg.append(
      svgEl('line', { x1: men[4].x, y1: men[4].y, x2: 26, y2: -3, class: 'p-trail long' }),
      svgEl('line', { x1: men[4].x, y1: men[4].y, x2: 26, y2: 3, class: 'p-trail long' }),
    );
  }

  // Starting Nine dots (cyan ring for high-INT >= 75)
  for (const p of men) {
    const g = svgEl('g', { class: p.int >= 75 ? 'p-man hi' : 'p-man' });
    g.append(
      svgEl('circle', { cx: p.x, cy: p.y, r: 1.85 }),
      svgEl('text', { x: p.x, y: p.y + 0.65, 'text-anchor': 'middle' }, String(p.num)),
    );
    svg.append(g);
  }

  wrap.append(svg);
  return wrap;
}

export interface TacticsRoom {
  s: Season; me: Club; single: boolean; nine: number[];
  button(text: string, go: () => void, cls?: string): HTMLElement;
  set(patch: Partial<Tactics>): void;
}

/** One choice, in words anybody reads at a glance: what the men do, what it brings, what it costs. */
interface Option<T extends string> { value: T; name: string; say: string; up?: string; down?: string; /** Closed: a starter is hurt. */ shut?: boolean; /** Open, and worth nothing with this plan. */ idle?: boolean }

export const FORMATION_OPTIONS: Option<Formation>[] = [
  { value: 'compact-zone', name: 'Compact Zone', say: 'We slide with the ball.', up: 'Keeper’s INT counts double.', down: 'Low INT slides less.' },
  { value: 'man-to-man', name: 'Man-to-Man', say: 'One marker for each opponent.', down: 'Keeper’s INT counts once.' },
  { value: 'trap-counter', name: 'Trap & Counter', say: 'Five wait low, three stay high.', up: 'Fewer goals against, less wear.', down: 'Fewer shots.' },
];

export const STRATEGY_OPTIONS: Option<BaseStrategy>[] = [
  { value: 'balanced', name: 'Balanced', say: 'One man goes to the carrier.', up: 'No cost, no bonus.' },
  { value: 'tempo', name: 'Tempo', say: 'We shoot the pass as it comes.', up: 'Wears out a press.', down: 'Tires us otherwise.' },
  { value: 'pack-press', name: 'Pack Press', say: 'Two men on the carrier, always.', up: 'More tackles.', down: 'Costs a lot of breath.' },
];

export const TRAILING_OPTIONS: Option<TrailingPlan>[] = [
  { value: 'hold-shape', name: 'Hold Shape', say: 'We change nothing.', up: 'Saves breath.' },
  { value: 'unleash-pack', name: 'Unleash Pack', say: 'We step up, two on the carrier.', up: 'More tackles.', down: 'Costs some breath.' },
  { value: 'direct-play', name: 'Direct Play', say: 'We step up and throw long.', up: 'Costs no breath.' },
];

const rest = (r: { played: number; spared: number }): string => `+${r.played} energy, bench +${r.spared}.`;
export const TRAINING_OPTIONS: Option<TrainingSession>[] = [
  { value: 'rest', name: 'Rest', say: 'They recover.', up: rest(REST) },
  { value: 'film-room', name: 'Film Room', say: 'They study all night.', up: `+${TACTICS.filmRoomInt} INT next match.`, down: rest(REST_FILM) },
  { value: 'pack-drill', name: 'Pack Drill', say: 'They bond.', up: 'More Chemistry.', down: rest(REST_FIELD) },
  { value: 'conditioning', name: 'Conditioning', say: 'They run.', up: 'Pressing costs less.', down: rest(REST_FIELD) },
];

/** What the men will really do this week: a session on the floor waits for nine healthy starters. */
export const weekOf = (t: Tactics, fitField: boolean): TrainingSession => (t.training && (!isFieldTraining(t.training) || fitField) ? t.training : 'rest');
/** The nine who start are all fit. */
export function fitNine(s: Season, me: Club, nine: number[]): boolean { const st = states(s, me); return nine.every((n) => st[n] === 'fit'); }
/** The plan in a few words, with the session of the week when there is one to come. */
export function shortPlanLabel(t: Tactics, single: boolean, fitField: boolean): string {
  const f = FORMATION_OPTIONS.find((o) => o.value === t.formation)!.name;
  const s = STRATEGY_OPTIONS.find((o) => o.value === t.strategy)!.name;
  const week = weekOf(t, fitField), tr = !single && week !== 'rest' ? ` · ${TRAINING_OPTIONS.find((o) => o.value === week)!.name}` : '';
  return `${f} · ${s}${tr}`;
}

/** Whether anybody presses in this plan, and when. Without it, Conditioning trains for nothing. */
export const pressesIn = (own: Style | undefined, t: Tactics): 'always' | 'behind' | 'never' => { const st = styleFromTactics(own, t); return st.press ? 'always' : st.trailing?.press ? 'behind' : 'never'; };

function picker(q: TacticsRoom, cur: Tactics, fitField: boolean): HTMLElement {
  const box = el('section', '', 't-rows'), own = PLAYABLE[q.me].style, usual = defaultTactics(own);
  const row = <T extends string>(head: string, sub: string, opts: Option<T>[], active: T, prefix: string, pick: (v: T) => void, mine?: T) => {
    const d = el('div', '', 't-row'), h = el('h4', head), grid = el('div', '', `t-opts${opts.length > 3 ? ' four' : ''}`), says = el('p', '', 't-says');
    h.append(el('small', sub)); d.setAttribute('role', 'group'); d.setAttribute('aria-label', head);
    for (const o of opts) {
      const on = active === o.value, b = keyed(q.button('', () => pick(o.value), `t-opt${mine === o.value ? ' own' : ''}`), `${prefix}-${o.value}`);
      const lines = (): HTMLElement[] => [el('span', o.say), ...(o.up ? [el('span', o.up, 'up')] : []), ...(o.down ? [el('span', o.down, 'down')] : [])];
      b.setAttribute('aria-pressed', String(on)); b.append(el('b', o.name), ...lines()); if (mine === o.value) b.title = 'How your club plays by itself';
      if (o.shut) shut(b); else if (o.idle) b.classList.add('idle');
      // On a phone the buttons only carry a name: the line below speaks for the one that is chosen.
      if (on) says.append(...lines().flatMap((l) => [l, document.createTextNode(' ')]));
      grid.append(b);
    }
    d.append(h, grid, says); return d;
  };
  box.append(
    row('FORMATION', 'How we defend', FORMATION_OPTIONS, cur.formation, 'form', (formation) => q.set({ formation }), usual.formation),
    row('STRATEGY', 'How we play', STRATEGY_OPTIONS.map((o) => (o.value === 'pack-press' && own?.press ? { ...o, down: 'It is our way: little breath.' } : o)), cur.strategy, 'strat', (strategy) => q.set({ strategy }), usual.strategy),
    row('WHEN BEHIND', 'Starts by itself, stops when level', TRAILING_OPTIONS.map((o) => (o.value === 'hold-shape' && usual.trailing === 'hold-shape' ? { ...o, up: 'No cost, no bonus.' } : o)), cur.trailing, 'trail', (trailing) => q.set({ trailing }), usual.trailing),
  );
  if (!q.single) {
    const quiet = pressesIn(own, cur) === 'never';
    const week = TRAINING_OPTIONS.map((o): Option<TrainingSession> => (!fitField && isFieldTraining(o.value) ? { value: o.value, name: o.name, say: 'All nine starters must be fit.', shut: true } : quiet && o.value === 'conditioning' ? { ...o, say: 'Nothing: we do not press.', up: undefined, idle: true } : o));
    box.append(row('THIS WEEK', 'One session before the match', week, weekOf(cur, fitField), 'train', (training) => q.set({ training })));
  }
  return box;
}

/** The rival of the day: what he played last, never what he plays tonight. */
function rivalSheet(s: Season): HTMLElement {
  const c = foeOf(s), { plan, day, mood } = lastSeen(s, c), press = plan.strategy === 'pack-press';
  const [says, tone] = mood === 'trouble' ? ['Two defeats in a row: they may start to press.', 'warn']
    : mood === 'over' ? ['Pressing failed them twice: they may give it up.', 'warn']
    : press ? ['Two men on the carrier. Tempo wears them out.', 'hot']
    : day === undefined ? ['Their usual plan, until somebody sees them.', '']
    : ['One man on the carrier. Tempo would tire us.', ''];
  const box = el('section', '', `r-sheet ${tone}`), head = el('h4'); box.setAttribute('aria-label', `${CLUBS[c].short}, last known plan`);
  head.append(el('span', CLUBS[c].short), el('small', day === undefined ? 'NOT SEEN YET' : `LAST SEEN DAY ${day + 1}`));
  box.append(head, el('b', shortPlanLabel(plan, true, true)), el('p', says)); return box;
}

/** The floor, and what the plan does to the nine who start. */
function brief(q: TacticsRoom, cur: Tactics, fitField: boolean, hurtCount: number): HTMLElement {
  const { s, me, nine, single } = q, own = PLAYABLE[me].style, all = crew(s, me), chem = chemistry(s, me, nine), usual = defaultTactics(own);
  const raw = Math.round(nine.reduce((sum, n) => sum + all.find((p) => p.number === n)!.attr.INT, 0) / nine.length);
  const week: TrainingSession = single ? 'rest' : weekOf(cur, fitField), film = week === 'film-room' ? TACTICS.filmRoomInt : 0;
  const when = pressesIn(own, cur), load = when === 'never' ? 1 : pressLoadOf(chem, week, pressShareOf(own, styleFromTactics(own, cur))), high = load >= 1.45;

  const panel = el('section', '', 'panel-steel tactics-brief'), key = el('p', '', 't-key');
  key.append(el('i', '●', 'k-int'), document.createTextNode(' Reads the game (INT 75 or more). '), el('i', '◥', 'k-own'), document.createTextNode(' How your club plays by itself.'));
  const box = el('div', '', 't-nine'); box.append(el('h4', 'YOUR NINE'));
  const bar = (name: string, now: number, says: string, tone = '') => { const d = el('div', '', `t-bar ${tone}`), u = el('u'), i = el('i'); i.style.width = `${Math.max(3, Math.min(100, now))}%`; u.append(i); d.append(el('span', name), u, el('b', says)); box.append(d); };
  bar('INT', raw + film, film ? `${raw} › ${raw + film}` : String(raw), film ? 'good' : '');
  bar('Chemistry', chem, String(chem));
  bar('Breath spent', ((load - 1) / TACTICS.alphaPress) * 80, high ? 'HIGH' : when === 'never' ? 'LOW' : 'SOME', high ? 'bad' : when === 'never' ? '' : 'low');
  if (!single) { const r = isFieldTraining(week) ? REST_FIELD : week === 'film-room' ? REST_FILM : REST; bar('Recovery', r.played, `+${r.played}`, r.played < REST.played ? 'low' : ''); }

  const away = [cur.formation !== usual.formation, cur.strategy !== usual.strategy, cur.trailing !== usual.trailing].filter(Boolean).length;
  const [says, warn] = !single && !fitField ? [`${hurtCount} hurt in your nine: only REST and FILM ROOM are open.`, true]
    : week === 'conditioning' && when === 'never' ? ['No press here: CONDITIONING changes nothing.', true]
    : when === 'always' && high ? ['Two men all night: short of breath.', true]
    : week === 'film-room' ? ['Sharper for this match, tired for the next one.', false]
    : !away ? ['This is how your club plays by itself.', false]
    : [`${away} of 3 choices leave the habits of your club.`, false];
  // In a career the rival takes the room of what the amber corners already say. A warning always has its place.
  const sheet = !single && today(s)[0].includes(ours(s)) ? rivalSheet(s) : undefined;
  if (warn || !sheet) box.append(el('p', says as string, `t-verdict${warn ? ' warn' : ''}`));
  if (sheet) panel.classList.add('sheeted');
  panel.append(...(sheet ? [sheet] : []), pitchDiagram(q, cur, film), ...(sheet && warn ? [] : [key]), box);
  return panel;
}

export function tacticsRoom(q: TacticsRoom): HTMLElement[] {
  const { s, me, nine } = q, club = PLAYABLE[me], cur: Tactics = s.tactics ?? defaultTactics(club.style);
  const all = crew(s, me), st = states(s, me);
  const starters = nine.map((n) => ({ ...all.find((p) => p.number === n)!, hurt: st[n] !== 'fit' }));
  const fitField = canRunFieldTraining(starters), hurtCount = starters.filter((p) => p.hurt).length;
  return [picker(q, cur, fitField), brief(q, cur, fitField, hurtCount)];
}
