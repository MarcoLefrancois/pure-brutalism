import { ARENA, createMatch, faceOff, type Input, type Layout, type Match } from './match';
import { play } from './session';
import { PLAYABLE } from './invited';
import { count, rows, tally, type Tally } from './tally';
import { defaultTuning, type Tuning } from './tuning';

/**
 * What no healthy match does. Set at about twice the worst of 210 matches between all six clubs, in metres and ticks:
 * bodies stay within 29.9 x 16.9, a loose ball rests 79 ticks, a man pushes 133 without moving, a match takes 14 722.
 */
export const LIMITS = { x: ARENA.halfX + 2, y: ARENA.halfY + 2, high: 8, still: 180, held: 300, loose: 480, stuck: 300, down: 300, stop: 480, whole: 30_000, kept: 20 };
export const FAULTS = {
  lost: 'Position lost', outside: 'Man outside the arena', ballOutside: 'Ball outside the arena', ballStill: 'Ball does not move', held: 'Ball never let go', loose: 'Ball nobody picks up',
  stuck: 'Man stuck', down: 'Man never gets up', stopped: 'Play never resumes', endless: 'Match never ends', error: 'Error in the game',
} as const;
export type Kind = keyof typeof FAULTS;
/** `step`: how many ticks were fed before it showed, to get back to the same instant. */
export interface Fault { kind: Kind; step: number; half: number; left: number; who?: string; x?: number; y?: number; note?: string }
/** One match nobody played. `build`, `seed`, `clubs`, `tuning` and `layout` are enough to play it again, the same to the last step. */
export interface Entry { at: string; build: string; seed: number; clubs: [string, string]; tuning?: Partial<Tuning>; /** The floor, when it is not the usual one. */ layout?: Layout; over: boolean; steps: number; half: number; score: [number, number]; numbers: Record<string, [number, number]>; faults: Fault[] }

/** Follows one match, and changes nothing in it. */
export class Watcher {
  readonly told: Tally = tally(); readonly faults: Fault[] = []; steps = 0;
  private readonly men: { x: number; y: number; stuck: number; down: number }[]; private readonly seen = new Set<string>();
  private still = 0; private held = 0; private loose = 0; private stop = 0; private phase = ''; private owner = -1; private bx = 0; private by = 0;
  constructor(private readonly m: Match) { this.men = m.players.map((p) => ({ x: p.x, y: p.y, stuck: 0, down: 0 })); }
  /** Each fault once per man: a man stuck for a minute is one fault, not three thousand. */
  private add(kind: Kind, id = -1, note?: string): void {
    const key = `${kind}|${id}|${note ?? ''}`; if (this.seen.has(key) || this.faults.length >= LIMITS.kept) return; this.seen.add(key);
    const { m } = this, p = m.players[id], at = p ?? m.ball, r = (v: number) => (Number.isFinite(v) ? Math.round(v * 10) / 10 : undefined);
    this.faults.push({ kind, step: this.steps, half: m.half, left: Math.max(0, Math.ceil(m.clock / 60)), who: p && `${m.squads[p.team].short} ${p.number}${p.name ? ` ${p.name}` : ''}`, x: r(at.x), y: r(at.y), note });
  }
  error(message: string): void { this.add('error', -1, message.slice(0, 300)); }
  /** Called after every tick, with what each man was told to do. */
  see(inputs: (Input | undefined)[]): void {
    const { m } = this, b = m.ball, live = m.phase === 'play' && m.freeze === 0; this.steps++; count(this.told, m);
    if (this.steps === LIMITS.whole) this.add('endless');
    if (m.phase !== this.phase) { this.phase = m.phase; this.stop = 0; } else if (m.phase !== 'play' && m.phase !== 'over' && ++this.stop === LIMITS.stop) this.add('stopped');
    m.players.forEach((p, i) => {
      if (p.out) return; const s = this.men[i];
      if (!Number.isFinite(p.x + p.y + p.vx + p.vy)) this.add('lost', i); else if (Math.abs(p.x) > LIMITS.x || Math.abs(p.y) > LIMITS.y) this.add('outside', i);
      if (!live) { s.stuck = 0; return; }
      s.down = p.mode === 'free' ? 0 : s.down + 1; if (s.down === LIMITS.down) this.add('down', i);
      const w = inputs[i], pushes = p.mode === 'free' && !!w && Math.hypot(w.x, w.y) > 0.5;
      if (pushes && Math.hypot(p.x - s.x, p.y - s.y) < 0.5) { if (++s.stuck === LIMITS.stuck) this.add('stuck', i); } else { s.stuck = 0; s.x = p.x; s.y = p.y; }
    });
    if (!Number.isFinite(b.x + b.y + b.z)) this.add('lost'); else if (Math.abs(b.x) > LIMITS.x || Math.abs(b.y) > LIMITS.y || b.z > LIMITS.high) this.add('ballOutside');
    if (!live) { this.still = this.held = this.loose = 0; return; }
    if (Math.hypot(b.x - this.bx, b.y - this.by) < 0.5) { if (++this.still === LIMITS.still) this.add('ballStill', b.owner); } else { this.still = 0; this.bx = b.x; this.by = b.y; }
    this.held = b.owner >= 0 && b.owner === this.owner ? this.held + 1 : 0; this.owner = b.owner; if (this.held === LIMITS.held) this.add('held', b.owner);
    this.loose = b.owner < 0 ? this.loose + 1 : 0; if (this.loose === LIMITS.loose) this.add('loose');
  }
  entry(at: string, build: string, seed: number, t: Tuning = defaultTuning): Entry {
    const { m } = this, turned = Object.fromEntries(Object.entries(t).filter(([k, v]) => v !== defaultTuning[k as keyof Tuning])) as Partial<Tuning>;
    return { at, build, seed, clubs: [m.squads[0].short, m.squads[1].short], ...(Object.keys(turned).length ? { tuning: turned } : {}), ...(m.layout ? { layout: m.layout } : {}), over: m.phase === 'over', steps: this.steps, half: m.half, score: [...m.score], numbers: Object.fromEntries(rows(this.told).map((r) => [r.name, r.of])), faults: this.faults.map((f) => ({ ...f })) };
  }
}
/** The same match again, up to the same step. Only the build that played it gives it back. */
export function rerun(e: Entry): Entry {
  const [a, b] = e.clubs.map((s) => PLAYABLE.find((c) => c.short === s)!), m = faceOff(createMatch(e.seed, [a, b], undefined, e.layout)), w = new Watcher(m), t = { ...defaultTuning, ...e.tuning };
  while (w.steps < e.steps) w.see(play(m, undefined, false, t)); return w.entry(e.at, e.build, e.seed, t);
}

export interface Sum { played: number; won: number; drawn: number; lost: number; points: number; against: number; numbers: Record<string, number> }
export interface Fixture { clubs: [string, string]; played: number; won: [number, number]; drawn: number; points: [number, number] }
/** Averages per match, for every club, and each pair of clubs whichever stood first. Matches left before the end do not count. */
export function totals(log: readonly Entry[]): { clubs: [string, Sum][]; fixtures: Fixture[] } {
  const clubs = new Map<string, Sum>(), fixtures = new Map<string, Fixture>(), order = PLAYABLE.map((c) => c.short as string);
  for (const e of log) {
    if (!e.over) continue;
    e.clubs.forEach((name, i) => {
      const s = clubs.get(name) ?? { played: 0, won: 0, drawn: 0, lost: 0, points: 0, against: 0, numbers: {} }, d = e.score[i] - e.score[1 - i]; clubs.set(name, s);
      s.played++; if (d > 0) s.won++; else if (d < 0) s.lost++; else s.drawn++; s.points += e.score[i]; s.against += e.score[1 - i]; for (const [k, v] of Object.entries(e.numbers)) s.numbers[k] = (s.numbers[k] ?? 0) + v[i];
    });
    const turn = order.indexOf(e.clubs[0]) > order.indexOf(e.clubs[1]), [x, y] = turn ? [1, 0] : [0, 1], pair: [string, string] = [e.clubs[x], e.clubs[y]], key = pair.join('|');
    const f = fixtures.get(key) ?? { clubs: pair, played: 0, won: [0, 0], drawn: 0, points: [0, 0] }; fixtures.set(key, f);
    f.played++; f.points[0] += e.score[x]; f.points[1] += e.score[y]; if (e.score[x] === e.score[y]) f.drawn++; else f.won[e.score[x] > e.score[y] ? 0 : 1]++;
  }
  for (const s of clubs.values()) { s.points /= s.played; s.against /= s.played; for (const k in s.numbers) s.numbers[k] /= s.played; }
  for (const f of fixtures.values()) f.points = [f.points[0] / f.played, f.points[1] / f.played];
  return { clubs: [...clubs].sort(([, a], [, b]) => b.won / b.played - a.won / a.played || b.points - b.against - (a.points - a.against)), fixtures: [...fixtures.values()].sort((a, b) => b.played - a.played) };
}
