import { describe, expect, it } from 'vitest';
import { changes, dressed, room, spent, STAKE } from '../src/core/friendly';
import { createMatch } from '../src/core/match';
import { buy, crew, offer, PRICE, refusal } from '../src/core/purse';
import { ALL as SIX, blankSeason, propose, type Club } from '../src/core/season';
import { boys } from '../src/core/relief';
import { play } from '../src/core/session';
import { PLAYABLE as CLUBS } from '../src/core/invited';

/** The six, then the guests: a single match is for everybody. */
const ALL = CLUBS.map((_, i) => i as Club), GUEST = SIX.length as Club;
const geared = (l: { implant?: string }[]) => l.filter((p) => p.implant).length;

describe('the locker room of a single match', () => {
  it('changes nothing when nothing was touched: the very clubs of before', () => { for (const me of ALL) for (const foe of ALL) if (me !== foe) { const [a, b] = dressed(room(1, me), foe); expect(a).toBe(CLUBS[me]); expect(b).toBe(CLUBS[foe]); } });
  it('is not fooled by the usual nine picked by hand', () => { const s = room(2, 0); s.nine = propose(s, 0); expect(changes(s)).toBe(0); expect(dressed(s, 1)[0]).toBe(CLUBS[0]); });
  it('sends out the nine I picked, and the man left out waits on the bench', () => {
    const s = room(3, 0), usual = propose(s, 0), sub = crew(s, 0).find((p) => !usual.includes(p.number))!, off = crew(s, 0).find((p) => p.role === sub.role && usual.includes(p.number))!; s.nine = usual.map((n) => (n === off.number ? sub.number : n));
    const [a, b] = dressed(s, 1); expect(changes(s)).toBe(1); expect(a.members.map((p) => p.number)).toEqual(s.nine); expect(a.bench!.map((p) => p.number)).toContain(off.number); expect(geared(b.members)).toBe(0); expect(spent(s)).toBe(0);
  });
  it('gives the other club what I spend, and no more', () => {
    for (const me of ALL) { const foe = ((me + 1) % ALL.length) as Club, s = room(4, me), [x, y] = crew(s, me).slice(1); expect(buy(s, me, 'fit', x.number)).toBe(true); expect(geared(dressed(s, foe)[1].members)).toBe(1); expect(buy(s, me, 'fit', y.number)).toBe(true); const [a, b] = dressed(s, foe); expect(geared(a.members)).toBe(2); expect(geared(b.members)).toBe(2); expect(refusal(s, me, 'fit', crew(s, me)[3].number)).toBe('money'); expect(spent(s)).toBe(2 * PRICE.fit); }
  });
  it('has a man without a club for everybody, and he plays', () => {
    for (const me of ALL) for (const seed of [5, 6, 7]) { const s = room(seed, me), on = offer(s)!, out = crew(s, me).slice(1, 9).find((p) => !p.star && !refusal(s, me, 'sign', on.number, p.number))!; expect(buy(s, me, 'sign', on.number, out.number)).toBe(true); expect(s.purse[me]).toBe(STAKE - PRICE.sign); const [a] = dressed(s, ((me + 2) % ALL.length) as Club); expect([...a.members, ...a.bench!].map((p) => p.name)).toContain(on.name); expect([...a.members, ...a.bench!].map((p) => p.name)).not.toContain(out.name); }
  });
  it('leaves the room as it was, so that the next match starts from the same', () => { const s = room(8, 3); buy(s, 3, 'fit', crew(s, 3)[1].number); const before = JSON.stringify(s); dressed(s, 0); expect(JSON.stringify(s)).toBe(before); expect(dressed(s, 0)).toEqual(dressed(s, 0)); });
  it('has the twelve of Shinkuro in it, and a season has none of them', () => { expect(crew(room(1, GUEST), GUEST).map((p) => p.name)).toEqual([...CLUBS[GUEST].members, ...CLUBS[GUEST].bench!].map((p) => p.name)); const s = blankSeason(1, 0); expect([s.men.length, s.purse.length]).toEqual([6, 6]); expect(boys(GUEST)).toEqual([]); });
  it('plays to the end with a guest, on either side', () => { for (const [me, foe] of [[GUEST, 3], [3, GUEST]] as [Club, Club][]) { const s = room(9, me); buy(s, me, 'fit', 8); const [a, b] = dressed(s, foe); expect(a.club).toBe(CLUBS[me].club); expect(b.club).toBe(CLUBS[foe].club); expect(geared(b.members)).toBe(1); expect((me === GUEST ? a : b).style!.gates).toBe(true); const m = createMatch(9, [a, b]); while (m.phase !== 'over') play(m); expect(m.squads[me === GUEST ? 0 : 1].synergy).toBe('Phantom Step'); } });
  it('opens to Aetheris too, against each of the others and for each of them', () => {
    const at = CLUBS.findIndex((c) => c.short === 'AETHERIS') as Club; expect(at).toBe(7);
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); const l = dressed(s, you); expect(l.map((q) => q.club)).toEqual([CLUBS[me].club, CLUBS[you].club]); const m = createMatch(11, l); expect(m.squads[me === at ? 0 : 1].synergy).toBe('Perfect Geometry'); expect(m.geometry).toBeTruthy(); }
  });
  it('opens to Cinderfall too, against each of the others and for each of them', () => {
    const at = CLUBS.findIndex((c) => c.short === 'CINDERFALL') as Club; expect(at).toBe(8);
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); const m = createMatch(11, dressed(s, you)); expect(m.squads[me === at ? 0 : 1].synergy).toBe('Meltdown'); expect(m.melt).toBeTruthy(); }
  });
  it('opens to Oakhaven too, against each of the others and for each of them', () => {
    const at = CLUBS.findIndex((c) => c.short === 'OAKHAVEN') as Club; expect(CLUBS[at].short).toBe('OAKHAVEN');
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); const m = createMatch(11, dressed(s, you)); expect(m.squads[me === at ? 0 : 1].synergy).toBe('Outlast'); expect(m.door).toBeTruthy(); }
  });
  it('opens to Dusthaven too, against each of the others and for each of them', () => {
    const at = CLUBS.findIndex((c) => c.short === 'DUSTHAVEN') as Club; expect(at).toBe(9);
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); const m = createMatch(11, dressed(s, you)); expect(m.squads[me === at ? 0 : 1].synergy).toBe('Nothing to Lose'); expect(m.gamble).toBeTruthy(); }
  });
  it('opens to Rheinwerk too, against each of the others and for each of them', () => {
    const at = (ALL.length - 1) as Club; expect(CLUBS[at].short).toBe('RHEINWERK');
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); const m = createMatch(11, dressed(s, you)); expect(m.squads[me === at ? 0 : 1].synergy).toBe('Guillotine Watch'); expect(m.swing).toBeTruthy(); }
  });
  it('opens to the Maniacs too, against each of the others and for each of them', () => {
    const at = CLUBS.findIndex((c) => c.short === 'MANIACS') as Club; expect(at).toBe(11);
    for (const foe of ALL) if (foe !== at) for (const [me, you] of [[at, foe], [foe, at]] as [Club, Club][]) { const s = room(11, me); expect(buy(s, me, 'fit', 8)).toBe(true); expect(createMatch(11, dressed(s, you)).squads[me === at ? 0 : 1].synergy).toBe('Reboot'); }
  });
  it('plays to the end', () => { const s = room(9, 0); buy(s, 0, 'fit', 8); const m = createMatch(9, dressed(s, 1)); while (m.phase !== 'over') play(m); expect(m.squads[0].members.find((p) => p.number === 8)!.implant).toBeTruthy(); });
});
