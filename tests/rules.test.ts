import { describe, expect, it } from 'vitest';
import { BREAKER, MULTIPLIER, OVERLOAD, createMatch, multiplier } from '../src/core/match';
import { play } from '../src/core/session';
import { defaultTuning } from '../src/core/tuning';
import { DRILLS } from '../src/core/training';
import { PRICE } from '../src/core/purse';
import { chapters, rules } from '../src/game/rules';
import front from '../src/game/front.ts?raw';
import { schooled } from '../src/game/front';

describe('HOW TO PLAY', () => {
  it('gives the points a match really counts', () => {
    const worth = Object.fromEntries(rules().points.map((p) => [p.name.toLowerCase(), p.worth])), seen = new Set<string>();
    for (let seed = 0; seed < 30 && seen.size < 3; seed++) {
      const m = createMatch(4000 + seed);
      while (m.phase !== 'over') {
        const lit = m.breakers.join(); play(m);
        for (const e of m.events) if ((e.type === 'goal' || e.type === 'injury' || (e.type === 'pylon' && e.scored)) && lit === '-1,-1,-1' && m.breakers.join() === lit) { expect(e.points, e.type).toBe(worth[e.type]); seen.add(e.type); }
      }
    }
    expect([...seen].sort()).toEqual(['goal', 'injury', 'pylon']);
  });
  it('follows the numbers when they change', () => { const r = rules({ ...defaultTuning, goalPoints: 20, pylonPoints: 3, halfSeconds: 125 }); expect(r.points.map((p) => p.worth)).toEqual([20, 10, 3]); expect(r.intro).toContain('2:05'); });
  it('has a part for each way to play, by the name on its button', () => {
    for (const c of chapters()) { expect(front.toUpperCase()).toContain(`'${c.name}'`); expect(c.more.every((m) => m.name && m.says), c.name).toBe(true); }
    expect(chapters().map((c) => c.name)).toEqual(['KICK OFF', 'CAREER', 'TRAINING']);
  });
  it('tells every drill, and as many as the title screen says', () => {
    const t = chapters()[2]; for (const d of DRILLS) expect(t.more.some((m) => m.name === d.name), d.name).toBe(true);
    expect(t.intro.startsWith(schooled(0, DRILLS.length - 1))).toBe(true); expect(DRILLS.length - 1).toBe(5);
  });
  it('gives the prices of the career', () => { const all = chapters()[1].more.map((m) => m.says).join(' '); for (const p of Object.values(PRICE)) expect(all).toContain(p.toLocaleString('en-US')); expect(all).not.toMatch(/undefined|NaN/); });
  it('tells the breakers and the overloads as they are', () => {
    const says = (n: string) => rules().more.find((q) => q.name === n)!.says, m = createMatch(1);
    m.breakers = [0, 0, -1]; expect(says('Breakers')).toContain(`×${multiplier(m, 0)},`); m.breakers = [0, 0, 0]; expect(says('Breakers')).toContain(`×${multiplier(m, 0)}.`); expect(MULTIPLIER[1]).toBe(1);
    expect(says('Breakers')).toContain(`${BREAKER.holds / 60} seconds`); expect(says('Overloads')).toContain(`${OVERLOAD.lasts / 60} seconds`);
  });
});
