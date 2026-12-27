import { describe, expect, it } from 'vitest';
import { createMatch, faceOff } from '../src/core/match';
import { play } from '../src/core/session';
import { ANVIL, BOILERMEN, type Member } from '../src/core/squads';
import {
  TACTICS,
  TRAP_POSTS,
  applyTactics,
  availableTraining,
  canRunFieldTraining,
  longFactor,
  onceFactor,
  pressLoadOf,
  styleFromTactics,
  zonePullFactor,
} from '../src/core/tactics';

describe('tactics equations and presets', () => {
  it('scales pressing stamina load down with Chemistry and Conditioning', () => {
    const low = pressLoadOf(52);
    const neutral = pressLoadOf(67);
    const high = pressLoadOf(100);
    const cardio = pressLoadOf(67, 'conditioning');
    expect(low).toBeGreaterThan(neutral);
    expect(neutral).toBeGreaterThan(high);
    expect(high).toBeGreaterThanOrEqual(1);
    expect(cardio).toBeLessThan(neutral);
    expect(neutral).toBeCloseTo(1 + TACTICS.alphaPress, 5);
  });

  it('scales Zone sliding, one-timers and long passes per player INT and Chemistry', () => {
    expect(zonePullFactor(86)).toBeGreaterThan(zonePullFactor(70));
    expect(zonePullFactor(70)).toBeGreaterThan(zonePullFactor(56));
    expect(onceFactor(86, 100)).toBeGreaterThan(onceFactor(70, 67));
    expect(onceFactor(56, 52)).toBeLessThan(onceFactor(70, 67));
    expect(longFactor(86)).toBeGreaterThan(longFactor(56));
  });

  it('maps formations, base strategies and trailing plans into AI Style', () => {
    const man = styleFromTactics(BOILERMEN.style, { formation: 'man-to-man', strategy: 'balanced', trailing: 'hold-shape' });
    expect(man.zone).toBe(false);
    expect(man.line).toBe(0);
    expect(man.press).toBe(false);
    expect(man.trailing).toBeUndefined();

    const trap = styleFromTactics(BOILERMEN.style, { formation: 'trap-counter', strategy: 'tempo', trailing: 'direct-play' });
    expect(trap.posts).toEqual(TRAP_POSTS);
    expect(trap.zone).toBe(true);
    expect(trap.once).toBe(TACTICS.tempoOnce);
    expect(trap.long).toBeCloseTo(TACTICS.trapLong, 5);
    expect(trap.trailing?.press).toBe(false);
    expect(trap.trailing?.long).toBeCloseTo(TACTICS.trapLong + TACTICS.directLong, 5);

    const pack = styleFromTactics(BOILERMEN.style, { formation: 'compact-zone', strategy: 'pack-press', trailing: 'unleash-pack' });
    expect(pack.zone).toBe(true);
    expect(pack.press).toBe(true);
    expect(pack.line).toBe(2);
    expect(pack.trailing).toEqual({ line: 3, press: true });
  });

  it('applies Film Room +3 INT without mutating the source squad', () => {
    const baseInt = BOILERMEN.members.map((m) => m.attr.INT);
    const ready = applyTactics(BOILERMEN, {
      formation: 'compact-zone',
      strategy: 'balanced',
      trailing: 'unleash-pack',
      training: 'film-room',
    });
    expect(BOILERMEN.members.map((m) => m.attr.INT)).toEqual(baseInt);
    expect(ready.members.map((m) => m.attr.INT)).toEqual(baseInt.map((v) => Math.min(99, v + TACTICS.filmRoomInt)));
  });

  it('locks field training when any dressed starter is hurt, keeping Film Room and Rest open', () => {
    const healthy: Member[] = BOILERMEN.members.map((m) => ({ ...m, hurt: false }));
    expect(canRunFieldTraining(healthy)).toBe(true);
    expect(availableTraining(healthy)).toEqual(['rest', 'film-room', 'pack-drill', 'conditioning']);

    const injured: Member[] = healthy.map((m, i) => (i === 2 ? { ...m, hurt: true } : m));
    expect(canRunFieldTraining(injured)).toBe(false);
    expect(availableTraining(injured)).toEqual(['rest', 'film-room']);
  });

  it('replays deterministically with tactics applied', () => {
    const home = applyTactics({ ...BOILERMEN, chemistry: 88 }, {
      formation: 'trap-counter',
      strategy: 'pack-press',
      trailing: 'unleash-pack',
      training: 'conditioning',
    });
    const away = applyTactics({ ...ANVIL, chemistry: 67 }, {
      formation: 'man-to-man',
      strategy: 'tempo',
      trailing: 'direct-play',
      training: 'film-room',
    });
    const run = () => {
      const m = faceOff(createMatch(424242, [home, away]));
      while (m.phase !== 'over') play(m);
      return [...m.score, ...m.goals, m.tick, m.rng];
    };
    expect(run()).toEqual(run());
  });
});
