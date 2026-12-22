import { describe, expect, it } from 'vitest';
import { NO_INPUT, createMatch, rivalOf } from '../src/core/match';
import { play } from '../src/core/session';
import { ANVIL, BOILERMEN } from '../src/core/squads';
import { blank, grudgeOf, headline, kept, rival, witness, type Hurt, type Report } from '../src/core/story';

const men = (s: typeof ANVIL) => [...s.members, ...s.bench!], who = (team: 0 | 1, n: number) => { const p = men(team ? ANVIL : BOILERMEN).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
const blow = (team: 0 | 1, victim: number, by: number): Hurt => ({ team, man: who(team, victim), by: who(team ? 0 : 1, by), starter: victim < 10 });
const report = (o: Partial<Report>): Report => ({ ...blank(), ...o });

describe('names', () => {
  it('gives every man of both clubs his own', () => {
    const names = [...men(BOILERMEN), ...men(ANVIL)].map((p) => p.name); expect(names.every(Boolean)).toBe(true); expect(new Set(names).size).toBe(24);
  });
});

describe('what a match leaves behind', () => {
  it('counts goals and names the men hurt as they were at the time', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const m = createMatch(seed), r = blank(), seen: string[] = []; let star = 0;
      while (m.phase !== 'over') { play(m); witness(r, m); for (const e of m.events) { if (e.type === 'injury') seen.push(m.players[e.victim].name!); if (e.type === 'goal' && e.team === 0 && m.players[e.by]?.name === 'Mercer') star++; } }
      expect(r.hurt.map((h) => h.man.name)).toEqual(seen); expect(r.star).toBe(star); expect(r.score).toEqual(m.score); expect(r.goals).toEqual(m.goals);
      expect(r.hurt.every((h) => men(h.team ? BOILERMEN : ANVIL).some((q) => q.name === h.by.name))).toBe(true);
    }
  });
});

describe('who carries the grudge', () => {
  it('is the man who hurt a starter, before the one who hurt a reserve', () => expect(rival(report({ hurt: [blow(0, 3, 6), blow(0, 11, 9)] }), ANVIL)).toMatchObject({ why: 'guilty', man: { name: 'Drozdov' }, over: { name: 'Thackray' } }));
  it('is Volkov when the blood is on our hands', () => expect(rival(report({ hurt: [blow(1, 5, 4)] }), ANVIL)).toMatchObject({ why: 'avenger', man: { name: 'Volkov' } }));
  it('is Morozov when Volkov is the one we hurt', () => expect(rival(report({ hurt: [blow(1, 4, 4)] }), ANVIL)?.man.name).toBe('Morozov'));
  it('is Morozov when we only talked, and nobody otherwise', () => { expect(rival(blank(), ANVIL, 'Aggressive')).toMatchObject({ why: 'called', man: { name: 'Morozov' } }); expect(rival(blank(), ANVIL, 'Cocky')).toBeUndefined(); });
});

describe('promises', () => {
  it('are judged on the second match', () => {
    expect(kept('Respectful', report({ hurt: [blow(0, 11, 4), blow(1, 2, 4)] }))).toBe(true); expect(kept('Respectful', report({ hurt: [blow(0, 2, 4)] }))).toBe(false);
    expect(kept('Cocky', report({ star: 2 }))).toBe(true); expect(kept('Cocky', report({ star: 1 }))).toBe(false);
    expect(kept('Aggressive', report({ hurt: [blow(1, 2, 4)] }))).toBe(true); expect(kept('Aggressive', report({ hurt: [blow(0, 2, 4)] }))).toBe(false);
  });
  it('make the headline, with the real score', () => expect(headline({ first: blank(), tone: 'Cocky', second: report({ score: [30, 12], star: 2 }) }, undefined)).toBe('MERCER SAID IT, MERCER DID IT. BOILERMEN TAKE IT 30-12'));
});

describe('the grudge on the floor', () => {
  const run = (grudge: boolean) => {
    let hits = 0, ticks = 0, blows = 0, warned = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const m = createMatch(seed), g = grudgeOf({ man: who(1, 4), why: 'avenger' }); if (grudge) m.grudge = g; const attr = { ...m.players[12].attr }, mass = m.players[12].mass; let wind = 0;
      while (m.phase !== 'over') {
        const id = rivalOf({ ...m, grudge: g })?.id ?? -1; wind = id >= 0 && m.brains[id].windup > 0 ? wind + 1 : wind; const was = m.grudge?.wait; play(m, NO_INPUT); if (m.phase === 'play') ticks++;
        if (was === 0 && m.grudge!.wait === g.every && m.events.some((e) => e.type === 'lunge' && e.by === id)) { blows++; if (wind >= 12) warned++; wind = 0; }
        for (const e of m.events) if (e.type === 'tackle' && e.by === id && e.victim === m.active) hits++;
      }
      if (rivalOf({ ...m, grudge: g })?.id === 12) expect([m.players[12].attr, m.players[12].mass]).toEqual([attr, mass]);
    }
    return { hits, blows, warned, every: ticks / 60 / Math.max(1, blows) };
  };
  it('brings him after the one we play, with the same warning and the same body as anybody', () => {
    const calm = run(false), feud = run(true); expect(feud.hits).toBeGreaterThan(calm.hits * 1.4); expect(feud.warned).toBe(feud.blows); expect(feud.every).toBeGreaterThan(9); expect(feud.every).toBeLessThan(20);
  });
});
