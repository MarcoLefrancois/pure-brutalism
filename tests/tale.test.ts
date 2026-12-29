import { describe, expect, it } from 'vitest';
import { LINE } from '../src/core/story';
import { CLUBS } from '../src/core/season';
import { FRAMES } from '../src/game/poster';
import { chase, lengthOf, saying, shiftTokens, threatLevel } from '../src/game/tale';

describe('press desk helpers', () => {
  it('breaks hype and heat shifts into signed tokens', () => {
    expect(shiftTokens([0, -20])).toEqual([{ metric: 'HEAT', delta: -20, text: 'HEAT −20' }]);
    expect(shiftTokens([15, 8])).toEqual([
      { metric: 'HYPE', delta: 15, text: 'HYPE +15' },
      { metric: 'HEAT', delta: 8, text: 'HEAT +8' },
    ]);
    expect(shiftTokens([0, 0])).toEqual([]);
  });

  it('maps rival heat to the four threat pip levels', () => {
    expect(threatLevel(false, 90)).toBe(0);
    expect(threatLevel(true, 40)).toBe(1);
    expect(threatLevel(true, 55)).toBe(2);
    expect(threatLevel(true, LINE)).toBe(2);
    expect(threatLevel(true, LINE + 1)).toBe(3);
  });

  it('names the answer on the button that says it, and says there is none yet', () => {
    expect([undefined, 'Deflect', 'Respectful', 'Cocky', 'Aggressive'].map((t) => saying(t as Parameters<typeof saying>[0]))).toEqual(['Pick an answer', 'Deflect', 'Be respectful', 'Be cocky', 'Be aggressive']);
  });

  it('has a place in the room for the star of every club of a career', () => {
    for (const c of CLUBS) { const [ratio, clear] = FRAMES[c.short as keyof typeof FRAMES]!; expect(ratio).toBeGreaterThan(1); expect(clear).toBeGreaterThan(0.7); expect(clear).toBeLessThanOrEqual(1); }
  });

  it('writes a long line smaller, and says how the rival comes', () => {
    expect(['Next question.', 'They play hard. So do we. Everybody walks off.', 'No comment again? Then we print what we have. Where did the credits come from?'].map(lengthOf)).toEqual([0, 1, 2]);
    expect([[undefined, 99], ['Prat', 40], ['Prat', 60], ['Prat', LINE + 1]].map(([n, h]) => chase(n as string | undefined, h as number))).toEqual(['Nobody comes for you.', 'Prat comes now and then.', 'Prat comes for you.', 'Prat comes again and again.']);
  });
});
