import { describe, expect, it } from 'vitest';
import { DAYS, close, enter, next, over, revive, sheet, start, type Season } from '../src/core/season';
import { LEVELS } from '../src/core/skill';
import { HARD } from '../src/game/records';

const at = (level: unknown, s = start(7, 2)): Season => ({ ...s, level }) as Season;
const ended = (s: Season): Season => { while (!over(s)) { enter(s, { ...sheet(), score: [10, 0] }, true); close(s, ...(s.day < DAYS ? [sheet(), sheet()] : [])); } return s; };

describe('the level of a career', () => {
  it('comes back with the save, each of them', () => { LEVELS.forEach((_, i) => expect(revive(JSON.stringify(at(i)))?.level).toBe(i)); });
  it('follows into the next season', () => { const s = next(ended(at(2)), 9); expect(s.level).toBe(2); expect(revive(JSON.stringify(s))?.level).toBe(2); });
  it('is missing from an older career, which opens all the same and stays so', () => {
    const s = revive(JSON.stringify(start(7, 2)))!; expect(s).toBeDefined(); expect('level' in s).toBe(false); expect('level' in next(ended(s), 9)).toBe(false);
  });
  it('is forgotten when it is not one, and the career is kept', () => { for (const v of [-1, 3, 1.5, '1', null, {}]) { const s = revive(JSON.stringify(at(v))); expect(s).toBeDefined(); expect('level' in s!).toBe(false); } });
  it('has a line each', () => { expect(HARD).toHaveLength(LEVELS.length); });
});
