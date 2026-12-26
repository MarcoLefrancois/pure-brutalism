import { describe, expect, it } from 'vitest';
import { createMatch, faceOff, LAYOUTS, PLAYER_R, pylonRadius, type Layout, type Match } from '../src/core/match';
import { PLAYABLE } from '../src/core/invited';
import { bout, kickOff, start } from '../src/core/season';
import { play } from '../src/core/session';
import { CLUBS } from '../src/core/squads';
import { Training } from '../src/core/training';
import { rerun, Watcher, type Entry } from '../src/core/watch-log';
import { layoutOf, NOTICE } from '../src/game/layout';

const AT = PLAYABLE.findIndex((c) => c.short === 'ANVIL');
const on = (layout: Layout, a = AT, b = 0, seed = 7): Match => faceOff(createMatch(seed, [PLAYABLE[a], PLAYABLE[b]], undefined, layout));
const spread = (m: Match) => m.pylons.map((p) => [Math.abs(p.x), Math.abs(p.y)]);
const four = (layout: Layout) => Array.from({ length: 4 }, () => [...LAYOUTS[layout]]);
/** Every man on the floor who stands inside a pylon. */
const inside = (m: Match) => m.players.filter((p) => !p.out && m.pylons.some((q) => Math.hypot(p.x - q.x, p.y - q.y) < pylonRadius(q) + PLAYER_R)).map((p) => `${m.squads[p.team].short} ${p.number}`);

describe('where the pylons stand', () => {
  it('is tight at the Anvil Dome, and usual at every other club', () => {
    expect(LAYOUTS).toEqual({ usual: [14, 8], tight: [11, 5] });
    for (const c of PLAYABLE) expect(layoutOf(c.short), c.short).toBe(c.short === 'ANVIL' ? 'tight' : 'usual');
    expect(spread(on('tight'))).toEqual(four('tight'));
  });
  it('stays usual in a season, a drill and a blind test, even with the Anvil on the floor', () => {
    expect(layoutOf('ANVIL', true)).toBe('usual');
    for (let day = 0; day < 5; day++) { const s = start(day, 1); for (let n = 0; n < 3; n++) { const m = kickOff(bout(s, n)); expect(spread(m)).toEqual(four('usual')); expect(m.layout).toBeUndefined(); } }
    expect(spread(new Training(0, 1).match)).toEqual(four('usual'));
    expect(createMatch(5, [CLUBS[1], CLUBS[0]], undefined, 'usual')).toEqual(createMatch(5, [CLUBS[1], CLUBS[0]]));
  });
  it('is the same floor turned by half a turn', () => {
    for (const l of ['usual', 'tight'] as const) { const { pylons } = on(l); for (const p of pylons) expect(pylons.filter((q) => q.x === -p.x && q.y === -p.y && q.twist === p.twist)).toHaveLength(1); }
  });
  it('changes neither the number of pylons, nor their points, nor the third hit that breaks them', () => {
    const [a, b] = (['usual', 'tight'] as const).map((l) => {
      const m = createMatch(3, undefined, undefined, l), q = m.pylons[3], seen: unknown[] = []; m.phase = 'play'; m.overload.wait = 9999;
      m.players.forEach((p) => Object.assign(p, { x: p.team ? 28 : -28, y: -15 }));
      for (let hit = 0; hit < 4; hit++) {
        const before = m.score[0]; Object.assign(m.ball, { x: q.x + 4, y: q.y, z: 0.5, vx: -30, vy: 0, vz: 0, owner: -1, shooter: 7, aftertouch: 0, chain: 0 });
        for (let i = 0; i < 20; i++) { m.players.forEach((p) => Object.assign(p, { x: p.team ? 28 : -28, y: -15, noPickup: 99 })); play(m); if (m.events.some((e) => e.type === 'pylon')) break; }
        seen.push([q.hits, pylonRadius(q), m.score[0] - before]);
      }
      return seen;
    });
    expect(b).toEqual(a); expect((b[2] as number[])[0]).toBe(3); expect((b[0] as number[])[2]).toBeGreaterThan(0);
  });
  it('lets no man start inside a pylon of the tight floor, whoever plays, in either half and after a goal', () => {
    for (let a = 0; a < PLAYABLE.length; a++) for (const pair of [[AT, a], [a, AT]]) {
      const m = on('tight', pair[0], pair[1]); expect(inside(m)).toEqual([]);
      for (const p of m.players) { const twin = m.players.find((q) => q.team !== p.team && q.id % 9 === p.id % 9)!; if (pair[0] === pair[1] && !m.drop!.men.includes(p.id) && !m.drop!.men.includes(twin.id)) { expect(p.x).toBeCloseTo(-twin.x); expect(p.y).toBeCloseTo(-twin.y); } }
    }
    let starts = 0; for (const foe of PLAYABLE.keys()) if (foe !== AT) { const m = on('tight', AT, foe, 20 + foe); let was = m.phase; while (m.phase !== 'over') { play(m); if (m.phase === 'kickoff' && was !== 'kickoff') { starts++; expect(inside(m), `${PLAYABLE[foe].short}, half ${m.half}`).toEqual([]); } was = m.phase; } }
    expect(starts).toBeGreaterThan(PLAYABLE.length);
  });
  it('is written in the log, and the match plays again the same on the same floor', () => {
    const log = (l: Layout) => { const m = on(l, AT, 4, 31), w = new Watcher(m); while (m.phase !== 'over') w.see(play(m)); return JSON.parse(JSON.stringify(w.entry('2026-12-26T12:00:00.000Z', 'abc', 31))) as Entry; }, again = (e: Entry) => JSON.parse(JSON.stringify(rerun(e))) as Entry;
    const tight = log('tight'), usual = log('usual'); expect(tight.layout).toBe('tight'); expect(again(tight)).toEqual(tight);
    // An entry from before the layouts has nothing written: it is the usual floor.
    expect(usual).not.toHaveProperty('layout'); expect(again(usual)).toEqual(usual); expect(tight.numbers).not.toEqual(usual.numbers);
  });
  it('is announced in one line, without a figure, and only when it is not the usual one', () => {
    expect(NOTICE.usual).toBe(''); expect(NOTICE.tight).toMatch(/^[A-Z ]{10,32}$/);
  });
});
