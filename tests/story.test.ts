import { describe, expect, it } from 'vitest';
import { ENERGY, NO_INPUT, createMatch, rivalOf, step } from '../src/core/match';
import { LINK, costOf } from '../src/core/links';
import { play } from '../src/core/session';
import { defaultTuning } from '../src/core/tuning';
import { ANVIL, BOILERMEN } from '../src/core/squads';
import { TONES, afterFirst, begin, blank, grudgeOf, headline, kept, lineups, moodOf, revive, rival, second, settle, settled, spoken, starOf, target, witness, type Hurt, type Report, type Story, type Tone } from '../src/core/story';

const men = (s: typeof ANVIL) => [...s.members, ...s.bench!], who = (team: 0 | 1, n: number) => { const p = men(team ? ANVIL : BOILERMEN).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
const blow = (team: 0 | 1, victim: number, by: number): Hurt => ({ team, man: who(team, victim), by: who(team ? 0 : 1, by), starter: victim < 10, grave: false });
const grave = (h: Hurt): Hurt => ({ ...h, grave: true });
const report = (o: Partial<Report>): Report => ({ ...blank(), ...o });
const tale = (o: Partial<Report> = {}, more: Partial<Story> = {}): Story => ({ ...begin(5), first: report(o), ...more });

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
  const who = (hurt: Hurt[], tone?: Tone) => { const r = rival(tale({ hurt }), tone); return r && [r.why, r.man.name]; };
  it('is the man who hurt a starter, before the one who hurt a reserve', () => expect(who([blow(0, 3, 6), blow(0, 11, 9)])).toEqual(['guilty', 'Drozdov']));
  it('is Volkov when the guilty man was carried off too', () => expect(who([blow(0, 3, 6), blow(1, 6, 4)])).toEqual(['heir', 'Volkov']));
  it('is Volkov when the blood is on our hands, Morozov without him', () => { expect(who([blow(1, 5, 4)])).toEqual(['avenger', 'Volkov']); expect(who([blow(1, 4, 4)])).toEqual(['avenger', 'Morozov']); });
  it('is Morozov when we only talked, and nobody otherwise', () => { expect(who([], 'Aggressive')).toEqual(['called', 'Morozov']); expect(who([], 'Cocky')).toBeUndefined(); });
  it('always starts, even a reserve, and is never one of the injured', () => {
    for (const hurt of [[blow(0, 3, 11)], [blow(0, 3, 6), blow(1, 6, 4), blow(1, 4, 4), blow(1, 8, 2)], [blow(1, 2, 4), blow(1, 4, 4), blow(1, 6, 4), blow(1, 8, 4)]]) {
      const s = tale({ hurt }, { tone: 'Cocky' }), c = second(s), m = createMatch(1, c.squads); m.grudge = c.grudge; expect(rivalOf(m)?.name).toBe(rival(s)!.man.name); expect(rivalOf(m)!.hurt).toBe(false);
    }
  });
});

describe('the injured', () => {
  it('are light 65 times in a hundred', () => { let light = 0; for (let i = 0; i < 1000; i++) { const s = begin(i * 7919), r = report({ hurt: Array.from({ length: 10 }, () => blow(0, 3, 4)) }); settle(s, r); light += r.hurt.filter((h) => !h.grave).length; } expect(light / 10000).toBeGreaterThan(0.63); expect(light / 10000).toBeLessThan(0.67); });
  it('rest unless we say so; a grave one stays home whatever we say', () => {
    const nine = (s: Story) => lineups(s)[0].members.map((p) => p.number), hurt = [blow(0, 3, 4), grave(blow(0, 8, 4))];
    expect(nine(tale({ hurt }))).not.toContain(3); expect(nine(tale({ hurt }, { play: [3, 8] }))).toContain(3); expect(nine(tale({ hurt }, { play: [3, 8] }))).not.toContain(8);
  });
  it('play worn: 60 energy and ten more chances in a hundred to break', () => { const m = createMatch(1, lineups(tale({ hurt: [blow(0, 3, 4)] }, { play: [3] }))); expect([m.players[2].name, m.players[2].energy, m.players[2].hurt]).toEqual(['Thackray', 60, true]); expect(m.players[3].energy).toBe(ENERGY.full); });
  it('never leave fewer than nine, even with five of them, and nobody stands twice', () => {
    for (const team of [0, 1] as const) for (let seed = 1; seed <= 200; seed++) {
      const l = [...Array(12).keys()].map((i) => i + 1).sort((a, b) => Math.sin(seed * a) - Math.sin(seed * b)).slice(0, 1 + (seed % 6)), s = tale({ hurt: l.map((n) => blow(team, n, 4)) }), q = lineups(s)[team], all = [...q.members, ...q.bench!].map((p) => p.number);
      expect(q.members).toHaveLength(9); expect(new Set(all).size).toBe(all.length); expect(q.members[0].role).toBe('Goalkeeper'); expect(q.members.filter((p) => p.star)).toHaveLength(1);
    }
  });
  it('pass the poster on: without Mercer, Ramsden makes the promise', () => { expect(starOf(tale())).toBe('Mercer'); expect(starOf(tale({ hurt: [grave(blow(0, 8, 4))] }))).toBe('Ramsden'); expect(starOf(tale({ hurt: [grave(blow(0, 8, 4)), grave(blow(0, 9, 4))] }))).toBe('Priestley'); });
});

describe('the gauges', () => {
  it('start from the first match and stay between 0 and 100', () => {
    expect(afterFirst(tale())).toEqual({ hype: 50, heat: 40 }); expect(afterFirst(tale({ score: [20, 10], goals: [2, 1], hurt: [blow(0, 3, 4), blow(1, 4, 4)] }))).toEqual({ hype: 71, heat: 70 });
    expect(afterFirst(tale({ score: [99, 0], goals: [20, 0], hurt: Array.from({ length: 9 }, () => blow(0, 3, 4)) }))).toEqual({ hype: 100, heat: 100 });
  });
  it('move with the words, then with the promise', () => {
    expect((Object.keys(TONES) as Tone[]).map((t) => spoken(tale(), t))).toEqual([{ hype: 50, heat: 20 }, { hype: 65, heat: 40 }, { hype: 50, heat: 60 }]);
    const end = (tone: Tone, r: Partial<Report>) => settled(tale({}, { tone, second: report(r) }));
    expect(end('Respectful', {})).toEqual({ hype: 58, heat: 20 }); expect(end('Respectful', { hurt: [blow(0, 2, 4)] })).toEqual({ hype: 45, heat: 20 });
    expect(end('Cocky', { star: 2 })).toEqual({ hype: 80, heat: 48 }); expect(end('Cocky', { star: 1 })).toEqual({ hype: 53, heat: 40 });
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

describe('a story on the shelf', () => {
  const s = tale({ score: [10, 20], hurt: [blow(0, 3, 6)] }, { play: [3], tone: 'Cocky', second: report({ star: 1 }) });
  it('comes back as it was, at every step', () => { for (const q of [begin(3), tale(), s]) expect(revive(JSON.stringify(q))).toEqual(JSON.parse(JSON.stringify(q))); });
  it('is dropped when anything in it is broken', () => { for (const bad of [null, '', '{', '[]', '{}', 'null', JSON.stringify({ ...s, tone: 'Loud' }), JSON.stringify({ ...s, tone: 'toString' }), JSON.stringify({ ...s, first: undefined }), JSON.stringify(tale({ hurt: [{ ...blow(0, 3, 6), by: { name: 'Nobody', number: 6, role: 'Tank' } }] })), JSON.stringify({ ...s, first: { ...s.first, score: 3 } })]) expect(revive(bad)).toBeUndefined(); });
});

describe('promises', () => {
  it('are judged on the second match', () => {
    const ok = (tone: Tone, r: Partial<Report>, first: Hurt[] = []) => kept(tale({ hurt: first }, { tone, second: report(r) }));
    expect(ok('Respectful', { hurt: [blow(0, 11, 4), blow(1, 2, 4)] })).toBe(true); expect(ok('Respectful', { hurt: [blow(0, 2, 4)] })).toBe(false);
    expect(ok('Cocky', { star: 2 })).toBe(true); expect(ok('Cocky', { star: 1 })).toBe(false);
    expect(ok('Aggressive', { hurt: [blow(1, 2, 4)] })).toBe(true); expect(ok('Aggressive', { hurt: [blow(0, 2, 4)] })).toBe(false);
  });
  it('name the rival when there is one: nobody else will do', () => {
    const first = [blow(0, 3, 6)], s = (n: number) => tale({ hurt: first }, { tone: 'Aggressive', second: report({ hurt: [blow(1, n, 4)] }) });
    expect(TONES.Aggressive.promise('Mercer', target(s(6))?.name)).toBe('You put Drozdov out of the match'); expect([kept(s(6)), kept(s(2))]).toEqual([true, false]);
    expect(headline(s(6))).toContain('DROZDOV LEAVES ON THE CRANE'); expect(headline(s(2))).toContain('DROZDOV STILL STANDS'); expect(target(tale())).toBeUndefined();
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
    const calm = run(false), feud = run(true); expect(feud.hits).toBeGreaterThan(calm.hits * 1.4); expect(feud.warned).toBe(feud.blows); expect(feud.every).toBeGreaterThan(9); expect(feud.every).toBeLessThan(20);
  });
});
