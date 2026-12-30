import { describe, expect, it } from 'vitest';
import { drawIn, HIP_Y } from '../src/game/body';
import { FILES, sculpted } from './sculpted';

const bodies: { file: string; in: number }[] = FILES.map((file) => ({ file, in: drawIn(sculpted(file), HIP_Y * 0.169) }));

describe('A raised arm', () => {
  it('comes in toward the neck on every narrow body, by 8 to 10 cm', () => { const narrow = bodies.filter((b) => b.in > 0); expect(narrow).toHaveLength(27); for (const b of narrow) { expect(b.in, b.file).toBeGreaterThan(0.08); expect(b.in, b.file).toBeLessThanOrEqual(0.1); } });
  it('stays where it was on a heavy man: his helmet is in the way', () => { for (const f of ['one', 'two', 'three', 'twelve', 'calm_one', 'calm_two', 'calm_three', 'calm_twelve', 'anvil_one', 'anvil_eight', 'forge_two']) expect(bodies.find((b) => b.file === `${f}.bin`)!.in, f).toBe(0); expect(bodies.filter((b) => b.in === 0)).toHaveLength(19); });
});
