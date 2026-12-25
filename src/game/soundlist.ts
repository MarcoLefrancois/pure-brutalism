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
  ['tackle', 'In the game', "Simple tackle", "The same, higher and shorter.", (s) => s.tackle(false, 0.6), 1],
  ['heavy', 'In the game', "Big tackle", "A cannonball: the air, the mass, its wake.", (s) => s.tackle(true, 1), 2.8],
  ['held', 'In the game', "Save, held", "The heavy ball stops dead in the goalkeeper's hands.", (s) => s.save('held', 0.9), 0.8],
  ['beaten', 'In the game', "Save, punched away", "The same blow, and the ball leaves again.", (s) => s.save('beaten', 0.9), 1],
  ['post', 'In the game', "Post", "The ball strikes the frame of the goal, and it rings.", (s) => s.post(0.9), 2],
  ['wall', 'In the game', "Ball into the wall", "Softly, then hard. It does not ring.", (s) => { s.wall(18); setTimeout(() => s.wall(32), 600); }, 1.4],
  ['breaker1', 'In the game', "Breaker: one, then two", "A generator starts, then gains a level.", (s) => { s.breaker(1, 1); setTimeout(() => s.breaker(2, 1), 1100); }, 2.4],
  ['breaker3', 'In the game', "Breaker: all three", "The generator reaches full power and holds. The ×2 is yours.", (s) => s.breaker(3, 1), 2.2],
  ['pylon', 'In the game', "Pylon hit", "The pillar of a temple, heavy and metallic.", (s) => { s.pylon(1, false); setTimeout(() => s.pylon(2, false), 900); }, 2.6],
  ['collapse', 'In the game', "Pylon destroyed", "The third hit: the pillar breaks and comes down.", (s) => s.pylon(3, true), 2.4],
  ['hatch', 'In the game', "Overload appearing", "The hatch brings up something to take.", (s) => s.overload(0, 'up', 1), 1.2],
  ['lockdown', 'In the game', "Lockdown taken", "Somebody takes it: your goal closes.", (s) => s.overload(0, 'taken', 1), 1.3],
  ['surge', 'In the game', "Surge taken", "The same, higher: the ball fills up.", (s) => s.overload(1, 'taken', 1), 1.2],
  ['weight', 'In the game', "Dead Weight taken", "The same, lower: the other team gets heavier.", (s) => s.overload(2, 'taken', 1), 1.5],
  ['crowd', 'In the game', "The crowd and the hall", "All match long: the voices of the stand, and what the hall hums.", (s) => { s.doors(true); setTimeout(() => s.doors(false), 3500); }, 4],
  ['goal', 'In the game', "Goal in New Sheffield", "The chord of Meltdown Protocol, as it is.", (s) => { s.place('BOILERMEN'); s.goal(); }, 2.6],
  ['goal-anvil', 'In the game', "Goal in the Anvil Dome", "A hammer: three low blows.", (s) => { s.place('ANVIL'); s.goal(); }, 2.6],
  ['goal-ironport', 'In the game', "Goal in the Shipyard Vault", "A foghorn: long and dark, it sinks at the end.", (s) => { s.place('IRONPORT'); s.goal(); }, 2.6],
  ['goal-vespera', 'In the game', "Goal in The Vault", "An alarm: two notes that turn.", (s) => { s.place('VESPERA'); s.goal(); }, 2.6],
  ['goal-valkyrion', 'In the game', "Goal in Frostforge Dome", "A war horn: it climbs, then holds.", (s) => { s.place('VALKYRION'); s.goal(); }, 2.6],
  ['goal-tarragona', 'In the game', "Goal in La Fundición", "The stand beating time: short, short, long, longer.", (s) => { s.place('TARRAGONA'); s.goal(); }, 2.6],
  ['kickoff', 'In the game', "Start of the match", "The arena buzzer, softer than it was.", (s) => s.kickoff(), 2.2],
  ['tick', 'In the game', "Last five seconds", "The hit of Meltdown Protocol each second, higher and louder, then the buzzer.", (s) => { for (let i = 0; i < 5; i++) setTimeout(() => s.second(5 - i), i * 1000); setTimeout(() => s.clock(true), 5000); }, 7],
  ['whistle', 'In the game', "End of a period", "The same siren as a goal, a little softer.", (s) => s.clock(true), 2],
  ['injury', 'In the game', "Injury", "Three cracks of steel, the crowd groans, then the crane.", (s) => { s.place('BOILERMEN'); s.injury(); }, 4.2],
  ['alarm', 'In the game', "Injury in The Vault", "The same, and two low notes turn with the red lamps.", (s) => { s.place('VESPERA'); s.injury(); }, 4.4],
  ['spent', 'In the game', "Out of breath", "His armour gives, plate after plate, then a knee.", (s) => s.spent(1), 1.5],
  ['land', 'In the game', "Falling body", "The trunk, then a few plates.", (s) => { s.land(0.9, 1); setTimeout(() => s.land(1.5, 1), 1000); }, 2],
  ['trip', 'In the game', "Legs swept", "The knock, then the fall.", (s) => s.trip(1, false), 1.4],
  ['slide', 'In the game', "Sliding tackle", "Plates on concrete.", (s) => s.slide(1), 1],
  ['dive', 'In the game', "The goalkeeper dives", "Hardly more than air.", (s) => s.dive(1), 0.6],
  ['press', 'In the game', "Heavy Impact", "The big tackle as it is, and the floor that gives under it.", (s) => { s.tackle(true, 0.8); s.press(1); }, 2.8],
  ['hush', 'In the game', "The great blow", "Time slows down: the stand goes deaf under a low plate.", (s) => { s.doors(true); setTimeout(() => s.hush(true), 700); setTimeout(() => s.hush(false), 2000); setTimeout(() => s.doors(false), 3000); }, 3.2],
  ['menu', 'In the game', "Menus", "Three steps down a list, then a choice: a bolt goes home.", (s) => { s.unlock(); for (let i = 0; i < 3; i++) setTimeout(() => s.move(), 60 + i * 220); setTimeout(() => s.click(), 900); }, 1.4],
  ['shutter', 'In the game', "Shutter", "A motor coughs twice, runs, and the wall is up. Then it opens again.", (s) => { s.shutter('warn', 1); setTimeout(() => s.shutter('shut', 1), 1170); setTimeout(() => s.shutter('open', 1), 2900); }, 3.6],
  ['clang', 'In the game', "Hit on a shutter", "A thick sheet of steel. Softly, then hard.", (s) => { s.clang(0.3, 1); setTimeout(() => s.clang(0.9, 1), 800); }, 2],
  ['spring', 'In the game', "Breaker lost", "The motor dies, and the arm drops.", (s) => s.spring(1), 1.1],
  ['beat', 'In the game', "The hammer keeps time", "Anvil Dome only, every ten seconds, far away. Ten tons let go.", (s) => { s.place('ANVIL'); s.beat(); }, 2],
  ['pickup', 'The ball', "Catch", "Steel stopped dead by a glove, then the fingers closing.", (s) => s.pickup(0.8), 0.6],
  ['bounce', 'The ball', "Bounce on the floor", "A steel ball on a stone floor, lower each time.", (s) => { [1, 0.55, 0.28, 0.12].forEach((h, i) => setTimeout(() => s.bounce(h, 1), [0, 520, 830, 1010][i])); }, 1.7],
  ['roll', 'The ball', "Rolling ball", "Steel on concrete.", roll, 1.8],
  ['ballbody', 'The ball', "Ball into a body", "The plate caves in, the body takes the rest.", (s) => s.body(0.9, 1), 1.2],
  ['lunge', 'The players', "A tackle attempt", "Every time a man goes for it, 125 times a match.", (s) => s.lunge(), 0.6],
  ['march', 'The players', "The walk-in", "The boots of a club that enters.", (s) => { for (let i = 0; i < 4; i++) setTimeout(() => s.march(), i * 420); }, 2],
  ['spilled', 'The goalkeeper', "Save, spilled", "The ball bounces off the chest.", (s) => s.save('spilled', 0.9), 1.4],
  ['touched', 'The goalkeeper', "Fingertips", "The ball is grazed.", (s) => s.save('touched', 0.9), 0.8],
  ['faceoff', 'Goals and clock', "Restart", "Play! A short buzzer, the latch opens, the ball is out.", (s) => s.clock(false), 1.4],
  ['rally', 'The crowd', "Pack Mentality", "The drums in the stands, then an “oh” from the whole crowd.", (s) => s.rally(), 3.6],
  ['packed', 'The crowd', "The stand rises", "On a great night, the whole stand roars.", (s) => s.packed(), 3.6],
  ['shock', 'Overloads and prizes', "The arc of Surge", "The charged ball tears through an opponent.", (s) => s.shock(1), 1.6],
  ['sparks', 'Overloads and prizes', "Sparks", "The charged ball crackles, again and again.", (s) => { for (let i = 0; i < 8; i++) setTimeout(() => s.spark(1), i * 90); }, 1],
  ['coin', 'Overloads and prizes', "Coin", "It appears, then somebody takes it: three notes.", (s) => { s.loot(true, 'up', 1); setTimeout(() => s.loot(true, 'taken', 1), 700); }, 1.4],
  ['kit', 'Overloads and prizes', "Piece of kit", "It appears, then it is bolted on.", (s) => { s.loot(false, 'up', 1); setTimeout(() => s.loot(false, 'taken', 1), 700); }, 1.6],
  ['call', 'Link-ups', "Link-Up call", "A team-mate shouts HEY and knocks on his chest plate.", (s) => s.link(1, 1), 0.9],
  ['relay', 'Link-ups', "Pinball Relay", "Landed: three pinball bumpers, each higher than the last.", (s) => s.linked(0, 1), 1.6],
  ['guillotine', 'Link-ups', "The Guillotine", "Landed: the blade runs down its rails and hits the block.", (s) => s.linked(1, 1), 2, true],
  ['slingshot', 'Link-ups', "Slingshot Launch", "A cable is let go and twangs, a body cuts the air. He lands like a ball among skittles.", (s) => { s.hurl(1); setTimeout(() => s.linked(2, 1), 650); }, 2.4],
  ['trap', 'Link-ups', "Iron Wall Trap", "Landed: one iron door, the other, and the key turns.", (s) => s.linked(3, 1), 2],
  ['showstopper', 'Link-ups', "Showstopper Finish", "Landed: the blow, then the brass and the whole crowd.", (s) => s.linked(4, 1), 2.4, true],
  ['snapped', 'Link-ups', "Broken Link", "The combination is broken.", (s) => s.snapped(1), 1.6],
];
export const HEARD: Heard[] = ROWS.map(([id, group, name, when, play, last, tip]) => ({ id, group, name, when, play, last, tip: !!tip, ok: group === 'In the game' }));
/** What the game has to keep for this sound to be heard, found by playing it to somebody who only takes notes. */
export function voicesOf(h: Heard): string[] {
  const out = new Set<string>(), real = globalThis.setTimeout, ear = new Proxy({}, { get: (_, name) => (...a: unknown[]) => { if (name === 'doors') out.add('stand'); else if ((VOICES as readonly string[]).includes(String(name))) out.add(voiceOf(String(name), a)); } });
  Object.assign(globalThis, { setTimeout: (f: () => void) => f() }); try { h.play(ear as Sound); } finally { Object.assign(globalThis, { setTimeout: real }); } return [...out];
}
