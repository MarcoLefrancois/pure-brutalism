import { describe, expect, it } from 'vitest';
import { createMatch, faceOff, NO_INPUT, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { defaults, feelOf } from '../src/game/bindings';
import { fate } from '../src/game/drop-words';
import { ImpactClock } from '../src/game/impact-clock';
import { drawLinks, type Pen } from '../src/game/link-marks';
import { honestSettings } from '../src/game/retro-match';

describe('what the television keeps', () => {
  it('starts like the full game', () => {
    for (const o of [undefined, null, 'x', {}, { level: 9, speed: -1, volume: 4, music: 'loud', shake: 3, matches: 1.5, play: 'feet', binds: { pad: 3 } }])
      expect(honestSettings(o)).toEqual({ level: 0, speed: 1, volume: 0.8, music: 0.6, shake: 1, slow: true, matches: 0, play: 'auto', binds: defaults(), feel: feelOf() });
  });
  it('keeps a button that was chosen', () => {
    const binds = defaults(); binds.pad.link = ['B10']; const kept = honestSettings(JSON.parse(JSON.stringify({ level: 2, slow: false, binds })));
    expect(kept.binds.pad.link).toEqual(['B10']); expect(kept.level).toBe(2); expect(kept.slow).toBe(false);
  });
});

describe('the Impact Cam, without its picture', () => {
  it('freezes, crawls, then gives the match back', () => {
    const said: boolean[] = [], c = new ImpactClock((on) => said.push(on)); expect(c.begin('goal')).toBe(true);
    expect(c.pace(0.05, false)).toBe(0); expect(c.pace(0.4, false)).toBeCloseTo(0.3); expect(c.share).toBe(1); expect(c.pace(0.01, true)).toBe(1);
    expect(c.pace(2, false)).toBe(1); expect(c.on).toBe(false); expect(c.share).toBe(0); expect(said).toEqual([true, false]);
  });
  it('is rare in open play, and can be turned off', () => {
    const c = new ImpactClock(() => {}); expect(c.begin('ko')).toBe(true); c.pace(3, false); expect(c.begin('ko')).toBe(false); expect(c.begin('goal')).toBe(true); c.stop(); c.enabled = false; expect(c.begin('injury')).toBe(false);
  });
});

/** Somebody who runs at the goal and tries every Link-Up on offer. */
function played(link: boolean): { m: Match; offers: number; made: number } {
  let offers = 0, made = 0, m!: Match; const pen: Pen = { line: () => {}, ring: () => {} };
  for (let seed = 1; seed <= 4; seed++) {
    m = faceOff(createMatch(seed));
    for (let t = 0; t < 3600; t++) { const offer = drawLinks(pen, m, (id) => ({ x: m.players[id].x, z: m.players[id].y })); if (offer) offers++; play(m, { ...NO_INPUT, x: 0.6, link: link && !!offer, sprint: t % 90 < 30 }); made += m.events.filter((e) => e.type === 'link' && e.move === 'start' && m.players[e.a].team === 0).length; }
  }
  return { m, offers, made };
}
it('offers the Link-Ups on the floor, and one is called with its button', () => { const { offers, made } = played(true); expect(offers).toBeGreaterThan(0); expect(made).toBeGreaterThan(0); });
it('names what the drop gave', () => { expect(fate({ type: 'drop', move: 'won', team: 0, by: 1, off: 0 } as never, 0)).toBe('Perfect'); expect(fate({ type: 'drop', move: 'won', team: 1, by: 9, off: 3 } as never)).toBe('No press'); });
