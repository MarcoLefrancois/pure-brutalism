import { describe, expect, it } from 'vitest';
import { cast, hall, ROOMS } from '../src/game/foundry';
import { pack, Pack, RATE } from '../src/game/made';
import { ONCE } from '../src/game/samples';

describe('the sounds made ahead', () => {
  const few = new Set(['roar', 'call', 'siren']), p = new Pack(pack((n) => few.has(n)).buffer as ArrayBuffer);
  it('holds what was asked for, every take, and not what is already a file', () => { expect('siren' in ONCE).toBe(true); expect(p.names.filter((n) => !n.startsWith('hall ')).sort()).toEqual(['blast', 'buzz', 'call0', 'call1', 'call2', 'hum', 'pendulum', 'rain', 'roar0', 'stomp']); expect(p.take('siren0')).toBeUndefined(); });
  it('gives back the same sound', () => { const a = cast('roar', 0, RATE), [b] = p.take('roar0')!; expect(b.length).toBe(a.length); let off = 0; a.forEach((v, i) => { off = Math.max(off, Math.abs(v - b[i])); }); expect(off).toBeLessThan(1 / 30000); });
  it('has both sides of every hall', () => { for (const r of Object.keys(ROOMS)) expect(p.take(`hall ${r}`)?.map((w) => w.length), r).toEqual(hall(RATE, r).map((w) => w.length)); });
});
