import { describe, expect, it } from 'vitest';
import { cast, CAST_NAMES, TAKES } from '../src/game/foundry';
import { SIRENS } from '../src/game/samples';

describe('the foundry of the sounds', () => {
  it('has a siren of its own for every club', () => { const all = SIRENS.map((_, k) => cast('siren', k, 8000).join()); expect(TAKES.siren).toBe(SIRENS.length); expect(new Set(all).size).toBe(SIRENS.length); });
  it('casts every sound in every take', () => { for (const n of CAST_NAMES) for (let k = 0; k < (TAKES[n] ?? 1); k++) { const d = cast(n, k, 8000); expect(d.every(Number.isFinite) && d.some((v) => v !== 0), `${n} ${k}`).toBe(true); } });
});
