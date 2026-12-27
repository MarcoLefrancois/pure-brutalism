import { COIN_WORTH } from '../core/loot';
import { BREAKER, INJURY, KINDS, MULTIPLIER, OVERLOAD, injuryPoints } from '../core/match';
import { defaultTuning, type Tuning } from '../core/tuning';

export interface Rules { intro: string; points: { worth: number; name: string; how: string }[]; more: { name: string; says: string }[] }
const secs = (ticks: number) => Math.round(ticks / 60);

/** The rules in one page. Every number comes from the match itself, so the page cannot fall behind. */
export function rules(t: Tuning = defaultTuning): Rules {
  const half = `${Math.floor(t.halfSeconds / 60)}:${String(t.halfSeconds % 60).padStart(2, '0')}`, [lock, surge, weight] = KINDS;
  return {
    intro: `Nine against nine, two halves of ${half}. No fouls: you can tackle anybody, ball or no ball. Most points wins.`,
    points: [
      { worth: t.goalPoints, name: 'Goal', how: 'The ball in their net' },
      { worth: injuryPoints(t), name: 'Injury', how: `Put a man out of the match, ${INJURY.most} a club at most` },
      { worth: t.pylonPoints, name: 'Pylon', how: 'Hit one with the ball, until it breaks' },
    ],
    more: [
      { name: 'The drop', says: 'Every kickoff is a duel. Press SHOOT when the ring closes on the ball. The closest to the moment sends it where he steers.' },
      { name: 'Breakers', says: `Three on the walls. Hit them with the ball: with two lit all your points count ×${MULTIPLIER[2]}, with three ×${MULTIPLIER[3]}. They go out after ${secs(BREAKER.holds)} seconds.` },
      { name: 'Shutters', says: 'Steel walls rise on the halfway line when their lamps flash. Go around, or hold PASS until the ball goes over.' },
      { name: 'Overloads', says: `Step on the lit hatch at halfway for ${secs(OVERLOAD.lasts)} seconds of power. ${lock} shuts your goal. ${surge} makes the ball stun an opponent. ${weight} slows them all.` },
      { name: 'Link-Ups', says: 'When the floor lights up, two of your men can make a move together. One button.' },
      { name: 'Energy', says: 'Every hit wears a man down. Tired, he is slower and gets hurt more easily. Send him to the bench.' },
      { name: 'In a season', says: `Step on what lies on the floor. A coin is worth ${COIN_WORTH} credits. Armour helps until its man is hit.` },
    ],
  };
}

const el = (tag: string, text = '') => { const e = document.createElement(tag); e.textContent = text; return e; };
export function writeRules(box: HTMLElement): void {
  const r = rules(), points = el('div'), more = el('dl'); points.className = 'points';
  for (const p of r.points) { const d = el('div'); d.append(el('strong', String(p.worth)), el('b', p.name), el('span', p.how)); points.append(d); }
  for (const m of r.more) { const d = el('div'); d.append(el('dt', m.name), el('dd', m.says)); more.append(d); }
  box.replaceChildren(el('p', r.intro), points, more);
}
