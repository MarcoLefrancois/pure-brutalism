import { describe, expect, it } from 'vitest';
import { NO_INPUT, createMatch, rivalOf, step } from '../src/core/match';
import { LINK, costOf } from '../src/core/links';
import { play } from '../src/core/session';
import { defaultTuning } from '../src/core/tuning';
import { ANVIL, BOILERMEN } from '../src/core/squads';
import { TONES, afterFirst, blank, grudgeOf, headline, kept, moodOf, rival, second, settled, spoken, target, witness, type Hurt, type Report, type Story, type Tone } from '../src/core/story';

const men = (s: typeof ANVIL) => [...s.members, ...s.bench!], who = (team: 0 | 1, n: number) => { const p = men(team ? ANVIL : BOILERMEN).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
const blow = (team: 0 | 1, victim: number, by: number): Hurt => ({ team, man: who(team, victim), by: who(team ? 0 : 1, by), starter: victim < 10, grave: false });
const report = (o: Partial<Report>): Report => ({ ...blank(), ...o });
/** Men who are away today, by club. */
const out = (mine: number[], theirs: number[]): Story['squads'] => ([[BOILERMEN, mine], [ANVIL, theirs]] as const).map(([q, l]) => { const free = men(q).filter((p) => !l.includes(p.number)); return { ...q, members: free.slice(0, 9), bench: free.slice(9) }; }) as Story['squads'];
const tale = (o: Partial<Report> = {}, more: Partial<Story> = {}): Story => ({ first: report(o), squads: [BOILERMEN, ANVIL], ...more });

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
  const who = (hurt: Hurt[], tone?: Tone, away: number[] = []) => { const r = rival(tale({ hurt }, { squads: out([], away) }), tone); return r && [r.why, r.man.name]; };
  it('is the man who hurt a starter, before the one who hurt a reserve', () => expect(who([blow(0, 3, 6), blow(0, 11, 9)])).toEqual(['guilty', 'Drozdov']));
  it('is Volkov when the guilty man is not there today', () => expect(who([blow(0, 3, 6)], undefined, [6])).toEqual(['heir', 'Volkov']));
  it('is Volkov when the blood is on our hands, Morozov without him', () => { expect(who([blow(1, 5, 4)])).toEqual(['avenger', 'Volkov']); expect(who([blow(1, 5, 4)], undefined, [4, 6])).toEqual(['avenger', 'Morozov']); });
  it('is Morozov when we only talked, and nobody otherwise', () => { expect(who([], 'Aggressive')).toEqual(['called', 'Morozov']); expect(who([], 'Cocky')).toBeUndefined(); });
  it('always starts, even a reserve, and is there today', () => {
    for (const [hurt, away] of [[[blow(0, 3, 11)], []], [[blow(0, 3, 6)], [6, 4, 8]], [[blow(1, 2, 4)], [2, 4, 6]]] as [Hurt[], number[]][]) {
      const s = tale({ hurt }, { tone: 'Cocky', squads: out([], away) }), c = second(s), m = createMatch(1, c.squads); m.grudge = c.grudge; expect(rivalOf(m)?.name).toBe(rival(s)!.man.name); expect(away).not.toContain(rivalOf(m)!.number); expect(new Set([...c.squads[1].members, ...c.squads[1].bench!].map((p) => p.number)).size).toBe(12 - away.length);
    }
  });
});

describe('the gauges', () => {
  it('start from the first match and stay between 0 and 100', () => {
    expect(afterFirst(tale())).toEqual({ hype: 50, heat: 40 }); expect(afterFirst(tale({ score: [20, 10], goals: [2, 1], hurt: [blow(0, 3, 4), blow(1, 4, 4)] }))).toEqual({ hype: 71, heat: 70 });
    expect(afterFirst(tale({ score: [99, 0], goals: [20, 0], hurt: Array.from({ length: 9 }, () => blow(0, 3, 4)) }))).toEqual({ hype: 100, heat: 100 });
  });
  it('move with the words, then with the promise', () => {
    expect((Object.keys(TONES) as Tone[]).map((t) => spoken(tale(), t))).toEqual([{ hype: 50, heat: 20 }, { hype: 65, heat: 40 }, { hype: 50, heat: 60 }, { hype: 50, heat: 45 }]);
    const end = (tone: Tone, r: Partial<Report>) => settled(tale({}, { tone, second: report(r) }));
    expect(end('Respectful', {})).toEqual({ hype: 58, heat: 20 }); expect(end('Respectful', { hurt: [blow(0, 2, 4), blow(0, 3, 4)] })).toEqual({ hype: 45, heat: 20 });
    expect(end('Cocky', { star: 1 })).toEqual({ hype: 80, heat: 48 }); expect(end('Cocky', { star: 0 })).toEqual({ hype: 53, heat: 40 });
    expect(end('Aggressive', { hurt: [blow(1, 2, 4)] })).toEqual({ hype: 50, heat: 80 }); expect(end('Aggressive', {})).toEqual({ hype: 40, heat: 60 });
  });
  it('change the match at 75, not before', () => {
    expect(moodOf({ hype: 74, heat: 75 })).toEqual({ breath: 1, link: 1, risk: 0 }); expect(moodOf({ hype: 75, heat: 76 })).toEqual({ breath: 1.15, link: 0.85, risk: 0.05 });
    const m = createMatch(1); m.mood = moodOf({ hype: 75, heat: 40 }); expect(costOf(m, 0)).toBeCloseTo(LINK.cost * 0.85); expect(costOf(m, 1)).toBe(LINK.cost);
    const breath = (hype: number) => { const q = createMatch(1); q.mood = moodOf({ hype, heat: 0 }); q.phase = 'play'; q.players.forEach((p) => { p.stamina = 0.1; }); for (let i = 0; i < 20; i++) step(q, q.players.map(() => NO_INPUT), defaultTuning); return q.players[0].stamina - 0.1; };
    expect(breath(75) / breath(74)).toBeCloseTo(1.15, 2);
  });
  it('set the pace of the hunt, slower for a Tank', () => { const every = (n: number, heat: number) => grudgeOf({ man: who(1, n), why: 'called' }, heat).every; expect([every(4, 20), every(4, 40), every(4, 70), every(4, 100)]).toEqual([840, 840, 630, 420]); expect([every(8, 40), every(8, 100)]).toEqual([2100, 1500]); });
});

describe('promises', () => {
  it('are judged on the second match', () => {
    const ok = (tone: Tone, r: Partial<Report>, first: Hurt[] = []) => kept(tale({ hurt: first }, { tone, second: report(r) }));
    expect(ok('Respectful', { hurt: [blow(0, 11, 4), blow(1, 2, 4)] })).toBe(true); expect(ok('Respectful', { hurt: [blow(0, 2, 4), blow(0, 11, 4)] })).toBe(true); expect(ok('Respectful', { hurt: [blow(0, 2, 4), blow(0, 3, 4)] })).toBe(false);
    expect(ok('Cocky', { star: 1 })).toBe(true); expect(ok('Cocky', { star: 0 })).toBe(false);
    expect(ok('Aggressive', { hurt: [blow(1, 2, 4)] })).toBe(true); expect(ok('Aggressive', { hurt: [blow(0, 2, 4)] })).toBe(false);
  });
  it('name the rival when there is one: it takes two others to make up for him', () => {
    const first = [blow(0, 3, 6)], s = (...n: number[]) => tale({ hurt: first }, { tone: 'Aggressive', second: report({ hurt: n.map((v) => blow(1, v, 4)) }) });
    expect(TONES.Aggressive.promise('Mercer', target(s(6))?.name)).toBe('You take out Drozdov or two others'); expect(TONES.Aggressive.promise('Mercer')).toBe('You take out one of theirs'); expect([kept(s(6)), kept(s(2)), kept(s(2, 3)), kept(s())]).toEqual([true, false, true, false]);
    expect(headline(s(6))).toContain('DROZDOV LEAVES ON THE CRANE'); expect(headline(s(2))).toContain('DROZDOV STILL STANDS'); expect(headline(s(2, 3))).toContain('PROMISE PAID: 2 OF THEIRS ARE OUT'); expect(target(tale())).toBeUndefined();
  });
  it('say how many of mine were carried off', () => {
    const line = (...n: number[]) => headline(tale({}, { tone: 'Respectful', second: report({ hurt: n.map((v) => blow(0, v, 4)) }) }));
    expect([line(), line(3), line(3, 2)].map((l) => l.split('. ')[0])).toEqual(['NINE WALKED IN, NINE WALKED OUT', `ONLY ${who(0, 3).name.toUpperCase()} CARRIED OFF, AND NO BAD BLOOD`, 'SO MUCH FOR RESPECT: 2 OF YOURS CARRIED OFF']);
  });
  it('make the headline, with the real score', () => expect(headline(tale({}, { tone: 'Cocky', second: report({ score: [30, 12], star: 2 }) }))).toBe('MERCER SAID IT, MERCER DID IT. BOILERMEN TAKE IT 30-12'));
});

describe('the grudge on the floor', () => {
  const run = (grudge: boolean) => {
    let hits = 0, ticks = 0, blows = 0, warned = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const m = createMatch(seed), g = grudgeOf({ man: who(1, 4), why: 'avenger' }, 70); if (grudge) m.grudge = g; const attr = { ...m.players[12].attr }, mass = m.players[12].mass; let wind = 0;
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
    const calm = run(false), feud = run(true); expect(feud.hits).toBeGreaterThan(calm.hits * 1.3); expect(feud.warned).toBe(feud.blows); expect(feud.every).toBeGreaterThan(9); expect(feud.every).toBeLessThan(20);
  });
});
