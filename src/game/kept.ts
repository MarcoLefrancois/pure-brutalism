/**
 * Which sounds the game plays. Marco, 2026-12-25: the throws, the tackles, the goals, the clock, the arena and the crowd for now, then the menus, the alerts of the arena and the bodies; on 2026-12-26 the rolling ball, Surge, the prizes and four Link-Up Moves, without the shutters, the breaker lost and the hammer of the Anvil Dome; on 2026-12-28 the bolt of Oakhaven's door; on 2026-12-31 the pendulum of Rheinwerk; every other one comes back only
 * when he has kept it. A sound left out costs nothing and nothing is lost: its recipe stays in `audio.ts` and `foundry.ts`.
 */
export const KEPT: readonly string[] = ['stand', 'shot', 'pass', 'lob', 'tackle', 'goal', 'kickoff', 'second', 'clock end', 'save held', 'save beaten', 'post', 'wall', 'show',
  'breaker one', 'breaker all', 'pylon hit', 'pylon down', 'overload', 'overload 0', 'overload 1', 'overload 2', 'door', 'clang', 'land', 'floored', 'steam', 'chain', 'ice', 'coal', 'brush', 'slide', 'trip', 'press', 'dive', 'spent', 'hush', 'injury', 'move', 'click', 'meltdown', 'gamble', 'notch', 'swing',
  'roll', 'shock', 'spark', 'loot coin', 'loot kit', 'loot lost', 'link', 'hurl', 'linked 0', 'linked 1', 'linked 2', 'linked 3', 'snapped'];
/** Every method of `Sound` that is heard. `stand` is the crowd and the hum of the hall. */
export const VOICES = ['shot', 'pass', 'lob', 'tackle', 'pickup', 'bounce', 'roll', 'wall', 'post', 'body', 'land', 'floored', 'steam', 'chain', 'ice', 'coal', 'brush', 'slide', 'trip', 'press', 'march', 'dive', 'spent', 'save', 'goal', 'show', 'kickoff', 'clock', 'second', 'beat', 'injury', 'rally', 'packed',
  'breaker', 'spring', 'pylon', 'shutter', 'door', 'dash', 'gamble', 'meltdown', 'notch', 'swing', 'clang', 'overload', 'shock', 'spark', 'loot', 'link', 'linked', 'hurl', 'snapped', 'hush', 'move', 'click'] as const;
/** One method can make several sounds, kept or not one by one: the buzzer without the restart, one save without the others. */
export function voiceOf(name: string, a: readonly unknown[]): string {
  switch (name) {
    case 'clock': return a[0] ? 'clock end' : 'clock restart';
    case 'save': case 'linked': return `${name} ${String(a[0])}`;
    case 'breaker': return Number(a[0]) >= 3 ? 'breaker all' : 'breaker one';
    case 'pylon': return a[1] ? 'pylon down' : 'pylon hit';
    case 'overload': return a[1] === 'taken' ? `overload ${String(a[0])}` : 'overload';
    case 'loot': return a[1] === 'lost' ? 'loot lost' : a[0] ? 'loot coin' : 'loot kit';
    default: return name;
  }
}
/** Where the listening page leaves the verdicts, for a game open in the same browser. Development only. */
export const TRYING = 'pure-brutalism-trying-5';
/** Only what was judged, so that a sound added to `KEPT` later is heard by somebody who has judged others. */
export interface Trying { keep: string[]; out: string[] }
export const trying = (t: Trying): string[] => [...new Set([...KEPT.filter((v) => !t.out.includes(v)), ...t.keep])];
