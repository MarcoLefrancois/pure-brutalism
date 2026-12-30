import { chemistry } from '../core/bond';
import { PLAYABLE } from '../core/invited';
import { crew } from '../core/purse';
import { lastSeen, type Seen } from '../core/rival-plan';
import { CLUBS, REST, side, states, type Club, type Season } from '../core/season';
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
  pressesNow,
  styleFromTactics,
  zonePullFactor,
  type BaseStrategy,
  type Formation,
  type Tactics,
  type TrailingPlan,
  type TrainingSession,
} from '../core/tactics';
import { el, keyed } from './parts';
import { face } from './versus';

/** GAME PLAN: my nine on the floor, playing the choice under the cursor before I take it, and the four choices beside them. */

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

export type Row = 'formation' | 'strategy' | 'trailing' | 'training';
/** The choice under the cursor. */
export interface Look { row: Row; value: string }
const PREFIX: Record<Row, string> = { formation: 'form', strategy: 'strat', trailing: 'trail', training: 'train' };
const HEADS: [Row, string, string][] = [['formation', 'Formation', 'How we defend'], ['strategy', 'Strategy', 'How we play'], ['trailing', 'When behind', 'By itself, until level'], ['training', 'This week', 'One session']];

/** The choices of a row, in the words that are true for this club with this plan. */
export function choicesOf(own: Style | undefined, cur: Tactics, fitField: boolean, row: Row): Option<string>[] {
  if (row === 'formation') return FORMATION_OPTIONS;
  if (row === 'strategy') return STRATEGY_OPTIONS.map((o) => (o.value === 'pack-press' && own?.press ? { ...o, down: 'It is our way: little breath.' } : o));
  if (row === 'trailing') return TRAILING_OPTIONS.map((o) => (o.value === 'hold-shape' && defaultTactics(own).trailing === 'hold-shape' ? { ...o, up: 'No cost, no bonus.' } : o));
  const quiet = pressesIn(own, cur) === 'never';
  return TRAINING_OPTIONS.map((o) => (!fitField && isFieldTraining(o.value) ? { ...o, shut: true } : quiet && o.value === 'conditioning' ? { ...o, say: 'Nothing: we do not press.', up: undefined, idle: true } : o));
}

/** What the floor shows, in metres: my goal at -30, theirs at 30. The places are those of the match; the carrier and the runs toward him are a picture of what the plan asks. */
export interface Scene { men: [number, number][]; carrier?: [number, number]; /** Who goes to him, the nearest first. */ hunters: number[]; behind: boolean; week: boolean }
export function sceneOf(own: Style | undefined, plan: Tactics, row: Row): Scene {
  const st = styleFromTactics(own, plan), behind = row === 'trailing', week = row === 'training', line = st.line ?? 0;
  // Two metres hardly show on a floor of sixty: when we are behind, the step up is drawn twice as long.
  const step = line + (behind ? 2 * ((st.trailing?.line ?? line) - line) : 0);
  const men: [number, number][] = [[-27, 0], ...st.posts!.map(([x, y]): [number, number] => [Math.max(-22, Math.min(22, x + step)), y])];
  if (week || (plan.strategy === 'tempo' && !behind)) return { men, hunters: [], behind, week };
  const carrier: [number, number] = [20, -7.5], far = (i: number) => Math.hypot(men[i][0] - carrier[0], men[i][1] - carrier[1]);
  const hunters = men.map((_, i) => i).slice(1).sort((a, b) => far(a) - far(b)).slice(0, pressesNow(st, behind) ? 2 : 1);
  for (const [k, i] of hunters.entries()) { const [x, y] = men[i], part = hunters.length > 1 ? 0.45 : 0.3; men[i] = [x + (carrier[0] - x) * part, y + (carrier[1] + (k ? 6 : 1) - y) * part]; }
  return { men, carrier, hunters, behind, week };
}

/** Something that takes room on the floor: its middle, and how wide and high it is. */
export interface Block { x: number; y: number; w: number; h: number }
/** Nobody covers anybody. Each keeps his place if it is free, or takes the nearest one that is. The first of the list are placed first. */
export function spread(l: Block[], W: number, H: number): Block[] {
  const put: Block[] = [], hold = (v: number, half: number, top: number) => Math.max(half, Math.min(top - half, v));
  for (const b of l) {
    const x = hold(b.x, b.w / 2, W), y = hold(b.y, b.h / 2, H), xs = [x], ys = [y];
    for (const q of put) { const dx = (q.w + b.w) / 2 + 1, dy = (q.h + b.h) / 2 + 1; xs.push(q.x - dx, q.x + dx); ys.push(q.y - dy, q.y + dy); }
    const free = (u: number, v: number) => u >= b.w / 2 && u <= W - b.w / 2 && v >= b.h / 2 && v <= H - b.h / 2 && put.every((q) => Math.abs(q.x - u) >= (q.w + b.w) / 2 || Math.abs(q.y - v) >= (q.h + b.h) / 2);
    let best = { x, y }, near = Infinity;
    for (const u of xs) for (const v of ys) { const d = Math.hypot(u - x, v - y); if (d < near && free(u, v)) { near = d; best = { x: u, y: v }; } }
    put.push({ ...b, ...best });
  }
  return put;
}

/** What is said of the rival, and of Tempo against him: what he played last, never what he plays tonight. */
export function rivalWords(c: Club, { plan, day, mood }: Seen): { did: string; says: string; tempo: string; tone: 'good' | 'bad' | 'maybe' } {
  const press = plan.strategy === 'pack-press', did = day === undefined ? 'not seen yet' : press ? 'pressed' : `played ${STRATEGY_OPTIONS.find((o) => o.value === plan.strategy)!.name}`;
  const shape = `${day === undefined ? 'Usually' : `Day ${day + 1},`} ${FORMATION_OPTIONS.find((o) => o.value === plan.formation)!.name}.`;
  const [says, tempo, tone] = mood === 'trouble' ? ['Two defeats in a row: they may start to press.', 'May press', 'maybe'] as const
    : mood === 'over' ? ['Pressing failed them twice: they may give it up.', 'May stop', 'maybe'] as const
    : press && PLAYABLE[c].style?.press ? ['Pressing is their way: they hardly tire of it.', 'A small edge', 'maybe'] as const
    : press ? ['Tempo wears them out.', 'Beats a press', 'good'] as const
    : ['Tempo would tire us.', 'No press to beat', 'bad'] as const;
  return { did, says: `${shape} ${says}`, tempo, tone };
}

export interface TacticsRoom {
  s: Season; me: Club; single: boolean; nine: number[]; /** Whom we meet. Nobody when the day is not ours. */ foe?: Club;
  button(text: string, go: () => void, cls?: string): HTMLElement;
  set(patch: Partial<Tactics>): void;
}

/** `look` plays a choice on the floor, by its key; `fresh` says the plan has changed. */
export function tacticsRoom(q: TacticsRoom): { root: HTMLElement; rival?: HTMLElement; look(key: string): void; fresh(): void } {
  const { s, me, nine, single, foe } = q, own = PLAYABLE[me].style, all = crew(s, me), st = states(s, me), usual = defaultTactics(own), chem = chemistry(s, me, nine), now = (): Tactics => s.tactics ?? usual;
  const men = nine.map((n) => all.find((p) => p.number === n)!), hurt = men.filter((p) => st[p.number] !== 'fit').length, fitField = canRunFieldTraining(men.map((p) => ({ hurt: st[p.number] !== 'fit' }))), mean = Math.round(men.reduce((n, p) => n + p.attr.INT, 0) / men.length);
  const root = el('section', '', 'planning'), floor = el('div', '', 'pl-floor'), says = el('div', '', 'pl-says'), calls = el('div', '', 'pl-calls'), sums = el('div', '', 'pl-sums'), art = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); root.dataset.club = String(me); art.setAttribute('aria-hidden', 'true'); says.setAttribute('aria-live', 'polite');
  let at: Look = { row: 'formation', value: now().formation };
  const valueOf = (t: Tactics, row: Row): string => (row === 'training' ? weekOf(t, fitField) : t[row]);

  // The rival, in the lintel.
  const words = !single && foe !== undefined ? rivalWords(foe, lastSeen(s, foe)) : undefined; let rival: HTMLElement | undefined; const star = foe === undefined ? undefined : side(s, foe).members[7].name!;
  if (words && foe !== undefined) { rival = el('div', '', 'pl-rival'); rival.dataset.club = String(foe); const pic = el('i'), b = el('b'); pic.style.backgroundImage = `url("${face(star!, foe, s)}")`; b.append(el('span', CLUBS[foe].short), ` ${words.did}`); rival.append(pic, b, el('p', words.says)); rival.setAttribute('aria-label', `${CLUBS[foe].short}, last known plan`); }

  // The floor. The same nine stay on it all along, so that they walk from one plan to the next.
  floor.append(art, el('i', '', 'pl-goal'), el('i', '', 'pl-goal far'));
  const figures = men.map((p) => { const e = el('div', '', 'pl-man'), pic = el('i'); pic.style.backgroundImage = `url("${face(p.name!, me, s)}")`; e.append(pic, el('em'), el('b', p.name)); floor.append(e); return e; });
  const ball = el('div', '', 'pl-carrier'), his = el('i'); if (star && foe !== undefined) his.style.backgroundImage = `url("${face(star, foe, s)}")`; ball.append(his); floor.append(ball);

  // The four choices.
  const buttons: { row: Row; value: string; b: HTMLElement; tag?: HTMLElement }[] = [];
  for (const [row, head, sub] of HEADS) {
    if (row === 'training' && single) continue;
    const d = el('div', '', 'pl-row'), h = el('h3', head), group = el('div', '', 'pl-opts'), closed = row === 'training' && !fitField; h.append(el('small', closed ? `${hurt} hurt: no drills` : sub, closed ? 'warn' : '')); d.dataset.row = row; group.setAttribute('role', 'group'); group.setAttribute('aria-label', head);
    for (const o of choicesOf(own, now(), fitField, row)) {
      const b = keyed(q.button('', () => { at = { row, value: o.value }; q.set({ [row]: o.value } as Partial<Tactics>); fresh(); }, `pl-opt${row !== 'training' && usual[row] === o.value ? ' own' : ''}`), `${PREFIX[row]}-${o.value}`); b.append(el('span', o.name)); if (b.classList.contains('own')) b.title = 'What your club does by itself';
      if (o.value === 'tempo' && words) { const e = el('em', '', words.tone), [first, rest] = words.tempo.split(' to beat'); e.append(first); if (rest !== undefined) e.append(el('span', ' to beat')); b.append(e); } buttons.push({ row, value: o.value, b }); group.append(b);
    }
    d.append(h, group); calls.append(d);
  }
  calls.append(sums); root.append(floor, says, calls);

  /** The plan with the choice under the cursor in it. */
  const tried = (): Tactics => ({ ...now(), training: weekOf(now(), fitField), [at.row]: at.value });
  function play(): void {
    const plan = tried(), week: TrainingSession = single ? 'rest' : weekOf(plan, fitField), film = week === 'film-room' ? TACTICS.filmRoomInt : 0, W = floor.clientWidth, H = floor.clientHeight, back = isFieldTraining(week) ? REST_FIELD : week === 'film-room' ? REST_FILM : REST;
    const o = choicesOf(own, plan, fitField, at.row).find((v) => v.value === at.value)!, line = el('p', '', ''); line.append(el('span', o.say)); if (o.up) line.append(' ', el('span', o.up, 'up')); if (o.down) line.append(' ', el('span', o.down, 'down')); says.dataset.kept = String(valueOf(now(), at.row) === at.value); says.replaceChildren(el('b', o.name), line);
    const when = pressesIn(own, plan), load = (when === 'never' ? 1 : pressLoadOf(chem, week, pressShareOf(own, styleFromTactics(own, plan)))) * (/* As in the match: Tempo costs breath when nobody presses. */ plan.strategy === 'tempo' && words?.tone === 'bad' ? TACTICS.calmBreath : 1);
    const sum = (name: string, value: string, tone = '') => { const d = el('div'); d.append(el('span', name), el('strong', value, tone)); return d; };
    sums.replaceChildren(sum('INT', String(Math.min(99, mean + film)), film ? 'up' : ''), sum('Chemistry', String(chem)), sum('Breath spent', load >= 1.45 ? 'High' : load > 1.25 ? 'A lot' : load > 1 ? 'Some' : 'Low', load > 1.25 ? 'bad' : load > 1 ? 'down' : 'up'), ...(single ? [] : [sum('Recovery', `+${back.played}`, back.played < REST.played ? 'down' : '')]));
    if (!W || !H) return;

    const scene = sceneOf(own, plan, at.row), stands = getComputedStyle(floor).getPropertyValue('--stands').trim() === '1', k = stands ? Math.min(H / 60, W / 32) : Math.min(W / 60, H / 32);
    const place = ([x, y]: [number, number]): [number, number] => (stands ? [(y + 16) / 32 * W, (30 - x) / 60 * H] : [(x + 30) / 60 * W, (y + 16) / 32 * H]);
    // The goalkeeper and the carrier first, then who goes to him, then the wings: a wall keeps its ends.
    const marked = !scene.week && plan.formation === 'man-to-man' ? [1, 2, 3, 4, 5].filter((i) => !scene.hunters.includes(i)) : [], near = figures[0].offsetHeight, order = [0, -1, ...scene.hunters, ...scene.men.map((_, i) => i).slice(1).filter((i) => !scene.hunters.includes(i)).sort((a, b) => Math.abs(scene.men[b][1]) - Math.abs(scene.men[a][1]))].filter((i) => i >= 0 || scene.carrier);
    const box = (i: number): Block => { let [x, y] = place(i < 0 ? scene.carrier! : scene.men[i]); const e = i < 0 ? ball : figures[i]; if (scene.hunters.includes(i)) { /* Far enough from him for the run to be seen. */ const [a, b] = place(scene.carrier!), d = Math.hypot(x - a, y - b) || 1, k = Math.max(1, (2 * near) / d); x = a + (x - a) * k; y = b + (y - b) * k; } return { x, y, w: e.offsetWidth + 2, h: e.offsetHeight + 2 }; };
    // The men they mark come last: they take the room that is left.
    ball.hidden = !scene.carrier; const dot = k * 1.1, put = spread([...order.map(box), ...marked.map((i) => { const [x, y] = scene.men[i], [a, b] = place([Math.min(28, x + 6), y * 0.86]); return { x: a, y: b, w: dot * 2 + 4, h: dot * 2 + 4 }; })], W, H), spot = (i: number) => put[order.indexOf(i)], t = (figures[0].firstElementChild as HTMLElement).offsetWidth;
    figures.forEach((e, i) => { e.style.left = `${spot(i).x}px`; e.style.top = `${spot(i).y}px`; const tag = e.querySelector('em')!; tag.replaceChildren(...(!scene.week ? [] : film ? [el('span', 'INT '), `+${film}`] : [`+${back.played}`])); tag.className = film || back.played >= REST.played ? 'up' : 'down'; });
    if (scene.carrier) { ball.style.left = `${spot(-1).x}px`; ball.style.top = `${spot(-1).y}px`; }

    const n = (v: number) => v.toFixed(1), rise = (figures[0].offsetHeight - t) / 2, eye = (i: number): [number, number] => { const b = spot(i); return [b.x, b.y - (i < 0 ? 0 : rise)]; }, link = (a: [number, number], b: [number, number], cls: string) => `<line class="${cls}" x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`, round = (a: [number, number], r: number, cls: string) => `<circle class="${cls}" cx="${n(a[0])}" cy="${n(a[1])}" r="${n(r)}"/>`;
    const toward = (a: [number, number], b: [number, number], off: number, short: number, cls: string) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return d < off + short + 4 ? '' : link([a[0] + u[0] * off, a[1] + u[1] * off], [b[0] - u[0] * short, b[1] - u[1] * short], cls); };
    let d = '<defs><marker id="pl-tip" viewBox="0 0 6 6" refX="4" refY="3" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L6 3L0 6z"/></marker></defs>';
    if (!scene.week) {
      if (plan.formation === 'trap-counter') { const [a, b] = [place([-24, -16]), place([-8, 16])]; d += `<rect class="low" x="${n(Math.min(a[0], b[0]))}" y="${n(Math.min(a[1], b[1]))}" width="${n(Math.abs(a[0] - b[0]))}" height="${n(Math.abs(a[1] - b[1]))}"/>`; if (!scene.behind) for (const i of [6, 7, 8]) d += link(eye(4), eye(i), 'pass'); }
      // The better he reads the game, the more floor he covers.
      if (plan.formation === 'compact-zone') for (let i = 1; i < 9; i++) d += round(eye(i), 4.6 * k * zonePullFactor(Math.min(99, men[i].attr.INT + film)), 'zone');
      for (const [j, i] of marked.entries()) { const b = put[order.length + j], o: [number, number] = [b.x, b.y]; d += link(eye(i), o, 'mark') + round(o, dot, 'them'); }
      for (const i of scene.hunters) d += toward(eye(i), eye(-1), t * 0.62, t * 0.55, 'run');
      if (scene.behind && plan.trailing === 'direct-play') for (const y of [-3, 3]) d += link(eye(4), place([26, y]), 'run');
      if (plan.strategy === 'tempo' && !scene.behind) { const w = [4, 6, 7, 8, 4].map(eye); for (let i = 0; i < 4; i++) d += link(w[i], w[i + 1], 'pass'); const [x, y] = w[2]; d += matchMedia('(prefers-reduced-motion: reduce)').matches ? round([x + t * 0.6, y], t * 0.13, 'ball') : `<circle class="ball" r="${n(t * 0.13)}"><animateMotion dur="1.8s" repeatCount="indefinite" path="M${w.map((v) => v.map(n).join(' ')).join('L')}"/></circle>`; }
    }
    art.setAttribute('viewBox', `0 0 ${W} ${H}`); art.innerHTML = d;
  }
  function fresh(): void {
    for (const { row, value, b } of buttons) { const o = choicesOf(own, now(), fitField, row).find((v) => v.value === value)!; b.setAttribute('aria-pressed', String(valueOf(now(), row) === value)); b.classList.toggle('idle', !!o.idle); (b as HTMLButtonElement).disabled = !!o.shut; }
    play();
  }
  fresh(); new ResizeObserver(() => play()).observe(floor);
  return { root, rival, fresh, look: (key) => { const o = buttons.find((v) => v.b.dataset.key === key); if (!o || (o.row === at.row && o.value === at.value)) return; at = { row: o.row, value: o.value }; play(); } };
}
