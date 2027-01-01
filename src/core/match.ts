import { FULL, skillOf, type Skill } from './skill';
import { TACTICS, chaseOf, holdOf, pressLoadOf, pressShareOf, pressesNow, retuneSquad, type Tactics } from './tactics';
import { SHOW, SLING, oneTwo, sling, steer, trap } from './combos';
import { helped } from './bank';
import { closest, coach, type Swap } from './coach';
import { GUILLOTINE, LINK, costOf, RELAY, SHOWSTOPPER, SLINGSHOT, TRAP, bend, linkFor, linkOf, runTo, type Kind, type Link } from './links';
import { ANVIL, BOILERMEN, MASS, type Attributes, type Member, type Role, type Squad, type Synergy } from './squads';
import { BULWARK, loot, shed, type Loot } from './loot';
import { defaultTuning, type Tuning } from './tuning';

export const TICK = 1 / 60;
export const ARENA = { halfX: 30, halfY: 17 };
export const PLAYER_R = 0.6;
export const BALL_R = 0.35;
export const PYLON_R = 1.6;
export const PYLON_BROKEN_R = 1.1;
/** Above this the ball flies over a pylon. Only a lob a person held long enough gets there: the AI's own never do. */
export const PYLON_TOP = 2.8;
/**
 * What a keeper does with a ball he reaches. Nothing ever goes through him: held, beaten away wide, spilled in front of
 * him when it hits him square, or only touched with the fingers, and then it goes on, slower and bent outward.
 */
export type Save = 'held' | 'beaten' | 'spilled' | 'touched';
export const KEEPER = { stand: 0.3, stretch: 1.8, square: 0.55, chest: 1.05, slow: 0.8, react: 20, leap: 10, rise: 26 };
export const GOAL = { half: 3.6, height: 2.6 };
/** Three shared breakers on the walls, in a triangle: no side of the arena is worth more than the other. */
export const BREAKERS = [{ x: -18, y: -17 }, { x: 0, y: 17 }, { x: 18, y: -17 }] as const;
export const BREAKER_HALF = 1.7;
/** A thrown breaker springs back on its own after `holds` ticks; its lamps blink for the last `warn`. */
/** `rewind`: throwing one more winds up again those the team already holds, so a chain is worth the risk. */
export const BREAKER = { holds: 720, warn: 120, rewind: 720 };
/** Two steel shutters rise out of the halfway line together: one beat to learn, open field most of the time. A lob clears them. */
export const SHUTTERS = [{ y: -6.8 }, { y: 6.8 }] as const;
export const SHUTTER = { half: 3, thick: 0.25, height: 2.1, open: 390, period: 600, warn: 70, shift: 0 };
/** Overloads come up on the halfway line, as far from one team as from the other, one at a time. */
export const KINDS = ['Lockdown', 'Surge', 'Dead Weight'] as const;
export const LOCKDOWN = 0, SURGE = 1, DEAD_WEIGHT = 2;
export const SPOTS = [{ y: -11.6 }, { y: 0 }, { y: 11.6 }] as const;
/** Ticks: effect, announcement, time on offer, first arrival and the gap that follows (plus a random part). */
export const OVERLOAD = { lasts: 300, arm: 60, stay: 660, first: 420, gap: 660, vary: 300, reach: 1.15, slow: 0.62, shock: 85 };
/** Design sheet: 120 ms input buffer. */
const BUFFER = 7;
const TAP = 10;
const AFTERTOUCH = 40;
const TACKLE_TICKS = 17;
const SPENT = -1e6;
const RECOVER_TICKS = 18;
/**
 * The pass button, without the ball: longer and wider than a charge, it takes the legs of anybody whatever he
 * weighs, and hardly hurts. Missing one leaves the man on the floor. A Disruptor's servo knees go further and steal clean.
 */
export const SLIDE = { from: 8, time: 22, servo: 1.25, speed: 15, drag: 17, steer: 9, home: 26, reach: 0.65, square: 0.55, see: 2.2, cone: -0.25, low: 1.3, down: 40, up: 30, far: 6.5, spring: 14, harm: 0.35 };
/** 22 ticks in the air, then the landing, the slide and the way back up. */
export const DIVE_TICKS = 58;
export const DIVE_GROUND = 36;

/** Two buttons. `fire`: pass, or slide without the ball. `strike`: shoot, the longer the harder, or tackle without the ball. */
export interface Input { x: number; y: number; fire: boolean; strike?: boolean; sprint: boolean; curve: boolean; link?: boolean; /** Where a person aims, apart from where he runs: a direction, one long. `corners`: the shot goes to the nearest corner. */ aim?: { x: number; y: number; corners?: boolean }; kick?: Kick; dive?: Dive }
/** A keeper's leap: sideways speed, and the height of the hands. */
export interface Dive { vy: number; z: number; feet?: boolean }
/** A deliberate kick from the AI: exact direction, speed in m/s. People go through FIRE and the aim assist instead. */
export interface Kick { x: number; y: number; speed: number; lob: boolean; /** A held lob: upward speed, and the height it leaves from. */ rise?: number; from?: number; /** The mate a pass is meant for. */ to?: number; /** The same, when it goes round by a wall, and where he should meet it. */ bank?: { to: number; x: number; y: number } }
export const NO_INPUT: Input = { x: 0, y: 0, fire: false, sprint: false, curve: false };

/** Hits wear a player down for the match. It tells below `tires`. `slow`, `weak` and `soft`: what a spent one loses in speed, tackle force and knockback; `breath`: the sprint nobody can take away; `rest`: given back at half time; `low`: where it shows. */
export const ENERGY = { full: 100, tires: 40, slow: 0.12, weak: 0.05, soft: 0.2, breath: 0.35, rest: 20, low: 25 };

/** What a man out of breath has to take back before he sprints again, as a share of the most he can have. Without it he sprints every other step, and never slows down. */
export const SPRINT = { back: 0.3 };

/** What makes a tackle heavy, read as he launches it. `push`: his speed times the root of his mass, so a big man needs less of it. `over`: how many times his own run he has to be going, which takes a sprint (Marco, 2027-01-01). */
export const HEAVY = { push: 8.9, over: 1.02 };

export type Mode = 'free' | 'tackle' | 'recover' | 'down' | 'dive' | 'air' | 'slide';
export interface Player {
  id: number; team: 0 | 1; role: Role; attr: Attributes; number: number; /** See Member. */ back?: number; name?: string; home: [number, number];
  mass: number; x: number; y: number; vx: number; vy: number; fx: number; fy: number;
  mode: Mode; timer: number; heavy: boolean;
  /** Breath for sprinting, 0 to 1, never above what the energy left allows. */
  stamina: number;
  /** He ran out of it: no sprint before he has SPRINT.back again. */
  winded?: boolean;
  /** 100 at kickoff, taken by tackles. */
  energy: number;
  /** Playing with an injury from the match before. */
  hurt: boolean;
  /** Carried off with nobody left to come on: the team plays a man short. */
  out: boolean;
  fireHeld: number; strikeHeld: number; buffer: number; /** What the early press asked for. */ first: 'pass' | 'shot'; noPickup: number; linkHeld: boolean;
  /** The one the crowd came for. */
  star: boolean;
  /** Height in the air while thrown. */
  lift: number;
  /** Side (-1 or 1, along y) and hand height of the current dive. */
  side: number; reach: number; /** Shown on his body, and nothing else: his attributes already count it. */ implant?: string;
  /** Armour picked up on the floor, in PIECES order, and his own attributes under it. */ piece?: number; bare?: Attributes;
}
export interface Ball {
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  owner: number; shooter: number; aftertouch: number; chain: number;
  /** The mate this pass is meant for, as long as it is on its way to him. */ to?: number;
  /** Ticks he has been winding up to strike it as it comes. Undefined: nobody asked him to. */ once?: number;
  /** The button that asked for the shot is still down: it does not bend it. */ curb?: boolean;
}
export interface Pylon { x: number; y: number; hits: number; twist: number }
/** How far from the centre the four pylons stand, lengthwise and across. At 10 m the Anvil wins two matches in three: measure again before moving them. */
export const LAYOUTS = { usual: [14, 8], tight: [11, 5] } as const;
export type Layout = keyof typeof LAYOUTS;
export type Phase = 'kickoff' | 'play' | 'goal' | 'injury' | 'half' | 'over';
export type GameEvent =
  | { type: 'goal'; team: 0 | 1; by: number; x: number; points: number }
  | { type: 'injury'; victim: number; by: number; team: 0 | 1; points: number; x: number; y: number; on?: Member }
  /** A change made at a stoppage, not after an injury. */
  | { type: 'swap'; team: 0 | 1; id: number; off: { number: number; role: Role }; on: Member }
  /** `made`: it came off. `broken`: an opponent cut it. `end`: it fizzled out, nobody to blame. */
  | { type: 'link'; move: 'start' | 'made' | 'broken' | 'end'; kind: Kind; team: 0 | 1; a: number; b: number; x: number; y: number }
  /** Slingshot Launch: he leaves the Tank's hands. */
  | { type: 'hurl'; by: number; id: number; x: number; y: number; dx: number; dy: number }
  | { type: 'rally'; team: 0 | 1 }
  /** Meltdown: the pressure is full, and the whole club goes for the men. Then it is over. */
  | { type: 'meltdown'; team: 0 | 1; move: 'start' | 'end' }
  /** Nothing to Lose: their keeper leaves his goal to attack. Then he is needed there again. */
  | { type: 'gamble'; team: 0 | 1; move: 'start' | 'end' }
  /** The closing door: this team has just stepped up to that notch, 1 or 2, or is back at 0 for the second half. */
  | { type: 'notch'; team: 0 | 1; to: Notch }
  /** The pendulum: this team has just stolen the ball at home and goes up the floor together, or is done. */
  | { type: 'swing'; team: 0 | 1; on: boolean }
  | { type: 'spent'; by: number; victim: number; x: number; y: number }
  | { type: 'spring'; index: number; x: number; y: number }
  | { type: 'breaker'; index: number; team: 0 | 1; by: number; held: number; speed: number; x: number; y: number }
  | { type: 'shutter'; index: number; move: 'warn' | 'shut' | 'open' }
  /** Phantom Step: through an open shutter, and faster for it. `late`: it was about to close. */
  | { type: 'dash'; by: number; late: boolean; x: number; y: number }
  /** Perfect Geometry: the first wall of the throw gives back more than it took. */
  | { type: 'bank'; by: number; x: number; y: number; speed: number }
  | { type: 'clang'; x: number; y: number; z: number; speed: number; body: boolean }
  | { type: 'overload'; move: 'warn' | 'up' | 'gone'; kind: number; spot: number }
  | { type: 'overload'; move: 'taken' | 'end'; kind: number; spot: number; team: 0 | 1; by: number }
  /** `up`: it shows. `taken`: `by` has it. `lost`: the armour is knocked off him. */
  | { type: 'loot'; move: 'up' | 'gone' | 'taken' | 'lost'; kind: number; x: number; y: number; team?: 0 | 1; by?: number }
  | { type: 'shock'; victim: number; team: 0 | 1; x: number; y: number; dx: number; dy: number; frozen: boolean }
  | { type: 'whistle'; phase: Phase }
  | { type: 'save'; by: number; x: number; y: number; speed: number; how: Save }
  | { type: 'dive'; by: number }
  | { type: 'body'; by: number; x: number; y: number; dx: number; dy: number; speed: number; frozen: boolean }
  | { type: 'bounce'; x: number; y: number; speed: number }
  | { type: 'tackle'; by: number; frozen: boolean; x: number; y: number; dx: number; dy: number; heavy: boolean; power: number; mass: number; victim: number; stripped: boolean }
  | { type: 'pylon'; x: number; y: number; index: number; hits: number; scored: boolean; chain: number; points: number }
  | { type: 'wall'; x: number; y: number; z: number; speed: number; post: boolean }
  | { type: 'shot'; x: number; y: number; lob: boolean; by: number; speed: number; /** Struck as it came. */ once?: true }
  /** He is told to strike the pass as it comes. */
  | { type: 'call'; by: number }
  /** The duel at the drop. `swing`: he has used his press, `off` ticks from the right moment, `miss` when far too early. `won`: `by` strikes it. `loose`: nobody has it. */
  | { type: 'drop'; move: 'swing'; team: 0 | 1; by: number; off: number; miss: boolean }
  | { type: 'drop'; move: 'won'; team: 0 | 1; by: number; off: number }
  | { type: 'drop'; move: 'loose' }
  | { type: 'pickup'; by: number; speed: number }
  | { type: 'slide'; by: number; x: number; y: number }
  | { type: 'trip'; by: number; victim: number; x: number; y: number; dx: number; dy: number; stripped: boolean; clean: boolean; frozen: boolean }
  | { type: 'lunge'; by: number; heavy: boolean };

export interface Brain { windup: number; cooldown: number; held: number; /** Ticks in a corner with the ball. */ cornered: number; wait: number; roam: number; alert: boolean; legs: boolean }
export interface Match {
  /** Level of the team facing the person. */
  skill: Skill;
  tick: number; freeze: number; rng: number;
  phase: Phase; timer: number; clock: number; /** 3 is overtime. */ half: 1 | 2 | 3; /** Level at the end, the next point wins: finals only. */ golden?: boolean; score: [number, number]; goals: [number, number];
  players: Player[]; brains: Brain[]; ball: Ball; pylons: Pylon[];
  /** Team holding each breaker, or -1. */
  breakers: (-1 | 0 | 1)[];
  /** Ticks before each one springs back. */
  springs: number[];
  /** The overload on the floor. `age` runs from -arm (announced) through 0 (up for grabs); spot -1 = none, `wait` until the next. */
  overload: { kind: number; spot: number; age: number; wait: number };
  /** Ticks left, per team, of each overload in KINDS order. Dead Weight is listed under the team that took it. */
  power: [number[], number[]];
  /** Ticks of play since kickoff: the shutters keep time on it. */
  gate: number;
  /** Player under human control, or -1 when both sides are simulated. */
  active: number; activeFor: number; /** The man just taken is still on the run the computer gave him: see CARRY_ON. */ coast?: boolean;
  /** He took the ball in full run, hands off: the way he was going, where he was on the last tick, and how many in a row he got nowhere. See runOn. */
  run?: { x: number; y: number; sprint: boolean; px: number; py: number; stuck: number };
  /** Nobody plays, but a person runs the bench of team 0: it only changes when told to. Absent in every other match. */
  led?: true;
  /** What the bench has called for, by team, until it calls for something else. Absent in every other match. */
  orders?: [Order?, Order?];
  squads: [Squad, Squad];
  /** Who can still come on, and who is being carried off (-1 when nobody is). */
  bench: [Member[], Member[]]; hurt: number;
  /** Changes asked for, by team, made at the next stoppage. */
  swaps: [Swap[], Swap[]];
  /** Starters carried off, by team: the synergy goes with them. `rally`: whether the pack was up on the last tick. */
  lost: [number, number]; rally: [boolean, boolean];
  /** Men carried off, by team, starters or not. */
  carried: [number, number];
  /** Ticks left of a strength that comes in bursts, by team. */
  burst: [number, number];
  /** Phantom Step: ticks each man still runs faster, how much, and who has already been through each shutter since it opened. Absent when neither club has it. */
  phantom?: { left: number[]; by: number[]; through: number[][] };
  /** Perfect Geometry: whether the ball in flight has yet to touch a wall, and where the mate it is meant for should meet it. Absent when neither club has it. */
  geometry?: { fresh: boolean; to?: number; x: number; y: number };
  /** Meltdown: how many falls the pressure holds, and the ticks left of a rage, by team. Absent when neither club has it. */
  melt?: { falls: [number, number]; left: [number, number] };
  /** Nothing to Lose: whose keeper has left his goal to attack. Absent when neither club has it. */
  gamble?: { out: [boolean, boolean] };
  /** The closing door: ticks in a half, and the notch each team was last told to be at. Absent when neither club has it. */
  door?: { half: number; at: [Notch, Notch] };
  /** The pendulum, by team, in ticks of play: what is left of a swing, what is left before the next one may start, and how long a ball they knocked loose still counts as theirs to steal. `held`: who had the ball last, -1 for nobody. Absent when neither club has it. */
  swing?: { left: [number, number]; wait: [number, number]; loose: [number, number]; held: -1 | 0 | 1 };
  /** The Link-Up Move each team has under way. */
  links: [Link | undefined, Link | undefined];
  events: GameEvent[];
  /** One man of the other club has a score to settle. Absent in an ordinary match, which then plays exactly as it always did. */
  grudge?: Grudge;
  /** One man is paid to go after another, whatever else lies between the two clubs. Absent in an ordinary match. */
  bounty?: Grudge;
  /** What the crowd and the bad blood change. Absent in an ordinary match. */
  mood?: Mood;
  /** Credits and armour on the floor. Absent in an ordinary match. */
  loot?: Loot;
  /** Where the pylons stand, when it is not the usual place. */
  layout?: Layout;
  /** The duel for the ball, at every kickoff. Absent, the ball just hops and the figures decide who is near it. */
  drop?: Drop;
}
/** `men`: who faces off, by team. `at`: ticks since they lined up. `press`: how far from the right moment each one struck, once he has. `held`: his button is still down. `nerve`: how a simulated man will do this time, -1 far too early to 1 far too late. */
export interface Drop { men: [number, number]; at: number; press: [number | undefined, number | undefined]; held: [boolean, boolean]; nerve: [number, number] }
/** `breath` and `link`: how fast the side of the crowd gets its breath back, and what a Link-Up costs it. `team`: that side, 0 unless told. `risk`: added to every injury roll, both clubs. */
export interface Mood { breath: number; link: number; risk: number; team?: 0 | 1; /** How much farther its Link-Ups reach. */ room?: number }

/** `every`: ticks of play between two charges. `wait`: ticks left before the next one. `chase`: ticks spent on this one. */
export interface Grudge { team: 0 | 1; number: number; every: number; wait: number; chase: number; /** The number of the one man he is after. Without it, whoever the person controls. */ on?: number }
/** The man himself, as long as he is on the floor. */
export const rivalOf = (m: Match): Player | undefined => m.grudge && m.players.find((p) => p.team === m.grudge!.team && p.number === m.grudge!.number && !p.out);

/** Is he the man who was paid? */
export const paidMan = (m: Match, p: Pick<Player, 'team' | 'number'>): boolean => m.bounty?.team === p.team && m.bounty.number === p.number;

/** A man who plays hurt starts worn, and breaks sooner. */
export const HURT = { energy: 60, risk: 0.1 };
const enlist = (m: Member, team: 0 | 1, id: number): Player => ({
  id, team, role: m.role, attr: m.attr, number: m.number, ...(m.back && { back: m.back }), name: m.name, home: m.home, mass: MASS[m.role],
  x: 0, y: 0, vx: 0, vy: 0, fx: 1, fy: 0, mode: 'free', timer: 0, heavy: false,
  stamina: 1, energy: Math.min(m.energy ?? ENERGY.full, m.hurt ? HURT.energy : ENERGY.full), hurt: !!m.hurt, out: false, fireHeld: 0, strikeHeld: 0, buffer: 0, first: 'pass', noPickup: 0, linkHeld: false, star: !!m.star, implant: m.implant, lift: 0, side: 1, reach: 0,
});

/** Long enough to stop, turn and celebrate. */
export const GOAL_TICKS = 210;
/** Time for the Gantry to come, take hold and lift. The clock is stopped. */
export const INJURY_TICKS = 200;
/**
 * Line synergies. Pack Mentality: while behind, the team runs longer, tackles harder and loses less energy when hit.
 * Heavy Impact: tackles cost more energy, and so injure more. Each starter carried off takes a third of it away.
 * Iron Grip: after a clean save, passes leave faster and hands reach further. Overdrive: a pass cut out sends everybody running.
 * Glass Cannon: from half time on, level or behind, they run and shoot faster. Bunker Down: while the ball is in their half, tackles cost them less.
 * Phantom Step: a man who goes through an open shutter runs faster for a while, much faster when it was about to close. Once for each man each time it opens, so going back and forth is worth nothing.
 * Perfect Geometry: the first wall a throw of theirs meets sends the ball back like a mirror, and faster. After that it belongs to whoever takes it.
 * Meltdown: every one of theirs put on the floor raises the pressure. Full, they all leave their places for the men, ball or no ball, and hit harder. One carried off fills it at once.
 * Nothing to Lose: behind, in the last seconds of a half, their keeper leaves his goal and attacks with the others. Each starter carried off takes a third of those seconds away.
 * Outlast: all match long, hits cost them less energy and running costs them less breath.
 * Guillotine Watch: while the ball is in their own half, they pick off more passes, and their own passes along the floor leave faster.
 * Reboot: whatever put them on the floor, they are back on their feet in half the time. Each starter carried off takes a third of it away.
 * `might`, in squads.ts, takes some of it from a club: the Boilermen have half of the first. Whole, it was worth 14 wins in a hundred to them.
 * Tuned on 2026-12-25, figures and duel included: 43 to 61 % of single matches for everybody, and 10 to 27 % of the cups over 96 careers of six seasons. Before, 37 to 59 % and 6 to 34 %. intent/club-balance/plan.md.
 */
export const SYNERGY = { pack: 0.2, impact: 0.1, fade: 1 / 3, throw: 0.35, hands: 0.4, grip: 360, drive: 0.25, run: 240, dash: 0.06, shot: 0.12, wall: 0.05 };
/** Phantom Step. `late`: ticks before the shutter goes up that count as the last moment. `by`, `for`: how much faster, and for how many ticks; `lateBy`, `lateFor`: the same at the last moment.
 * Between simulated clubs the strength hardly shows in the results, so it is set for the feel of it. */
export const PHANTOM = { late: 30, by: 0.1, for: 120, lateBy: 0.4, lateFor: 180 };
/** Perfect Geometry. `by`: how much faster than it came the ball leaves the wall. `top`: m/s it never goes past, as off a pylon. */
export const GEOMETRY = { by: 0.15, top: 40 };
/** Meltdown. `falls`: how many fill the pressure. `for`: ticks of play it lasts. `by`: how much harder they hit meanwhile. */
export const MELT = { falls: 8, for: 480, by: 0.2 };
/** Reboot. `by`: how much faster a man gets back up, 1 for twice as fast. */
export const REBOOT = { by: 1 };
/** Is this team in a rage right now? */
export const raging = (m: Match, team: 0 | 1): boolean => !!m.melt && m.melt.left[team] > 0;
/** How close to it they are, 0 to 1. While it lasts, what is left of it. */
export const pressure = (m: Match, team: 0 | 1): number => (!m.melt ? 0 : raging(m, team) ? m.melt.left[team] / MELT.for : Math.min(1, m.melt.falls[team] / MELT.falls));
/** Somebody of the other club has put him on the floor. */
function heat(m: Match, p: Player): void { if (m.melt && m.squads[p.team].synergy === 'Meltdown' && !raging(m, p.team)) m.melt.falls[p.team]++; }
/** A goal or a break puts the fire out. The pressure that was still rising stays. */
function cool(m: Match): void { for (const team of [0, 1] as const) if (raging(m, team)) { m.melt!.left[team] = 0; m.events.push({ type: 'meltdown', team, move: 'end' }); } }
/** Counted only while play is on. */
function simmer(m: Match): void {
  const f = m.melt!;
  for (const team of [0, 1] as const) {
    if (f.left[team] > 0) { if (--f.left[team] === 0) m.events.push({ type: 'meltdown', team, move: 'end' }); }
    else if (f.falls[team] >= MELT.falls) { f.falls[team] = 0; f.left[team] = MELT.for; m.events.push({ type: 'meltdown', team, move: 'start' }); }
  }
}
/** Nothing to Lose. `for`: ticks before the end of a half from which a club that is behind sends its keeper forward. `far`: metres from his line past which his goal counts as empty. `shot`: metres from which the others then try their luck. */
export const EMPTY = { for: 1200, far: 9, shot: 30 };
/** Is he keeping goal? True of every keeper, but for one who has gone to attack. */
export const keeping = (m: Match, p: Player): boolean => p.role === 'Goalkeeper' && !m.gamble?.out[p.team];
/** Has this team nobody in goal, whether he is away or still on his way back? */
export function unkept(m: Match, team: 0 | 1): boolean {
  if (!m.gamble) return false; const k = m.players[team * 9]; return m.gamble.out[team] || Math.abs(k.x + attackDir(m, team) * ARENA.halfX) > EMPTY.far;
}
/** He goes and comes back while play is on. A goal, an injury or a break sends everybody home, him too. */
function dare(m: Match): void {
  const g = m.gamble!;
  for (const team of [0, 1] as const) {
    if (m.squads[team].synergy !== 'Nothing to Lose') continue;
    const go = m.phase === 'play' && m.half < 3 && m.score[team] < m.score[1 - team] && m.clock <= EMPTY.for * Math.max(0, 1 - m.lost[team] * SYNERGY.fade);
    if (go !== g.out[team]) { g.out[team] = go; m.events.push({ type: 'gamble', team, move: go ? 'start' : 'end' }); }
  }
}
/** The closing door. `every`: ticks of the clock between two notches. */
export type Notch = 0 | 1 | 2;
export const DOOR = { every: 1800 };
/** Which notch this team is at. Read off the clock and nothing else: a goal or an injury stops it, half time starts it again, overtime has it shut. */
export function notchOf(m: Match, team: 0 | 1): Notch {
  if (!m.door || !m.squads[team].style?.door) return 0;
  return m.half === 3 ? 2 : (Math.max(0, Math.min(2, Math.floor((m.door.half - m.clock) / DOOR.every))) as Notch);
}
/** Told while play is on, so that it never drowns under a goal. */
function shutIn(m: Match): void { for (const team of [0, 1] as const) { const at = notchOf(m, team); if (at !== m.door!.at[team]) { m.door!.at[team] = at; m.events.push({ type: 'notch', team, to: at }); } } }
/** The pendulum. `loose`: ticks a ball knocked out of a man's hands may lie on the floor and still be stolen by those who hit him. */
export const SWING = { loose: 90 };
export const swinging = (m: Match, team: 0 | 1): boolean => !!m.swing && m.swing.left[team] > 0;
function swingEnds(m: Match, team: 0 | 1): void { if (swinging(m, team)) { m.swing!.left[team] = 0; m.events.push({ type: 'swing', team, on: false }); } }
/** Read at the end of a tick of play: the ball has changed hands or it has not. A steal is a pass or a shot of theirs, or a ball we knocked loose, taken in our own half by anybody but the keeper. */
function swings(m: Match): void {
  const s = m.swing!, b = m.ball;
  for (const team of [0, 1] as const) { if (s.left[team] === 1) swingEnds(m, team); else if (s.left[team] > 0) s.left[team]--; if (s.wait[team] > 0) s.wait[team]--; if (s.loose[team] > 0) s.loose[team]--; }
  for (const e of m.events) if (((e.type === 'tackle' || e.type === 'trip') && e.stripped) || (e.type === 'link' && e.kind === TRAP && e.move === 'made')) s.loose[e.type === 'link' ? e.team : m.players[e.by].team] = SWING.loose;
  const p = m.players[b.owner]; if (!p || p.team === s.held) return;
  const { team } = p, foe = team ? 0 : 1, had = s.held === foe; s.held = team; swingEnds(m, foe);
  const style = m.squads[team].style?.swing; if (!style || !had || s.wait[team] > 0 || keeping(m, p) || p.x * attackDir(m, team) >= 0) return;
  if (!s.loose[team] && !(b.shooter >= 0 && m.players[b.shooter].team === foe)) return;
  s.left[team] = style.lasts; s.wait[team] = style.every; m.events.push({ type: 'swing', team, on: true });
}
/** Guillotine Watch, in their own half. `steal`: how much likelier they are to pick a pass off. `pass`: how much faster their own leaves along the floor. */
export const WATCH = { steal: 0.15, pass: 0.15 };
/** Exactly 1 for everybody else, and for them past the halfway line. */
export const watchful = (m: Match, team: 0 | 1, by: number): number => (m.squads[team].synergy === 'Guillotine Watch' ? 1 + by * synergy(m, team) : 1);
/** Outlast. `wear`: share of the energy a hit costs that they keep. `breath`: the same for the breath a run costs. */
export const OUTLAST = { wear: 0.4, breath: 0.4 };
/** What is left to pay. Exactly 1 for everybody else. */
const spare = (m: Match, team: 0 | 1, by: number): number => (m.squads[team].synergy === 'Outlast' ? 1 - by * synergy(m, team) : 1);
/** How fast a ball of this team leaves its first wall, whatever the angle. Undefined when the wall is only a wall. */
export function mirror(m: Match, team: 0 | 1, speed: number): number | undefined {
  const on = m.squads[team].synergy === 'Perfect Geometry' ? synergy(m, team) : 0; return on > 0 ? Math.max(speed, Math.min(GEOMETRY.top, speed * (1 + GEOMETRY.by * on))) : undefined;
}
const BURST: Partial<Record<Synergy, number>> = { 'Iron Grip': SYNERGY.grip, Overdrive: SYNERGY.run };
/** Team Chemistry. `level`: where it changes nothing, the first day of a season. `pull`: what the whole scale is worth to a line synergy; `room`: the share of it that opens or shuts the window of the Link-Up Moves. */
export const CHEMISTRY = { level: 67, pull: 1.6, room: 0.5 };
const knit = (m: Match, team: 0 | 1) => { const c = m.squads[team].chemistry; return c === undefined ? 0 : ((c - CHEMISTRY.level) / 100) * CHEMISTRY.pull; };
/** How much further apart two men may be and still find each other. Exactly 1 outside a season. */
export const roomOf = (m: Match, team: 0 | 1): number => (1 + knit(m, team) * CHEMISTRY.room) * (team === (m.mood?.team ?? 0) ? m.mood?.room ?? 1 : 1);
export function synergy(m: Match, team: 0 | 1): number {
  const name = m.squads[team].synergy, on = name === 'Heavy Impact' || name === 'Outlast' || name === 'Phantom Step' || name === 'Perfect Geometry' || name === 'Reboot' || (name === 'Pack Mentality' && m.score[team] < m.score[1 - team]) || (name === 'Glass Cannon' && m.half > 1 && m.score[team] <= m.score[1 - team]) || ((name === 'Bunker Down' || name === 'Guillotine Watch') && m.ball.x * attackDir(m, team) < 0) || (name === 'Meltdown' && raging(m, team)) || (name === 'Nothing to Lose' && !!m.gamble?.out[team]) || m.burst[team] > 0;
  return on ? Math.max(0, 1 - m.lost[team] * SYNERGY.fade) * (1 + knit(m, team)) : 0;
}
const might = (m: Match, team: 0 | 1) => m.squads[team].might ?? 1;
const pack = (m: Match, team: 0 | 1) => (m.squads[team].synergy === 'Pack Mentality' ? 1 + SYNERGY.pack * might(m, team) * synergy(m, team) : 1);
const impact = (m: Match, team: 0 | 1) => (m.squads[team].synergy === 'Heavy Impact' ? 1 + SYNERGY.impact * might(m, team) * synergy(m, team) : 1);
const rage = (m: Match, team: 0 | 1) => (raging(m, team) ? 1 + MELT.by * synergy(m, team) : 1);
/** How long this man stays on the floor, out of the ticks it takes anybody else. A man who is hurt waits for the crane. */
const downFor = (m: Match, o: Player, ticks: number): number => (m.squads[o.team].synergy === 'Reboot' ? Math.round(ticks / (1 + REBOOT.by * synergy(m, o.team))) : ticks);
/** What a burst is worth right now, for the club that has that strength. Exactly 1 for all the others. */
export const gripOf = (m: Match, team: 0 | 1, by: number) => (m.squads[team].synergy === 'Iron Grip' ? 1 + by * synergy(m, team) : 1);
const drive = (m: Match, team: 0 | 1) => { const name = m.squads[team].synergy; return name === 'Overdrive' ? 1 + SYNERGY.drive * synergy(m, team) : name === 'Glass Cannon' ? 1 + SYNERGY.dash * synergy(m, team) : 1; };
/** How much faster a shot leaves for the glass cannon. */
export const cannon = (m: Match, team: 0 | 1): number => (m.squads[team].synergy === 'Glass Cannon' ? 1 + SYNERGY.shot * synergy(m, team) : 1);
const wall = (m: Match, team: 0 | 1) => (m.squads[team].synergy === 'Bunker Down' ? 1 + SYNERGY.wall * synergy(m, team) : 1);
/** How much faster he runs for having been through a shutter. Exactly 1 for everybody else. */
export const dashOf = (m: Match, p: Player): number => (m.phantom && m.phantom.left[p.id] > 0 ? 1 + m.phantom.by[p.id] * synergy(m, p.team) : 1);
/** Who has just been through an open shutter, on his feet, with or without the ball. */
function dashes(m: Match, from: number[]): void {
  const f = m.phantom!;
  SHUTTERS.forEach((_, i) => { if (beat(m, i, 0) === 0) f.through[i] = []; });
  for (const p of m.players) {
    if (f.left[p.id] > 0) f.left[p.id]--;
    if (m.squads[p.team].synergy !== 'Phantom Step' || p.out || p.mode !== 'free' || from[p.id] < 0 === p.x < 0) continue;
    const i = SHUTTERS.findIndex((s) => Math.abs(p.y - s.y) < SHUTTER.half); if (i < 0 || shutterShut(m, i) || f.through[i].includes(p.id)) continue;
    const late = shutterShut(m, i, PHANTOM.late); f.through[i].push(p.id); m.events.push({ type: 'dash', by: p.id, late, x: p.x, y: p.y });
    // A plain one never cuts a great one short.
    if (late || !f.left[p.id] || f.by[p.id] <= PHANTOM.by) { f.left[p.id] = late ? PHANTOM.lateFor : PHANTOM.for; f.by[p.id] = late ? PHANTOM.lateBy : PHANTOM.by; }
  }
}
/** It starts again from the top each time. Told once, when it lights up. */
function spur(m: Match, team: 0 | 1, name: Synergy): void { if (m.squads[team].synergy !== name) return; if (!m.burst[team] && m.lost[team] < 3) m.events.push({ type: 'rally', team }); m.burst[team] = BURST[name]!; }
/** Notebook formula: 12 % at zero energy, plus half of the damage beyond it. `most`: men of one club carried off in one match; after that a spent man still falls and loses the ball, and gets up. */
export const INJURY = { base: 0.12, excess: 0.005, most: 2 };

export function createMatch(seed = 2075, squads: [Squad, Squad] = [BOILERMEN, ANVIL], t: Tuning = defaultTuning, layout: Layout = 'usual'): Match {
  const players = squads.flatMap((s, team) => s.members.map((q) => ({ q, team: team as 0 | 1 }))).map(({ q, team }, id) => { const post = squads[team].style?.posts?.[(id % 9) - 1]; return enlist(post ? { ...q, home: post } : q, team, id); });
  const m: Match = {
    tick: 0, freeze: 0, rng: seed | 0, skill: FULL,
    phase: 'kickoff', timer: 0, clock: t.halfSeconds * 60, half: 1, score: [0, 0], goals: [0, 0],
    players, brains: players.map(() => ({ windup: 0, cooldown: 0, held: 0, cornered: 0, wait: 0, roam: 0, alert: false, legs: false })),
    ball: { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, owner: -1, shooter: -1, aftertouch: 0, chain: 0 },
    pylons: [[-1, -1, 1], [1, -1, -1], [-1, 1, -1], [1, 1, 1]].map(([x, y, twist]) => ({ x: x * LAYOUTS[layout][0], y: y * LAYOUTS[layout][1], hits: 0, twist })),
    breakers: [-1, -1, -1], springs: [0, 0, 0], overload: { kind: 0, spot: -1, age: 0, wait: 0 }, power: [[0, 0, 0], [0, 0, 0]], gate: 0, active: -1, activeFor: 0, squads, bench: [[...(squads[0].bench ?? [])], [...(squads[1].bench ?? [])]], hurt: -1, swaps: [[], []], lost: [0, 0], carried: [0, 0], rally: [false, false], burst: [0, 0], links: [undefined, undefined], events: [],
  };
  if (layout !== 'usual') m.layout = layout;
  if (squads.some((s) => s.synergy === 'Phantom Step')) m.phantom = { left: players.map(() => 0), by: players.map(() => 0), through: SHUTTERS.map(() => []) };
  if (squads.some((s) => s.synergy === 'Meltdown')) m.melt = { falls: [0, 0], left: [0, 0] };
  if (squads.some((s) => s.synergy === 'Nothing to Lose')) m.gamble = { out: [false, false] };
  if (squads.some((s) => s.style?.door)) m.door = { half: t.halfSeconds * 60, at: [0, 0] };
  if (squads.some((s) => s.style?.swing)) m.swing = { left: [0, 0], wait: [0, 0], loose: [0, 0], held: -1 };
  if (squads.some((s) => s.synergy === 'Perfect Geometry')) m.geometry = { fresh: false, x: 0, y: 0 };
  kickoff(m);
  return m;
}

/** +1 when the team attacks toward positive x. Sides change at half time. */
export const attackDir = (m: Match, team: 0 | 1): 1 | -1 => ((team === 0) === (m.half === 1) ? 1 : -1);

/** Where a man waits for the ball, along the attacking frame. A club with a figure of its own fits the whole of it in its half: everybody stands still, so it is the best look at it there is. */
export function startOf(m: Match, p: Player): number {
  const l = m.squads[p.team].style?.posts; if (!l || p.role === 'Goalkeeper') return Math.min(p.home[0], p.home[0] > 0 ? -7 : p.home[0]);
  let front = -99, back = 99; for (const [x] of l) { front = Math.max(front, x); back = Math.min(back, x); }
  return (p.home[0] - front) * Math.min(1, 17 / (front - back)) - 3;
}
/** A man whose place is inside a pylon waits beside it. On the usual layout nobody moves: matches already played would change. */
function clear(m: Match, p: Player): void {
  if (!m.layout) return;
  for (const q of m.pylons) {
    const dx = p.x - q.x, dy = p.y - q.y, d = len(dx, dy), r = pylonRadius(q) + PLAYER_R + 0.1; if (d >= r) continue;
    p.x = q.x + (d ? dx / d : 0) * r; p.y = q.y + (d ? dy / d : Math.sign(q.y)) * r;
  }
}
/** `keep`: play resumes after an injury, so the breakers and overloads stay as they were. */
function kickoff(m: Match, keep = false): void {
  m.links = [undefined, undefined]; if (m.phantom) { m.phantom.left.fill(0); if (!keep) m.phantom.through = SHUTTERS.map(() => []); }
  for (const p of m.players) {
    if (p.out) continue;
    const d = attackDir(m, p.team);
    p.x = startOf(m, p) * d; p.y = p.home[1] * d; clear(m, p);
    Object.assign(p, { vx: 0, vy: 0, fx: d, fy: 0, mode: 'free', timer: 0, buffer: 0, noPickup: 0, fireHeld: 0, strikeHeld: 0, lift: 0, stamina: Math.min(breathOf(p), p.stamina + 0.5) });
  }
  m.ball = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, owner: -1, shooter: -1, aftertouch: 0, chain: 0 };
  if (!keep) { m.breakers = [-1, -1, -1]; m.springs = [0, 0, 0]; m.gate = 0; m.overload = { kind: 0, spot: -1, age: 0, wait: OVERLOAD.first }; m.power = [[0, 0, 0], [0, 0, 0]]; }
  m.phase = 'kickoff'; m.timer = 75; if (m.drop) lineUp(m);
}

/**
 * The duel at the drop. `gap`: metres from the ball, the same for both. `wait`: ticks before it goes up. `up`: ticks it takes
 * to come back down to the hands, `hand` metres high: that is the right moment. `top`: the highest it goes. `early`: a press
 * sooner than that misses. `late`: ticks after which nobody has it. `beaten`: ticks before the loser may touch it. `cos`: how
 * close to the stick a mate has to stand. `near`, `far`: how far the ball looks for one. `speed`: with nobody there.
 */
export const DROP = { gap: 1.25, wait: 40, up: 56, hand: 1.4, top: 3.6, early: 16, late: 14, beaten: 26, cos: 0.8, near: 3, far: 26, speed: 20 };
/** Height of the ball `u` of the way to the hands: up from the floor, over the top, and down. */
const FALL = (() => { const b = 8 * DROP.top - 4 * DROP.hand; return (b + Math.sqrt(b * b - 16 * DROP.hand ** 2)) / 2; })();
const heightOf = (u: number) => Math.max(0, (FALL / 2 + DROP.hand) * u - (FALL / 2) * u * u);
/** From this match on, every kickoff is a duel. Said before the first tick. */
export function faceOff(m: Match): Match { m.drop = { men: [-1, -1], at: 0, press: [undefined, undefined], held: [true, true], nerve: [0, 0] }; lineUp(m); return m; }
/** Is there a duel on, right now? */
export const dueling = (m: Match): Drop | undefined => (m.phase === 'kickoff' && m.drop && m.drop.men[0] >= 0 ? m.drop : undefined);
/** Ticks from the right moment: below 0 it is still to come. */
export const momentOf = (d: Drop): number => d.at - DROP.wait - DROP.up;
/** The front man of each figure steps up to the ball, both as close. */
function lineUp(m: Match): void {
  const d = m.drop!, men = ([0, 1] as const).map((team) => m.players.filter((p) => p.team === team && !p.out && p.role !== 'Goalkeeper').sort((p, q) => len(p.x, p.y) - len(q.x, q.y) || p.id - q.id)[0]);
  Object.assign(d, { men: [-1, -1], at: 0, press: [undefined, undefined], held: [true, true] }); if (!men[0] || !men[1]) return;
  d.men = [men[0].id, men[1].id]; d.nerve = [random(m) + random(m) - 1, random(m) + random(m) - 1];
  for (const p of men) { p.x = -attackDir(m, p.team) * DROP.gap; p.y = 0; }
  m.timer = DROP.wait + DROP.up + DROP.late;
}
/** One press each, and the closest to the right moment has the ball. It waits until the other can no longer do better. */
function duel(m: Match, d: Drop, inputs: (Input | undefined)[], t: Tuning): void {
  d.at++; const e = momentOf(d), off = [Infinity, Infinity]; m.ball.z = heightOf((d.at - DROP.wait) / DROP.up);
  for (const team of [0, 1] as const) {
    const by = d.men[team], i = inputs[by], down = !!i && (i.fire || !!i.strike);
    if (down && !d.held[team] && d.press[team] === undefined && d.at > DROP.wait) { d.press[team] = e; m.events.push({ type: 'drop', move: 'swing', team, by, off: e, miss: e < -DROP.early }); }
    d.held[team] = down; const v = d.press[team]; if (v !== undefined && v >= -DROP.early) off[team] = Math.abs(v);
  }
  const best = Math.min(off[0], off[1]), done = d.press[0] !== undefined && d.press[1] !== undefined;
  if (e < 0 || (!done && e <= best && e < DROP.late - 1)) return;
  // The button that won it is still down: it must not slide or shoot on the next tick.
  d.men.forEach((id, team) => { if (d.held[team]) m.players[id].fireHeld = m.players[id].strikeHeld = SPENT; });
  if (off[0] === off[1]) { m.events.push({ type: 'drop', move: 'loose' }); hop(m); }
  else { const team = off[0] < off[1] ? 0 : 1, p = m.players[d.men[team]]; m.events.push({ type: 'drop', move: 'won', team, by: p.id, off: d.press[team]! }); send(m, p, inputs[p.id] ?? NO_INPUT, t); m.players[d.men[1 - team]].noPickup = DROP.beaten; }
  setPhase(m, 'play', 0);
}
/** Where the winner strikes it: the mate the stick points at, or straight that way. Without the stick, a mate with room around him. */
function send(m: Match, p: Player, input: Input, t: Tuning): void {
  const way = input.aim ?? input, b = m.ball, n = len(way.x, way.y), aimed = n > 0.3; let best = aimed ? DROP.cos : -Infinity, x = aimed ? way.x / n : attackDir(m, p.team), y = aimed ? way.y / n : 0, speed = DROP.speed, to: number | undefined;
  for (const q of m.players) {
    if (q.team !== p.team || q === p || q.out || q.role === 'Goalkeeper') continue; const dx = q.x - b.x, dy = q.y - b.y, d = len(dx, dy); if (d < DROP.near || d > DROP.far) continue;
    const room = Math.min(...m.players.filter((o) => o.team !== p.team && !o.out).map((o) => len(o.x - q.x, o.y - q.y)));
    const worth = aimed ? (dx * x + dy * y) / d : Math.min(room, 9) - d * 0.2 + random(m) * 4;
    if (worth > best) { best = worth; to = q.id; }
  }
  if (to !== undefined) { const q = m.players[to], d = len(q.x - b.x, q.y - b.y); x = (q.x - b.x) / d; y = (q.y - b.y) / d; speed = Math.min(t.shotSpeed, 17 + d * 0.8); }
  Object.assign(b, { vx: x * speed, vy: y * speed, vz: 0, shooter: p.id, to, aftertouch: 0 }); p.fx = x; p.fy = y; p.noPickup = 15;
}
/** A drop ball that slips to one side: the opening duel is never the same twice. */
function hop(m: Match): void { m.ball.vy = (random(m) - 0.5) * 16; m.ball.vz = 5; }

/** Seeded generator (mulberry32), so a match replays identically. */
export function random(m: Match): number {
  m.rng = (m.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(m.rng ^ (m.rng >>> 15), 1 | m.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const len = (x: number, y: number) => Math.sqrt(x * x + y * y);

export const heldBy = (m: Match, team: 0 | 1) => m.breakers.filter((b) => b === team).length;
/** Two breakers are worth x1.5, all three x2. */
export const MULTIPLIER = [1, 1, 1.5, 2] as const;
export const multiplier = (m: Match, team: 0 | 1) => MULTIPLIER[heldBy(m, team)];
const beat = (m: Match, i: number, ahead: number) => (m.gate + ahead + i * SHUTTER.period * SHUTTER.shift) % SHUTTER.period;
/** Ticks before the shutter goes up, 0 while it is. */
export const shutterIn = (m: Match, i: number) => Math.max(0, SHUTTER.open - beat(m, i, 0));
/** Is the shutter up, now or in `ahead` ticks? */
export const shutterShut = (m: Match, i: number, ahead = 0) => beat(m, i, ahead) >= SHUTTER.open;
/** 0 flush with the floor, 1 fully up. It is up by the time it blocks. */
export function shutterLift(m: Match, i: number): number {
  const t = beat(m, i, 0);
  return t >= SHUTTER.open ? 1 : t > SHUTTER.open - 12 ? (t - SHUTTER.open + 12) / 12 : m.gate > 240 && t < 14 ? 1 - t / 14 : 0;
}
/** True while the lamps announce that it is about to rise. */
export const shutterWarns = (m: Match, i: number) => { const t = beat(m, i, 0); return t < SHUTTER.open && t >= SHUTTER.open - SHUTTER.warn; };
/** The shutter that stands across a straight path, if any. */
export function shutterAcross(m: Match, x: number, y: number, tx: number, ty: number, ahead = 0, room = 0.5): number {
  if (x * tx >= 0) return -1;
  const at = y + ((ty - y) * -x) / (tx - x);
  return SHUTTERS.findIndex((s, i) => Math.abs(at - s.y) < SHUTTER.half + room && shutterShut(m, i, ahead));
}

/** Is the goal at this end (sign of x) behind steel? */
export const sealed = (m: Match, end: number) => m.power[attackDir(m, 0) === Math.sign(end) ? 1 : 0][LOCKDOWN] > 0;
/** Team whose touch electrifies the ball, or -1. */
export const charged = (m: Match): -1 | 0 | 1 => (m.power[0][SURGE] > 0 ? 0 : m.power[1][SURGE] > 0 ? 1 : -1);

function overloads(m: Match): void {
  m.power.forEach((left, team) => left.forEach((n, kind) => { if (n > 0 && --left[kind] === 0) m.events.push({ type: 'overload', move: 'end', kind, spot: -1, team: team as 0 | 1, by: -1 }); }));
  const o = m.overload, clear = () => { o.spot = -1; o.wait = OVERLOAD.gap + Math.floor(random(m) * OVERLOAD.vary); };
  if (o.spot < 0) {
    if (--o.wait > 0) return;
    o.kind = Math.floor(random(m) * 3); o.spot = Math.floor(random(m) * 3); o.age = -OVERLOAD.arm;
    m.events.push({ type: 'overload', move: 'warn', kind: o.kind, spot: o.spot }); return;
  }
  if (++o.age === 0) m.events.push({ type: 'overload', move: 'up', kind: o.kind, spot: o.spot });
  if (o.age < 0) return;
  if (o.age > OVERLOAD.stay) { m.events.push({ type: 'overload', move: 'gone', kind: o.kind, spot: o.spot }); clear(); return; }
  const p = turnOrder(m).find((q) => q.mode === 'free' && len(q.x, q.y - SPOTS[o.spot].y) < PLAYER_R + OVERLOAD.reach);
  if (!p) return;
  m.power[p.team][o.kind] = OVERLOAD.lasts;
  // Only one team at a time can own the current in the ball.
  if (o.kind === SURGE) m.power[p.team ? 0 : 1][SURGE] = 0;
  m.events.push({ type: 'overload', move: 'taken', kind: o.kind, spot: o.spot, team: p.team, by: p.id }); clear();
}

/** The whole charge goes into the first opponent to touch the ball, or the man who holds it. */
function shock(m: Match, p: Player, dx: number, dy: number, t: Tuning): void {
  const team = charged(m) as 0 | 1, frozen = m.active === p.id || m.ball.owner === m.active;
  m.power[team][SURGE] = 0;
  Object.assign(p, { mode: 'down', timer: downFor(m, p, OVERLOAD.shock), heavy: false, buffer: 0, fireHeld: 0, strikeHeld: 0, noPickup: 30, vx: (dx * 11) / p.mass, vy: (dy * 11) / p.mass, fx: -dx, fy: -dy });
  if (frozen) m.freeze = t.heavyHitstopTicks;
  m.events.push({ type: 'shock', victim: p.id, team, x: p.x, y: p.y, dx, dy, frozen });
}
/** A loose ball drops at the feet of whoever it struck down: a rebound to win, not a free goal. */
function shockBall(m: Match, p: Player, t: Tuning): false {
  const b = m.ball, v = len(b.vx, b.vy), d = len(p.x - b.x, p.y - b.y) || 1;
  const dx = v > 3 ? b.vx / v : (p.x - b.x) / d, dy = v > 3 ? b.vy / v : (p.y - b.y) / d, side = random(m) < 0.5 ? -1 : 1;
  shock(m, p, dx, dy, t);
  b.vx = -dx * 5 - dy * side * 4; b.vy = -dy * 5 + dx * side * 4; b.vz = 5; b.aftertouch = 0; b.shooter = -1; b.chain = 0;
  return false;
}

export function step(m: Match, inputs: (Input | undefined)[], t: Tuning = defaultTuning): void {
  m.events = [];
  if (m.phase === 'over') return;
  const live = m.phase === 'play';
  // After a goal everyone pulls up where they are.
  const read = (i: number): Input => {
    if (m.phase === 'kickoff' || m.phase === 'goal' || m.phase === 'injury') return NO_INPUT;
    // While a move is on, its two men belong to it.
    const l = linkOf(m, i); if (!l) return m.ball.once !== undefined && m.ball.to === i ? meet(m, m.players[i], inputs[i] ?? NO_INPUT) : inputs[i] ?? NO_INPUT;
    if (l.kind !== RELAY) return l.kind === GUILLOTINE ? NO_INPUT : steer(m, l, i, inputs[i] ?? NO_INPUT);
    if (l.a === i) return { ...(inputs[i] ?? NO_INPUT), link: false };
    const p = m.players[i], to = runTo(m, l), d = len(to.x - p.x, to.y - p.y) || 1; return { ...NO_INPUT, x: (to.x - p.x) / d, y: (to.y - p.y) / d, sprint: true };
  };
  // Buttons are read during hitstop, so a press made in the freeze is never lost.
  if (live) m.players.forEach((p, i) => readFire(m, p, i, read(i), t));
  if (m.freeze > 0) { m.freeze--; return; }
  m.tick++; if (m.gamble) dare(m);
  // A goal, an injury, half time: everybody walks back, and the ball is nobody's.
  if (m.swing && !live) { swingEnds(m, 0); swingEnds(m, 1); m.swing.held = -1; m.swing.loose = [0, 0]; }
  if (!live && --m.timer <= 0) return nextPhase(m, t);
  if (live) {
    if (m.orders) toil(m);
    m.gate++; for (const team of [0, 1] as const) if (m.burst[team] > 0) m.burst[team]--; if (m.melt) simmer(m); if (m.door) shutIn(m); overloads(m); if (m.loot) loot(m, turnOrder(m)); springs(m); links(m, t);
    // Told once play is on again, so that it never drowns under a goal.
    for (const team of [0, 1] as const) { const name = m.squads[team].synergy, up = (name === 'Pack Mentality' || name === 'Glass Cannon') && synergy(m, team) > 0; if (up && !m.rally[team]) m.events.push({ type: 'rally', team }); m.rally[team] = up; }
    SHUTTERS.forEach((_, index) => { const b = beat(m, index, 0); if (b === SHUTTER.open - SHUTTER.warn) m.events.push({ type: 'shutter', index, move: 'warn' }); if (b === SHUTTER.open) m.events.push({ type: 'shutter', index, move: 'shut' }); if (b === 0) m.events.push({ type: 'shutter', index, move: 'open' }); });
  }
  // Winding up to strike a pass costs the legs too, and he turns to the goal whichever way he runs.
  const b = m.ball, man = b.once === undefined ? undefined : onceFor(m), was = man && [man.fx, man.fy] as const, heavy = (i: number) => (man?.id === i ? 1 - STRIKE.legs * powerOf(b.once!) : 1);
  const grit = [pack(m, 0), pack(m, 1)], legs = [drive(m, 0), drive(m, 1)], was0 = m.phantom && m.players.map((p) => p.x);
  // Pressing chosen in the GAME PLAN costs stamina (never energy). PRESS HIGH from the bench has its own price, in energy: see toil(). The plan's price is reduced by Team Chemistry, Conditioning and Pack Mentality. Choosing to hold the shape while behind saves some.
  const loadOf = (team: 0 | 1): number => {
    const sq = m.squads[team]; if (!sq.tactics) return 1;
    const behind = m.score[team] < m.score[1 - team], st = sq.style;
    const own = sq.own ?? st, load = pressesNow(st, behind) ? pressLoadOf(sq.chemistry, sq.tactics.training, pressShareOf(own, st)) * chaseOf(own, m.squads[1 - team].tactics) : 1;
    return (behind ? load * holdOf(own, sq.tactics) : load) * (calm(m, team) ? TACTICS.calmBreath : 1);
  };
  const drain = [loadOf(0), loadOf(1)], saved = [spare(m, 0, OUTLAST.breath), spare(m, 1, OUTLAST.breath)];
  // A Link-Up is paid for in advance: its two men run it to the end. A club without a style keeps the old way, that of the recorded matches.
  m.players.forEach((p, i) => movePlayer(p, read(i), m.ball.owner === i, t, (m.power[p.team ? 0 : 1][DEAD_WEIGHT] > 0 ? OVERLOAD.slow : 1) * legs[p.team] * heavy(i) * dashOf(m, p), grit[p.team] / drain[p.team], p.team === (m.mood?.team ?? 0) ? m.mood?.breath ?? 1 : 1, keeping(m, p) ? 1.7 : 1, saved[p.team], !m.squads[p.team].style || !!linkOf(m, i)));
  if (was0 && live) dashes(m, was0);
  if (man && was) square(m, man, ...was);
  // A keeper shuffles sideways with the eyes on the ball.
  for (const p of m.players) if (keeping(m, p) && p.mode === 'free' && m.ball.owner !== p.id) { const dx = m.ball.x - p.x, dy = m.ball.y - p.y, d = len(dx, dy); if (d > 1) { p.fx = dx / d; p.fy = dy / d; } }
  separate(m.players);
  turnOrder(m).forEach((p) => resolveTackle(m, p.id, t, read(p.id)));
  if (m.phase === 'kickoff') { const d = dueling(m); if (d) duel(m, d, inputs, t); return; }
  moveBall(m, inputs, t);
  if (m.swing && live && m.phase === 'play') swings(m);
  if (live && m.phase === 'play') { if (settled(m)) setPhase(m, 'over', 200); else if (--m.clock <= 0) setPhase(m, m.half === 1 || (m.half === 2 && m.golden && m.score[0] === m.score[1]) ? 'half' : 'over', 200); }
}

/** An order from the bench. `press`: step up and hunt the ball. `fold`: everybody behind it. */
export type Order = 'press' | 'fold';
/** `toll`: energy a second of play takes from every outfield player told to press. A club that presses by nature does not pay. */
export const ORDER = { toll: 0.5 };
/** The same order twice calls it off; the other one takes its place. */
export function giveOrder(m: Match, team: 0 | 1, order: Order): void { const l: [Order?, Order?] = m.orders ?? [undefined, undefined]; l[team] = l[team] === order ? undefined : order; m.orders = l; }
/** Another plan in the middle of a match. Every man takes the place it gives him, reserves included: they stand where the man they replaced did. */
export function replan(m: Match, team: 0 | 1, tactics: Tactics): void {
  const s = m.squads[team] = retuneSquad(m.squads[team], tactics);
  for (const p of m.players) if (p.team === team) p.home = s.style?.posts?.[(p.id % 9) - 1] ?? s.members[p.id % 9].home;
}
/** A club in Tempo that nobody presses: there is no second man to leave behind, and its hurry only costs. */
export const calm = (m: Match, team: 0 | 1): boolean => m.squads[team].tactics?.strategy === 'tempo' && !pressesNow(m.squads[1 - team].style, m.score[1 - team] < m.score[team]);
function toil(m: Match): void { for (const p of m.players) if (m.orders![p.team] === 'press' && !p.out && !keeping(m, p)) p.energy = Math.max(0, p.energy - ORDER.toll * TICK); }

/** Ties go to whoever is handled first, so the order flips every tick: neither team is favoured. */
const turnOrder = (m: Match) => (m.tick % 2 ? m.players : [...m.players].reverse());

/** Somebody has scored in overtime. */
const settled = (m: Match) => m.half === 3 && m.score[0] !== m.score[1];
function setPhase(m: Match, phase: Phase, timer: number): void {
  if (phase === 'half' || phase === 'over') cool(m);
  m.phase = phase; m.timer = timer; m.events.push({ type: 'whistle', phase });
}

function nextPhase(m: Match, t: Tuning): void {
  if (m.phase === 'kickoff') {
    hop(m); setPhase(m, 'play', 0); return;
  }
  if (settled(m)) return setPhase(m, 'over', 200);
  if (m.phase === 'injury') {
    const p = m.players[m.hurt]; if (m.squads[p.team].members.some((q) => q.number === p.number)) m.lost[p.team]++;
    replace(m, p); m.hurt = -1; changes(m); return kickoff(m, true);
  }
  if (m.phase === 'half' && m.half === 2) { m.half = 3; m.clock = t.halfSeconds * 60; }
  else if (m.phase === 'half') { m.half = 2; m.clock = t.halfSeconds * 60; m.pylons.forEach((p) => { p.hits = 0; }); m.players.forEach((p) => { p.energy = Math.min(ENERGY.full, p.energy + ENERGY.rest); }); }
  changes(m); kickoff(m);
}

function replace(m: Match, p: Player): void {
  const on = closest(m, p); m.swaps[p.team] = m.swaps[p.team].filter((s) => s.out !== p.id && s.on !== on?.number);
  m.brains[p.id] = { windup: 0, cooldown: 0, held: 0, cornered: 0, wait: 0, roam: 0, alert: false, legs: false };
  // Far from everything, so that nobody marks, passes to or runs into him.
  if (!on) { Object.assign(p, { out: true, mode: 'down', timer: 0, x: 0, y: -80, vx: 0, vy: 0 }); return; }
  m.bench[p.team] = m.bench[p.team].filter((q) => q !== on);
  // Somebody has to keep goal, whoever it is.
  const role = p.role === 'Goalkeeper' ? p.role : on.role;
  if (m.phantom) m.phantom.left[p.id] = 0;
  shed(m, p); Object.assign(p, { ...enlist({ ...on, home: p.home }, p.team, p.id), role });
}

/** Everything the two benches asked for since the last stoppage. A person's team only changes when told to. */
function changes(m: Match): void {
  for (const team of [0, 1] as const) {
    if (team || (m.active < 0 && !m.led)) coach(m, team);
    for (const s of [...m.swaps[team]]) {
      const p = m.players[s.out], on = m.bench[team].find((q) => q.number === s.on); if (!on || p.out) continue;
      m.events.push({ type: 'swap', team, id: p.id, off: { number: p.number, role: p.role }, on }); replace(m, p);
    }
    m.swaps[team] = [];
  }
}

/** Half a goal: nobody wins by forgetting the ball. */
export const injuryPoints = (t: Tuning) => t.goalPoints / 2;
function injure(m: Match, p: Player, by: Player, t: Tuning): void {
  const points = Math.round(injuryPoints(t) * multiplier(m, by.team)); m.score[by.team] += points; m.carried[p.team]++;
  m.events.push({ type: 'injury', victim: p.id, by: by.id, team: by.team, points, x: p.x, y: p.y, on: closest(m, p) });
  // One of theirs on the stretcher: they boil over as soon as play is on again.
  if (m.melt && m.squads[p.team].synergy === 'Meltdown') { if (raging(m, p.team)) { m.melt.left[p.team] = 0; m.events.push({ type: 'meltdown', team: p.team, move: 'end' }); } m.melt.falls[p.team] = MELT.falls; }
  m.phase = 'injury'; m.timer = INJURY_TICKS; m.hurt = p.id; p.mode = 'down'; p.timer = 9999;
  Object.assign(m.ball, { owner: -1, shooter: -1, aftertouch: 0, vx: m.ball.vx * 0.2, vy: m.ball.vy * 0.2 });
}

function scoreGoal(m: Match, team: 0 | 1, by: number, t: Tuning): void {
  const points = Math.round(t.goalPoints * multiplier(m, team)); m.score[team] += points; m.goals[team]++;
  m.events.push({ type: 'goal', team, by, x: m.ball.x, points });
  cool(m); m.phase = 'goal'; m.timer = GOAL_TICKS; m.ball.owner = -1; m.ball.aftertouch = 0;
  m.ball.vx *= 0.1; m.ball.vy *= 0.1;
  const lx = ARENA.halfX - BALL_R; m.ball.x = Math.max(-lx, Math.min(lx, m.ball.x));
}

/** 0 above `tires`, then up to 1 for a spent player. */
const worn = (p: Player) => Math.max(0, 1 - p.energy / ENERGY.tires);
/** What a man has left tells when he is hit. Taken off his resistance: `energy` for a spent man (in proportion below `ENERGY.tires`), `breath` when he is winded, `hurt` with an old wound, never more than `most` in all. `down`: how much longer a spent man stays on the floor. The kind of blow stays the business of the one who strikes. */
export const FRAIL = { energy: 0.12, breath: 0.04, hurt: 0.04, most: 0.15, down: 0.25 };
/** A club without a style only plays the recorded matches: there a tired man takes a hit like a fresh one. */
const wornIn = (m: Match, o: Player): number => (m.squads[o.team].style ? worn(o) : 0);
const frailty = (m: Match, o: Player): number => (m.squads[o.team].style ? Math.min(FRAIL.most, FRAIL.energy * worn(o) + (o.winded ? FRAIL.breath : 0) + (o.hurt ? FRAIL.hurt : 0)) : 0);
/** The most breath a player can hold with the energy left. */
export const breathOf = (p: Player) => Math.max(ENERGY.breath, p.energy / ENERGY.full);
/** What a tackle costs the one who takes it: the notebook formula, on the raw attributes. */
export const damageOf = (a: Attributes, b: Attributes) => Math.max(5, a.POW * 0.45 + a.AGR * 0.15 - (b.DEF * 0.35 + b.STA * 0.1));
const speedOf = (p: Player) => (1 + (p.attr.SPD - 70) * 0.004) * (1 - ENERGY.slow * worn(p));
const throwOf = (p: Player) => 1 + (p.attr.THR - 70) * 0.005;

/** On his feet, he looks where he aims, whichever way he runs: the pass, the shot and the charge all follow his eyes. */
function look(p: Player, input: Input): void { if (input.aim && p.mode === 'free') { p.fx = input.aim.x; p.fy = input.aim.y; } }

function readFire(m: Match, p: Player, i: number, input: Input, t: Tuning): void {
  if (p.buffer > 0) p.buffer--;
  look(p, input);
  const pressed = input.fire && p.fireHeld === 0;
  const released = !input.fire && p.fireHeld > 0;
  const held = p.fireHeld, wind = p.strikeHeld, struck = !!input.strike && wind === 0, loosed = !input.strike && wind > 0, b = m.ball;
  // His own shot is in the air: either button bends it, and nobody lunges after his own ball.
  if (bending(m, i)) { if (!input.strike) b.curb = false; p.fireHeld = input.fire ? SPENT : 0; p.strikeHeld = input.strike ? SPENT : 0; return; }
  // SHOOT while a pass is on its way to him: he gets ready, and strikes it as it comes. One press is enough.
  if (onceFor(m) === p && (struck || b.once !== undefined)) {
    if (b.once === undefined) { b.once = 0; m.events.push({ type: 'call', by: i }); }
    p.fireHeld = input.fire ? SPENT : 0; p.strikeHeld = input.strike ? SPENT : 0; p.linkHeld = !!input.link; p.buffer = 0; return;
  }
  const hasBall = m.ball.owner === i, call = !!input.link && !p.linkHeld; p.linkHeld = !!input.link;
  if (call && startLink(m, p, t)) return;
  if (p.mode === 'free') {
    if (!hasBall && input.dive && keeping(m, p)) { if (input.dive.feet) slide(m, p, input); else dive(m, p, input.dive); return; }
    if (hasBall && input.kick) { kick(m, p, i, input.kick); return; }
    if (hasBall && loosed) kick(m, p, i, shotOf(m, p, input, t, powerOf(wind)));
    else if (hasBall && released) kick(m, p, i, m.active === i ? passOf(m, p, held >= TAP, t, loftOf(held)) : instinct(m, p, held >= TAP, input, t));
    else if (!hasBall && (pressed || struck)) {
      const near = b.owner < 0 && p.noPickup === 0 && len(b.x - p.x, b.y - p.y) < 2.6;
      // Waiting for the return of a one-two, FIRE means strike it, however early.
      const l = m.links[p.team], due = l?.kind === SHOWSTOPPER && l.a === i;
      // Only a person asks for a shot early. Anybody else meant to tackle, and plays the ball as he sees fit.
      if (near || due) { p.buffer = due ? 40 : BUFFER; p.first = due || (struck && m.active === i) ? 'shot' : 'pass'; } else if (pressed) { slide(m, p, input); return; } else lunge(m, p, i, t);
    }
  }
  p.fireHeld = input.fire ? held + 1 : 0; // A shot is wound up with the ball in hand: a slide kept down must not fire what it wins.
  p.strikeHeld = !input.strike ? 0 : hasBall || wind < 0 ? wind + 1 : SPENT + 1; // Without the ball it counts from SPENT: how long a charge has been held.
}

/** `tap`: a quick shot, as it always was, `full`: a shot wound up all the way. `late`: ticks before it starts to build. `legs`: running lost at full power. */
export const STRIKE = { tap: 1, full: 1.3, late: 5, time: 28, legs: 0.4 };
/** 0 for a tap, 1 once the shot is fully wound up. */
export const powerOf = (held: number): number => Math.max(0, Math.min(1, (held - STRIKE.late) / STRIKE.time));
/**
 * The lob: PASS held past a tap goes up, and the longer the higher and the farther. `time`: ticks from the lowest to the
 * highest. `rise` and `hand`: what the highest adds to the upward speed and to the height of the hands, so that it clears
 * a shutter he leans on. `far`: what it adds to the throw. `near` and `long`: metres the lowest and the highest look for a
 * mate at. `meets`: height at which it comes down to him.
 */
export const LOB = { from: TAP, time: 26, up: 9, hands: 1.2, rise: 3, hand: 1, far: 0.25, near: 9, long: 21, meets: 1.6 };
/** 0 for the lowest lob, 1 for the highest. */
export const loftOf = (held: number): number => Math.max(0, Math.min(1, (held - LOB.from) / LOB.time));
/** The person's own ball is on its way, and can still be bent. */
export const bending = (m: Match, i: number): boolean => m.active === i && m.ball.shooter === i && m.ball.owner < 0 && m.ball.aftertouch > 0;

/**
 * The one-timer. `near`: metres from goal within which a man can be called on to strike a pass as it comes. `cos`, `sin`: how
 * far he turns toward the goal in a tick, half a turn in 24. `face`: how far round he has to be, or he only takes the ball.
 * `stray`: how much wider than from his hands a simulated player strikes it.
 */
export const ONCE = { near: 24, cos: 0.99144, sin: 0.13053, face: 0.5, stray: 1.5 };
/** A pass still on its way to the man it was meant for, who is on his feet. */
const coming = (m: Match, p: Player): boolean => { const b = m.ball, x = p.x - b.x, y = p.y - b.y; return b.owner < 0 && b.shooter >= 0 && p.mode === 'free' && !p.out && (x * b.vx + y * b.vy > 0 || len(x, y) < 1.5); };
const goalFrom = (m: Match, p: Player) => { const x = attackDir(m, p.team) * ARENA.halfX - p.x, d = len(x, p.y) || 1; return { x: x / d, y: -p.y / d, d }; };
/** The man SHOOT would call on right now, if any. */
export function onceFor(m: Match): Player | undefined {
  const p = m.ball.to === undefined ? undefined : m.players[m.ball.to];
  return p && m.phase === 'play' && !keeping(m, p) && !m.links[p.team] && coming(m, p) && goalFrom(m, p).d < ONCE.near ? p : undefined;
}
/** Winding up, he goes to stand where the ball will pass. */
function meet(m: Match, p: Player, input: Input): Input {
  const b = m.ball, v = len(b.vx, b.vy) || 1, ux = b.vx / v, uy = b.vy / v, along = Math.max(0, (p.x - b.x) * ux + (p.y - b.y) * uy);
  const x = b.x + ux * along - p.x, y = b.y + uy * along - p.y, d = len(x, y), go = d < 0.25 ? 0 : Math.min(1, d / 1.5) / d;
  return { ...NO_INPUT, fire: input.fire, strike: input.strike, x: x * go, y: y * go, sprint: d > 1.5 };
}
/** And turns to the goal, from the way `fx`, `fy` he was facing: his feet do not decide. */
function square(m: Match, p: Player, fx: number, fy: number): void {
  const g = goalFrom(m, p), cos = fx * g.x + fy * g.y, side = fx * g.y - fy * g.x < 0 ? -ONCE.sin : ONCE.sin;
  p.fx = cos > ONCE.cos ? g.x : fx * ONCE.cos - fy * side; p.fy = cos > ONCE.cos ? g.y : fy * ONCE.cos + fx * side;
}
/** Struck as it comes, as hard as he had time to wind up. Not round yet: he only takes the ball. */
function volley(m: Match, p: Player, wound: number, input: Input, t: Tuning): void {
  const g = goalFrom(m, p); if (p.fx * g.x + p.fy * g.y < ONCE.face) return;
  const speed = t.shotSpeed * throwOf(p) * cannon(m, p.team) * (STRIKE.tap + (STRIKE.full - STRIKE.tap) * powerOf(wound)), mine = m.active === p.id;
  let k = atGoal(m, p, mine ? input : NO_INPUT, speed);
  if (!mine) {
    // Nobody aims for him: a look at the keeper, or a guess, and a wider spread than from his hands.
    if (random(m) >= skillOf(m, p).eye) k = atGoal(m, p, { ...NO_INPUT, y: random(m) < 0.5 ? -1 : 1 }, speed);
    const e = (random(m) + random(m) - 1) * (100 - p.attr.THR) * 0.0032 * ONCE.stray, x = k.x - k.y * e, y = k.y + k.x * e, n = len(x, y); k = { ...k, x: x / n, y: y / n };
  }
  // The corner is seen from the ball, not from his chest: it may come a good metre away from him.
  const b = m.ball, gx = attackDir(m, p.team) * ARENA.halfX, ty = p.y + (k.y / k.x) * (gx - p.x), d = len(gx - b.x, ty - b.y); k = { ...k, x: (gx - b.x) / d, y: (ty - b.y) / d };
  kick(m, p, p.id, k, true); b.curb = mine && !!input.strike;
}

/**
 * The goal under the stick that aims. From afar it is too narrow for a thumb to point at: the slant of the stick is read
 * across it instead. `corner`: how far a corner is from the middle. `slant`: the sideways part that is already the corner,
 * a little less than a diagonal. `front`: how much the stick must point at that end, or he shoots the way it says.
 */
export const AIM = { corner: 2.8, slant: 0.65, front: 0.2 };
const across = (a: { y: number; corners?: boolean }): number => (a.corners ? (Math.abs(a.y) < 0.1 ? 0 : Math.sign(a.y)) : Math.max(-1, Math.min(1, a.y / AIM.slant))) * AIM.corner;

/** A corner of the goal: the one the stick asks for, or the one he looks at. */
function atGoal(m: Match, p: Player, input: Input, speed: number, lob = false): Kick {
  const gx = attackDir(m, p.team) * ARENA.halfX - p.x;
  if (input.aim) { const ty = across(input.aim), n = len(gx, ty - p.y); return { x: gx / n, y: (ty - p.y) / n, speed, lob }; }
  let ty = input.y ? Math.sign(input.y) * 2.8 : Math.max(-2.7, Math.min(2.7, p.y + (p.fy / Math.max(0.2, Math.abs(p.fx))) * Math.abs(gx)));
  // No corner chosen and the keeper right in the way: the shot looks for the open side by itself.
  const k = m.players.find((o) => o.team !== p.team && o.role === 'Goalkeeper'), at = k ? (k.x - p.x) / gx : 0;
  if (k && !input.y && at > 0 && at < 1) { const room = (y: number) => Math.abs(p.y + (y - p.y) * at - k.y); if (room(ty) < 1.4) ty = room(2.4) >= room(-2.4) ? 2.4 : -2.4; }
  const n = len(gx, ty - p.y); return { x: gx / n, y: (ty - p.y) / n, speed, lob };
}

/** A man nobody controls who meets the ball mid-stride: goal, mate or breaker, whatever is best in front of him. */
function instinct(m: Match, p: Player, lob: boolean, input: Input, t: Tuning): Kick {
  const full = (lob ? t.lobSpeed : t.shotSpeed) * throwOf(p) * cannon(m, p.team), d = attackDir(m, p.team);
  const gx = d * ARENA.halfX - p.x, gd = len(gx, p.y);
  if (gd < 25 && (gx * p.fx - p.y * p.fy) / gd > 0.8) return atGoal(m, p, input, full, lob);
  let best = 0.88, aim: Kick = { x: p.fx, y: p.fy, speed: full, lob };
  for (const o of m.players) {
    if (o.team !== p.team || o === p || o.mode === 'down') continue;
    const d0 = len(o.x - p.x, o.y - p.y); if (d0 < 3 || d0 > 26) continue;
    const speed = lob ? full : Math.min(full, 17 + d0 * 0.8), lead = d0 / speed;
    const x = o.x + o.vx * lead - p.x, y = o.y + o.vy * lead - p.y, n = len(x, y), cos = (x * p.fx + y * p.fy) / n;
    if (cos > best) { best = cos; aim = { x: x / n, y: y / n, speed, lob }; }
  }
  // A breaker still to be thrown, square in front, is worth more than a pass that happens to be there.
  BREAKERS.forEach((q, index) => {
    const x = q.x - p.x, y = q.y - p.y, n = len(x, y), cos = (x * p.fx + y * p.fy) / n;
    if (m.breakers[index] !== p.team && n < 13 && cos > 0.93 && cos > best - 0.03) { best = cos; aim = { x: x / n, y: y / n, speed: full, lob: false }; }
  });
  return aim;
}

/** The shot: the goal when he faces it, then a breaker, otherwise straight ahead. `breaker`: the one it is meant for, if any. */
export function shotOf(m: Match, p: Player, input: Input, t: Tuning, power = 0): Kick & { breaker?: number } {
  const speed = t.shotSpeed * throwOf(p) * cannon(m, p.team) * (STRIKE.tap + (STRIKE.full - STRIKE.tap) * power), d = attackDir(m, p.team);
  const gx = d * ARENA.halfX - p.x, gd = len(gx, p.y);
  if (gd < 27 && ((gx * p.fx - p.y * p.fy) / gd > 0.75 || (input.aim && input.aim.x * d > AIM.front))) return atGoal(m, p, input, speed);
  let best = 0.9, aim: Kick & { breaker?: number } = { x: p.fx, y: p.fy, speed, lob: false };
  BREAKERS.forEach((q, index) => {
    const x = q.x - p.x, y = q.y - p.y, n = len(x, y), cos = (x * p.fx + y * p.fy) / n;
    if (m.breakers[index] !== p.team && n < 14 && cos > best) { best = cos; aim = { x: x / n, y: y / n, speed, lob: false, breaker: index }; }
  });
  return aim;
}

/** The pass: the mate he looks at, near before far. The keeper only when he is looked at squarely. Nobody there: straight ahead. */
export function passOf(m: Match, p: Player, lob: boolean, t: Tuning, loft = 0): Kick {
  if (lob) return lobOf(m, p, loft, t);
  const grip = gripOf(m, p.team, SYNERGY.throw) * watchful(m, p.team, WATCH.pass), full = t.shotSpeed * throwOf(p) * grip;
  let best = 0.55, aim: Kick = { x: p.fx, y: p.fy, speed: Math.min(full, 26 * grip), lob };
  for (const o of m.players) {
    if (o.team !== p.team || o === p || o.mode === 'down' || o.out) continue;
    const d0 = len(o.x - p.x, o.y - p.y); if (d0 < 3 || d0 > 28) continue;
    const speed = Math.min(full, (17 + d0 * 0.8) * grip), lead = d0 / speed;
    const x = o.x + o.vx * lead - p.x, y = o.y + o.vy * lead - p.y, n = len(x, y), cos = (x * p.fx + y * p.fy) / n, rank = cos - d0 * 0.008;
    if (cos > (keeping(m, o) ? 0.93 : 0.6) && rank > best - 0.2) { best = rank + 0.2; aim = { x: x / n, y: y / n, speed, lob, to: o.id }; }
  }
  // Perfect Geometry: nobody that way, but the steel may lead to somebody. For the person only, the others work it out themselves.
  if (aim.to === undefined && m.geometry && m.active === p.id) { const w = helped(m, p, full, t); if (w) return { x: w.dx, y: w.dy, speed: w.speed, lob, bank: { to: w.to, x: w.x, y: w.y } }; }
  return aim;
}

/** One tick of flight, the same for the ball and for whoever wants to know where it will go. */
const GRAVITY = 26;
const dragOf = (t: Tuning) => 1 - t.ballDrag * TICK;

/** The lob comes down on the mate he looks at: a short hold looks for a near one, a long hold for a far one. */
function lobOf(m: Match, p: Player, loft: number, t: Tuning): Kick {
  const rise = t.lobLift + LOB.rise * loft, from = LOB.hands + LOB.hand * loft, full = t.lobSpeed * throwOf(p) * gripOf(m, p.team, SYNERGY.throw) * (1 + LOB.far * loft);
  // Time in the air, and metres covered for each m/s of the throw.
  let time = 0, reach = 0; for (let z = from, vz = rise, k = 1; vz > 0 || z > LOB.meets; time += TICK) { k *= dragOf(t); vz -= GRAVITY * TICK; z += vz * TICK; reach += k * TICK; }
  const want = LOB.near + (LOB.long - LOB.near) * loft, held = 0.75;
  let best = 0.35, aim: Kick = { x: p.fx, y: p.fy, speed: full, lob: true, rise, from };
  for (const o of m.players) {
    if (o.team !== p.team || o === p || o.mode === 'down' || o.out) continue;
    const d0 = len(o.x - p.x, o.y - p.y); if (d0 < 3 || d0 > 28) continue;
    const x = o.x + o.vx * time - p.x, y = o.y + o.vy * time - p.y, n = len(x, y) || 1, cos = (x * p.fx + y * p.fy) / n, rank = cos - Math.abs(d0 - want) * 0.015;
    if (cos > (keeping(m, o) ? 0.93 : 0.6) && rank > best) { best = rank; aim = { ...aim, x: x / n, y: y / n, speed: Math.min(full, Math.max(0, n - held) / reach), to: o.id }; }
  }
  return aim;
}

/** What a pass would do at a raised shutter: `hit` it, or go `over`. Nothing when none stands in the way. */
export function shutterFor(m: Match, k: Kick, t: Tuning): 'hit' | 'over' | undefined {
  let { x, y } = m.ball, z = k.lob ? k.from ?? LOB.hands : 0.6, vx = k.x * k.speed, vy = k.y * k.speed, vz = k.lob ? k.rise ?? LOB.up : 0, over: 'over' | undefined;
  for (let ahead = 1; ahead < 90; ahead++) {
    vx *= dragOf(t); vy *= dragOf(t); vz -= GRAVITY * TICK; x += vx * TICK; y += vy * TICK; z += vz * TICK; if (z < 0) { if (k.lob) break; z = vz = 0; }
    if (Math.abs(x) < SHUTTER.thick + BALL_R && SHUTTERS.some((s, i) => Math.abs(y - s.y) < SHUTTER.half + BALL_R && shutterShut(m, i, ahead))) { if (z <= SHUTTER.height) return 'hit'; over = 'over'; }
  }
  return over;
}

function kick(m: Match, p: Player, i: number, k: Kick, once = false): void {
  const l = m.links[p.team];
  if (l?.kind === SHOWSTOPPER && l.step === 2 && l.a === i) { const at = k.x * attackDir(m, p.team) > 0.3; if (at) k = { ...k, speed: k.speed * SHOW.power }; endLink(m, l, at ? 'made' : 'end'); }
  const b = m.ball; b.to = k.to; b.once = undefined; b.curb = false;
  b.owner = -1; b.shooter = i; b.chain = 0; b.aftertouch = AFTERTOUCH;
  b.vx = k.x * k.speed; b.vy = k.y * k.speed; b.vz = k.lob ? k.rise ?? LOB.up : 0; b.z = k.lob ? k.from ?? LOB.hands : 0.6;
  if (m.geometry) m.geometry = { fresh: true, to: k.bank && k.bank.to, x: k.bank?.x ?? 0, y: k.bank?.y ?? 0 };
  p.fx = k.x; p.fy = k.y; p.noPickup = 15; p.buffer = 0;
  m.events.push({ type: 'shot', x: b.x, y: b.y, lob: k.lob, by: i, speed: k.speed, ...(once && { once: true as const }) });
}

function lunge(m: Match, p: Player, i: number, t: Tuning): void {
  // Light aim assist: eight-way keys must still land an honest tackle. The ball carrier is preferred.
  let best = 5, ax = p.fx, ay = p.fy;
  for (const o of m.players) {
    if (o.team === p.team || o.mode === 'down' || o.mode === 'air') continue;
    const dx = o.x - p.x, dy = o.y - p.y, d = len(dx, dy);
    if (d === 0 || d >= 5 || (dx * p.fx + dy * p.fy) / d <= 0.6) continue;
    const rank = m.ball.owner === o.id ? d - 2.5 : d;
    if (rank < best) { best = rank; ax = dx / d; ay = dy / d; }
  }
  p.fx = ax; p.fy = ay;
  // Momentum and a sprint. His legs count, not the button. What makes his club faster makes his run faster too; a ball and chain does not make it slower.
  // A club without a style keeps the old way, that of the recorded matches: momentum alone.
  const pace = len(p.vx, p.vy), own = t.runSpeed * speedOf(p) * drive(m, p.team) * dashOf(m, p);
  p.heavy = pace * Math.sqrt(p.mass) > HEAVY.push && (!m.squads[p.team].style || pace > own * HEAVY.over);
  const speed = p.heavy ? t.chargeSpeed : t.tackleSpeed;
  p.vx = p.fx * speed; p.vy = p.fy * speed;
  p.mode = 'tackle'; p.timer = TACKLE_TICKS;
  m.events.push({ type: 'lunge', by: i, heavy: p.heavy });
}

/** Will what is left of this charge still reach somebody? Then the shoulder stays up: The Hit is never given away. */
function lands(m: Match, p: Player): boolean {
  return m.players.some((o) => {
    if (o.team === p.team || o.mode === 'down' || o.mode === 'air') return false;
    const x = o.x - p.x, y = o.y - p.y, along = x * p.fx + y * p.fy, off = Math.abs(x * p.fy - y * p.fx), closing = (p.vx - o.vx) * p.fx + (p.vy - o.vy) * p.fy;
    return along > 0 && off < PLAYER_R * 2 && along - PLAYER_R * 2 <= closing * p.timer * TICK + 0.6;
  });
}

/**
 * His own slide. SPD launches it, ATT and AGR hold it, weight and worn armour eat it, servo knees stretch it.
 * About 3 m for a Tank, 4.5 m for most, 5.5 m for a Disruptor.
 */
export function slideOf(p: Player): { speed: number; time: number; length: number; up: number } {
  const speed = ((SLIDE.speed + (p.attr.SPD - 70) * 0.12) / p.mass ** 0.35) * (1 - ENERGY.slow * worn(p));
  const time = Math.round((SLIDE.time + ((p.attr.ATT + p.attr.AGR) / 2 - 70) * 0.25) * (p.role === 'Disruptor' ? SLIDE.servo : 1)), s = time * TICK;
  return { speed, time, length: speed * s - (SLIDE.drag * s * s) / 2, up: p.role === 'Disruptor' ? SLIDE.spring : Math.round(SLIDE.up * Math.sqrt(p.mass)) };
}

/** Where the legs should go: ahead of the carrier, or of a loose ball, by the time it takes to get there. */
function prey(m: Match, p: Player): { x: number; y: number; d: number } | undefined {
  const o = m.players[m.ball.owner]; if (o && (o.team === p.team || o.mode === 'air')) return undefined;
  const q = o ?? m.ball, own = slideOf(p), lead = Math.min(0.4, len(q.x - p.x, q.y - p.y) / own.speed), x = q.x + q.vx * lead - p.x, y = q.y + q.vy * lead - p.y, d = len(x, y);
  return d > 0.2 && d < own.length + SLIDE.see ? { x: x / d, y: y / d, d } : undefined;
}

/** Down on the floor, feet first. The stick says which way, and the eye does the rest: only a man right behind is out of it. */
function slide(m: Match, p: Player, input: Input): void {
  const way = input.aim ?? input, mag = len(way.x, way.y); if (mag > 0.15) { p.fx = way.x / mag; p.fy = way.y / mag; }
  const to = prey(m, p); if (to && to.x * p.fx + to.y * p.fy > SLIDE.cone) { p.fx = to.x; p.fy = to.y; }
  const own = slideOf(p); p.vx = p.fx * own.speed; p.vy = p.fy * own.speed;
  // The press is spent: letting go later must never shoot a ball won on the way.
  p.mode = 'slide'; p.heavy = false; p.timer = own.time; p.fireHeld = p.strikeHeld = SPENT;
  m.events.push({ type: 'slide', by: p.id, x: p.x, y: p.y });
}

/** The legs go. Weight is no help, and the ball stays with the slider's side of the tackle. */
function resolveSlide(m: Match, p: Player, t: Tuning): void {
  // Wide for the man with the ball. Anybody else has to stand square in the way.
  const hit = (q: Player) => {
    if (q.team === p.team || q.mode === 'down' || q.mode === 'air') return false;
    const x = q.x - p.x, y = q.y - p.y, d = len(x, y), on = m.ball.owner === q.id;
    return d <= PLAYER_R * 2 + (on ? SLIDE.reach : 0.1) && x * p.fx + y * p.fy >= -0.2 * d && (on || Math.abs(x * p.fy - y * p.fx) < SLIDE.square);
  };
  const c = m.players[m.ball.owner], o = c && hit(c) ? c : m.players.find(hit); if (!o) return;
  const b = m.ball, stripped = c === o; if (stripped && charged(m) === o.team) { shock(m, p, -p.fx, -p.fy, t); return; }
  Object.assign(o, { mode: 'down', timer: downFor(m, o, SLIDE.down), buffer: 0, fireHeld: 0, strikeHeld: 0, noPickup: 30, vx: o.vx * 0.5 + p.fx * 4, vy: o.vy * 0.5 + p.fy * 4 });
  heat(m, o); wear(m, p, o, SLIDE.harm);
  const clean = stripped && (p.role === 'Disruptor' || keeping(m, p)), frozen = m.active === p.id || m.active === o.id;
  if (stripped) Object.assign(b, { owner: clean ? p.id : -1, shooter: -1, aftertouch: 0, chain: 0, x: p.x + p.fx, y: p.y + p.fy, vx: p.fx * 5, vy: p.fy * 5, vz: 2, z: 0.5 });
  p.mode = 'recover'; p.timer = clean && p.role === 'Goalkeeper' ? KEEPER.rise : stripped ? 8 : SLIDE.spring; p.vx *= 0.5; p.vy *= 0.5;
  if (frozen) m.freeze = Math.ceil(t.hitstopTicks * 0.7);
  m.events.push({ type: 'trip', by: p.id, victim: o.id, x: o.x, y: o.y, dx: p.fx, dy: p.fy, stripped, clean, frozen });
}

function dive(m: Match, p: Player, d: Dive): void {
  p.mode = 'dive'; p.timer = DIVE_TICKS; p.side = Math.sign(d.vy) || 1; p.reach = Math.max(0.2, Math.min(2.3, d.z));
  p.vy = d.vy; p.vx *= 0.2; m.events.push({ type: 'dive', by: p.id });
}

function movePlayer(p: Player, input: Input, hasBall: boolean, t: Tuning, load = 1, grit = 1, lung = 1, steps = 1, saved = 1, tireless = false): void {
  if (p.out) return;
  if (p.noPickup > 0) p.noPickup--;
  const mag = len(input.x, input.y);
  const moving = mag > 0.15;
  // Winding up a shot costs the legs: that is the moment to hit him.
  const wound = hasBall ? powerOf(p.strikeHeld) : 0, sprinting = p.mode === 'free' && input.sprint && moving && p.stamina > 0 && (!p.winded || tireless) && !wound;
  p.stamina = Math.max(0, Math.min(breathOf(p), p.stamina + (sprinting ? (-0.45 * (1.7 - p.attr.STA / 100)) / grit * saved : 0.22 * grit * lung) * TICK));
  if (p.winded) { if (p.stamina >= SPRINT.back * breathOf(p)) delete p.winded; } else if (sprinting && !tireless && p.stamina <= 0) p.winded = true;
  if (p.mode === 'free') {
    const nx = moving ? input.x / Math.max(1, mag) : 0;
    const ny = moving ? input.y / Math.max(1, mag) : 0;
    const top = (sprinting ? t.sprintSpeed : t.runSpeed) * (hasBall ? 0.94 : 1) * (1 - STRIKE.legs * wound) * speedOf(p) * load;
    const ax = nx * top - p.vx, ay = ny * top - p.vy, a = len(ax, ay);
    // Braking or cutting back bites harder than launching. A keeper lives on short steps.
    const slowing = nx * p.vx + ny * p.vy < 0 || !moving;
    const max = ((slowing ? t.brake : t.accel) * steps * TICK) / p.mass;
    const k = a > max ? max / a : 1;
    p.vx += ax * k; p.vy += ay * k;
    if (moving) { p.fx = input.x / mag; p.fy = input.y / mag; }
    look(p, input);
  } else {
    if (p.mode !== 'tackle' && p.mode !== 'slide' && p.mode !== 'air' && !(p.mode === 'dive' && p.timer > DIVE_GROUND)) { const v = len(p.vx, p.vy), k = v > 0 ? Math.max(0, 1 - (t.slide * TICK) / v) : 0; p.vx *= k; p.vy *= k; }
    if (p.mode === 'slide') { const v = len(p.vx, p.vy), k = v > 0 ? Math.max(0, 1 - (SLIDE.drag * TICK) / v) : 0, on = Math.max(0, input.x * p.fx + input.y * p.fy); p.vx = p.vx * k + (input.x - on * p.fx) * SLIDE.steer * TICK; p.vy = p.vy * k + (input.y - on * p.fy) * SLIDE.steer * TICK; }
    if (--p.timer <= 0) {
      if (p.mode === 'slide') { p.mode = 'recover'; p.timer = slideOf(p).up; p.vx *= 0.6; p.vy *= 0.6; } else if (p.mode === 'tackle') { p.mode = 'recover'; p.timer = RECOVER_TICKS; } else if (p.mode === 'air') { p.mode = 'recover'; p.timer = SLING.land; } else p.mode = 'free';
    }
    const u = p.mode === 'air' ? p.timer / SLING.time : 0; p.lift = 4 * SLING.high * u * (1 - u);
  }
  p.x += p.vx * TICK; p.y += p.vy * TICK;
  const lx = ARENA.halfX - PLAYER_R, ly = ARENA.halfY - PLAYER_R;
  if (p.x < -lx || p.x > lx) { p.x = Math.max(-lx, Math.min(lx, p.x)); p.vx *= p.mode === 'down' ? -0.5 : 0; }
  if (p.y < -ly || p.y > ly) { p.y = Math.max(-ly, Math.min(ly, p.y)); p.vy *= p.mode === 'down' ? -0.5 : 0; }
}

function pushOut(m: Match, p: Player): void {
  for (const py of m.pylons) {
    const dx = p.x - py.x, dy = p.y - py.y, d = len(dx, dy), r = pylonRadius(py) + PLAYER_R;
    if (d < r && d > 0) { p.x = py.x + (dx / d) * r; p.y = py.y + (dy / d) * r; }
  }
}

/** Steel does not give way: a standing body stops, a flying one rebounds. */
function shutterBody(m: Match, p: Player): void {
  const reach = SHUTTER.thick + PLAYER_R;
  if (Math.abs(p.x) >= reach) return;
  SHUTTERS.forEach((s, i) => {
    const dy = p.y - s.y, over = SHUTTER.half + PLAYER_R - Math.abs(dy);
    if (over <= 0 || !shutterShut(m, i)) return;
    const from = Math.sign(p.x - p.vx * TICK) || (p.team ? 1 : -1);
    if (over < reach - Math.abs(p.x)) { p.y += (Math.sign(dy) || 1) * over; return; }
    const speed = Math.abs(p.vx); p.x = from * reach;
    if (p.vx * from < 0) { if (speed > 9) m.events.push({ type: 'clang', x: 0, y: p.y, z: 1, speed, body: true }); p.vx *= p.mode === 'down' ? -0.45 : 0; }
  });
}

function shutterBall(m: Match): void {
  const b = m.ball, reach = SHUTTER.thick + BALL_R;
  if (Math.abs(b.x) >= reach || b.z > SHUTTER.height) return;
  SHUTTERS.forEach((s, i) => {
    if (Math.abs(b.y - s.y) >= SHUTTER.half + BALL_R || !shutterShut(m, i)) return;
    const from = Math.sign(b.x - b.vx * TICK) || 1; b.x = from * reach;
    if (b.vx * from >= 0) return;
    const speed = len(b.vx, b.vy); b.vx *= -0.8; b.aftertouch = 0;
    if (speed > 5) m.events.push({ type: 'clang', x: b.x, y: b.y, z: b.z, speed, body: false });
  });
}

function separate(players: Player[]): void {
  for (let i = 0; i < players.length; i++) for (let j = i + 1; j < players.length; j++) {
    const a = players[i], b = players[j];
    if (a.mode === 'air' || b.mode === 'air' || a.mode === 'down' || b.mode === 'down' || a.mode === 'tackle' || b.mode === 'tackle' || a.mode === 'slide' || b.mode === 'slide') continue;
    const dx = b.x - a.x, dy = b.y - a.y, gap = PLAYER_R * 2 - len(dx, dy);
    if (gap <= 0 || gap === PLAYER_R * 2) continue;
    const d = PLAYER_R * 2 - gap, ux = dx / d, uy = dy / d, share = b.mass / (a.mass + b.mass);
    a.x -= ux * gap * share; a.y -= uy * gap * share; b.x += ux * gap * (1 - share); b.y += uy * gap * (1 - share);
    // Shoulder to shoulder, the lighter one gives way.
    const into = (a.vx - b.vx) * ux + (a.vy - b.vy) * uy;
    if (into > 0) { const j = into * 0.55; a.vx -= ux * j * share; a.vy -= uy * j * share; b.vx += ux * j * (1 - share); b.vy += uy * j * (1 - share); }
  }
}

const UNTOUCHED = -Infinity;
/** Takes the energy a hit costs. Returns the damage beyond what was left. */
function wear(m: Match, p: Player, o: Player, harm = 1): number {
  // Armour from the floor goes with the first tackle. The plate goes instead of the man.
  if (o.piece !== undefined) { const whole = o.piece === BULWARK; shed(m, o); if (whole) return UNTOUCHED; }
  const damage = (damageOf({ ...p.attr, POW: p.attr.POW * pack(m, p.team) }, o.attr) * impact(m, p.team) * rage(m, p.team) * harm) / pack(m, o.team) / wall(m, o.team) * spare(m, o.team, OUTLAST.wear), had = o.energy; o.energy = Math.max(0, had - damage);
  if (had > 0 && o.energy === 0) m.events.push({ type: 'spent', by: p.id, victim: o.id, x: o.x, y: o.y });
  return damage - had;
}
function risk(m: Match, p: Player, o: Player, excess: number, t: Tuning): void {
  if (excess !== UNTOUCHED && o.energy === 0 && m.phase === 'play' && m.carried[o.team] < INJURY.most && random(m) < INJURY.base + excess * INJURY.excess + (o.hurt ? HURT.risk : 0) + (m.mood?.risk ?? 0)) injure(m, o, p, t);
}

function startLink(m: Match, p: Player, t: Tuning): boolean {
  const l = linkFor(m, p); if (!l) return false;
  m.links[p.team] = l; for (const q of [p, m.players[l.b]]) { q.stamina -= costOf(m, p.team); q.buffer = 0; q.fireHeld = q.strikeHeld = 0; }
  m.events.push({ type: 'link', move: 'start', kind: l.kind, team: p.team, a: l.a, b: l.b, x: l.x, y: l.y });
  if (l.kind === SHOWSTOPPER) {
    const q = m.players[l.b], x = q.x + q.vx * 0.12 - p.x, y = q.y + q.vy * 0.12 - p.y, d = len(x, y) || 1;
    kick(m, p, p.id, { x: x / d, y: y / d, speed: SHOW.speed, lob: false }); m.ball.aftertouch = 0; p.noPickup = 6;
  }
  if (l.kind === RELAY) {
    // The ball leaves from the line of the throw, not from the side it was carried on: the angle has to be true.
    const x = l.x - p.x, y = l.y - p.y, d = len(x, y); m.ball.x = p.x + (x / d) * 0.75; m.ball.y = p.y + (y / d) * 0.75;
    kick(m, p, p.id, { x: x / d, y: y / d, speed: t.shotSpeed * throwOf(p) * cannon(m, p.team), lob: false }); m.ball.aftertouch = 0;
  }
  return true;
}

export function endLink(m: Match, l: Link, move: 'made' | 'broken' | 'end'): void {
  const p = m.players[l.a], q = m.players[l.b]; m.links[p.team] = undefined;
  // A Broken Link empties both men.
  if (move === 'broken') p.stamina = q.stamina = 0;
  m.events.push({ type: 'link', move, kind: l.kind, team: p.team, a: l.a, b: l.b, x: m.ball.x, y: m.ball.y });
}

function links(m: Match, t: Tuning): void {
  for (const l of m.links) if (l) { l.age++; if (l.kind === RELAY) relay(m, l); else if (l.kind === GUILLOTINE) guillotine(m, l, t); else if (l.kind === SLINGSHOT) sling(m, l); else if (l.kind === TRAP) trap(m, l, t); else oneTwo(m, l); }
}

function relay(m: Match, l: Link): void {
  const b = m.ball, q = m.players[l.b], owner = m.players[b.owner];
  if (b.owner === l.b) return endLink(m, l, 'made');
  if (owner && owner.team !== q.team) return endLink(m, l, 'broken');
  if (owner) return endLink(m, l, 'end');
  // Knocked away by an opponent, or its man taken out.
  if (b.shooter !== l.a || q.mode === 'down') return endLink(m, l, 'broken');
  if (l.age > LINK.lasts) return endLink(m, l, 'end');
  if (l.bounced) bend(m, l);
}

function guillotine(m: Match, l: Link, t: Tuning): void {
  const o = m.players[l.at], men = [m.players[l.a], m.players[l.b]], owner = m.players[m.ball.owner];
  const over = (move: 'broken' | 'end', wait: number) => { for (const p of men) if (p.mode !== 'down') { p.mode = 'recover'; p.timer = wait; p.vx *= 0.5; p.vy *= 0.5; } endLink(m, l, move); };
  if (men.some((p) => p.mode === 'down')) return over('broken', 34);
  // A teammate got there first: nothing is lost. The ball got away: everything is.
  if (o.mode === 'down' || (owner && owner.team !== o.team)) return over('end', 8);
  if (owner !== o || l.age > LINK.wind + 40) return over('broken', 34);
  const left = Math.max(4, LINK.wind + LINK.late - l.age);
  let there = 0;
  for (const p of men) {
    const dx = o.x + o.vx * TICK * 2 - p.x, dy = o.y + o.vy * TICK * 2 - p.y, d = len(dx, dy) || 1; p.fx = dx / d; p.fy = dy / d;
    if (l.age <= LINK.wind) { p.vx *= 0.8; p.vy *= 0.8; m.brains[p.id].windup = 2; continue; }
    if (p.mode !== 'tackle') { p.mode = 'tackle'; p.heavy = true; m.brains[p.id].windup = 0; m.events.push({ type: 'lunge', by: p.id, heavy: true }); }
    const v = Math.min(LINK.pace, d / (left * TICK)); p.timer = 10; p.vx = p.fx * v; p.vy = p.fy * v;
    if (d < PLAYER_R * 2 + 0.55) there++;
  }
  if (there === 2) slam(m, l, o, men, t);
}

/** Both at once: he has nowhere to go, so he drops where he stands. */
function slam(m: Match, l: Link, o: Player, men: Player[], t: Tuning): void {
  const p = damageOf(men[0].attr, o.attr) >= damageOf(men[1].attr, o.attr) ? men[0] : men[1], b = m.ball, side = random(m) < 0.5 ? -1 : 1;
  for (const q of men) { q.mode = 'recover'; q.timer = 14; q.vx *= 0.15; q.vy *= 0.15; }
  Object.assign(o, { mode: 'down', timer: downFor(m, o, LINK.down), buffer: 0, fireHeld: 0, strikeHeld: 0, noPickup: 30, vx: p.fx * 3, vy: p.fy * 3, fx: -p.fx, fy: -p.fy });
  Object.assign(b, { owner: -1, shooter: -1, aftertouch: 0, chain: 0, vx: -p.fy * side * 6, vy: p.fx * side * 6, vz: 6, z: 1 });
  heat(m, o); const excess = wear(m, p, o, LINK.harm); m.freeze = t.heavyHitstopTicks + 3; endLink(m, l, 'made');
  m.events.push({ type: 'tackle', by: p.id, frozen: true, x: o.x, y: o.y, dx: p.fx, dy: p.fy, heavy: true, power: 1, mass: (men[0].mass + men[1].mass) / 2, victim: o.id, stripped: true });
  risk(m, p, o, excess, t);
}

/** The hips turn a little on the way: a carrier who only jogs aside is still caught, one who cuts hard is not. */
function track(m: Match, p: Player): void {
  const to = prey(m, p), v = len(p.vx, p.vy); if (!to || v < 6 || (p.vx * to.x + p.vy * to.y) / v < 0.3) return;
  const side = Math.sign(p.vx * to.y - p.vy * to.x), off = Math.abs(p.vx * to.y - p.vy * to.x), push = Math.min(off, SLIDE.home * TICK), nx = -p.vy / v, ny = p.vx / v;
  p.vx += nx * side * push; p.vy += ny * side * push; const w = len(p.vx, p.vy); p.vx *= v / w; p.vy *= v / w; p.fx = p.vx / v; p.fy = p.vy / v;
}

function resolveTackle(m: Match, i: number, t: Tuning, input: Input = NO_INPUT): void {
  const p = m.players[i], pow = p.attr.POW * pack(m, p.team) * rage(m, p.team);
  if (p.mode === 'air') return;
  pushOut(m, p); shutterBody(m, p);
  if (p.mode === 'slide') { track(m, p); return resolveSlide(m, p, t); }
  if (p.mode !== 'tackle' || linkOf(m, i)) return;
  const o = m.players.find((q) => {
    if (q.team === p.team || q.mode === 'down' || q.mode === 'air') return false;
    const dx = q.x - p.x, dy = q.y - p.y;
    return len(dx, dy) <= PLAYER_R * 2 + 0.35 && dx * p.fx + dy * p.fy >= 0;
  });
  // A charge about to miss can still go to the floor.
  if (!o) { if (input.fire && (input.strike ? p.strikeHeld - SPENT > SLIDE.from : p.timer < TACKLE_TICKS - SLIDE.from) && !lands(m, p)) slide(m, p, input); return; }
  if (p.fireHeld > 0) p.fireHeld = SPENT; if (p.strikeHeld > 0) p.strikeHeld = SPENT;
  const carrier = m.ball.owner === o.id;
  // Laying hands on a charged carrier: the one who tackles takes the current.
  if (carrier && charged(m) === o.team) { shock(m, p, -p.fx, -p.fy, t); return; }
  // Closing speed: about 9 m/s when catching a runner from behind, 33 m/s in a head-on sprint.
  const closing = (p.vx - o.vx) * p.fx + (p.vy - o.vy) * p.fy;
  const speed = Math.max(0, Math.min(1, (closing - 9) / 24));
  const power = Math.max(0, Math.min(1, speed * (0.65 + pow / 200) + (pow - 70) * 0.004));
  const involved = m.active === p.id || m.active === o.id;
  // Follow-through: a heavy body keeps going through the one it hits.
  const through = 0.2 + 0.2 * p.mass; p.mode = 'recover'; p.vx *= through; p.vy *= through;
  // A Tank shrugs off a weak tackle: force against resistance, both on the archetype attributes. A worn one less than a fresh one.
  const force = speed * 0.5 + pow * 0.006 + p.attr.AGR * 0.002 + (p.heavy ? 0.12 : 0) + (p.mass - 1) * 0.12 - ENERGY.weak * worn(p), resist = (o.mass - 1) * 0.12 + o.attr.DEF * 0.005 + o.attr.POW * 0.003 - frailty(m, o);
  const holds = force < resist;
  p.timer = holds ? 26 : 8;
  if (holds) { o.vx *= 0.4; o.vy *= 0.4; } else {
    const push = (p.heavy ? t.heavyKnockback : t.knockback) * Math.max(0.7, Math.min(1.35, Math.sqrt(p.mass / o.mass))) * (1 - ENERGY.soft * worn(p));
    o.mode = 'down'; o.timer = Math.round(downFor(m, o, p.heavy ? t.heavyDownTicks : t.downTicks) * (1 + FRAIL.down * wornIn(m, o))); o.buffer = 0; o.fireHeld = o.strikeHeld = 0;
    o.vx = p.fx * push; o.vy = p.fy * push; o.fx = -p.fx; o.fy = -p.fy; heat(m, o);
  }
  const excess = wear(m, p, o);
  const stripped = carrier && !holds;
  if (stripped) {
    const b = m.ball, side = random(m) < 0.5 ? -1 : 1;
    b.owner = -1; b.shooter = -1; b.aftertouch = 0; b.chain = 0;
    b.vx = p.fx * 5 - p.fy * side * 4; b.vy = p.fy * 5 + p.fx * side * 4; b.vz = 4; b.z = 1;
    o.noPickup = 30;
  }
  // Eighteen players collide often: only hits that matter to the person playing, or to the ball, stop time.
  const frozen = involved || (p.heavy && stripped);
  if (frozen) m.freeze = p.heavy ? t.heavyHitstopTicks : t.hitstopTicks;
  m.events.push({ type: 'tackle', by: i, frozen, x: o.x, y: o.y, dx: p.fx, dy: p.fy, heavy: p.heavy, power, mass: (p.mass + o.mass) / 2, victim: o.id, stripped });
  // Nothing left to absorb it: every hit may be the last.
  risk(m, p, o, excess, t);
}

export const pylonRadius = (p: Pylon) => (p.hits >= 3 ? PYLON_BROKEN_R : PYLON_R);

function moveBall(m: Match, inputs: (Input | undefined)[], t: Tuning): void {
  const b = m.ball;
  // Taken, cut out, bounced away, or its man is on the floor: the pass is nobody's any more.
  if (b.to !== undefined && !coming(m, m.players[b.to])) b.to = b.once = undefined;
  if (b.once !== undefined) b.once++;
  if (b.owner >= 0) {
    const p = m.players[b.owner];
    b.x = p.x + p.fx * 0.75; b.y = p.y + p.fy * 0.75; b.z = 0.75 + p.lift;
    if (p.mode === 'dive') { b.x = p.x + p.fx * 0.35; b.y = p.y + p.side * 1.25; b.z = p.timer > DIVE_GROUND ? p.reach : 0.45; }
    b.vx = p.vx; b.vy = p.vy; b.vz = 0;
    const lx = ARENA.halfX - BALL_R, ly = ARENA.halfY - BALL_R;
    b.x = Math.max(-lx, Math.min(lx, b.x)); b.y = Math.max(-ly, Math.min(ly, b.y));
    // The ball cannot poke through a shutter its carrier is leaning on.
    if (b.x * p.x < 0 && p.mode !== 'air') SHUTTERS.forEach((s, i) => { if (Math.abs(b.y - s.y) < SHUTTER.half && shutterShut(m, i)) b.x = Math.sign(p.x) * (SHUTTER.thick + BALL_R); });
    // Running the ball over the line counts too.
    if (m.phase === 'play' && b.x * attackDir(m, p.team) >= lx - 0.01 && Math.abs(b.y) < GOAL.half && !sealed(m, b.x)) scoreGoal(m, p.team, p.id, t);
    return;
  }
  if (b.aftertouch > 0) {
    b.aftertouch--;
    const input = inputs[b.shooter], v = len(b.vx, b.vy);
    if (input && (input.curve || (b.shooter === m.active && (input.fire || (input.strike && !b.curb)))) && v > 1) {
      // Only the sideways part of the stick bends the ball: it turns, it never speeds up.
      const way = input.aim ?? input, nx = -b.vy / v, ny = b.vx / v, side = way.x * nx + way.y * ny;
      b.vx += nx * side * t.curve * TICK; b.vy += ny * side * t.curve * TICK;
      const k = v / len(b.vx, b.vy);
      b.vx *= k; b.vy *= k;
    }
  }
  const drag = dragOf(t);
  b.vx *= drag; b.vy *= drag; b.vz -= GRAVITY * TICK;
  b.x += b.vx * TICK; b.y += b.vy * TICK; b.z += b.vz * TICK;
  if (b.z < 0) {
    // A steel ball: it lands hard, bounces low and loses pace on concrete.
    if (b.vz < -5) { m.events.push({ type: 'bounce', x: b.x, y: b.y, speed: -b.vz }); b.vx *= 0.9; b.vy *= 0.9; }
    b.z = 0; b.vz = b.vz < -3 ? -b.vz * 0.42 : 0;
  }
  const lx = ARENA.halfX - BALL_R, ly = ARENA.halfY - BALL_R, cx = b.vx, cy = b.vy;
  if (b.x < -lx || b.x > lx) {
    const shut = m.phase === 'play' && Math.abs(b.y) < GOAL.half && b.z < GOAL.height && sealed(m, b.x);
    if (m.phase === 'play' && !shut && Math.abs(b.y) < GOAL.half && b.z < GOAL.height) {
      const team = Math.sign(b.x) === attackDir(m, 0) ? 0 : 1;
      return scoreGoal(m, team, b.shooter, t);
    }
    if (m.phase === 'goal') { b.x = Math.sign(b.x) * lx; b.vx = 0; b.vy = 0; return; }
    const post = (Math.abs(Math.abs(b.y) - GOAL.half) < 0.55 && b.z < GOAL.height + 0.4) || (Math.abs(b.y) < GOAL.half && b.z < GOAL.height + 0.6);
    if (shut) { m.events.push({ type: 'clang', x: b.x, y: b.y, z: b.z, speed: len(b.vx, b.vy), body: false }); b.aftertouch = 0; if (m.geometry) m.geometry.fresh = false; }
    else m.events.push({ type: 'wall', x: b.x, y: b.y, z: b.z, speed: len(b.vx, b.vy), post });
    b.x = Math.max(-lx, Math.min(lx, b.x)); b.vx *= -t.wallBounce; bank(m, -cx, cy);
  }
  if (b.y < -ly || b.y > ly) {
    m.events.push({ type: 'wall', x: b.x, y: b.y, z: b.z, speed: len(b.vx, b.vy), post: false });
    flip(m);
    b.y = Math.max(-ly, Math.min(ly, b.y)); b.vy *= -t.wallBounce; bank(m, cx, -cy);
  }
  shutterBall(m);
  m.pylons.forEach((py, index) => bouncePylon(m, py, index, t));
  if (m.phase === 'play') for (const p of turnOrder(m)) if (tryPickup(m, p, inputs[p.id] ?? NO_INPUT, t)) break;
}

/** The first wall of a throw. `x`, `y`: how the ball would leave a perfect mirror. */
function bank(m: Match, x: number, y: number): void {
  const g = m.geometry, b = m.ball; if (!g?.fresh) return; g.fresh = false; if (m.phase !== 'play' || b.shooter < 0) return;
  const speed = len(x, y), out = mirror(m, m.players[b.shooter].team, speed); if (out === undefined || speed < 1) return;
  b.vx = (x / speed) * out; b.vy = (y / speed) * out; b.aftertouch = 0; if (g.to !== undefined) b.to = g.to;
  m.events.push({ type: 'bank', by: b.shooter, x: b.x, y: b.y, speed: out });
}

function springs(m: Match): void {
  m.breakers.forEach((held, index) => {
    if (held < 0 || --m.springs[index] > 0) return;
    m.breakers[index] = -1; m.events.push({ type: 'spring', index, x: BREAKERS[index].x, y: BREAKERS[index].y });
  });
}

/** A ball sent by a player throws the breaker it hits to that player's team. */
function flip(m: Match): void {
  const b = m.ball, speed = len(b.vx, b.vy);
  if (m.phase !== 'play' || b.shooter < 0 || speed < 8 || b.z > 2.6) return;
  const index = BREAKERS.findIndex((q) => q.y * b.y > 0 && Math.abs(b.x - q.x) < BREAKER_HALF + BALL_R), team = m.players[b.shooter].team;
  if (index < 0 || m.breakers[index] === team) return;
  m.breakers[index] = team; m.springs[index] = BREAKER.holds;
  m.breakers.forEach((q, i) => { if (q === team) m.springs[i] = Math.max(m.springs[i], BREAKER.rewind); });
  m.events.push({ type: 'breaker', index, team, by: b.shooter, held: heldBy(m, team), speed, x: b.x, y: BREAKERS[index].y });
}

function take(m: Match, p: Player, speed: number, input: Input, t: Tuning): true {
  const b = m.ball;
  // The ball arrives with its own weight: the receiver gives ground.
  if (speed > 8) { p.vx += (b.vx * 0.09) / p.mass; p.vy += (b.vy * 0.09) / p.mass; }
  if (b.shooter >= 0 && m.players[b.shooter].team !== p.team && p.role !== 'Goalkeeper') spur(m, p.team, 'Overdrive');
  const wound = b.to === p.id ? b.once : undefined; b.to = b.once = undefined;
  b.owner = p.id; b.aftertouch = 0; b.chain = 0;
  const l = m.links[p.team]; if (l?.kind === SHOWSTOPPER && l.a === p.id && l.step === 1) { l.step = 2; l.age = 0; }
  m.events.push({ type: 'pickup', by: p.id, speed });
  if (wound !== undefined) volley(m, p, wound, input, t);
  else if (p.buffer > 0) kick(m, p, p.id, p.first === 'shot' ? shotOf(m, p, input, t) : m.active === p.id ? passOf(m, p, false, t) : instinct(m, p, false, input, t));
  return true;
}

function tryPickup(m: Match, p: Player, input: Input, t: Tuning): boolean {
  const b = m.ball;
  if (p.noPickup > 0) return false;
  // The wall man of a one-two never holds it.
  const l = m.links[p.team]; if (l?.kind === SHOWSTOPPER && l.b === p.id && l.step < 2) return false;
  if (keeping(m, p)) return trySave(m, p, input, t);
  const low = p.mode === 'slide';
  if ((p.mode !== 'free' && !low) || b.z > (low ? SLIDE.low : 2) || len(b.x - p.x, b.y - p.y) > (PLAYER_R + BALL_R + (low ? 0.8 : 0.35)) * gripOf(m, p.team, SYNERGY.hands)) return false;
  if (charged(m) === (p.team ? 0 : 1)) return shockBall(m, p, t);
  const speed = len(b.vx, b.vy), friendly = b.shooter >= 0 && m.players[b.shooter].team === p.team;
  if (friendly || speed <= 17) return take(m, p, speed, input, t);
  // One honest roll per pass near the body: reading the game (INT) and hands (ATT) against ball speed.
  const chance = 0.3 + (p.attr.ATT - 70) * 0.008 + (p.attr.INT - 70) * 0.004 - (speed - 26) * 0.014 - (b.z > 1.3 ? 0.12 : 0) + (low ? 0.25 : 0);
  if (random(m) <= chance * watchful(m, p.team, WATCH.steal)) return take(m, p, speed, input, t);
  p.noPickup = 24;
  // Wide of the body it flies by. Square on, it hits: the ball comes off and the player feels it.
  const off = Math.abs((p.x - b.x) * b.vy - (p.y - b.y) * b.vx) / speed;
  if (off > 0.62) return false;
  const dx = b.vx / speed, dy = b.vy / speed, turn = (random(m) - 0.5) * 1.6, bx = -dx - dy * turn, by = -dy + dx * turn, n = len(bx, by), frozen = m.active === p.id || speed > 30;
  p.vx += (dx * speed * 0.3) / p.mass; p.vy += (dy * speed * 0.3) / p.mass;
  if (speed > 24 && p.mass < 1.2) { p.mode = 'recover'; p.timer = 16; }
  b.vx = (bx / n) * speed * 0.36; b.vy = (by / n) * speed * 0.36; b.vz = 5; b.aftertouch = 0; b.shooter = -1; b.chain = 0;
  if (frozen) m.freeze = t.hitstopTicks;
  m.events.push({ type: 'body', by: p.id, x: b.x, y: b.y, dx, dy, speed, frozen });
  return false;
}

/** Standing or in flight, the keeper holds the ball, or beats it away from the goal. */
function trySave(m: Match, p: Player, input: Input, t: Tuning): boolean {
  const b = m.ball, diving = p.mode === 'dive', air = diving && p.timer > DIVE_GROUND;
  if (p.mode !== 'free' && !diving) return false;
  const along = (b.y - p.y) * p.side;
  const touch = diving
    ? Math.abs(b.x - p.x) < 0.95 && along > -0.7 && along < KEEPER.stretch && (air ? Math.abs(b.z - p.reach) < 1.15 : b.z < 0.9)
    : len(b.x - p.x, b.y - p.y) < PLAYER_R + BALL_R + KEEPER.stand && b.z < 2.7;
  if (!touch) return false;
  if (charged(m) === (p.team ? 0 : 1)) return shockBall(m, p, t);
  const speed = len(b.vx, b.vy), friendly = b.shooter >= 0 && m.players[b.shooter].team === p.team;
  if (friendly || speed <= 15) return take(m, p, speed, input, t);
  const inZone = !!m.squads[p.team].tactics && !!m.squads[p.team].style?.zone;
  const skill = (p.attr.DEF - 70) * 0.006 + (p.attr.INT - 70) * (inZone ? TACTICS.zoneInterceptInt : TACTICS.baseInterceptInt);
  const good = random(m) <= 0.74 + skill - (speed - 26) * 0.012 - (diving ? 0.08 : 0);
  // Square on, it hits the body. Away from it, there is only a hand to stop it.
  const square = diving ? Math.abs(along) < KEEPER.chest : Math.abs((p.x - b.x) * b.vy - (p.y - b.y) * b.vx) / speed < KEEPER.square;
  const how: Save = good ? (random(m) < 0.62 + skill - (speed - 20) * 0.028 ? 'held' : 'beaten') : square ? 'spilled' : 'touched';
  m.events.push({ type: 'save', by: p.id, x: b.x, y: b.y, speed, how }); m.freeze = t.hitstopTicks;
  if (how === 'held') spur(m, p.team, 'Iron Grip');
  if (how === 'held') return take(m, p, speed, input, t);
  if (how === 'touched') {
    const away = Math.sign(b.y - p.y) || p.side; p.noPickup = 24; b.aftertouch = 0;
    b.vx *= KEEPER.slow; b.vy = b.vy * KEEPER.slow + away * (2 + random(m) * 5); b.vz = 1 + random(m) * 4; return false;
  }
  if (how === 'spilled') {
    // Off the chest and down in front of him. Whoever follows the shot is paid.
    p.vx += (b.vx * 0.16) / p.mass; p.noPickup = 26; b.x = p.x - Math.sign(p.x) * (PLAYER_R + BALL_R); b.vx = -Math.sign(p.x) * (3 + random(m) * 5); b.vy = (random(m) - 0.5) * 9; b.vz = 3; b.aftertouch = 0; b.shooter = -1; b.chain = 0; return false;
  }
  // Fists: wide of the frame, never back into the middle.
  const out = -Math.sign(p.x), side = Math.abs(b.y - p.y) > 0.25 ? Math.sign(b.y - p.y) : p.side;
  p.vx += (b.vx * 0.1) / p.mass; p.noPickup = 20;
  b.vx = out * (5 + random(m) * 5); b.vy = side * (11 + random(m) * 5); b.vz = 5; b.aftertouch = 0; b.shooter = -1; b.chain = 0;
  return false;
}

function bouncePylon(m: Match, py: Pylon, index: number, t: Tuning): void {
  const b = m.ball; if (b.z > PYLON_TOP) return;
  let nx = b.x - py.x, ny = b.y - py.y;
  const d = len(nx, ny), r = pylonRadius(py) + BALL_R;
  if (d >= r || d === 0) return;
  nx /= d; ny /= d;
  b.x = py.x + nx * r; b.y = py.y + ny * r;
  const broken = py.hits >= 3;
  if (broken) {
    // A shattered pylon has a slanted core: its rebound is turned by about 23 degrees.
    const c = 0.92, s = 0.392 * py.twist;
    [nx, ny] = [nx * c - ny * s, nx * s + ny * c];
  }
  const into = b.vx * nx + b.vy * ny;
  if (into >= 0) return;
  const speed = len(b.vx, b.vy);
  b.vx -= 2 * into * nx; b.vy -= 2 * into * ny;
  const k = Math.min(t.pylonBounce, 40 / Math.max(speed, 1));
  b.vx *= k; b.vy *= k; b.aftertouch = 0;
  const l = m.players[b.shooter] && m.links[m.players[b.shooter].team];
  if (l && l.kind === RELAY && l.at === index && !l.bounced) {
    // Off the stone and into the run: quicker than it came, on the outside, then it bends in.
    const q = m.players[l.b], to = len(q.x - b.x, q.y - b.y) / LINK.speed, x = q.x + q.vx * to - b.x, y = q.y + q.vy * to - b.y, d = len(x, y) || 1, out = 0.3 * (y >= 0 ? 1 : -1) * (x >= 0 ? 1 : -1);
    const ox = x / d - (y / d) * out, oy = y / d + (x / d) * out, n = len(ox, oy);
    b.vx = (ox / n) * LINK.speed; b.vy = (oy / n) * LINK.speed; b.vz = 3; l.bounced = true;
  }
  if (speed < 6) return;
  b.chain++;
  const scored = !broken && m.phase === 'play' && b.shooter >= 0;
  if (!broken) py.hits++;
  const points = scored ? Math.round(t.pylonPoints * multiplier(m, m.players[b.shooter].team)) : 0;
  if (scored) m.score[m.players[b.shooter].team] += points;
  m.events.push({ type: 'pylon', x: b.x, y: b.y, index, hits: py.hits, scored, chain: b.chain, points });
}
