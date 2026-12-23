import { describe, expect, it } from 'vitest';
import { ALL, CLUBS, DAYS, RETURN, bout, champion, close, enter, epilogue, feud, foeOf, isFinal, kickOff, mine, press, revive, sheet, simulate, start, table, today, type Club, type Season, type Sheet } from '../src/core/season';
import { rivalOf, step, type Match } from '../src/core/match';
import { play } from '../src/core/session';
import { TONES, afterFirst, rival, settled, starOf, target, type Hurt, type Tone } from '../src/core/story';
import { why } from '../src/game/tale';

const men = (c: Club) => [...CLUBS[c].members, ...CLUBS[c].bench!], tones = Object.keys(TONES) as Tone[];
const who = (c: Club, n: number) => { const p = men(c).find((q) => q.number === n)!; return { name: p.name!, number: n, role: p.role }; };
/** `team` 1 is the club we met. */
const blow = (foe: Club, team: 0 | 1, victim: number, by: number): Hurt => ({ team, man: who(team ? foe : 0, victim), by: who(team ? 0 : foe, by), starter: victim < 10, grave: false });
const score = (a: number, b: number, o: Partial<Sheet> = {}): Sheet => ({ ...sheet(), score: [a, b], ...o });
const day = (s: Season, first: Sheet, other = score(0, 0)) => { if (!mine(s)) return close(s, first); const last = isFinal(s); enter(s, first, true); close(s, ...(last ? [] : [other, score(0, 0)])); };
/** A season on the morning of a return match, `hurt` having happened in the first one. */
const morning = (foe: Club, hurt: Hurt[], more: Partial<Sheet> = {}): Season => { const s = start(4); while (s.day < RETURN || foeOf(s) !== foe) day(s, foeOf(s) === foe && s.day < RETURN ? score(10, 20, { hurt, ...more }) : score(5, 0)); return s; };

describe('a feud with every club', () => {
  it('waits for the return match, and is told once', () => {
    const s = start(1); for (let d = 0; d < DAYS; d++) { expect(press(s)).toBe(d >= RETURN); if (press(s)) { const f = feud(s)!; expect(f.squads[1].club).toBe(CLUBS[foeOf(s)].club); expect(f.first).toBe(s.results.find((r) => r.day === d - RETURN && r.clubs.includes(0))); s.tone = 'Cocky'; expect(press(s)).toBe(false); } day(s, score(9, 0)); expect(s.tone).toBeUndefined(); }
    expect(isFinal(s) && mine(s)).toBe(true); expect(press(s)).toBe(false);
  });
  it('never names a man who is not in the match', () => {
    for (const foe of ALL.slice(1)) {
      const strangers = ALL.filter((c) => c && c !== foe).flatMap((c) => [CLUBS[c].short, ...men(c).map((p) => p.name!.toUpperCase())]);
      for (const l of [[], [blow(foe, 0, 3, 2)], [blow(foe, 0, 8, 1)], [blow(foe, 1, 4, 3)], [blow(foe, 0, 11, 12)]]) for (const tone of tones) for (const end of [score(20, 10, { star: 2 }), score(0, 5, { hurt: [blow(foe, 1, 2, 3), blow(foe, 0, 5, 6)] }), score(5, 5)]) {
        const s = morning(foe, l); s.tone = tone; const f = feud(s)!, r = rival(f); enter(s, end as never, true); const said = (s.mine as { said?: { promise: string; line: string } }).said!;
        const text = [said.promise, said.line, TONES[tone].quote(starOf(f), target(f)?.name), r ? `${r.man.name} ${why(r)}` : ''].join(' ').toUpperCase(); for (const n of strangers) expect(text.split(/[^A-Z'’-]+/)).not.toContain(n);
        if (r) { expect(men(foe).some((p) => p.name === r.man.name)).toBe(true); expect(rivalOf(kickOff(bout(morningAgain(s), 0)))?.name).toBe(r.man.name); }
      }
    }
  });
  it('sends a big man when nobody in particular did it', () => { const by = (foe: Club) => rival(feud(morning(foe, [blow(foe, 1, 5, 3)]))!)!.man; expect(ALL.slice(1).map((c) => by(c).name)).toEqual(['Volkov', 'Galbraith', 'Vance', 'Brekke', 'Bastida']); expect(rival({ ...feud(morning(2, []))!, tone: 'Aggressive' })!.man.role).toBe('Tank'); });
  it('is kept with the season, and so is what came of the words', () => {
    const s = morning(2, [blow(2, 0, 3, 4)]); s.tone = 'Cocky'; expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
    const a = simulate(bout(s, 0)), b = simulate(bout(revive(JSON.stringify(s))!, 0)); expect(a).toEqual(b);
    day(s, score(20, 0, { star: 2 })); const r = s.results.at(-3)!; expect(r.said).toMatchObject({ tone: 'Cocky', kept: true }); expect(revive(JSON.stringify(s))).toEqual(JSON.parse(JSON.stringify(s)));
    for (const bad of [{ tone: 'Loud' }, { tone: 'toString' }, { tone: 'Cocky', day: 2 }, { results: s.results.map((q) => ({ ...q, said: { tone: 'Cocky' } })) }]) expect(revive(JSON.stringify({ ...s, ...bad }))).toBeUndefined();
  });
  it('goes on in the final from where the words left it', () => {
    const s = start(2); for (let d = 0; d < DAYS; d++) { if (press(s)) s.tone = 'Aggressive'; day(s, score(9, 0, { hurt: s.day >= RETURN ? [blow(foeOf(s), 1, 4, 3)] : [] }), score(0, 9)); }
    const foe = today(s)[0].find((c) => c)!, f = feud(s)!, last = s.results.filter((r) => r.clubs[1] === foe && !r.clubs[0]).pop()!; expect(f.first).toBe(last); expect(last.said!.kept).toBe(true); expect(f.tone).toBeUndefined();
    expect(afterFirst(f).heat).toBe(100); expect(settled(f)).toEqual(afterFirst(f)); expect(bout(s, 0)).toMatchObject({ golden: true, grudge: { team: 1 }, mood: { risk: 0.05 } });
  });
});
/** The same morning, before the match was entered. */
const morningAgain = (s: Season): Season => { const q = { ...s }; delete q.mine; return q; };

describe('the final', () => {
  /** Level, a second before the end. */
  const late = (golden: boolean): Match => { const m = kickOff({ ...bout(start(3), 0), golden }); while (m.phase !== 'play') step(m, []); m.half = 2; m.clock = 1; step(m, []); return m; };
  const on = (m: Match) => { while (m.phase !== 'play') step(m, []); return m; };
  it('goes to overtime when it is level, and no other match does', () => { expect(late(false).phase).toBe('over'); const m = late(true); expect(m.phase).toBe('half'); on(m); expect(m.half).toBe(3); expect(m.clock).toBeGreaterThan(5390); });
  it('ends on the next point, wherever it comes from', () => {
    const m = on(late(true)); m.score[1] += 2; step(m, []); expect(m.phase).toBe('over');
    let seen = 0; for (let k = 0; k < 12; k++) { const q = kickOff({ ...bout(start(k), 0), golden: true }); while (q.phase !== 'play') step(q, []); q.half = 2; q.clock = 1; const at = (): string => q.phase; while (at() !== 'over') { play(q); if (q.score[0] !== q.score[1]) expect(at()).not.toBe('play'); } expect(q.half).toBe(3); if (q.score[0] !== q.score[1]) { seen++; expect(q.score.filter((v) => v)).toHaveLength(1); } }
    expect(seen).toBeGreaterThan(6);
  });
  it('gives the cup to the leader when nobody scores in ninety seconds', () => {
    const m = on(late(true)); m.clock = 1; m.ball.owner = -1; step(m, []); expect([m.phase, m.score]).toEqual(['over', [0, 0]]);
    const s = start(5); while (!isFinal(s)) day(s, score(0, 3), score(0, 1)); const [first] = table(s); close(s, score(4, 4)); expect(champion(s)).toBe(first.club);
  });
  it('closes on real names and real counts', () => {
    const s = start(6), goal = (team: 0 | 1, number: number, goals: number) => ({ team, number, goals });
    while (!isFinal(s)) day(s, score(9, 0, { scorers: [goal(0, 8, 2)], hurt: [blow(foeOf(s), 0, 4, 2)] }), score(0, 2)); day(s, score(12, 3, { scorers: [goal(0, 9, 1)] }));
    const e = epilogue(s); expect(e.champion).toBe(0); expect([e.scorer!.man.name, e.scorer!.count]).toEqual(['Mercer', 20]); expect([e.broken!.man.name, e.broken!.count]).toEqual(['Boothroyd', 10]); expect(e.line).toBe('MERCER AND THE BOILERMEN TAKE IT ALL, 12-3');
    const q = start(7); while (!isFinal(q)) day(q, score(0, 9), score(0, 2)); close(q, score(5, 1)); expect(mine(q)).toBe(false); expect(epilogue(q).line).toMatch(/^NOT ONE GOAL ALL SEASON\. [A-Z]+ ARE CHAMPIONS$/); expect(epilogue(q).scorer).toBeUndefined();
  });
});
