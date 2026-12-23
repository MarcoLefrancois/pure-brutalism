import { aiInputs } from '../core/ai';
import { createMatch, step, type Input, type Match } from '../core/match';
import { change, obey, type Orders } from '../core/orders';
import { ANVIL, BOILERMEN, type Member, type Squad } from '../core/squads';
import { Watcher } from '../core/watch-log';
import { captain, naive } from './scripts';

/** What came back for one turn. `refused`: orders dropped, in plain words. `failed`: nothing usable, the orders before go on. */
export interface Answer { orders?: Orders; say?: string; refused?: string[]; failed?: 'late' | 'unreadable' | 'error'; tokens?: [read: number, written: number]; cost?: number; /** What the gateway itself said the call cost. */ billed?: number; ms?: number }
export type Kind = 'ai' | 'naive' | 'captain' | 'model';
export interface Side { kind: Kind; model?: string; sheet?: string }
export interface Turn extends Answer { step: number; team: 0 | 1 }
/** Everything a match needs to be played again without asking anybody. `every`: ticks of play between two turns. */
export interface MatchFile { version: 1; at: string; build: string; seed: number; every: number; sides: [Side, Side]; turns: Turn[]; end: { score: [number, number]; steps: number; rng: number }; faults: string[]; numbers: Record<string, [number, number]>; stand: [number, number] }
export type Ask = (m: Match, team: 0 | 1, last: Turn | undefined) => Promise<Answer> | Answer;

/** The red side plays the Boilermen's roles, attributes and places, man for man, under the names and numbers its armour is painted with. */
const RED = [1, 2, 4, 3, 5, 6, 7, 8, 9], RED_BENCH = [10, 11, 12];
const dress = (l: Member[], numbers: number[]): Member[] => l.map((q, i) => { const r = [...ANVIL.members, ...ANVIL.bench!].find((o) => o.number === numbers[i])!; return { ...q, number: r.number, name: r.name, from: r.from }; });
/** Two equal sides: nothing belongs to a club but its colours and its names. */
export const EVEN: [Squad, Squad] = [{ ...BOILERMEN, synergy: undefined }, { ...ANVIL, synergy: undefined, members: dress(BOILERMEN.members, RED), bench: dress(BOILERMEN.bench!, RED_BENCH) }];
/** Sentences on the screen: no longer than this. */
export const SAY = 80;

/** One match with orders, step by step. Played live or from its file, it goes through here, so that it comes out the same. */
export class Game {
  readonly m: Match; steps = 0; readonly orders: [Orders, Orders] = [{ men: {} }, { men: {} }];
  private last = 0; private fresh = true; private readonly scripts: (ReturnType<typeof naive> | undefined)[];
  constructor(seed: number, readonly every: number, readonly sides: [Side, Side]) {
    this.m = createMatch(seed, EVEN); this.scripts = sides.map((s) => (s.kind === 'naive' ? naive() : undefined)); this.m.bossed = [this.ordered(0), this.ordered(1)];
  }
  ordered(team: 0 | 1): boolean { const k = this.sides[team].kind; return k === 'captain' || k === 'model'; }
  /** Time for new orders: play is on again, or has been on long enough. */
  get due(): boolean { return this.m.phase === 'play' && this.m.freeze === 0 && (this.fresh || this.m.gate - this.last >= this.every); }
  turned(): void { this.fresh = false; this.last = this.m.gate; }
  /** Gives a team its new orders, and says which changes the bench refused. */
  tell(team: 0 | 1, orders: Orders): string[] { this.orders[team] = orders; return change(this.m, team, orders).map((c) => `change ${c.out} for ${c.on}: not possible`); }
  advance(): Input[] {
    const { m } = this; m.active = -1; const inputs = aiInputs(m);
    for (const team of [0, 1] as const) if (this.ordered(team)) obey(m, team, this.orders[team], inputs); else this.scripts[team]?.(m, team, inputs);
    step(m, inputs); this.steps++; if (m.phase !== 'play') this.fresh = true; return inputs;
  }
}

/** How far up the floor the outfield players of each side stand, on average, in their own frame. */
class Stand { private sum = [0, 0]; private n = [0, 0]; see(m: Match): void { if (m.phase !== 'play') return; for (const p of m.players) if (p.role !== 'Goalkeeper' && !p.out) { this.sum[p.team] += p.x * ((p.team === 0) === (m.half === 1) ? 1 : -1); this.n[p.team]++; } } get mean(): [number, number] { return [0, 1].map((t) => Math.round((this.sum[t] / (this.n[t] || 1)) * 10) / 10) as [number, number]; } }

/** Plays a whole match. The clock of the match stands still while a side is asked, and neither hears the other. */
export async function playMatch(o: { seed: number; every: number; sides: [Side, Side]; build: string; at: string; ask?: Ask; asked?: (t: Turn, m: Match) => void }): Promise<MatchFile> {
  const g = new Game(o.seed, o.every, o.sides), turns: Turn[] = [], last: (Turn | undefined)[] = [], w = new Watcher(g.m), stand = new Stand();
  while (g.m.phase !== 'over') {
    if (g.due) {
      const teams = ([0, 1] as const).filter((t) => g.ordered(t));
      const said = await Promise.all(teams.map((t): Promise<Answer> | Answer => (o.sides[t].kind === 'captain' ? captain(g.m, t) : o.ask!(g.m, t, last[t]))));
      teams.forEach((team, i) => {
        const a = said[i], no = a.orders ? g.tell(team, a.orders) : [], refused = [...(a.refused ?? []), ...no];
        const t: Turn = { step: g.steps, team, ...a, say: a.say?.slice(0, SAY), ...(refused.length ? { refused } : {}) }; turns.push(t); last[team] = t; o.asked?.(t, g.m);
      });
      g.turned();
    }
    w.see(g.advance()); stand.see(g.m);
  }
  const e = w.entry(o.at, o.build, o.seed);
  return { version: 1, at: o.at, build: o.build, seed: o.seed, every: o.every, sides: o.sides, turns, end: ending(g), faults: e.faults.map((f) => `${f.kind} ${f.who ?? ''}`.trim()), numbers: e.numbers, stand: stand.mean };
}
export const ending = (g: Game): MatchFile['end'] => ({ score: [...g.m.score], steps: g.steps, rng: g.m.rng });

/** A match file on its way through the engine again. `next` plays one step and returns the turns that were given just before it. */
export class Rerun {
  readonly g: Game; private at = 0;
  constructor(readonly file: MatchFile) { this.g = new Game(file.seed, file.every, file.sides); }
  next(): Turn[] {
    const now: Turn[] = []; while (this.file.turns[this.at]?.step === this.g.steps) { const t = this.file.turns[this.at++]; if (t.orders) this.g.tell(t.team, t.orders); now.push(t); }
    this.g.advance(); return now;
  }
  /** Did it come out as written? Only the build that played it gives it back. */
  get faithful(): boolean { return JSON.stringify(ending(this.g)) === JSON.stringify(this.file.end); }
}
