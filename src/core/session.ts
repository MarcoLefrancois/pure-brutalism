import { aiInputs } from './ai';
import { SHOWSTOPPER } from './links';
import { step, type Input, type Match, type Player } from './match';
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

/** One tick of a real match: AI everywhere, plus an optional person on team 0. Returns the inputs used, for replays. */
export function play(m: Match, human?: Input, switchPressed = false, t: Tuning = defaultTuning): Input[] {
  if (human) chooseActive(m, 0, human, switchPressed); else m.active = -1;
  const inputs = aiInputs(m);
  if (human && m.active >= 0) {
    // Hands off the stick without the ball: the player keeps his place in the team, but never tackles or kicks by himself.
    const away = !human.x && !human.y && !human.fire && !human.strike && m.ball.owner !== m.active && m.activeFor > 20;
    inputs[m.active] = away ? { ...inputs[m.active], fire: false, strike: false, kick: undefined } : human;
  }
  step(m, inputs, t);
  return inputs;
}
