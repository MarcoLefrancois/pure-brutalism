import { describe, expect, it } from 'vitest';
import { Sound } from '../src/game/audio';
import { KEPT, trying, VOICES, voiceOf } from '../src/game/kept';
import { HEARD, voicesOf } from '../src/game/soundlist';

/** Not heard by themselves: they set things up, or are parts of the others. */
const INSIDE = ['constructor', 'doors', 'place', 'settle', 'unlock', 'prepare', 'load', 'setVolume', 'keep', 'furnish', 'hit', 'env', 'hiss', 'strike', 'stone', 'gong', 'send', 'voice', 'thud', 'cheer', 'stopped', 'shower'];

describe('the sounds that are kept', () => {
  it('knows every sound the game can make', () => expect(Object.getOwnPropertyNames(Sound.prototype).filter((n) => !INSIDE.includes(n)).sort()).toEqual([...VOICES].sort()));
  it('plays the throws, the tackle, the goals and the clock, and nothing else', () => {
    const s = new Sound(), heard: string[] = [], P = Sound.prototype as unknown as Record<string, unknown>, real = { ...Object.fromEntries(VOICES.map((v) => [v, P[v]])) };
    try { for (const v of VOICES) P[v] = () => heard.push(v); s.keep(KEPT); for (const v of VOICES) (s as unknown as Record<string, (x: number, y: number) => void>)[v](1, 1); } finally { Object.assign(P, real); }
    expect(heard).toEqual(['shot', 'pass', 'lob', 'tackle', 'wall', 'post', 'land', 'slide', 'trip', 'press', 'dive', 'spent', 'goal', 'kickoff', 'clock', 'second', 'beat', 'injury', 'breaker', 'spring', 'pylon', 'shutter', 'door', 'meltdown', 'clang', 'overload', 'hush', 'move', 'click']);
  });
  it('adds what was kept on the page and drops what was removed, and leaves the rest as the game has it', () => {
    expect(trying({ keep: [], out: [] })).toEqual([...KEPT]); expect(trying({ keep: ['packed'], out: ['goal', 'march'] })).toEqual([...KEPT.filter((v) => v !== 'goal'), 'packed']); expect(trying({ keep: ['tackle'], out: ['tackle', 'press'] })).toContain('tackle');
  });
  it('does not play the walk-in', () => expect(KEPT).not.toContain('march'));
  it('ignores the verdict on a sound that no longer exists', () => { const s = new Sound(); expect(() => s.keep(trying({ keep: ['roll', 'lunge'], out: [] }))).not.toThrow(); });
  it('can keep the final buzzer without the restart', () => expect([voiceOf('clock', [true]), voiceOf('clock', [false])]).toEqual(['clock end', 'clock restart']));
  it('lets each sound be judged on the listening page', () => {
    const shown = new Set(HEARD.flatMap(voicesOf)); for (const v of VOICES) expect([...shown].some((k) => k === v || k.startsWith(`${v} `)), v).toBe(true); expect(shown.has('stand')).toBe(true);
    for (const h of HEARD) expect(voicesOf(h).length, h.id).toBeGreaterThan(0); expect(new Set(HEARD.map((h) => h.id)).size).toBe(HEARD.length);
    expect([...new Set(HEARD.filter((h) => h.ok).flatMap(voicesOf))].sort()).toEqual([...KEPT].sort());
  });
});
