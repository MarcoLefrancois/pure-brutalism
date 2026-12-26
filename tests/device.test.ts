import { describe, expect, it, vi } from 'vitest';

vi.stubGlobal('matchMedia', () => ({ matches: false }));
const { machine } = await import('../src/game/device');

describe('what the game runs on', () => {
  it('spares the memory of a phone and of a television, not of a computer', () => {
    expect(machine(false, '')).toEqual({ hand: false, tv: false, light: false });
    expect(machine(true, '')).toEqual({ hand: true, tv: false, light: true });
    expect(machine(false, '?tv')).toEqual({ hand: false, tv: true, light: true });
  });
  it('never takes a television for a hand, whatever its pointer says', () => { expect(machine(true, '?tv').hand).toBe(false); });
});
