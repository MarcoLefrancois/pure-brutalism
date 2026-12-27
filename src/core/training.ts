import { aiInputs } from './ai';
import { SHOWSTOPPER } from './links';
import { ARENA, BREAKER, createMatch, faceOff, heldBy, NO_INPUT, step, type GameEvent, type Input, type Match } from './match';
import { chooseActive } from './session';
import { LEVELS } from './skill';
import { defaultTuning, type Tuning } from './tuning';

/** Words for the buttons, in this order: pass, shoot, tackle, slide, Link-Up. */
export type Keys = readonly [string, string, string, string, string];
type Spot = readonly [id: number, x: number, y: number];
interface Task {
  /** What to do, in a sentence or two. */ say(k: Keys): string; need: number;
  /** Who is on the floor, mine first: the one I play leads the list. */ men: readonly Spot[]; ball: number;
  /** I keep the same man, whoever has the ball. */ fixed?: boolean; /** Nobody has the ball: it starts with a drop, and one drop is one attempt. */ drop?: boolean; /** It only counts if I steer. */ aim?: boolean;
  /** How far this tick takes me. */ earns(m: Match, e: GameEvent, t: Training): number;
  /** Read off the match instead of counted. */ state?(m: Match): number;
  /** What the others do. Without it: the team-mates find room by themselves, the opponents play. */ order?(m: Match, id: number): Input;
}
export interface Drill { name: string; tasks: readonly Task[] }

const KEEPER: Spot = [9, 28, 0];
const pair: readonly Spot[] = [[4, 2, 0], [7, 8, -6], [8, 8, 6], KEEPER];
/** From one side to the other in straight lines, once every 284 ticks: a sine is not the same number in every browser. */
export const weave = (tick: number): number => { const k = (tick / 71) % 4; return k < 1 ? k : k < 3 ? 2 - k : k - 4; };
/** He walks to my goal, weaving a little, and never lets go of the ball. */
const stroll = (m: Match, id: number): Input => (m.ball.owner === id ? { ...NO_INPUT, x: -0.5, y: weave(m.tick) * 0.3 } : NO_INPUT);
const walker: readonly Spot[] = [[2, -7, 2], [15, 9, 0]];
const lit: readonly Spot[] = [[7, 9, -4], KEEPER];
/** One on each side of their goal, clear of the pylons. */
const wings: readonly Spot[] = [[7, 20, -6], [8, 20, 6], KEEPER];
/** Me and their Tank at the ball, and a mate wherever I steer, with one key or two: ahead, on both sides, behind. */
const drop: readonly Spot[] = [[7, -1.25, 0], [16, 1.25, 0], [6, 4, -9], [8, 4, 9], [5, 12, 0], [3, -8, -5], [4, -8, 5]];
/** Ticks off the right moment that still count as a good one: a tenth of a second. */
export const GOOD = 6;
const mine = (e: GameEvent) => (e.type === 'drop' && e.move === 'won' && e.team === 0 ? Math.abs(e.off) : Infinity);
const goal = (e: GameEvent) => e.type === 'goal' && e.team === 0;

/** The Boilermen against the Anvil, whoever plays the other matches: the roles have to be there. */
export const DRILLS: readonly Drill[] = [
  { name: 'Pass and shoot', tasks: [
    { need: 3, men: pair, ball: 4, order: () => NO_INPUT, say: (k) => `Look at a teammate and press ${k[0]}. You become the man who gets the ball.`, earns: (_, e, t) => +(e.type === 'pickup' && t.kicker >= 0 && e.by < 9 && e.by !== t.kicker) },
    { need: 3, men: pair, ball: 4, say: (k) => `Now score. ${k[1]} shoots: hold it for power, and steer to pick a corner.`, earns: (_, e) => +goal(e) },
    { need: 2, men: wings, ball: 7, order: () => NO_INPUT, say: (k) => `One-timer: pass with ${k[0]}, then press ${k[1]} before the ball gets there. He strikes it as it comes.`, earns: (_, e) => +(e.type === 'shot' && !!e.once && e.by < 9) },
  ] },
  { name: 'Win the ball', tasks: [
    { need: 2, men: walker, ball: 15, fixed: true, order: stroll, say: (k) => `He has the ball. Get close, face him and press ${k[2]}.`, earns: (_, e) => +(e.type === 'tackle' && e.by === 2 && e.stripped) },
    { need: 1, men: walker, ball: 15, fixed: true, order: stroll, say: (k) => `From further out, slide with ${k[3]}. Take the ball that way.`, earns: (_, e) => +(e.type === 'trip' && e.by === 2 && e.stripped) },
  ] },
  { name: 'Wall breakers', tasks: [
    { need: 2, men: lit, ball: 7, fixed: true, say: (k) => `Three lamps on the walls. Face one and press ${k[1]} to hit it with the ball. Light two.`, earns: () => 0, state: (m) => heldBy(m, 0) },
    { need: 1, men: lit, ball: 7, fixed: true, say: () => 'While two are lit, a goal is worth ×1.5. Score now. Here they stay lit; in a match, for twelve seconds.', earns: (m, e) => +(goal(e) && heldBy(m, 0) > 1) },
  ] },
  { name: 'Link-Up', tasks: [
    { need: 1, men: [[7, 15, -4], [4, 17, 5], KEEPER], ball: 7, fixed: true, order: () => NO_INPUT, say: (k) => `The floor lights up: a move for two is ready. Press ${k[4]}, then ${k[1]} when the ball comes back.`, earns: (_, e) => +(e.type === 'link' && e.move === 'made' && e.team === 0) },
    { need: 1, men: [[1, -8, 3], [2, 3.5, 0], [15, 0, 0]], ball: 15, fixed: true, order: () => NO_INPUT, say: (k) => `Two on one. Go at him from the side your teammate leaves open, and press ${k[4]} when the floor lights up.`, earns: (_, e) => +(e.type === 'link' && e.move === 'made' && e.team === 0) },
  ] },
  { name: 'The drop', tasks: [
    { need: 3, men: drop, ball: -1, fixed: true, drop: true, order: () => NO_INPUT, say: (k) => `Every kickoff is a duel. Press ${k[1]} when the ring closes on its mark. One press each time.`, earns: (_, e) => +(mine(e) <= GOOD) },
    { need: 2, men: drop, ball: -1, fixed: true, drop: true, aim: true, order: () => NO_INPUT, say: (k) => `Now choose who gets it. Steer towards a teammate, hold it, and press ${k[1]} at the right moment.`, earns: (_, e, t) => +(e.type === 'pickup' && e.by === t.sent) },
    { need: 2, men: [...drop, KEEPER], ball: -1, fixed: true, drop: true, say: () => 'This time he wants it too. The closest to the moment has the ball. Beat him.', earns: (_, e) => +(mine(e) < Infinity) },
  ] },
  { name: 'Free play', tasks: [{ need: Infinity, men: [], ball: -1, say: () => 'Full teams, no clock, and nothing counts.', earns: () => 0 }] },
];
/** Ticks between the end of an attempt and the next one, and before the next drill. */
const AGAIN = 70, CHEER = 120, NEXT = 150, IDLE = 420, /** After a drop: time to read the word, and for the ball to get there. */ SHOWN = 80;

/** One drill: a real match, by the same rules, with most men sent away and the clock held. */
export class Training {
  readonly match: Match; task = 0; have = 0; /** All its tasks are done, and there was time to enjoy it. */ finished = false;
  /** The men were put back in place on this tick. */ moved = false;
  /** Who kicked the ball last, on my side, while it flies. */ kicker = -1;
  /** The mate I steered the last drop to, -1 without the stick. */ sent = -1; private steered = false;
  private wait = -1; private lost = 0; /** The task the men stand for: the next one waits for them to be put in place. */ private floor!: Task;
  constructor(readonly index: number, seed: number, private readonly t: Tuning = defaultTuning) {
    this.match = createMatch(seed, undefined, t); this.match.bench = [[], []]; this.match.skill = LEVELS[0].skill; if (this.free) faceOff(this.match); else this.place();
  }
  get drill(): Drill { return DRILLS[this.index]; }
  get free(): boolean { return this.index === DRILLS.length - 1; }
  get done(): boolean { return this.task >= this.drill.tasks.length; }
  /** The task on show: the last one stays up once everything is done. */
  get now(): Task { return this.drill.tasks[Math.min(this.task, this.drill.tasks.length - 1)]; }
  /** Everybody back where the task starts. `keep`: what was lit on the walls stays lit. */
  private place(keep = false): void {
    const m = this.match, { men, ball } = (this.floor = this.now);
    for (const p of m.players) {
      const s = men.find(([id]) => id === p.id), d = p.team ? -1 : 1;
      Object.assign(p, { out: !s, mode: s ? 'free' : 'down', timer: 0, x: s ? s[1] : p.id * 3, y: s ? s[2] : -80, vx: 0, vy: 0, fx: d, fy: 0, lift: 0, buffer: 0, noPickup: 0, fireHeld: 0, strikeHeld: 0, stamina: 1 });
      m.brains[p.id] = { windup: 0, cooldown: 0, held: 0, cornered: 0, wait: 0, roam: 0, alert: false, legs: false };
    }
    const o = m.players[ball] ?? { x: 0, y: 0 }; m.ball = { x: o.x, y: o.y, z: ball < 0 ? 0 : 0.6, vx: 0, vy: 0, vz: 0, owner: ball, shooter: -1, aftertouch: 0, chain: 0 };
    m.links = [undefined, undefined]; m.power = [[0, 0, 0], [0, 0, 0]]; m.freeze = 0; m.phase = 'play'; m.timer = 0; m.active = men[0][0]; m.activeFor = 0; if (!keep) { m.breakers = [-1, -1, -1]; m.springs = [0, 0, 0]; }
    if (this.floor.drop) { m.phase = 'kickoff'; faceOff(m); }
    this.wait = -1; this.lost = 0; this.kicker = this.sent = -1; this.moved = true;
  }
  /** One tick, in place of a tick of the match. */
  play(human: Input, switchPressed = false, t: Tuning = this.t): void {
    const m = this.match; this.moved = false; this.steered = Math.hypot(human.x, human.y) > 0.3; m.clock = t.halfSeconds * 60; for (const p of m.players) if (!p.out) p.energy = 100;
    if (this.free) { this.run(human, switchPressed, t, false); return; }
    // No shutter and no overload in the way of a lesson.
    m.gate = 100; m.overload = { kind: 0, spot: -1, age: 0, wait: 9999 }; m.springs = m.springs.map(() => BREAKER.holds);
    if (this.wait > 0) this.wait--;
    if (this.wait === 0) { if (this.done) { this.finished = true; return; } m.events = []; this.place(this.drill.tasks.some((q) => q.state)); return; }
    this.run(human, switchPressed, t, !!this.floor.fixed); this.judge();
  }
  private run(human: Input, switchPressed: boolean, t: Tuning, fixed: boolean): void {
    const m = this.match, was = m.active;
    if (fixed) { m.active = this.floor.men[0][0]; m.activeFor++; } else { chooseActive(m, 0, human, switchPressed); if (m.players[m.active].out) m.active = was; }
    const inputs = aiInputs(m), order = this.floor?.order;
    m.players.forEach((p) => { if (p.id === m.active || p.role === 'Goalkeeper') return; if (order) inputs[p.id] = order(m, p.id); else if (!this.free && p.team === 0) inputs[p.id] = { ...inputs[p.id], fire: false, strike: false, kick: undefined, link: false }; });
    const away = !fixed && !human.x && !human.y && !human.fire && !human.strike && m.ball.owner !== m.active && m.activeFor > 20;
    inputs[m.active] = away ? { ...inputs[m.active], fire: false, strike: false, kick: undefined } : human;
    step(m, inputs, t);
  }
  private judge(): void {
    const m = this.match, task = this.now, b = m.ball;
    // What is left of the last drop is not worth anything in the next task.
    if (task.drop && this.floor !== task) return;
    if (!this.done) {
      if (task.state) this.have = Math.min(task.need, task.state(m));
      // One at a time: a short pass leaves and arrives on the same tick.
      for (const e of m.events) { if (e.type === 'drop' && e.move === 'won' && e.team === 0) this.sent = this.steered ? b.to ?? -1 : -1; if (e.type === 'shot') this.kicker = e.by < 9 ? e.by : -1; if (!task.state) this.have = Math.min(task.need, this.have + task.earns(m, e, this)); if (e.type === 'pickup') this.kicker = -1; }
      if (this.have >= task.need) {
        this.task++; if (this.done) { this.wait = NEXT; return; }
        this.have = 0; if (task.state) this.floor = this.now; else this.wait = AGAIN; return; // From the lamps to the goal, straight on.
      }
    }
    if (this.wait > 0) return;
    if (task.drop) { if (m.phase !== 'kickoff') this.wait = SHOWN; return; }
    if (m.phase !== 'play') { this.wait = CHEER; return; }
    // The ball is where the task cannot go on: in their hands, or in mine when I should be winning it.
    const o = m.players[b.owner], wrong = !o || o.team !== (task.ball < 9 ? 0 : 1) || !Number.isFinite(b.x) || (task.ball > 8 && o.x < -ARENA.halfX + 8);
    this.lost = wrong ? this.lost + 1 : 0; if (this.lost > (o ? 45 : m.links[0]?.kind === SHOWSTOPPER ? 200 : IDLE)) this.wait = 1;
  }
}
