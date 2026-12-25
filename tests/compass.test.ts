import { describe, expect, it } from 'vitest';
import { below, nearest, type Box } from '../src/game/compass';
import sheet from '../src/game/season.css?raw';

const box = (left: number, top: number, wide: number, high: number): Box => ({ left, top, right: left + wide, bottom: top + high });
const down = (b: Box, by: number): Box => ({ ...b, top: b.top + by, bottom: b.bottom + by });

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

describe('the decision screen on a phone held upright', () => {
  // `season.css` comes last: what it lays out side by side for a wide screen, it has to stack again itself.
  const css = sheet.replace(/\r/g, ''), upright = css.slice(css.indexOf('@media (max-aspect-ratio: 1/1) {')).split('\n}')[0], rule = (what: string) => upright.split(`#season[data-view="story"] ${what} {`)[1]?.split('}')[0] ?? '';
  it('puts one answer under the other', () => { expect(rule('.pair')).toContain('grid-template-columns: minmax(0, 1fr)'); });
  it('gives his words the whole width, not the column of his face', () => { expect(rule('.teller p')).toContain('grid-column: 1 / -1'); });
});

describe('the tile of a man who is hurt', () => {
  // `style.css` writes every span of a season button in 20px: beside a badge, his trade must take the size of its line back.
  it('writes his trade as small as on the other tiles', () => { expect(sheet).toMatch(/\.sub-row > span \{ font: inherit;/); });
});
