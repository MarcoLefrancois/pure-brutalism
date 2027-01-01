/** The listening page in sections (Marco, 2026-12-26): what is heard in the menus apart from the match, and the match by what makes the sound. By the id each sound has in `soundlist.ts`. */
export const FAMILIES: readonly (readonly [name: string, ids: readonly string[]])[] = [
  ['Menus', ['menu-b', 'menu-d']],
  ['Ball and throws', ['shot', 'sweep', 'magnet', 'lob', 'roll', 'pickup', 'bounce']],
  ['Players', ['tackle', 'heavy', 'press', 'slide', 'trip', 'land', 'floored', 'steam', 'chain', 'ice', 'coal', 'brush', 'ballbody', 'spent', 'injury', 'alarm', 'hush']],
  ['Goalkeeper', ['dive', 'held', 'beaten', 'spilled', 'touched']],
  ['Walls, posts and pylons', ['wall', 'post', 'pylon', 'collapse', 'breaker1', 'breaker3', 'spring', 'clang', 'shutter', 'door']],
  ['Bonuses, coins and armour', ['hatch', 'lockdown', 'surge', 'weight', 'shock', 'sparks', 'coin', 'kit', 'stripped']],
  ['Team moves', ['call', 'relay', 'guillotine', 'slingshot', 'trap', 'showstopper', 'dash', 'snapped', 'rally', 'gamble', 'meltdown', 'notch', 'swing']],
  ['Goals and clock', ['goal', 'goal-anvil', 'goal-ironport', 'goal-vespera', 'goal-valkyrion', 'goal-tarragona', 'goal-shinkuro', 'goal-aetheris', 'goal-cinderfall', 'goal-dusthaven', 'goal-oakhaven', 'goal-maniacs', 'goal-rheinwerk', 'kickoff', 'faceoff', 'tick', 'whistle', 'beat']],
  ['Crowd and arenas', ['crowd', 'packed', 'march', 'hum', 'blast', 'buzz', 'stomp', 'pendulum', 'rain']],
];
export const MUSIC = 'Music';
export const familyOf = (id: string): string => FAMILIES.find(([, ids]) => ids.includes(id))?.[0] ?? MUSIC;
