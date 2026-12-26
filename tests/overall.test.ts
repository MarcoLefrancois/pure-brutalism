import { describe, expect, it } from 'vitest';
import { overall } from '../src/game/overall';
import { fitted, type Attributes, type Member, type Role } from '../src/core/squads';

const attr = (l: number[]): Attributes => Object.fromEntries((['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'] as const).map((k, i) => [k, l[i]])) as unknown as Attributes;
/** Marco's twelve on the sixth day of a season, with the notes he saw on the drawing. */
const TWELVE: [string, Role, number[], number][] = [
  ['Stannard', 'Goalkeeper', [50, 45, 78, 58, 74, 66, 78, 84], 75], ['Garrick', 'Tank', [66, 66, 84, 58, 56, 88, 88, 62], 80], ['Thackray', 'Enforcer', [90, 80, 60, 74, 55, 76, 62, 50], 77], ['Boothroyd', 'Disruptor', [64, 84, 76, 71, 58, 62, 70, 76], 76],
  ['Quill', 'Playmaker', [48, 56, 52, 74, 88, 46, 68, 90], 80], ['Ludlam', 'Disruptor', [64, 78, 72, 81, 60, 56, 74, 76], 73], ['Priestley', 'Striker', [54, 58, 46, 90, 74, 54, 66, 74], 75], ['Mercer', 'Striker', [50, 60, 38, 92, 92, 66, 66, 80], 82],
  ['Ramsden', 'Striker', [54, 58, 52, 76, 82, 62, 66, 70], 73], ['Wragg', 'Striker', [54, 58, 46, 84, 78, 54, 72, 70], 74], ['Oakes', 'Disruptor', [64, 72, 76, 73, 60, 62, 70, 80], 72], ['Cinder', 'Enforcer', [94, 80, 54, 74, 55, 72, 62, 56], 77],
];

describe('the overall of a man', () => {
  it.each(TWELVE)('%s, %s', (_, role, l, note) => { expect(overall({ role, attr: attr(l) })).toBe(note); });
  it('counts a number for 99 at most', () => { const at = (v: number) => overall({ role: 'Tank', attr: attr([60, 60, v, 60, 60, v, 60, 60]) }); expect(at(130)).toBe(at(99)); expect(overall({ role: 'Tank', attr: attr(Array(8).fill(150)) })).toBe(99); });
  it('does not move with his energy or a wound, and does with an implant', () => {
    const p: Member = { role: 'Tank', number: 2, name: 'Garrick', home: [0, 0], attr: attr([66, 66, 84, 58, 56, 88, 88, 62]) }; expect(overall({ ...p, energy: 3, hurt: true } as Member)).toBe(overall(p)); expect(overall(fitted(p))).toBeGreaterThan(overall(p));
  });
});
