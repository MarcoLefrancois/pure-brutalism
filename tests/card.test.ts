import { describe, expect, it } from 'vitest';
import { CLUBS, FREE, IMPLANTS, SECOND, WANTED, doubled, fitted } from '../src/core/squads';
import { overall } from '../src/core/overall';
import { marksOf, pieces, read } from '../src/game/card';

const man = (name: string) => CLUBS[0].members.find((p) => p.name === name)!;
describe('the card of a man', () => {
  it('shows eight numbers for everybody who can be signed, bought or picked, none missing', () => {
    for (const p of [...CLUBS.flatMap((c) => [...c.members, ...c.bench!]), ...FREE, ...WANTED.flatMap((w) => [w.man, w.boy])]) for (const q of [p, fitted(p)]) {
      const { rows } = read(q, q); expect(rows.map((r) => r.value)).toEqual(rows.map((r) => q.attr[r.key])); expect(rows).toHaveLength(8);
      for (const r of rows) { expect(r.value, q.name).toBeGreaterThan(0); }
    }
  });
  it('says nothing beside the man it opened on: his own', () => { const { rows, says } = read(man('Mercer'), man('Mercer')); expect(says).toBe(''); expect(rows.every((r) => !r.gap)).toBe(true); });
  it('sets the others against the man the card opened on', () => {
    const { rows, says } = read(man('Garrick'), man('Mercer')); expect(says).toBe('Against'); expect(rows.find((r) => r.key === 'POW')!.gap).toBe(man('Garrick').attr.POW - man('Mercer').attr.POW); expect(rows.find((r) => r.key === 'SPD')!.gap).toBeLessThan(0);
    expect(read({ ...man('Priestley'), attr: { ...man('Mercer').attr } }, man('Mercer')).says).toBe('Same numbers as');
  });
});

describe('the implants on a card', () => {
  const p = man('Mercer'), one = IMPLANTS[p.role].name, two = SECOND[p.role].name;
  it('say what the first would be worth, then what it is worth', () => {
    expect(pieces(p)).toMatchObject([{ name: one, on: false, from: overall(p), to: overall(fitted(p)) }]);
    expect(pieces(fitted(p))).toMatchObject([{ name: one, on: true, word: 'Fitted', from: overall(p), to: overall(fitted(p)) }]);
  });
  it('keep quiet about the second until there is something to say', () => {
    expect(pieces(p, { word: 'Season only' })).toHaveLength(1);
    expect(pieces(p, { word: 'Locked', shut: 'First implant first' })[1]).toMatchObject({ name: two, on: false, wait: 'First implant first' });
    const open = pieces(fitted(p), { word: 'Open', price: '1,200 CR' })[1]; expect(open).toMatchObject({ name: two, on: false, to: overall(doubled(fitted(p))) }); expect(open.wait).toBeUndefined();
    expect(pieces(doubled(fitted(p))).map((v) => v.on)).toEqual([true, true]);
  });
  it('tell the first one overclocked or handed down, and never the second', () => {
    const on = doubled(fitted(p)); expect(pieces({ ...on, proto: true }).map((v) => v.word)).toEqual(['Overclocked', 'Fitted']); expect(pieces({ ...on, legacy: ['Ledoux'] }).map((v) => v.word)).toEqual(['Legacy', 'Fitted']); expect(pieces({ ...on, legacy: ['Ledoux'] })[0].heirs!.names).toEqual(['Ledoux']);
  });
});

describe('his life on a card', () => {
  const scar = { year: 1, day: 3, club: 0, name: 'Mercer', foe: 1, by: 'Morozov', place: 'knee' } as const;
  it('has nothing to tell of a man who has not lived it', () => { expect(marksOf({})).toEqual([]); expect(marksOf({ career: { last: '', medals: [], matches: 4, goals: 1, crane: 0 }, scars: [], stories: [] })).toEqual([]); });
  it('says the end that comes and his titles, then his scars, then his stories', () => {
    const l = marksOf({ career: { last: 'His last season.', medals: ['Anvil Crown 2075', 'Bone Saw 2076'], matches: 48, goals: 31, crane: 12 }, scars: [{ ...scar }], stories: ['Last Stand, 2077: won the cup'] });
    expect(l.map((m) => m.kind)).toEqual(['cup', 'scar', 'tale']); expect(l[0].head).toBe('His last season. Anvil Crown 2075, Bone Saw 2076.'); expect(l[1]).toMatchObject({ head: 'BAD KNEE' }); expect(l[1].text).toMatch(/^Morozov, .*2076\. /); expect(l[2]).toEqual({ kind: 'tale', head: 'Last Stand', text: '2077: won the cup' });
  });
});
