import { chemistry } from '../core/bond';
import { PLAYABLE } from '../core/invited';
import { LAYOUTS } from '../core/match';
import { crew } from '../core/purse';
import { states, type Club, type Season } from '../core/season';
import {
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

  const leg = el('div', '', 't-legend');
  leg.append(
    el('span', 'ATTACK ›', 'l-atk'),
    el('span', '● Cyan ring: INT ≥ 75', 'gain'),
    el('span', cur.trailing === 'hold-shape' ? 'Steady shape' : cur.trailing === 'unleash-pack' ? '━ Amber: Trailing press' : '┅ Amber: Trailing long', 'due'),
  );
  wrap.append(svg, leg);
  return wrap;
}

export interface TacticsRoom {
  s: Season; me: Club; single: boolean; nine: number[];
  button(text: string, go: () => void, cls?: string): HTMLElement;
  set(patch: Partial<Tactics>): void;
}

interface Option<T extends string> {
  value: T; name: string; tag: string; summary: string; detail: string;
}

export const FORMATION_OPTIONS: Option<Formation>[] = [
  {
    value: 'compact-zone',
    name: 'Compact Zone',
    tag: 'High INT',
    summary: 'Disciplined zone block that slides with the ball.',
    detail: 'High-INT players slide closer with the ball, and the goalkeeper’s INT counts double on saves. Best with a high-INT keeper, Playmakers, Disruptors and Strikers.',
  },
  {
    value: 'man-to-man',
    name: 'Man-to-Man',
    tag: 'Low INT / Low Chem',
    summary: 'Direct marking across the floor, zero zone gaps.',
    detail: 'Every opponent has a marker, at neutral line height. Reliable with physical Enforcer/Tank rosters or right after a transfer when Chemistry drops.',
  },
  {
    value: 'trap-counter',
    name: 'Trap & Counter',
    tag: 'Saves Energy',
    summary: 'Low defensive zone with 3 high forwards and long outlets.',
    detail: 'Defenders hold a deep trap while three attackers stay high for long throws (+0.20 long pass bias scaled by INT). Keeps end-of-match energy high and cuts injuries.',
  },
];

export const STRATEGY_OPTIONS: Option<BaseStrategy>[] = [
  {
    value: 'balanced',
    name: 'Balanced',
    tag: '0 Stamina Cost',
    summary: 'One man closes the ball carrier; steady pace.',
    detail: 'No extra stamina load. Keeps all nine men fresh for late pushes and preserves healthy starters over a ten-match season.',
  },
  {
    value: 'tempo',
    name: 'Tempo',
    tag: 'INT + Chem',
    summary: 'Quick passing and frequent one-timers (55% base).',
    detail: 'One-timer frequency scales with each player’s INT and Team Chemistry (0.4× to 1.6×). Devastating with a cohesive, smart squad; quiet when Chemistry is low.',
  },
  {
    value: 'pack-press',
    name: 'Pack Press',
    tag: 'High Chem',
    summary: 'Two men hunt the carrier from the opening whistle.',
    detail: 'Pushes the line +2 m and doubles the ball carrier. Costs stamina only (never energy/injury drain), reduced by high Chemistry, Conditioning, and Pack Mentality. A club that presses by nature pays 15% of it.',
  },
];

export const TRAILING_OPTIONS: Option<TrailingPlan>[] = [
  {
    value: 'hold-shape',
    name: 'Hold Shape',
    tag: 'Safe',
    summary: 'Stay in your base setup even when behind.',
    detail: 'Avoids chasing the game and protects tired or injured starters. Best when you want to avoid wear in a long career.',
  },
  {
    value: 'unleash-pack',
    name: 'Unleash Pack',
    tag: 'Pack Synergy',
    summary: 'Step up and double-press the moment you fall behind.',
    detail: 'Moves the line higher and turns on double-pressing while trailing, at half the stamina cost of Pack Press. Pairs directly with Pack Mentality, which absorbs the extra stamina load and boosts tackle POW.',
  },
  {
    value: 'direct-play',
    name: 'Direct Play',
    tag: 'Long Balls',
    summary: 'Push high (+2 m) and fire long passes without double-pressing.',
    detail: 'Chases quick goals through long forward balls (+0.15) without burning defenders’ stamina. Ideal when one or two starters are already out injured.',
  },
];

export const TRAINING_OPTIONS: Option<TrainingSession>[] = [
  {
    value: 'rest',
    name: 'Rest',
    tag: '+55 / +75 Energy',
    summary: 'Standard full recovery between matches.',
    detail: 'No tactical bonus this week, maximum energy recovery after brutal matches or Rivalry Nights.',
  },
  {
    value: 'film-room',
    name: 'Film Room',
    tag: '+2 INT · Always Open',
    summary: 'Tactical video study: +2 INT for the next match.',
    detail: 'Available even with injured starters. Trades 5 energy of recovery (+50 / +70). Sharpens Zone sliding, one-timers, decision speed and goalkeeper reactions.',
  },
  {
    value: 'pack-drill',
    name: 'Pack Drill',
    tag: '+1 Bond · 9/9 Fit',
    summary: 'Full-squad cohesion drill (+1 bond between starters).',
    detail: 'Rebuilds Team Chemistry faster after a transfer or scandal. Trades 10 energy of recovery (+45 vs +55, zero injury risk). Requires all 9 dressed starters healthy.',
  },
  {
    value: 'conditioning',
    name: 'Conditioning',
    tag: '−15% Press · 9/9 Fit',
    summary: 'High-tempo cardio that cuts press stamina load by 15%.',
    detail: 'Lets the squad sustain Pack Press or Unleash Pack longer next match. Trades 10 energy of recovery (+45 vs +55, zero injury risk). Requires all 9 dressed starters healthy.',
  },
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

function picker(q: TacticsRoom, cur: Tactics, fitField: boolean, hurtCount: number): HTMLElement {
  const box = el('section', '', 'panel-steel tactics-pick');
  const activeTrain = weekOf(cur, fitField);

  const group = <T extends string>(
    head: string,
    sub: string,
    opts: Option<T>[],
    active: T,
    keyPrefix: string,
    pick: (v: T) => void,
    locked?: (v: T) => boolean,
    badge?: HTMLElement,
  ) => {
    const sec = el('div', '', 't-group'), top = el('div', '', 't-head'), grid = el('div', '', `t-grid c${opts.length}`);
    top.append(el('h4', head), badge ?? el('small', sub));
    for (const o of opts) {
      const dis = !!locked?.(o.value);
      const b = keyed(q.button('', () => pick(o.value), 't-card'), `${keyPrefix}-${o.value}`);
      b.setAttribute('aria-pressed', String(active === o.value));
      const row = el('span', '', 't-top');
      row.append(el('b', o.name), el('em', dis ? 'LOCKED' : o.tag, dis ? 'loss' : ''));
      b.append(row, el('small', dis ? 'Requires all 9 dressed starters healthy.' : o.summary));
      if (dis) shut(b);
      grid.append(b);
    }
    sec.append(top, grid);
    return sec;
  };

  box.append(
    group('FORMATION', 'Driven by each player’s INT', FORMATION_OPTIONS, cur.formation, 'form', (formation) => q.set({ formation })),
    group('BASE STRATEGY', 'Driven by Team Chemistry & stamina', STRATEGY_OPTIONS, cur.strategy, 'strat', (strategy) => q.set({ strategy })),
    group('TRAILING PLAN', 'Triggers automatically when behind', TRAILING_OPTIONS, cur.trailing, 'trail', (trailing) => q.set({ trailing })),
  );

  if (!q.single) {
    const status = el('small', fitField ? '9/9 STARTERS FIT' : `${hurtCount} HURT · FILM ROOM OR REST ONLY`, fitField ? 'gain' : 'due');
    box.append(
      group('WEEKLY TRAINING', '', TRAINING_OPTIONS, activeTrain, 'train', (training) => q.set({ training }), (v) => !fitField && isFieldTraining(v), status),
    );
  }
  return box;
}

function brief(q: TacticsRoom, cur: Tactics, fitField: boolean, hurtCount: number): HTMLElement {
  const { s, me, nine, single } = q, club = PLAYABLE[me], all = crew(s, me);
  const chem = chemistry(s, me, nine);
  const rawInt = Math.round(nine.reduce((sum, n) => sum + all.find((p) => p.number === n)!.attr.INT, 0) / nine.length);
  const activeTrain: TrainingSession = single ? 'rest' : weekOf(cur, fitField);
  const effInt = rawInt + (activeTrain === 'film-room' ? TACTICS.filmRoomInt : 0);
  const st = styleFromTactics(club.style, cur), presses = st.press || st.trailing?.press, load = presses ? pressLoadOf(chem, activeTrain, pressShareOf(club.style, st)) : 1;

  const formOpt = FORMATION_OPTIONS.find((o) => o.value === cur.formation)!;
  const stratOpt = STRATEGY_OPTIONS.find((o) => o.value === cur.strategy)!;
  const trailOpt = TRAILING_OPTIONS.find((o) => o.value === cur.trailing)!;
  const trainOpt = TRAINING_OPTIONS.find((o) => o.value === activeTrain)!;

  const panel = el('section', '', 'panel-steel dossier tactics-brief');
  panel.append(el('h3', 'TACTICAL BRIEF', 'head well'), pitchDiagram(q, cur, activeTrain === 'film-room' ? TACTICS.filmRoomInt : 0));

  const facts = el('dl', '', 'facts');
  const fact = (k: string, v: string, cls = '') => { const d = el('div'); d.append(el('dt', k), el('dd', v, cls)); facts.append(d); };
  fact('Team INT', activeTrain === 'film-room' ? `${rawInt} › ${effInt} (+${TACTICS.filmRoomInt})` : String(rawInt), effInt >= 72 ? 'gain' : '');
  fact('Team Chemistry', String(chem), chem >= 80 ? 'gain' : chem < 60 ? 'due' : '');
  fact('Goalkeeper INT', cur.formation === 'man-to-man' ? '×1 on saves' : '×2 on saves', cur.formation !== 'man-to-man' && effInt >= 72 ? 'gain' : '');
  fact('Press Stamina Load', `×${load.toFixed(2)} (0 injury drain)`, load <= 1.45 ? 'gain' : load >= 1.75 ? 'due' : '');
  if (!single) fact('Starting Nine', fitField ? '9/9 Fit · All drills open' : `${hurtCount} Hurt · Film Room / Rest`, fitField ? 'gain' : 'due');

  const explain = el('div', '', 't-notes');
  const note = (k: string, title: string, text: string) => {
    const d = el('div', '', 't-note');
    d.append(el('span', k, 't-kicker'), el('b', title), el('p', text));
    explain.append(d);
  };
  note('FORMATION', formOpt.name, formOpt.detail);
  note('BASE STRATEGY', stratOpt.name, stratOpt.detail);
  note('TRAILING PLAN', trailOpt.name, trailOpt.detail);
  if (!single) note('WEEKLY TRAINING', trainOpt.name, trainOpt.detail);

  const syn = el('div', '', 'alert calm');
  syn.append(
    el('h4', club.synergy ? `${club.short} · ${club.synergy.toUpperCase()}` : club.short),
    el('p', club.synergy === 'Pack Mentality'
      ? 'While behind, Pack Mentality boosts stamina recovery, tackle POW and hit resistance — directly cushioning Unleash Pack or Pack Press without risking injuries.'
      : 'Match your Formation to your starters’ INT and your Base Strategy to your Team Chemistry.'),
  );

  panel.append(facts, explain, syn);
  return panel;
}

export function tacticsRoom(q: TacticsRoom): HTMLElement[] {
  const { s, me, nine } = q, club = PLAYABLE[me], cur: Tactics = s.tactics ?? defaultTactics(club.style);
  const all = crew(s, me), st = states(s, me);
  const starters = nine.map((n) => ({ ...all.find((p) => p.number === n)!, hurt: st[n] !== 'fit' }));
  const fitField = canRunFieldTraining(starters), hurtCount = starters.filter((p) => p.hurt).length;
  return [picker(q, cur, fitField, hurtCount), brief(q, cur, fitField, hurtCount)];
}
