import { describe, expect, it } from 'vitest';
import { GOAL_TICKS, createMatch } from '../src/core/match';
import { PLAYABLE } from '../src/core/invited';
import type { Role } from '../src/core/squads';
import { shooter } from '../src/core/story';
import { VICTORY, gestureOf, isSigned, litFor, victor, type Scored } from '../src/game/acclaim';
import { CELEBRATIONS, ON_TRIAL, SIGNATURES, STRIKES, type Celebration } from '../src/game/celebrate';
import { SPOT } from '../src/game/spotlight';

const by = (short: string) => PLAYABLE.find((c) => c.short === short)!;
/** A match that has just ended, Boilermen against Anvil unless said otherwise. */
const ended = (score: [number, number], a = 'BOILERMEN', b = 'ANVIL', half: 1 | 2 | 3 = 2) => { const m = createMatch(1, [by(a), by(b)]); m.score = score; m.half = half; m.phase = 'over'; return m; };
const named = (m: ReturnType<typeof ended>, name: string) => m.players.find((p) => p.name === name)!;
const goal = (m: ReturnType<typeof ended>, id: number): Scored => ({ team: m.players[id].team, number: m.players[id].number });

describe('what the scorer does', () => {
  it('his signature at each of his goals, even twice in a row', () => { let last: Celebration = 'fist'; for (let n = 0; n < 4; n++) { last = gestureOf({ name: 'Mercer', role: 'Striker' }, last, n); expect(last).toBe('valve'); } expect(gestureOf({ name: 'Morozov', role: 'Tank' }, 'blows', 7)).toBe('blows'); });
  it('one of the six by trade for the others, never the one before', () => {
    for (const role of Object.keys(CELEBRATIONS) as Role[]) { let last: Celebration = 'fist'; const seen = new Set<Celebration>(); for (let n = 0; n < 40; n++) { const now = gestureOf({ name: 'Nobody', role }, last, n); expect(now).not.toBe(last); expect(CELEBRATIONS[role]).toContain(now); seen.add(now); last = now; } expect(seen.size).toBeGreaterThan(1); }
  });
  it('no signature when nobody has a name', () => { for (let n = 0; n < 6; n++) expect(isSigned(gestureOf({ name: 'Mercer', role: 'Striker' }, 'fist', n, true))).toBe(false); });
  it('the lamp waits for the end of a signature, and of nothing else', () => {
    for (const act of Object.keys(STRIKES) as Celebration[]) { const own = Object.values({ ...SIGNATURES, ...ON_TRIAL }).includes(act as never); expect(isSigned(act)).toBe(own); if (own) expect(litFor(act)).toBeGreaterThan(3); else expect(litFor(act)).toBe(SPOT.lasts); expect(litFor(act)).toBeLessThan(GOAL_TICKS / 60); }
  });
});

describe('whose scene the win is', () => {
  it('the star of the winners, mine or theirs', () => { const m = ended([20, 10]), n = ended([10, 20]); expect(victor(m, [])).toBe(named(m, 'Mercer').id); expect(victor(n, [])).toBe(named(n, 'Morozov').id); });
  it('the star of a guest club too', () => { for (const [club, name] of [['SHINKURO', 'Sato'], ['AETHERIS', 'Takahashi'], ['CINDERFALL', 'Kowalski'], ['DUSTHAVEN', 'Miller']]) { const m = ended([20, 10], club); expect(victor(m, [])).toBe(named(m, name).id); } });
  it('nobody after a draw', () => { const m = ended([10, 10]); expect(victor(m, [goal(m, named(m, 'Mercer').id)])).toBe(-1); });
  it('without him, the last of them who scored and is still there', () => {
    const m = ended([30, 10]), star = named(m, 'Mercer'), men = m.players.filter((p) => p.team === 0 && p !== star), foe = m.players.find((p) => p.team === 1)!; star.out = true;
    const l = [goal(m, men[3].id), goal(m, men[5].id), goal(m, star.id), goal(m, foe.id)]; expect(victor(m, l)).toBe(men[5].id); men[5].out = true; expect(victor(m, l)).toBe(men[3].id);
  });
  it('the same when the star has no signature, and the shooter when nobody scored', () => {
    const m = ended([10, 0], 'SHINKURO'), man = m.players.find((p) => p.team === 0 && !p.star)!; named(m, 'Sato').name = 'Nobody'; expect(m.players.some((p) => p.team === 0 && p.star && SIGNATURES[p.name ?? ''])).toBe(false);
    expect(victor(m, [goal(m, man.id)])).toBe(man.id); expect(m.players[victor(m, [])].number).toBe(shooter(m.squads[0])!.number);
  });
  it('a man who came on in his shirt number only', () => { const m = ended([10, 0], 'SHINKURO'), man = m.players.find((p) => p.team === 0 && !p.star)!, l = [goal(m, man.id)]; named(m, 'Sato').name = 'Nobody'; expect(victor(m, l)).toBe(man.id); man.number = 77; expect(victor(m, l)).not.toBe(man.id); });
  it('nobody when the hero has just scored the point that ended it', () => {
    const m = ended([20, 10], 'BOILERMEN', 'ANVIL', 3), star = named(m, 'Mercer'), other = m.players.find((p) => p.team === 0 && p !== star)!;
    expect(victor(m, [goal(m, star.id)])).toBe(-1); expect(victor(m, [goal(m, star.id), goal(m, other.id)])).toBe(star.id); m.half = 2; expect(victor(m, [goal(m, star.id)])).toBe(star.id);
  });
  it('fits in three seconds and a half, blows included', () => { expect(VICTORY.result).toBeLessThanOrEqual(3.5); for (const s of Object.values(STRIKES)) for (const t of s.at) expect(VICTORY.cut + t).toBeLessThan(VICTORY.result - 0.5); });
});
