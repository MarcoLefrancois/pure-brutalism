import { CLUBS, build, reserve, type Squad } from './squads';
import type { RATINGS } from './ratings';

/** Clubs that play single matches only. They stay out of CLUBS, which is the calendar of the season and the hat of the blind test. */
const APART: typeof RATINGS = {
  Ishida: [{ SPD: 6, INT: 2, POW: -6, DEF: -6 }, 'Off his line before the shot is.'],
  Goto: [{ SPD: 6, STA: 2, POW: -8, DEF: -4 }, 'A Tank on bearings: lighter, and hard to outrun.'],
  Mori: [{ INT: 6, ATT: -2, POW: -6 }, 'Listens to the shutters. Never looks at them.'],
  Kuroda: [{ SPD: 4, STA: 4, DEF: -6, ATT: -4 }, 'The left door is his.'],
  Fujii: [{ INT: 4, SPD: 2, POW: -4, DEF: -6 }, 'Passes to where the door will be open.'],
  Hayashi: [{ SPD: 4, ATT: 2, STA: -4, POW: -6 }, 'The right door is his.'],
  Nakano: [{ STA: 6, THR: -6, POW: -4 }, 'Through and back, all night.'],
  Sato: [{ SPD: 10, INT: 4, STA: 2, POW: -4, DEF: -2 }, 'The door closes behind him.'],
  Ueda: [{ THR: 4, SPD: 2, STA: -4, DEF: -6 }, 'One stride through, and he shoots.'],
  Okabe: [{ SPD: 6, THR: -6, STA: -4 }, 'Quick feet, cold hands.'],
  Shimizu: [{ INT: 4, POW: -4, ATT: -4 }, 'Knows the beat. Still learning the rest.'],
  Hoshino: [{ SPD: 4, POW: -4, AGR: -4 }, 'Gets there first, and hits softly.'],
  Santoso: [{ INT: 6, THR: 4, POW: -8, DEF: -6 }, 'Knows where it will land before it leaves the wall.'],
  Faleolo: [{ THR: 8, INT: 4, POW: -8, SPD: -8 }, 'A Tank with a watchmaker\'s hands.'],
  Tran: [{ THR: 6, INT: 4, POW: -8, DEF: -6 }, 'Never looks at the man he is passing to.'],
  Mercado: [{ ATT: 4, STA: 4, THR: -4, AGR: -6 }, 'Stands where the ball comes back.'],
  Takahashi: [{ THR: 10, INT: 8, ATT: 2, POW: -6, DEF: -4 }, 'Sees the arena twice: once in the steel.'],
  Tamihana: [{ THR: 8, SPD: 2, AGR: -8, STA: -2 }, 'Hits when the angle is right, and only then.'],
  Park: [{ THR: 6, INT: 4, STA: -6, SPD: -8 }, 'Shoots at the wall as if it were the goal.'],
  Chua: [{ SPD: 4, INT: 4, POW: -8, ATT: -4 }, 'Has been round the corner already.'],
  Nakoa: [{ SPD: 4, THR: 4, DEF: -6, STA: -6 }, 'One touch, one wall, one goal.'],
  Wijaya: [{ THR: 4, SPD: -4, STA: -4 }, 'A cold wrist, and slow legs.'],
  Somchai: [{ INT: 4, POW: -4, THR: -4 }, 'Reads the angle. Does not always make it.'],
  Doyle: [{ POW: 6, AGR: 4, SPD: -6, THR: -6 }, 'Talks to the furnace. Shouts at everybody else.'],
  Washington: [{ AGR: 6, STA: 4, INT: -8, SPD: -2 }, 'Carried ladles before he carried men.'],
  Petrakis: [{ AGR: 8, STA: 4, INT: -8, POW: -4 }, 'Swings first. Asks whose side you were on.'],
  Kowalski: [{ POW: 10, AGR: 8, DEF: 6, ATT: 2, SPD: -10, STA: -4 }, 'One more jaw, and he retires. He said so last year.'],
  Mazur: [{ AGR: 8, DEF: 4, THR: -4, INT: -8 }, 'Passes when there is nobody left to hit.'],
  Tully: [{ DEF: 6, SPD: 4, POW: -4, INT: -6 }, 'Never felt the first one. Never forgets the second.'],
  Okafor: [{ POW: 4, AGR: 6, THR: -4, INT: -6 }, 'Goes to goal through whoever is in the way.'],
  Hatcher: [{ AGR: 8, SPD: 4, INT: -8, POW: -4 }, 'Burned both hands. Hits with the shoulder.'],
  Slagle: [{ AGR: 4, SPD: 4, STA: -4, INT: -4 }, 'Laughs on the way down, and on the way up.'],
  Grady: [{ AGR: 6, THR: -4, STA: -6 }, 'Off shift at six. On the floor at seven.'],
  Haskins: [{ POW: 4, INT: -4, THR: -4 }, 'Waits for the siren. Then he does not wait.'],
  Dombrowski: [{ POW: 6, SPD: -6, INT: -4 }, 'His father poured the floor of this hall.'],
  Bautista: [{ ATT: 4, AGR: -4, SPD: -4 }, 'Polished steel by day. It shows.'],
  Purvis: [{ SPD: 10, THR: 2, DEF: -8, INT: -6 }, 'Hates his own goal. Leaves it whenever he can.'],
  Boone: [{ SPD: 6, STA: 2, POW: -8, DEF: -4 }, 'Pulls engines out of wrecks with his hands.'],
  Delgado: [{ SPD: 4, STA: 2, DEF: -10 }, 'Sleeps in container nine. Owns container nine.'],
  Ochoa: [{ STA: 6, INT: -6, DEF: -4 }, 'Runs first. Finds out where later.'],
  Weldon: [{ SPD: 4, STA: 2, THR: -6, DEF: -4 }, 'Learned to pass over a fence.'],
  Trejo: [{ SPD: 6, AGR: 2, INT: -8, DEF: -4 }, 'Was thrown out of four clubs. This one has no door.'],
  Miller: [{ SPD: 10, ATT: 8, STA: 4, THR: -4, DEF: -8 }, 'First season. Nobody told him they were losing.'],
  Dawkins: [{ SPD: 6, AGR: 4, POW: -8, DEF: -6 }, 'Bites above his weight.'],
  Lomax: [{ SPD: 4, STA: 2, INT: -6, DEF: -4 }, 'Came to watch. Somebody gave him a number.'],
  Pike: [{ SPD: 4, THR: -4, STA: -4 }, 'Quicker than the bus that brought him.'],
  Sosa: [{ STA: 4, ATT: -4, POW: -4 }, 'Fifteen kilometres on foot to every training.'],
  Burdette: [{ AGR: 4, DEF: -4, INT: -4 }, 'Guarded the yard at night. With the dogs.'],
  Steiner: [{ DEF: 6, INT: 2, SPD: -8 }, 'Has not been moved yet. Several have tried.'],
  Hruby: [{ DEF: 6, STA: 4, SPD: -8, THR: -2 }, 'Pours the first wall, and stands in it.'],
  Brunner: [{ DEF: 8, INT: 2, SPD: -6, AGR: -4 }, 'Never in a hurry. Never late.'],
  Horvath: [{ STA: 8, DEF: 4, SPD: -8, THR: -4 }, 'Breathes four times a minute.'],
  Novak: [{ STA: 23, INT: 6, DEF: 6, SPD: -10, POW: -6, ATT: -6 }, 'Runs the last minute exactly like the first.'],
  Kovar: [{ STA: 6, ATT: 4, SPD: -8, AGR: -2 }, 'Takes one step. Then the next one.'],
  Zelenka: [{ DEF: 6, STA: 6, SPD: -6, THR: -4 }, 'Closes doors for a living.'],
  Gruber: [{ POW: 6, STA: 6, SPD: -10, INT: -2 }, 'Arrives last, with the ball.'],
  Toman: [{ STA: 8, POW: 4, SPD: -8, AGR: -4 }, 'Waits an hour for one shot.'],
  Hofer: [{ STA: 6, SPD: -6, AGR: -4 }, 'Dug the bunker. Lives in it.'],
  Varga: [{ DEF: 4, STA: 4, SPD: -8, THR: -4 }, 'Counts to thirty, all night.'],
  Bartos: [{ DEF: 6, SPD: -6, AGR: -4 }, 'Knocks once.'],
  Hexley: [{ POW: 8, DEF: 2, SPD: -8, THR: -4 }, 'Sealed the suit himself. Nobody has seen it open.'],
  Brandt: [{ AGR: 8, STA: 4, SPD: -4, INT: -8 }, 'Counts his falls. Stopped at nine hundred.'],
  Voss: [{ AGR: 6, INT: 4, POW: -4, DEF: -6 }, 'Is up before the man who hit him.'],
  Krieg: [{ AGR: 10, STA: 4, DEF: -8, THR: -6 }, 'Put him down again. He likes the view.'],
  Corvin: [{ AGR: 6, THR: 4, POW: -6, DEF: -4 }, 'Passes from one knee.'],
  Ravok: [{ AGR: 6, ATT: 8, STA: 6, POW: 4, SPD: -6, DEF: -6 }, 'Falls first. Finishes last.'],
  Lazar: [{ STA: 6, AGR: 4, THR: -6, INT: -4 }, 'Runs through the hit as if it were rain.'],
  Riggs: [{ STA: 8, POW: 2, INT: -8, DEF: -2 }, 'The lights come back on, and he is already running.'],
  Quint: [{ THR: 6, AGR: 4, SPD: -2, DEF: -8 }, 'Shoots before both feet are under him.'],
  Tasker: [{ STA: 4, THR: -4, INT: -4 }, 'Never asks what day it is.'],
  Nemeth: [{ AGR: 6, POW: -4, INT: -6 }, 'Bandages first, breakfast later.'],
  Marrow: [{ STA: 6, SPD: -6, ATT: -4 }, 'Slow to arrive. Slower to stay down.'],
  Reinhardt: [{ INT: 2, THR: 2, DEF: -6, SPD: -2 }, 'Has signed for every wall he brought down.'],
  Ziegler: [{ INT: 4, DEF: 4, SPD: -8, AGR: -4 }, 'Knows which beam to take out first.'],
  Lindner: [{ DEF: 8, STA: 2, AGR: -8, SPD: -6 }, 'Lets you come. Has already done the sum.'],
  Weber: [{ DEF: 14, INT: 10, ATT: 8, SPD: -8, POW: -8, STA: -4 }, 'Holds the gate open for you. Then he shuts it.'],
  Demir: [{ ATT: 4, DEF: 4, POW: -6, SPD: -6 }, 'The other half of the gate.'],
  Vogt: [{ DEF: 6, POW: 4, AGR: -8, SPD: -6 }, 'Has never lost his temper. Has broken a few men.'],
  Seidel: [{ THR: 2, INT: 2, SPD: -4, STA: -4 }, 'Counts three, and lets go.'],
  Wirth: [{ SPD: 2, STA: 2, THR: -8 }, 'Leaves on the swing, not before.'],
  Adler: [{ STA: 4, THR: -2, SPD: -6 }, 'One ball a night is enough. He asks for two.'],
  Thiele: [{ THR: 4, SPD: -4, STA: -4 }, 'Draws the shot before he takes it.'],
  Hartwig: [{ DEF: 4, SPD: -4, THR: -4 }, 'Greased the great pendulum for eleven years.'],
  Pohl: [{ INT: 4, AGR: -4, SPD: -4 }, 'Asks you to stand back. Politely.'],
};
/** What is said of a man who is in no season. */
export const wordOn = (name: string): string | undefined => APART[name]?.[1];
/** Makers of precision bearings: the whole team stands high, on the two lanes of the shutters, and goes through at the last moment. */
export const SHINKURO: Squad = {
  club: 'Shinkuro Phantoms', short: 'SHINKURO', synergy: 'Phantom Step', land: 'Japan',
  style: { posts: [[-15, -4], [-15, 4], [0, -6.8], [-7, 0], [0, 6.8], [8, -6.8], [12, 0], [8, 6.8]], pull: [0.6, 0.1], press: true, gates: true },
  members: build('Japan', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Ishida', 'Goto', 'Mori', 'Kuroda', 'Fujii', 'Hayashi', 'Nakano', 'Sato', 'Ueda'], 7, {}, APART),
  bench: reserve('Japan', ['Striker', 'Disruptor', 'Enforcer'], ['Okabe', 'Shimizu', 'Hoshino'], {}, APART),
};
/** Alloy polishers from a city-state of the Asia-Pacific. Two blades set side by side across the floor, and the side walls for a mate when the straight line is closed. */
export const AETHERIS: Squad = {
  club: 'Aetheris Razors', short: 'AETHERIS', synergy: 'Perfect Geometry', land: 'Asia-Pacific',
  style: { posts: [[-17, 3], [-14, -8], [-4, 9], [-3, -4], [4, -12], [8, 5], [13, -7], [15, 9]], pull: [0.6, 0.15], bank: true },
  members: build('Asia-Pacific', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Enforcer', 'Striker', 'Disruptor', 'Striker'], ['Santoso', 'Faleolo', 'Tran', 'Mercado', 'Takahashi', 'Tamihana', 'Park', 'Chua', 'Nakoa'], 4, {}, APART),
  bench: reserve('Asia-Pacific', ['Striker', 'Disruptor', 'Enforcer'], ['Wijaya', 'Somchai', 'Bautista'], {}, APART),
};
/** Smelter crews from an American steel town. A straight line down the middle, and a temper: put enough of them on the floor and they all come after you. */
export const CINDERFALL: Squad = {
  club: 'Cinderfall Furnace', short: 'CINDERFALL', synergy: 'Meltdown', land: 'USA',
  style: { posts: [[-17, 0], [-7, -5], [3, 0], [-10, 0], [-7, 5], [11, -4], [-15, 8], [13, 4]], pull: [0.6, 0.2], long: 0.15 },
  members: build('USA', ['Goalkeeper', 'Tank', 'Enforcer', 'Enforcer', 'Playmaker', 'Enforcer', 'Striker', 'Disruptor', 'Striker'], ['Doyle', 'Washington', 'Petrakis', 'Kowalski', 'Mazur', 'Tully', 'Okafor', 'Hatcher', 'Slagle'], 3, {}, APART),
  bench: reserve('USA', ['Striker', 'Disruptor', 'Enforcer'], ['Grady', 'Haskins', 'Dombrowski'], {}, APART),
};
/** Scrapyard kids from a town nobody stops in. Loose lines, long legs: whenever the ball is nobody's, three of them are on it. Behind near the end of a half, their keeper comes along. */
export const DUSTHAVEN: Squad = {
  club: 'Dusthaven Strays', short: 'DUSTHAVEN', synergy: 'Nothing to Lose', land: 'USA',
  style: { posts: [[-17, 1], [-11, -8], [-10, 8], [-5, -1], [1, 10], [8, -9], [2, -4], [12, 4]], pull: [0.8, 0.5], strays: 3 },
  members: build('USA', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Enforcer', 'Striker'], ['Purvis', 'Boone', 'Delgado', 'Ochoa', 'Weldon', 'Trejo', 'Miller', 'Dawkins', 'Lomax'], 6, {}, APART),
  bench: reserve('USA', ['Striker', 'Disruptor', 'Enforcer'], ['Pike', 'Sosa', 'Burdette'], {}, APART),
};
/** Bunker builders from Central Europe. Slow, and hard to wear out: they hold a wall, and every thirty seconds the wall stands higher up the floor. */
export const OAKHAVEN: Squad = {
  club: 'Oakhaven Sentinels', short: 'OAKHAVEN', synergy: 'Outlast', land: 'Central Europe',
  style: { posts: [[-16, -4], [-16, 4], [-8, -10], [-8, 0], [-8, 10], [2, -6], [9, 0], [2, 6]], pull: [0.5, 0.15], zone: true, door: { line: [0, 4, 8], stay: 0 } },
  members: build('Central Europe', ['Goalkeeper', 'Tank', 'Tank', 'Disruptor', 'Playmaker', 'Disruptor', 'Enforcer', 'Striker', 'Striker'], ['Steiner', 'Hruby', 'Brunner', 'Horvath', 'Novak', 'Kovar', 'Zelenka', 'Gruber', 'Toman'], 4, {}, APART),
  bench: reserve('Central Europe', ['Striker', 'Disruptor', 'Enforcer'], ['Hofer', 'Varga', 'Bartos'], {}, APART),
};
/** Nobody knows where they come from. A ring with its three front men high, or nobody is ahead of the ball and few goals come. It follows the ball little from side to side: men who are up again that soon would win too much. */
export const MANIACS: Squad = {
  club: 'Cyber Maniacs', short: 'MANIACS', synergy: 'Reboot', land: 'Unknown',
  style: { posts: [[-18, 0], [-12, -8], [-12, 8], [-4, -11], [-4, 11], [8, -7.5], [12.5, 0], [8, 7.5]], pull: [0.6, 0.15] },
  members: build('Unknown', ['Goalkeeper', 'Tank', 'Disruptor', 'Enforcer', 'Playmaker', 'Enforcer', 'Striker', 'Disruptor', 'Striker'], ['Hexley', 'Brandt', 'Voss', 'Krieg', 'Corvin', 'Ravok', 'Lazar', 'Riggs', 'Quint'], 5, {}, APART),
  bench: reserve('Unknown', ['Striker', 'Disruptor', 'Enforcer'], ['Tasker', 'Nemeth', 'Marrow'], {}, APART),
};
/** Demolition engineers from a German city of precision steel. They wait at home and let you in; the ball once stolen, the whole team swings up the floor, and back. Three men for the gate, two Strikers only. */
export const RHEINWERK: Squad = {
  club: 'Rheinwerk Wreckers', short: 'RHEINWERK', synergy: 'Guillotine Watch', land: 'Germany',
  style: { posts: [[-16, -5], [-16, 5], [-11, -5], [-11, 5], [-6, 0], [4, 0], [12, -7], [12, 7]], pull: [0.5, 0.15], zone: true, long: 0.2, swing: { line: 10, lasts: 240, every: 900 } },
  members: build('Germany', ['Goalkeeper', 'Tank', 'Disruptor', 'Disruptor', 'Disruptor', 'Enforcer', 'Playmaker', 'Striker', 'Striker'], ['Reinhardt', 'Ziegler', 'Lindner', 'Weber', 'Demir', 'Vogt', 'Seidel', 'Wirth', 'Adler'], 3, {}, APART),
  bench: reserve('Germany', ['Striker', 'Disruptor', 'Enforcer'], ['Thiele', 'Hartwig', 'Pohl'], {}, APART),
};
/** Everybody a single match may be played with: the six of the season first, under the same numbers. */
export const PLAYABLE: readonly Squad[] = [...CLUBS, SHINKURO, AETHERIS, CINDERFALL, DUSTHAVEN, OAKHAVEN, MANIACS, RHEINWERK];
/** The club to show off: the first opponent on offer, and the first star of the title screen. */
export const NEWEST = PLAYABLE.indexOf(RHEINWERK);
export const invited = (club: number): boolean => club >= CLUBS.length;
