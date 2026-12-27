import { describe, expect, it } from 'vitest';
import { chemistry } from '../src/core/bond';
import { createMatch, faceOff } from '../src/core/match';
import { REST, bout, close, enter, propose, revive, simulate, start, today } from '../src/core/season';
import { play } from '../src/core/session';
import { ANVIL, BOILERMEN, type Member } from '../src/core/squads';
import {
  REST_FIELD,
  TACTICS,
  TRAP_POSTS,
  applyTactics,
  availableTraining,
  canRunFieldTraining,
  chooseAiTraining,
  defaultTactics,
  longFactor,
  onceFactor,
  pressLoadOf,
  retuneSquad,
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

  it('retunes formation and strategy at half time without stacking Film Room INT twice', () => {
    const startSq = applyTactics(BOILERMEN, {
      formation: 'compact-zone',
      strategy: 'balanced',
      trailing: 'unleash-pack',
      training: 'film-room',
    });
    const afterHalf = retuneSquad(startSq, {
      formation: 'man-to-man',
      strategy: 'pack-press',
      trailing: 'direct-play',
    });
    expect(afterHalf.members.map((m) => m.attr.INT)).toEqual(startSq.members.map((m) => m.attr.INT));
    expect(afterHalf.style?.zone).toBe(false);
    expect(afterHalf.style?.press).toBe(true);
    expect(afterHalf.tactics?.training).toBe('film-room');
  });

  it('runs weekly Pack Drill, field recovery trade-off, AI training choice and save/revive round-trip', () => {
    const s = start(777, 0);
    const nine = propose(s, 0);
    const beforeChem = chemistry(s, 0, nine);
    s.tactics = { ...defaultTactics(BOILERMEN.style), training: 'pack-drill' };

    // Play day 0 and close it
    const mySheet = simulate(bout(s, 0));
    enter(s, mySheet, false);
    const others = today(s).slice(1).map((_, idx) => simulate(bout(s, idx + 1)));
    close(s, ...others);

    // Pack Drill recorded and cleared for next day; chemistry rose by more than a single match alone
    expect(s.tactics?.training).toBeUndefined();
    expect(s.drills?.some((d) => d.club === 0)).toBe(true);
    expect(chemistry(s, 0, nine)).toBeGreaterThan(beforeChem);

    // Recovery after Pack Drill used REST_FIELD.played (45) rather than REST.played (55)
    const spentAny = Object.entries(mySheet.spent[0]).find(([, e]) => e <= 45);
    if (spentAny) {
      const [num, left] = spentAny;
      expect(s.men[0][+num].energy).toBe(Math.min(100, left + REST_FIELD.played));
      expect(REST_FIELD.played).toBeLessThan(REST.played);
    }

    // Revive preserves tactics and drills cleanly
    const back = revive(JSON.stringify(s));
    expect(back).toBeDefined();
    expect(back!.tactics).toEqual(s.tactics);
    expect(back!.drills).toEqual(s.drills);

    // AI training chooses Rest when tired, Film Room when hurt, Pack Drill when low chem
    const healthyNine = BOILERMEN.members.map((m) => ({ ...m, hurt: false, energy: 90 }));
    expect(chooseAiTraining(healthyNine.map((m, i) => (i === 0 ? { ...m, energy: 60 } : m)), 67, BOILERMEN.style)).toBe('rest');
    expect(chooseAiTraining(healthyNine.map((m, i) => (i === 1 ? { ...m, hurt: true } : m)), 67, BOILERMEN.style)).toBe('film-room');
    expect(chooseAiTraining(healthyNine, 60, BOILERMEN.style)).toBe('pack-drill');
    expect(chooseAiTraining(healthyNine, 85, BOILERMEN.style)).toBe('conditioning');
  });
});
