import { describe, expect, it } from 'vitest';
import { below, inRow, nearest, type Box } from '../src/game/compass';

const box = (left: number, top: number, wide: number, high: number): Box => ({ left, top, right: left + wide, bottom: top + high });
const down = (b: Box, by: number): Box => ({ ...b, top: b.top + by, bottom: b.bottom + by });

describe('the arrows on a page of rows', () => {
  it('stay in their row, and stop at its end', () => { // WATCH: from the gold button, a crest of the row above was nearer than BLIND TEST.
    const crest = box(700, 580, 80, 70), blind = box(380, 670, 110, 45), gold = box(940, 670, 190, 45);
    expect(nearest(gold, [crest, blind], 'left')).toBe(0); expect(inRow(gold, [crest, blind], 'left')).toBe(1); expect(inRow(gold, [crest, blind], 'up')).toBe(0); expect(inRow(gold, [crest, blind], 'right')).toBe(-1);
  });
});

describe('the arrows on a season screen', () => {
  // As they stood on a phone held upright, 411 by 923, in 0.6.29.
  const cards = [box(15, 677, 315, 243), box(340, 677, 173, 243)], go = box(15, 865, 381, 44);
  const man = box(146, 524, 120, 53), equip = box(259, 895, 112, 36), bar = [box(15, 815, 188, 44), box(209, 815, 188, 44), box(273, 865, 123, 44)];

  it('lead from the bar to an answer that runs on behind it', () => {
    const after = down(go, below(cards, [go]));
    expect(nearest(after, cards, 'up')).toBe(0); expect(nearest(cards[0], cards, 'right')).toBe(1); expect(nearest(cards[1], [after], 'down')).toBe(0);
  });
  it('lead to what the page still hides before they lead to the bar', () => {
    const by = below([man, equip], bar), all = [equip, ...bar.map((b) => down(b, by))];
    expect(nearest(man, all, 'down')).toBe(0); expect(nearest(equip, all.slice(1), 'down')).toBeGreaterThanOrEqual(0);
  });
  it('leave the bar where it is under a page that fits', () => { expect(below([man], bar)).toBe(0); expect(below([], bar)).toBe(0); expect(below([man], [])).toBe(0); });
  it('never lead to a button that is not drawn', () => {
    const none = box(0, 0, 0, 0), play = box(784, 367, 106, 40), pick = box(425, 367, 111, 40);
    expect(nearest(play, [none, none, pick], 'up')).toBe(-1); expect(nearest(play, [none, none, pick], 'left')).toBe(2);
  });
});
