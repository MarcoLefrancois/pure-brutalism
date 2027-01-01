import { describe, expect, it } from 'vitest';
import { Sound } from '../src/game/audio';
import { KEPT, trying, VOICES, voiceOf } from '../src/game/kept';
import { CUES } from '../src/game/cues';
import { AGAIN, HEARD, voicesOf } from '../src/game/soundlist';
import { FAMILIES } from '../src/game/families';
import { TRIALS } from '../src/game/trials';
import { TUNED } from '../src/game/tunelist';

/** Not heard by themselves: they set things up, or are parts of the others. */
const INSIDE = ['away', 'casting', 'lend', 'constructor', 'doors', 'place', 'settle', 'unlock', 'listen', 'prepare', 'load', 'forge', 'unpack', 'setVolume', 'keep', 'furnish', 'hit', 'env', 'hiss', 'strike', 'stone', 'gong', 'send', 'voice', 'thud', 'cheer', 'stopped', 'shower', 'poured'];

describe('the sounds that are kept', () => {
  it('knows every sound the game can make', () => expect(Object.getOwnPropertyNames(Sound.prototype).filter((n) => !INSIDE.includes(n)).sort()).toEqual([...VOICES].sort()));
  it('plays the throws, the tackle, the goals and the clock, and nothing else', () => {
    const s = new Sound(), heard: string[] = [], P = Sound.prototype as unknown as Record<string, unknown>, real = { ...Object.fromEntries(VOICES.map((v) => [v, P[v]])) };
    try { for (const v of VOICES) P[v] = () => heard.push(v); s.keep(KEPT); for (const v of VOICES) (s as unknown as Record<string, (x: number, y: number) => void>)[v](1, 1); } finally { Object.assign(P, real); }
    expect(heard).toEqual(['shot', 'pass', 'lob', 'tackle', 'roll', 'wall', 'post', 'land', 'floored', 'steam', 'chain', 'ice', 'coal', 'brush', 'slide', 'trip', 'press', 'dive', 'spent', 'goal', 'show', 'kickoff', 'clock', 'second', 'injury', 'breaker', 'pylon', 'door', 'gamble', 'meltdown', 'notch', 'swing', 'clang', 'overload', 'shock', 'spark', 'loot', 'link', 'linked', 'hurl', 'snapped', 'hush', 'move', 'click']);
  });
  it('adds what was kept on the page and drops what was removed, and leaves the rest as the game has it', () => {
    expect(trying({ keep: [], out: [] })).toEqual([...KEPT]); expect(trying({ keep: ['packed'], out: ['goal', 'march'] })).toEqual([...KEPT.filter((v) => v !== 'goal'), 'packed']); expect(trying({ keep: ['tackle'], out: ['tackle', 'press'] })).toContain('tackle');
  });
  it('plays neither the walk-in, nor the shutters', () => { expect(KEPT).not.toContain('shutter'); expect(KEPT).not.toContain('march'); });
  it('ignores the verdict on a sound that no longer exists', () => { const s = new Sound(); expect(() => s.keep(trying({ keep: ['lunge'], out: [] }))).not.toThrow(); });
  it('plays a piece of kit put on or torn off, and every Link-Up Move but the Showstopper', () => { expect(KEPT).toContain(voiceOf('loot', [false, 'lost'])); expect(KEPT).toContain(voiceOf('loot', [false, 'taken'])); expect([0, 1, 2, 3, 4].map((k) => KEPT.includes(voiceOf('linked', [k])))).toEqual([true, true, true, true, false]); expect(KEPT).not.toContain('rally'); });
  it('can keep the final buzzer without the restart', () => expect([voiceOf('clock', [true]), voiceOf('clock', [false])]).toEqual(['clock end', 'clock restart']));
  it('says of each sound what has to happen for it to be heard, and names no other', () => {
    expect(Object.keys(CUES).sort()).toEqual(HEARD.map((h) => h.id).sort()); const ids = [...HEARD.map((h) => h.id), ...TUNED.map((t) => `music-${t.id}`)]; for (const id of Object.keys(AGAIN)) expect(ids).toContain(id);
  });
  it('compares each sound on trial with one the game plays', () => { for (const t of TRIALS) { expect(HEARD.find((h) => h.id === t.beside)?.ok, t.id).toBe(true); expect(HEARD.some((h) => h.id === t.id)).toBe(false); } });
  it('puts each sound in one family of the page, and names no other', () => expect(FAMILIES.flatMap(([, ids]) => ids).sort()).toEqual(HEARD.map((h) => h.id).sort()));
  it('lets each sound be judged on the listening page', () => {
    const shown = new Set(HEARD.flatMap(voicesOf)); for (const v of VOICES) expect([...shown].some((k) => k === v || k === voiceOf(v, []) || k.startsWith(`${v} `)), v).toBe(true); expect(shown.has('stand')).toBe(true);
    for (const h of HEARD) expect(voicesOf(h).length, h.id).toBeGreaterThan(0); expect(new Set(HEARD.map((h) => h.id)).size).toBe(HEARD.length);
    expect([...new Set(HEARD.filter((h) => h.ok).flatMap(voicesOf))].sort()).toEqual([...KEPT].sort());
  });
});
