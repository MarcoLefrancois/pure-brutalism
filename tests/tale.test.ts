import { describe, expect, it } from 'vitest';
import { LINE } from '../src/core/story';
import { saying, shiftTokens, threatLevel } from '../src/game/tale';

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
});
