import { aiInputs } from './ai';
import { SHOWSTOPPER } from './links';
import { onceFor, step, type Input, type Match, type Player } from './match';
import { defaultTuning, type Tuning } from './tuning';

/**
 * Which player the person controls. The ball carrier always is; without the ball, the switch key picks the closest,
 * and control moves by itself only when the current player is clearly out of the action.
 */
export function chooseActive(m: Match, team: 0 | 1, input: Input, switchPressed: boolean): void {
  m.activeFor++;
  const set = (id: number) => { if (id !== m.active) { m.active = id; m.activeFor = 0; } };
  // A one-two comes back to the one who called it.
  const l = m.links[team]; if (l?.kind === SHOWSTOPPER && l.a === m.active) return;
  const b = m.ball, owner = m.players[b.owner];
  // SHOOT while our pass travels calls on the man it is meant for. He is the one to steer from there: the stick picks the corner.
  const man = onceFor(m); if (man?.team === team && (input.strike || (b.once !== undefined && man.id === m.active))) return set(man.id);
  if (owner?.team === team && owner.role !== 'Goalkeeper') return set(owner.id);
  const mates = m.players.filter((p) => p.team === team && p.role !== 'Goalkeeper');
  const far = (p: Player) => Math.hypot(b.x + b.vx * 0.25 - p.x, b.y + b.vy * 0.25 - p.y) + (p.mode === 'down' ? 12 : 0);
  const order = mates.sort((p, q) => far(p) - far(q)), now = m.players[m.active];
  if (!now || m.phase === 'kickoff') return set(order[0].id);
  if (b.aftertouch > 0 && b.shooter === m.active) return;
  if (switchPressed) return set((order[0].id === m.active ? order[1] : order[0]).id);
  const slack = owner ? 12 : 7;
  if (m.activeFor > 45 && !input.fire && !input.strike && now.mode !== 'tackle' && now.mode !== 'slide' && far(now) > far(order[0]) + slack) set(order[0].id);
}

/** Ticks the man just taken keeps the run he was on, for a thumb that is not on the stick yet. */
export const CARRY_ON = 40;
/** Full run, and too slow to call it one, in m/s. `stuck`: ticks in a row that slow before he gives up, so that a shoulder in passing does not stop him. */
const RUN = { from: 3, dead: 1, stuck: 10 };
/** Any move or button: from there the man is the person's. */
const touched = (i: Input) => !!(i.x || i.y || i.fire || i.strike || i.link);

/**
 * A man who takes the ball in full run, hands off, keeps going with it: straight on, for as long as it takes the person to move.
 * Straight on and not where the computer would go: he finishes his run, he does not play by himself.
 * The way he moves, not the way he leans: a man turning for the ball would pull up on the spot.
 * It starts only on the tick he has the ball, and a wall, a post, a hit or the loss of the ball ends it for good.
 */
function runOn(m: Match, human: Input, fresh: boolean, t: Tuning): Input | undefined {
  const p = m.players[m.active], had = m.run;
  if (touched(human) || m.phase !== 'play' || m.ball.owner !== m.active || p.mode !== 'free' || p.out) { m.run = undefined; return; }
  const v = Math.hypot(p.vx, p.vy);
  if (fresh) m.run = v > RUN.from ? { x: p.vx / v, y: p.vy / v, sprint: v > t.runSpeed, px: p.x, py: p.y, stuck: 0 } : undefined;
  else if (had && !m.freeze) {
    const stuck = ((p.x - had.px) * had.x + (p.y - had.py) * had.y) * 60 < RUN.dead ? had.stuck + 1 : 0;
    m.run = stuck < RUN.stuck ? { ...had, px: p.x, py: p.y, stuck } : undefined;
  }
  return m.run && { ...human, x: m.run.x, y: m.run.y, sprint: m.run.sprint };
}

/** The run of the computer under the hand of the person: his legs only. Any move or button ends it for good. With the ball, see runOn. */
function carryOn(m: Match, human: Input, own: Input, t: Tuning): Input {
  const fresh = m.activeFor === 0 || !!m.coast;
  if (m.activeFor === 0) m.coast = true;
  if (touched(human) || m.activeFor >= CARRY_ON || m.ball.owner === m.active || m.phase !== 'play') m.coast = false;
  const on = runOn(m, human, fresh, t); if (on) return on;
  return m.coast ? { ...human, x: own.x, y: own.y, sprint: own.sprint } : human;
}

/** One tick of a real match: AI everywhere, plus an optional person on team 0. Returns the inputs used, for replays. */
export function play(m: Match, human?: Input, switchPressed = false, t: Tuning = defaultTuning): Input[] {
  if (human) chooseActive(m, 0, human, switchPressed); else m.active = -1;
  const inputs = aiInputs(m);
  // His man is his alone. Hands off, he stops and waits: one who runs off by himself does not feel like yours.
  // Only the one he has just taken finishes his stride first, or his run when he has the ball: pulled up dead in full run, he looked frozen.
  if (human && m.active >= 0) inputs[m.active] = carryOn(m, human, inputs[m.active], t);
  step(m, inputs, t);
  return inputs;
}
