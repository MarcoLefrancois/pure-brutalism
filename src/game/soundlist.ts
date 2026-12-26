import type { Sound } from './audio';
import { VOICES, voiceOf } from './kept';

/** Every sound of the game as a person meets it, for the listening page. `ok`: in the game now. `tip`: what Claude would keep. */
export interface Heard { id: string; group: string; name: string; when: string; play: (s: Sound) => void; last: number; tip: boolean; ok: boolean }
const roll = (s: Sound) => { for (let i = 0; i <= 12; i++) setTimeout(() => s.roll(i === 12 ? 0 : 1 - i / 14), i * 120); };
type Row = [id: string, group: string, name: string, when: string, play: (s: Sound) => void, last: number, tip?: true];
const ROWS: Row[] = [
  ['shot', 'In the game', "Shot", "At goal only. A pass, slower and lower: a great mass set in motion.", (s) => s.shot(), 0.8],
  ['sweep', 'In the game', "Pass by a heavy man", "Goalkeeper, Tank, Enforcer: a low breath, no blow.", (s) => s.pass('Tank', 1), 0.8],
  ['magnet', 'In the game', "Pass by a quick man", "Disruptor, Playmaker, Striker: the same breath, higher, with a magnet that lets go.", (s) => s.pass('Striker', 1), 0.8],
  ['lob', 'In the game', "Lob", "A pass that goes up: the breath climbs with the ball.", (s) => s.lob('Playmaker', 1), 0.8],
  ['tackle', 'In the game', "Simple tackle", "The breath of a pass, but it comes down and rubs along the ground until it stops.", (s) => s.tackle(false, 0.6), 1],
  ['heavy', 'In the game', "Big tackle", "A cannonball: the air, the mass, its wake.", (s) => s.tackle(true, 1), 2.8],
  ['held', 'In the game', "Save, held", "The heavy ball stops dead in the goalkeeper's hands.", (s) => s.save('held', 0.9), 0.8],
  ['beaten', 'In the game', "Save, punched away", "The same blow, and the ball leaves again.", (s) => s.save('beaten', 0.9), 1],
  ['post', 'In the game', "Post", "The ball strikes the frame of the goal, and it rings.", (s) => s.post(0.9), 2],
  ['wall', 'In the game', "Ball into the wall", "A block hit in an old game. Softly, then hard.", (s) => { s.wall(18); setTimeout(() => s.wall(32), 600); }, 1.4],
  ['breaker1', 'In the game', "Breaker: one, then two", "A mechanical bling, then the same one, higher.", (s) => { s.breaker(1, 1); setTimeout(() => s.breaker(2, 1), 1100); }, 2.4],
  ['breaker3', 'In the game', "Breaker: all three", "Two arcade tunes, in turn. The ×2 is yours.", (s) => s.breaker(3, 1), 2.2],
  ['pylon', 'In the game', "Pylon hit", "The tone of a pinball machine, a little higher on the second hit.", (s) => { s.pylon(1, false); setTimeout(() => s.pylon(2, false), 900); }, 2.6],
  ['collapse', 'In the game', "Pylon destroyed", "The third hit: a low explosion, indoors.", (s) => s.pylon(3, true), 2.4],
  ['hatch', 'In the game', "Overload appearing", "The hatch brings up something to take.", (s) => s.overload(0, 'up', 1), 1.2],
  ['lockdown', 'In the game', "Lockdown taken", "A short signal: your goal closes.", (s) => s.overload(0, 'taken', 1), 1.3],
  ['surge', 'In the game', "Surge taken", "Something charges up: two sounds, in turn.", (s) => s.overload(1, 'taken', 1), 1.2],
  ['weight', 'In the game', "Dead Weight taken", "A slower charge: the other team gets heavier.", (s) => s.overload(2, 'taken', 1), 1.5],
  ['crowd', 'In the game', "The crowd and the hall", "All match long: the voices of the stand, and what the hall hums.", (s) => { s.doors(true); setTimeout(() => s.doors(false), 3500); }, 4],
  ['goal', 'In the game', "Goal in New Sheffield", "The chord of Meltdown Protocol, as it is.", (s) => { s.place('BOILERMEN'); s.goal(); }, 2.6],
  ['goal-anvil', 'In the game', "Goal in the Anvil Dome", "A hammer: three low blows.", (s) => { s.place('ANVIL'); s.goal(); }, 2.6],
  ['goal-ironport', 'In the game', "Goal in the Shipyard Vault", "A foghorn: long and dark, it sinks at the end.", (s) => { s.place('IRONPORT'); s.goal(); }, 2.6],
  ['goal-vespera', 'In the game', "Goal in The Vault", "An alarm: two notes that turn.", (s) => { s.place('VESPERA'); s.goal(); }, 2.6],
  ['goal-valkyrion', 'In the game', "Goal in Frostforge Dome", "A war horn: it climbs, then holds.", (s) => { s.place('VALKYRION'); s.goal(); }, 2.6],
  ['goal-tarragona', 'In the game', "Goal in La Fundición", "The stand beating time: short, short, long, longer.", (s) => { s.place('TARRAGONA'); s.goal(); }, 2.6],
  ['goal-shinkuro', 'In the game', "Goal in Neon Circuit Arena", "A train that does not stop: it comes, it passes, the chord drops.", (s) => { s.place('SHINKURO'); s.goal(); }, 2.6],
  ['goal-aetheris', 'In the game', "Goal in The Chrome Spire", "The needle opens: one voice becomes two, and they hold.", (s) => { s.place('AETHERIS'); s.goal(); }, 2.6],
  ['hum', 'In the game', "The steel of The Chrome Spire", "All match long, under the crowd: a few still notes, and now and then an edge that rings.", (s) => { s.place('AETHERIS'); s.doors(true); setTimeout(() => s.doors(false), 8000); }, 8.5],
  ['goal-cinderfall', 'In the game', "Goal in The Smelter Pit", "The pot fills by jerks, each one higher, then it runs over.", (s) => { s.place('CINDERFALL'); s.goal(); }, 2.6],
  ['blast', 'In the game', "The furnace of The Smelter Pit", "All match long, under the crowd: air blown in slow gusts, and metal that turns over.", (s) => { s.place('CINDERFALL'); s.doors(true); setTimeout(() => s.doors(false), 7000); }, 7.5],
  ['goal-dusthaven', 'In the game', "Goal in The Scrapyard Bowl", "A tired alarm: it coughs twice, gives up, then starts all at once.", (s) => { s.place('DUSTHAVEN'); s.goal(); }, 2.6],
  ['buzz', 'In the game', "The lamps of The Scrapyard Bowl", "All match long, under the crowd: sodium lamps that buzz, and one that gives up and comes back.", (s) => { s.place('DUSTHAVEN'); s.doors(true); setTimeout(() => s.doors(false), 7000); }, 7.5],
  ['door', 'In the game', "The shutters open in Neon Circuit Arena", "One small bell of glass, every ten seconds.", (s) => { s.place('SHINKURO'); s.door(1); }, 1.2],
  ['rain', 'In the game', "Rain in Neon Circuit Arena", "All match long, under the crowd: a soft rain that taps the glass.", (s) => { s.place('SHINKURO'); s.doors(true); setTimeout(() => s.doors(false), 5000); }, 5.5],
  ['kickoff', 'In the game', "Start of the match", "The arena buzzer, softer than it was.", (s) => s.kickoff(), 2.2],
  ['tick', 'In the game', "Last five seconds", "The hit of Meltdown Protocol each second, higher and louder, then the buzzer.", (s) => { for (let i = 0; i < 5; i++) setTimeout(() => s.second(5 - i), i * 1000); setTimeout(() => s.clock(true), 5000); }, 7],
  ['whistle', 'In the game', "End of a period", "The same siren as a goal, a little softer.", (s) => s.clock(true), 2],
  ['injury', 'In the game', "Injury", "A crack, an arcade signal that runs, the crowd, then the crane: a steel door that slides.", (s) => { s.place('BOILERMEN'); s.injury(); }, 4.2],
  ['alarm', 'In the game', "Injury in The Vault", "A crack, the signal of a lost life, the crowd, the same steel door, and two low notes that turn with the red lamps.", (s) => { s.place('VESPERA'); s.injury(); }, 4.4],
  ['spent', 'In the game', "Out of breath", "He pants twice, his voice in the second breath, then a knee on the ground.", (s) => s.spent(1), 1.5],
  ['land', 'In the game', "Falling body", "A light man, then a heavy one, softer than before.", (s) => { s.land(0.9, 1); setTimeout(() => s.land(1.5, 1), 1000); }, 2],
  ['floored', 'In the game', "Thrown on the slab", "After a wrestling move: a dull mass, then the ground under it answers once.", (s) => s.floored(0.8, 1), 1.6],
  ['steam', 'In the game', "Steam let out", "Pressure that leaves all at once, sharp, with a low breath under it.", (s) => s.steam(), 1.6],
  ['trip', 'In the game', "Legs swept", "A leg goes round, it knocks, and he comes down. Nothing rings.", (s) => s.trip(1, false), 1.4],
  ['slide', 'In the game', "Sliding tackle", "A short slide, as from one screen to the next.", (s) => s.slide(1), 1],
  ['dive', 'In the game', "The goalkeeper dives", "Hardly more than air.", (s) => s.dive(1), 0.6],
  ['press', 'In the game', "Heavy Impact", "The big tackle as it is, and the floor that gives under it.", (s) => { s.tackle(true, 0.8); s.press(1); }, 2.8],
  ['hush', 'In the game', "The great blow", "Time slows down: the stand goes deaf under a low plate.", (s) => { s.doors(true); setTimeout(() => s.hush(true), 700); setTimeout(() => s.hush(false), 2000); setTimeout(() => s.doors(false), 3000); }, 3.2],
  ['menu-b', 'In the game', "Menus, moving", "A click of an old game.", (s) => { s.unlock(); s.move(); }, 0.3],
  ['menu-d', 'In the game', "Menus, choosing", "A knuckle on thick wood, deep and muffled.", (s) => { s.unlock(); s.click(); }, 0.3],
  ['clang', 'In the game', "Hit on a shutter", "A thick sheet of steel. Softly, then hard.", (s) => { s.clang(0.3, 1); setTimeout(() => s.clang(0.9, 1), 800); }, 2],
  ['roll', 'In the game', "Rolling ball", "Steel on concrete.", roll, 1.8],
  ['shock', 'In the game', "The arc of Surge", "The charged ball tears through an opponent.", (s) => s.shock(1), 1.6],
  ['sparks', 'In the game', "Sparks", "The charged ball crackles, again and again.", (s) => { for (let i = 0; i < 8; i++) setTimeout(() => s.spark(1), i * 90); }, 1],
  ['coin', 'In the game', "Coin", "It appears, then somebody takes it: three notes.", (s) => { s.loot(true, 'up', 1); setTimeout(() => s.loot(true, 'taken', 1), 700); }, 1.4],
  ['kit', 'In the game', "Piece of kit", "A lock that opens when it appears, then two arcade sounds, in turn, when somebody puts it on.", (s) => { s.loot(false, 'up', 1); setTimeout(() => s.loot(false, 'taken', 1), 700); }, 1.6],
  ['stripped', 'In the game', "Piece of kit torn off", "Thin metal plates that slide.", (s) => s.loot(false, 'lost', 1), 1.4],
  ['call', 'In the game', "Link-Up call", "A team-mate shouts HEY, and nothing else.", (s) => s.link(1, 1), 0.9],
  ['relay', 'In the game', "Pinball Relay", "Landed: a few notes of a flute.", (s) => s.linked(0, 1), 1.6],
  ['guillotine', 'In the game', "The Guillotine", "Landed: the blade runs down its rails and hits the block.", (s) => s.linked(1, 1), 2],
  ['slingshot', 'In the game', "Slingshot Launch", "A cable is let go and twangs, a body cuts the air. He lands like a ball among skittles.", (s) => { s.hurl(1); setTimeout(() => s.linked(2, 1), 650); }, 2.4],
  ['trap', 'In the game', "Iron Wall Trap", "Landed: one iron door, the other, and the key turns.", (s) => s.linked(3, 1), 2],
  ['snapped', 'In the game', "Broken Link", "The combination is broken.", (s) => s.snapped(1), 1.6],
  ['pickup', 'The ball', "Catch", "Steel stopped dead by a glove, then the fingers closing.", (s) => s.pickup(0.8), 0.6],
  ['bounce', 'The ball', "Bounce on the floor", "A steel ball on a stone floor, lower each time.", (s) => { [1, 0.55, 0.28, 0.12].forEach((h, i) => setTimeout(() => s.bounce(h, 1), [0, 520, 830, 1010][i])); }, 1.7],
  ['ballbody', 'The ball', "Ball into a body", "The plate caves in, the body takes the rest.", (s) => s.body(0.9, 1), 1.2],
  ['march', 'The players', "The walk-in", "The boots of a club that enters.", (s) => { for (let i = 0; i < 4; i++) setTimeout(() => s.march(), i * 420); }, 2],
  ['spilled', 'The goalkeeper', "Save, spilled", "The ball bounces off the chest.", (s) => s.save('spilled', 0.9), 1.4],
  ['touched', 'The goalkeeper', "Fingertips", "The ball is grazed.", (s) => s.save('touched', 0.9), 0.8],
  ['faceoff', 'Goals and clock', "Restart", "Play! A short buzzer, the latch opens, the ball is out.", (s) => s.clock(false), 1.4],
  ['rally', 'The crowd', "Pack Mentality", "The drums in the stands, then an “oh” from the whole crowd.", (s) => s.rally(), 3.6],
  ['packed', 'The crowd', "The stand rises", "On a great night, the whole stand roars.", (s) => s.packed(), 3.6],
  ['gamble', 'In the game', "Nothing to Lose", "The keeper of Dusthaven leaves his goal: an old engine that misfires, and the stand that gets up.", (s) => s.gamble(), 3],
  ['meltdown', 'In the game', "Meltdown", "Cinderfall boils over: an arcade tone that climbs and climbs.", (s) => s.meltdown(), 2.6],
  ['dash', 'The arena', "Phantom Step", "A man goes through a shutter just before it closes.", (s) => s.dash(1), 1.2, true],
  ['shutter', 'The arena', "Shutter", "A motor coughs twice, runs, and the wall is up. Then it opens again.", (s) => { s.shutter('warn', 1); setTimeout(() => s.shutter('shut', 1), 1170); setTimeout(() => s.shutter('open', 1), 2900); }, 3.6],
  ['spring', 'The arena', "Breaker lost", "The motor dies, and the arm drops.", (s) => s.spring(1), 1.1],
  ['beat', 'The arena', "The hammer keeps time", "Anvil Dome only, every ten seconds, far away. Ten tons let go.", (s) => { s.place('ANVIL'); s.beat(); }, 2],
  ['showstopper', 'Link-ups', "Showstopper Finish", "Landed: the blow, then the brass and the whole crowd.", (s) => s.linked(4, 1), 2.4, true],
];
/** Made again after a verdict of Marco, and how many times. The page asks again each time a number goes up, so none ever goes down or leaves. */
export const AGAIN: Readonly<Record<string, number>> = { tackle: 3, injury: 3, alarm: 3, spent: 1, land: 1, trip: 1, 'menu-b': 2, 'menu-d': 1, call: 1, stripped: 2, 'music-great-base': 1, 'music-great-guitar': 1, 'music-great-bass': 1, lob: 2, heavy: 2, wall: 1, breaker1: 1, breaker3: 2, pylon: 1, collapse: 1, lockdown: 1, surge: 1, weight: 1, shock: 2, coin: 2, kit: 1, relay: 1, gamble: 1, meltdown: 1, slide: 1 };
/** Heard through `lent.ts`: the page lets one hear what they replaced. */
export const REPLACED: readonly string[] = ['wall', 'breaker1', 'breaker3', 'pylon', 'collapse', 'lockdown', 'surge', 'weight', 'injury', 'alarm', 'menu-b', 'kit', 'stripped', 'relay', 'gamble', 'meltdown', 'slide'];
export const HEARD: Heard[] = ROWS.map(([id, group, name, when, play, last, tip]) => ({ id, group, name, when, play, last, tip: !!tip, ok: group === 'In the game' }));
/** What the game has to keep for this sound to be heard, found by playing it to somebody who only takes notes. */
export function voicesOf(h: Heard): string[] {
  const out = new Set<string>(), real = globalThis.setTimeout, ear = new Proxy({}, { get: (_, name) => (...a: unknown[]) => { if (name === 'doors') out.add('stand'); else if ((VOICES as readonly string[]).includes(String(name))) out.add(voiceOf(String(name), a)); } });
  Object.assign(globalThis, { setTimeout: (f: () => void) => f() }); try { h.play(ear as Sound); } finally { Object.assign(globalThis, { setTimeout: real }); } return [...out];
}
