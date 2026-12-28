import { describe, expect, it } from 'vitest';
import { CLUBS, FREE, IMPLANTS, SECOND, WANTED, doubled, fitted } from '../src/core/squads';
import { overall } from '../src/core/overall';
import { pieces, read } from '../src/game/card';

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
    const { rows, says } = read(man('Garrick'), man('Mercer')); expect(says).toBe('Against Mercer, Striker.'); expect(rows.find((r) => r.key === 'POW')!.gap).toBe(man('Garrick').attr.POW - man('Mercer').attr.POW); expect(rows.find((r) => r.key === 'SPD')!.gap).toBeLessThan(0);
    expect(read({ ...man('Priestley'), attr: { ...man('Mercer').attr } }, man('Mercer')).says).toBe('Same numbers as Mercer.');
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
