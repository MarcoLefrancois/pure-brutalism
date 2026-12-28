import { describe, expect, it } from 'vitest';
import { chemistry } from '../src/core/bond';
import { calm, createMatch, faceOff, giveOrder, replan, step, type Match } from '../src/core/match';
import { changes, dressed, room } from '../src/core/friendly';
import { PLAYABLE } from '../src/core/invited';
import { PLAN, planStep } from '../src/game/changes';
import { fitNine, pressesIn, shortPlanLabel } from '../src/game/tactics-room';
import { crew } from '../src/core/purse';
import { ALL, REST, bout, close, enter, propose, revive, sheet, side, simulate, start, today, type Club, type Sheet } from '../src/core/season';
import type { Man } from '../src/core/story';
import { play } from '../src/core/session';
import { defaultTuning } from '../src/core/tuning';
import { ANVIL, BOILERMEN, type Member } from '../src/core/squads';
import {
  REST_FIELD,
  REST_FILM,
  TACTICS,
  TRAP_POSTS,
  applyTactics,
  availableTraining,
  canRunFieldTraining,
  chaseOf,
  chooseAiTraining,
  defaultTactics,
  holdOf,
  longFactor,
  onceFactor,
  pressLoadOf,
  pressShareOf,
  pressesNow,
  retuneSquad,
  rushOf,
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

  it('applies the INT of Film Room without mutating the source squad', () => {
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

describe('a plan and the club under it', () => {
  const base = { formation: 'compact-zone', strategy: 'balanced', trailing: 'hold-shape' } as const;
  const half = (a = applyTactics(BOILERMEN, base)): Match => { const m = faceOff(createMatch(11, [a, ANVIL])); while (m.phase !== 'half') play(m); return m; };

  it('leaves every club exactly as it is when its usual plan is kept', () => {
    for (const c of PLAYABLE) expect(styleFromTactics(c.style, defaultTactics(c.style))).toBe(c.style);
    expect(PLAYABLE.filter((c) => defaultTactics(c.style).formation === 'compact-zone').map((c) => c.short)).toEqual(['BOILERMEN', 'ANVIL', 'TARRAGONA', 'OAKHAVEN']);
  });
  it('gives the same style at half time as from the kick-off, whatever came before', () => {
    const l = (['compact-zone', 'man-to-man', 'trap-counter'] as const).flatMap((formation) => (['balanced', 'tempo', 'pack-press'] as const).map((strategy) => ({ ...base, formation, strategy })));
    for (const a of l) for (const b of l) expect(retuneSquad(applyTactics(BOILERMEN, a), b).style).toEqual(applyTactics(BOILERMEN, b).style);
  });
  it('sends the men to the places of the new plan, and back', () => {
    const m = half(), homes = () => m.players.slice(0, 9).map((p) => p.home), was = homes(), theirs = m.players.slice(9).map((p) => p.home);
    replan(m, 0, { ...base, formation: 'trap-counter' }); expect(homes().slice(1)).toEqual(TRAP_POSTS); expect(homes()[0]).toEqual(was[0]);
    replan(m, 0, base); expect(homes()).toEqual(was); expect(m.players.slice(9).map((p) => p.home)).toEqual(theirs);
  });
  it('charges the breath for the press of the plan, not for the one called from the bench', () => {
    const tired = (order: boolean, dressed: boolean) => { const m = faceOff(createMatch(12, [dressed ? applyTactics({ ...BOILERMEN, chemistry: 67 }, base) : { ...BOILERMEN, chemistry: 67 }, ANVIL])); while (m.phase !== 'play') play(m); if (order) giveOrder(m, 0, 'press'); const p = m.players[4]; p.stamina = 0.5; const was = p.stamina; play(m); return p.stamina - was; };
    expect(tired(true, true)).toBeCloseTo(tired(true, false), 10);
  });
  it('takes a plan alone into a single match, for the guests too', () => {
    for (const me of PLAYABLE.map((_, i) => i as 0)) {
      const s = room(1, me), foe = (me ? 0 : 1) as 0; s.tactics = defaultTactics(PLAYABLE[me].style); expect(changes(s)).toBe(0); expect(dressed(s, foe)[0]).toBe(PLAYABLE[me]);
      s.tactics = { ...s.tactics, formation: 'trap-counter' }; expect(changes(s)).toBe(1); expect(dressed(s, foe)[0].style?.posts).toEqual(TRAP_POSTS);
    }
  });
  it('closes the night when a career ends in a club already short of three men', () => {
    let nights = 0;
    for (let seed = 0; seed < 150; seed++) {
      const s = start(seed, 0); s.tactics = defaultTactics(BOILERMEN.style);
      // Three men of each club are out for two matches, and everybody who walks out tonight is carried off.
      for (const c of ALL) for (const p of crew(s, c).slice(9)) Object.assign(s.men[c][p.number], { miss: 2, grave: true });
      const men = (c: Club): Man[] => side(s, c).members.map((p) => ({ number: p.number, name: p.name!, role: p.role }));
      const sheets = today(s).map((clubs): Sheet => ({ ...sheet(), book: undefined, hurt: ([0, 1] as const).flatMap((team) => men(clubs[team]).map((man) => ({ team, man, by: men(clubs[1 - team])[0], grave: true, starter: true }))) }));
      enter(s, sheets[0], false); close(s, ...sheets.slice(1)); if (s.scars?.some((q) => q.ended)) nights++;
    }
    expect(nights).toBeGreaterThan(10);
  });
});

describe('the price of each choice', () => {
  const by = (short: string) => PLAYABLE.find((c) => c.short === short)!;
  const press = { formation: 'compact-zone', strategy: 'pack-press', trailing: 'hold-shape' } as const, unleash = { formation: 'man-to-man', strategy: 'balanced', trailing: 'unleash-pack' } as const;

  it('asks the whole price of a chosen press, half of it behind, and little of a club that presses by nature', () => {
    const share = (short: string, t: typeof press | typeof unleash) => pressShareOf(by(short).style, styleFromTactics(by(short).style, t));
    expect(share('BOILERMEN', press)).toBe(1); expect(share('BOILERMEN', unleash)).toBe(0.5);
    expect(PLAYABLE.filter((c) => pressShareOf(c.style, c.style) === 0.15).map((c) => c.short)).toEqual(['VESPERA', 'SHINKURO']);
    expect(pressLoadOf(67, undefined, 0.5)).toBeCloseTo(1 + TACTICS.alphaPress / 2, 10); expect(pressLoadOf(67, undefined, 0.15)).toBeCloseTo(1 + TACTICS.alphaPress * 0.15, 10);
  });
  it('makes the match pay that price, and nothing before the club is behind', () => {
    /** The breath of one man after one tick of a sprint, one goal down or level. */
    const breath = (short: string, t: Parameters<typeof applyTactics>[1], score: number) => {
      const m = faceOff(createMatch(21, [applyTactics({ ...by(short), chemistry: 67 }, t), ANVIL])); while (m.phase !== 'play') play(m);
      m.score = [0, score]; for (const p of m.players) p.stamina = 0.5; play(m); return m.players.slice(1, 9).reduce((n, p) => n + p.stamina, 0);
    };
    const quiet = { ...unleash, trailing: 'hold-shape' } as const;
    expect(breath('BOILERMEN', unleash, 0)).toBeCloseTo(breath('BOILERMEN', quiet, 0), 10);
    expect(breath('BOILERMEN', unleash, 10)).not.toBeCloseTo(breath('BOILERMEN', quiet, 10), 10);
  });
  it('steps up two metres for Direct Play', () => { expect(styleFromTactics(by('BOILERMEN').style, { ...unleash, trailing: 'direct-play' }).trailing?.line).toBe(2); });
  it('gives two points of INT for a night of Film Room, and takes twenty-five of rest', () => {
    const night = (training: 'rest' | 'film-room') => { const s = start(777, 0); s.tactics = { ...defaultTactics(BOILERMEN.style), training: 'rest' }; const l = today(s).map((_, i) => simulate(bout(s, i))); s.tactics.training = training; enter(s, l[0], false); close(s, ...l.slice(1)); return { s, spent: l[0].spent[0] }; };
    const a = night('rest'), b = night('film-room'); let low = 0;
    for (const [n, left] of Object.entries(b.spent)) { expect(b.s.men[0][+n].energy).toBe(Math.min(100, left + REST_FILM.played)); expect(a.s.men[0][+n].energy).toBe(Math.min(100, left + REST.played)); if (left < 45) low++; }
    expect(low).toBeGreaterThan(0); expect(REST.played - REST_FILM.played).toBe(25); expect(TACTICS.filmRoomInt).toBe(2);
  });
});

describe('a choice changes what it names, and nothing else', () => {
  const by = (short: string) => PLAYABLE.find((c) => c.short === short)!, plan = (short: string, over: Partial<ReturnType<typeof defaultTactics>>) => styleFromTactics(by(short).style, { ...defaultTactics(by(short).style), ...over });

  it('keeps how far a club steps up when it is behind, whatever else is chosen', () => {
    for (const over of [{ strategy: 'tempo' }, { formation: 'man-to-man' }, { formation: 'trap-counter' }] as const) expect(plan('TARRAGONA', over).trailing).toEqual({ line: 5 });
    expect(plan('VALKYRION', { formation: 'compact-zone' })).toMatchObject({ line: 1, zone: true, trailing: { line: 3 } }); expect(plan('IRONPORT', { strategy: 'tempo' }).trailing).toEqual({ press: true });
  });
  it('gives up the line of a press with the press, and the line of its places with its places', () => {
    expect(plan('VESPERA', { formation: 'compact-zone' })).toMatchObject({ line: 2, press: true }); expect(plan('VESPERA', { strategy: 'balanced' })).toMatchObject({ line: 0, press: false }); expect(plan('VALKYRION', { formation: 'trap-counter' }).line).toBe(0);
  });
  it('never presses for a club that chose Direct Play', () => { expect(plan('TARRAGONA', { strategy: 'pack-press' })).toMatchObject({ press: true, line: 2, trailing: { line: 5, press: false } }); });
  it('makes the passes of Tempo fly wider the less the men know each other', () => {
    expect(rushOf(100)).toBe(1); expect(rushOf(67)).toBeCloseTo(1 + TACTICS.tempoRush, 10); expect(rushOf(50)).toBeGreaterThan(rushOf(67)); expect(rushOf()).toBe(rushOf(67));
  });
  it('saves breath for a club that holds its shape, only while it is behind', () => {
    const breath = (score: [number, number], trailing: 'hold-shape' | 'direct-play') => {
      const m = faceOff(createMatch(21, [applyTactics({ ...by('BOILERMEN'), chemistry: 67 }, { formation: 'man-to-man', strategy: 'balanced', trailing }), ANVIL])); while (m.phase !== 'play') play(m);
      m.score = score; for (const p of m.players) p.stamina = 0.5; const still = m.players.map(() => ({ x: 0, y: 0, sprint: false, fire: false, strike: false })); step(m, still as never, defaultTuning); return m.players[4].stamina - 0.5;
    };
    expect(breath([0, 0], 'hold-shape')).toBeCloseTo(breath([0, 0], 'direct-play'), 12); expect(breath([0, 10], 'hold-shape')).toBeCloseTo(breath([0, 10], 'direct-play') / TACTICS.holdBreath, 10);
  });
  it('gives that breath to a club that chooses it, never to one that always plays so', () => {
    const hold = (short: string) => holdOf(by(short).style, { ...defaultTactics(by(short).style), trailing: 'hold-shape' });
    expect(hold('BOILERMEN')).toBe(TACTICS.holdBreath); expect(hold('ANVIL')).toBe(1); expect(holdOf(BOILERMEN.style, defaultTactics(BOILERMEN.style))).toBe(1);
  });
  it('knows who presses, and when: without it Conditioning is worth nothing', () => {
    const t = { formation: 'man-to-man', strategy: 'balanced', trailing: 'hold-shape' } as const, own = BOILERMEN.style;
    expect(pressesIn(own, t)).toBe('never'); expect(pressesIn(own, { ...t, trailing: 'unleash-pack' })).toBe('behind'); expect(pressesIn(own, { ...t, strategy: 'pack-press' })).toBe('always');
    const score = (training: 'rest' | 'conditioning') => { const m = faceOff(createMatch(5, [applyTactics(BOILERMEN, { ...t, training }), ANVIL])); while (m.phase !== 'over') play(m); return [...m.score, m.rng]; }; expect(score('conditioning')).toEqual(score('rest'));
  });
});

describe('the sessions of a career', () => {
  const played = () => { const s = start(777, 0); s.tactics = { ...defaultTactics(BOILERMEN.style), training: 'pack-drill' }; const l = today(s).map((_, i) => simulate(bout(s, i))); enter(s, l[0], false); close(s, ...l.slice(1)); return s; };

  it('opens a career with its sessions, and refuses those nobody can have held', () => {
    const s = played(), mine = s.drills!.find((d) => d.club === 0)!, open = (drills: unknown) => revive(JSON.stringify({ ...s, drills }));
    expect(open(s.drills)).toBeDefined(); expect(open([mine, mine])).toBeUndefined();
    expect(open([{ club: 0, nine: Array(9).fill(mine.nine[0]) }])).toBeUndefined(); expect(open([{ club: 0, nine: [...mine.nine.slice(0, 8), 999] }])).toBeUndefined();
  });
  it('names the session that will take place, not the one a hurt starter has closed', () => {
    const t = { ...defaultTactics(BOILERMEN.style), training: 'pack-drill' } as const;
    expect(shortPlanLabel(t, false, true)).toContain('Pack Drill'); expect(shortPlanLabel(t, false, false)).not.toContain('Pack Drill'); expect(shortPlanLabel(t, true, true)).not.toContain('Pack Drill');
    expect(shortPlanLabel({ ...t, training: 'film-room' }, false, false)).toContain('Film Room');
    const s = start(777, 0), nine = propose(s, 0); expect(fitNine(s, 0, nine)).toBe(true); s.men[0][nine[3]].miss = 1; expect(fitNine(s, 0, nine)).toBe(false);
  });
});

describe('the plan of half time under the arrows', () => {
  const men = 8, last = men + PLAN.rows * PLAN.wide;
  it('lies between the men and the bar, both ways', () => {
    expect(planStep(men - 1, men, 'down')).toBe(men); expect(planStep(men, men, 'up')).toBe(men - 1); expect(planStep(last - 1, men, 'down')).toBe(last); expect(planStep(last, men, 'up')).toBe(last - PLAN.wide);
    expect(planStep(men - 1, men, 'right')).toBeUndefined(); expect(planStep(last + 1, men, 'up')).toBeUndefined(); expect(planStep(men, men, 'ok')).toBeUndefined();
  });
  it('reaches all nine choices, and stays inside a row', () => {
    const seen = new Set<number>(); for (let r = 0; r < PLAN.rows; r++) for (let c = 0; c < PLAN.wide; c++) { let at = men; for (let i = 0; i < r; i++) at = planStep(at, men, 'down')!; for (let i = 0; i < c; i++) at = planStep(at, men, 'right')!; seen.add(at); }
    expect(seen.size).toBe(9); expect(planStep(men, men, 'left')).toBe(men); expect(planStep(men + 2, men, 'right')).toBe(men + 2);
  });
});

describe('Tempo against a press', () => {
  const plan = (b: typeof BOILERMEN, strategy: 'balanced' | 'tempo' | 'pack-press') => applyTactics({ ...b, chemistry: 67 }, { ...defaultTactics(b.style), strategy });
  it('knows who presses right now', () => {
    const boil = styleFromTactics(BOILERMEN.style, defaultTactics(BOILERMEN.style)); expect([pressesNow(boil, false), pressesNow(boil, true)]).toEqual([false, true]);
    const pack = styleFromTactics(ANVIL.style, { ...defaultTactics(ANVIL.style), strategy: 'pack-press' }); expect(pressesNow(pack, false)).toBe(true);
    const direct = styleFromTactics(BOILERMEN.style, { formation: 'compact-zone', strategy: 'pack-press', trailing: 'direct-play' }); expect([pressesNow(direct, false), pressesNow(direct, true)]).toEqual([true, false]);
    expect(pressesNow(undefined, true)).toBe(false);
  });
  it('makes the pressers pay for the chase, and a club that presses by nature only a little', () => {
    const tempo = { ...defaultTactics(ANVIL.style), strategy: 'tempo' as const }; expect(chaseOf(ANVIL.style, tempo)).toBe(TACTICS.chase); expect(chaseOf(ANVIL.style, defaultTactics(ANVIL.style))).toBe(1); expect(chaseOf(ANVIL.style, undefined)).toBe(1);
    expect(chaseOf(PLAYABLE[3].style, tempo)).toBeCloseTo(1 + (TACTICS.chase - 1) * TACTICS.pressByNature, 5);
  });
  it('leaves them shorter of breath, on either side, and from half-time on', () => {
    const breath = (mine: 'balanced' | 'tempo', side: 0 | 1, late = false) => {
      let sum = 0, n = 0; for (let seed = 1; seed <= 6; seed++) { const me = plan(BOILERMEN, late ? 'balanced' : mine), foe = plan(ANVIL, 'pack-press'), m = createMatch(seed, side ? [foe, me] : [me, foe]); let done = !late;
        while (m.phase !== 'over') { play(m); if (!done && m.half === 2) { replan(m, side, { ...defaultTactics(BOILERMEN.style), strategy: mine }); done = true; } if (m.phase === 'play' && (!late || m.half === 2)) for (const p of m.players) if (p.team !== side && !p.out && p.role !== 'Goalkeeper') { sum += p.stamina; n++; } } } return sum / n; };
    for (const side of [0, 1] as const) expect(breath('tempo', side)).toBeLessThan(breath('balanced', side) - 0.01);
    expect(breath('tempo', 0, true)).toBeLessThan(breath('balanced', 0, true) - 0.01);
  }, 90_000);
  it('tires the club that plays it when nobody presses', () => {
    // Anvil never presses, ahead or behind. Its opponent changes its strategy, nothing else.
    const m = createMatch(1, [plan(BOILERMEN, 'tempo'), plan(ANVIL, 'balanced')]); expect([calm(m, 0), calm(m, 1)]).toEqual([true, false]); expect(calm(createMatch(1, [plan(BOILERMEN, 'tempo'), plan(ANVIL, 'pack-press')]), 0)).toBe(false);
    const own = (strategy: 'balanced' | 'tempo') => { let sum = 0, n = 0; for (let seed = 1; seed <= 16; seed++) { const q = createMatch(seed, [plan(BOILERMEN, strategy), plan(ANVIL, 'balanced')]); while (q.phase !== 'over') { play(q); if (q.phase === 'play') for (const p of q.players) if (p.team === 0 && !p.out && p.role !== 'Goalkeeper') { sum += p.stamina; n++; } } } return sum / n; };
    expect(own('tempo')).toBeLessThan(own('balanced'));
  }, 90_000);
});
