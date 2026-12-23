import { describe, expect, it } from 'vitest';
import { ARCHETYPE, CLUBS, FREE, WANTED, fitted } from '../src/core/squads';
import { DOES, MOST, read } from '../src/game/card';

const man = (name: string) => CLUBS[0].members.find((p) => p.name === name)!;
describe('the card of a man', () => {
  it('shows eight numbers for everybody who can be signed, bought or picked, all inside the bar', () => {
    for (const p of [...CLUBS.flatMap((c) => [...c.members, ...c.bench!]), ...FREE, ...WANTED.flatMap((w) => [w.man, w.boy])]) for (const q of [p, fitted(p)]) {
      const { rows } = read(q, q); expect(rows.map((r) => r.value)).toEqual(rows.map((r) => q.attr[r.key])); expect(rows).toHaveLength(8);
      for (const r of rows) { expect(r.value, q.name).toBeGreaterThan(0); expect(r.value, `${q.name} ${r.key}`).toBeLessThan(MOST); expect(DOES[r.key]).toBeTruthy(); }
    }
  });
  it('sets the first man against his trade, and says when nothing sets him apart', () => {
    const plain = { ...man('Mercer'), attr: { ...ARCHETYPE.Striker } }; expect(read(plain, plain).says).toBe('The usual numbers for his trade.');
    const on = fitted(man('Mercer')), { rows, says } = read(on, on); expect(says).toBe('Against an ordinary Striker.'); expect(rows.find((r) => r.key === 'SPD')!.gap).toBe(on.attr.SPD - ARCHETYPE.Striker.SPD);
  });
  it('sets the others against the man the card opened on', () => {
    const { rows, says } = read(man('Garrick'), man('Mercer')); expect(says).toBe('Against Mercer, Striker.'); expect(rows.find((r) => r.key === 'POW')!.gap).toBe(man('Garrick').attr.POW - man('Mercer').attr.POW); expect(rows.find((r) => r.key === 'SPD')!.gap).toBeLessThan(0);
    expect(read({ ...man('Priestley'), attr: { ...man('Mercer').attr } }, man('Mercer')).says).toBe('Same numbers as Mercer.');
  });
});
