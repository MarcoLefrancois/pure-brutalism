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
  ['goal', 'In the game', "Goal in New Sheffield", "The chord of Meltdown Protocol, as it is.", (s) => { s.place('BOILERMEN'); s.goal(); }, 2.6],
  ['goal-anvil', 'In the game', "Goal in the Anvil Dome", "A hammer: three low blows.", (s) => { s.place('ANVIL'); s.goal(); }, 2.6],
  ['goal-ironport', 'In the game', "Goal in the Shipyard Vault", "A foghorn: long and dark, it sinks at the end.", (s) => { s.place('IRONPORT'); s.goal(); }, 2.6],
  ['goal-vespera', 'In the game', "Goal in The Vault", "An alarm: two notes that turn.", (s) => { s.place('VESPERA'); s.goal(); }, 2.6],
  ['goal-valkyrion', 'In the game', "Goal in Frostforge Dome", "A war horn: it climbs, then holds.", (s) => { s.place('VALKYRION'); s.goal(); }, 2.6],
  ['goal-tarragona', 'In the game', "Goal in La Fundición", "The stand beating time: short, short, long, longer.", (s) => { s.place('TARRAGONA'); s.goal(); }, 2.6],
  ['kickoff', 'In the game', "Start of the match", "The arena buzzer, softer than it was.", (s) => s.kickoff(), 2.2],
  ['tick', 'In the game', "Last five seconds", "The hit of Meltdown Protocol each second, higher and louder, then the buzzer.", (s) => { for (let i = 0; i < 5; i++) setTimeout(() => s.second(5 - i), i * 1000); setTimeout(() => s.clock(true), 5000); }, 7],
  ['whistle', 'In the game', "End of a period", "The same siren as a goal, a little softer.", (s) => s.clock(true), 2],
  ['pickup', 'The ball', "Catch", "Steel stopped dead by a glove, then the fingers closing.", (s) => s.pickup(0.8), 0.6],
  ['bounce', 'The ball', "Bounce on the floor", "A steel ball on a stone floor, lower each time.", (s) => { [1, 0.55, 0.28, 0.12].forEach((h, i) => setTimeout(() => s.bounce(h, 1), [0, 520, 830, 1010][i])); }, 1.7],
  ['roll', 'The ball', "Rolling ball", "Steel on concrete.", roll, 1.8],
  ['ballbody', 'The ball', "Ball into a body", "The plate caves in, the body takes the rest.", (s) => s.body(0.9, 1), 1.2],
  ['land', 'The players', "Falling body", "The torso first, then each plate finds the floor.", (s) => s.land(1.5, 1), 1],
  ['slide', 'The players', "Sliding tackle", "The hip touches the floor, then the steel scrapes the concrete and slows down.", (s) => s.slide(1), 1.2],
  ['trip', 'The players', "Legs swept", "The shins collide, a plate gives way, the body falls.", (s) => s.trip(1, false), 1.6],
  ['press', 'The players', "Heavy Impact", "A big tackle, and the floor sinking under it.", (s) => { s.tackle(true, 0.8); s.press(1); }, 2.8],
  ['dive', 'The players', "A dive", "A goalkeeper or a tackler throws himself: a rush of air.", (s) => s.lunge(), 0.6],
  ['spent', 'The players', "Out of breath", "A player has no energy left.", (s) => s.spent(1), 1.8],
  ['hush', 'The players', "The great blow", "Time slows down: the hall goes deaf under one very low note.", (s) => { s.hush(true); setTimeout(() => s.hush(false), 900); }, 1.8],
  ['spilled', 'The goalkeeper', "Save, spilled", "The ball bounces off the chest.", (s) => s.save('spilled', 0.9), 1.4],
  ['touched', 'The goalkeeper', "Fingertips", "The ball is grazed.", (s) => s.save('touched', 0.9), 0.8],
  ['faceoff', 'Goals and clock', "Restart", "Play! A short buzzer, the latch opens, the ball is out.", (s) => s.clock(false), 1.4],
  ['beat', 'Goals and clock', "The hammer keeps time", "Anvil Dome only: a distant blow on every tenth second.", (s) => { s.place('ANVIL'); s.beat(); }, 2],
  ['crowd', 'The crowd', "The crowd and the hall", "All match long: the voices of the stand, and what the hall hums.", (s) => { s.doors(true); setTimeout(() => s.doors(false), 3500); }, 4],
  ['rally', 'The crowd', "Pack Mentality", "The drums in the stands, then an “oh” from the whole crowd.", (s) => s.rally(), 3.6],
  ['packed', 'The crowd', "The stand rises", "On a great night, the whole stand roars.", (s) => s.packed(), 3.6],
  ['injury', 'The crowd', "Injury", "Something breaks, the crowd groans, and only the crane is left.", (s) => { s.place('BOILERMEN'); s.injury(); }, 4.6, true],
  ['alarm', 'The crowd', "The alarm of The Vault", "An injury in Vespera: two low notes turn with the red lamps.", (s) => { s.place('VESPERA'); s.injury(); }, 4.8, true],
  ['breaker1', 'The arena', "Breaker: one, then two", "The switch slams, the current hums. One note: you hold one. Two notes: you hold two.", (s) => { s.breaker(1, 1); setTimeout(() => s.breaker(2, 1), 1300); }, 3.2],
  ['breaker3', 'The arena', "Breaker: all three", "Three notes, then the lamps come on bank after bank. The ×2 is yours.", (s) => s.breaker(3, 1), 3.4, true],
  ['spring', 'The arena', "Breaker springing back", "After 12 seconds, the current dies and the arm drops back.", (s) => s.spring(1), 1],
  ['pylon', 'The arena', "Pylon hit", "Concrete with a steel bar inside. Three hits in a row.", (s) => { s.pylon(1, false); setTimeout(() => s.pylon(2, false), 420); setTimeout(() => s.pylon(3, false), 840); }, 2.4],
  ['collapse', 'The arena', "Pylon destroyed", "The third hit.", (s) => s.pylon(3, true), 2.6, true],
  ['shutter', 'The arena', "Shutters", "Two pips of a reversing truck, a motor and its chain. Then the steel wall hits its stop.", (s) => { s.shutter('warn', 1); setTimeout(() => s.shutter('shut', 1), 1170); }, 2.6],
  ['clang', 'The arena', "Hit on a shutter", "A body or the ball strikes a loose sheet of steel: it booms and shudders.", (s) => s.clang(0.8, 1), 1.6],
  ['hatch', 'Overloads and prizes', "Overload appearing", "The floor slides open, then four bells going up: there is something to take.", (s) => { s.overload(0, 'warn', 1); setTimeout(() => s.overload(0, 'up', 1), 1200); }, 2.6],
  ['lockdown', 'Overloads and prizes', "Lockdown", "Your goal closes: the chain runs, the portcullis lands, two bolts go home.", (s) => s.overload(0, 'taken', 1), 2.4, true],
  ['surge', 'Overloads and prizes', "Surge", "A dynamo climbs as the ball fills up. Then the arc tears through an opponent.", (s) => { s.overload(1, 'taken', 1); setTimeout(() => s.shock(1), 1100); }, 2.8, true],
  ['weight', 'Overloads and prizes', "Dead Weight", "The opposing team gets heavier: the note sinks, a ball and chain lands.", (s) => s.overload(2, 'taken', 1), 1.6, true],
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
  ['click', 'Menus', "A choice in a menu", "Each time a button is pressed.", (s) => s.click(), 0.6],
];
export const HEARD: Heard[] = ROWS.map(([id, group, name, when, play, last, tip]) => ({ id, group, name, when, play, last, tip: !!tip, ok: group === 'In the game' }));
/** What the game has to keep for this sound to be heard, found by playing it to somebody who only takes notes. */
export function voicesOf(h: Heard): string[] {
  const out = new Set<string>(), real = globalThis.setTimeout, ear = new Proxy({}, { get: (_, name) => (...a: unknown[]) => { if (name === 'doors') out.add('stand'); else if ((VOICES as readonly string[]).includes(String(name))) out.add(voiceOf(String(name), a)); } });
  Object.assign(globalThis, { setTimeout: (f: () => void) => f() }); try { h.play(ear as Sound); } finally { Object.assign(globalThis, { setTimeout: real }); } return [...out];
}
