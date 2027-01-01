import { RATINGS } from './ratings';
import type { Tactics } from './tactics';

/** Attributes and roles from the archetype sheet. 70 is neutral: it reproduces the feel validated in The Hit. */
export type Role = 'Goalkeeper' | 'Tank' | 'Enforcer' | 'Disruptor' | 'Playmaker' | 'Striker';
export interface Attributes { AGR: number; ATT: number; DEF: number; SPD: number; THR: number; POW: number; STA: number; INT: number }
export interface Member { role: Role; /** Who he is in a saved career. On his back only up to 99: `shirtOf`. */ number: number; /** What he wears when that number goes past 99: the shirt of the place he took. */ back?: number; name?: string; home: [number, number]; attr: Attributes; /** The club's name on the poster. */ star?: boolean; /** Carried off last time, and playing anyway. */ hurt?: boolean; /** What the matches before have left him, 100 when absent. */ energy?: number; /** Paid for in the locker room. His attributes already count it. */ implant?: string; /** The one that comes after it, a season later at the soonest. They count it too. */ second?: string; /** That implant runs past what the league allows. */ proto?: true; /** Where he comes from is what his papers say. */ papers?: true; /** Who wore that implant before him, the first of them first. */ legacy?: string[]; /** Those of them who had stayed for a cup, and won it. */ glory?: string[]; /** The same for his second one: who wore it before him, and who of them had won their cup. */ heirloom?: { from: string[]; cups: string[] }; /** Where he comes from. */ from?: string }
/** The number people see, from 1 to 99 and nothing else. Without a season to ask, a high one still ends up below 100. */
export const shirtOf = (p: { number: number; back?: number }): number => p.back ?? (p.number > 99 ? 50 + (p.number % 50) : p.number);
/** What a club's Starting Nine has that no other has. */
export type Synergy = 'Pack Mentality' | 'Heavy Impact' | 'Iron Grip' | 'Overdrive' | 'Glass Cannon' | 'Bunker Down' | 'Phantom Step' | 'Perfect Geometry' | 'Meltdown' | 'Nothing to Lose' | 'Outlast' | 'Reboot' | 'Guillotine Watch';
/** How a club plays, whoever wears the shirt. The AI reads it, the rules never do: nobody runs, shoots or hits any better for it.
 * A figure, not an average: six clubs in the same grid, a few metres apart, were told from each other by a computer and not by Marco (2026-12-23). */
export interface Style {
  /** Where the eight stand, keeper aside, in the attacking frame and in the order of `members`. Without it, everybody's places are HOME. */ posts?: [number, number][];
  /** How much the figure follows the ball, along the floor and across it. */ pull?: [number, number]; /** They keep the figure instead of each marking a man. */ zone?: boolean;
  /** They live round the shutters: those on the two lanes wait at the door and leave as it closes, the others go through it when it is on their way. */ gates?: boolean;
  /** They play off the side walls: when the straight line to a mate is closed, the pass goes round by the steel. */ bank?: boolean; /** How many of them run at a ball that is nobody's. */ strays?: number;
  /** They close the floor down notch by notch: metres higher in each third of a half, and how many of them, first in `members` after the keeper, stay behind. */ door?: { line: readonly [number, number, number]; stay: number };
  /** The pendulum: a ball stolen in their own half sends the whole team `line` metres up the floor, for `lasts` ticks of play at the most, and not again before `every` ticks. */ swing?: { line: number; lasts: number; every: number };
  /** Metres the whole team stands further up the floor. */ line?: number; /** Two men go for the carrier, whatever their trade. */ press?: boolean;
  /** How much more a pass forward is worth. */ long?: number; /** How often a man in range strikes a pass as it comes, 0 to 1. Without it, WILL in ai.ts. */ once?: number; /** What changes while they are behind. */ trailing?: { line?: number; press?: boolean; long?: number };
}
export interface Squad { club: string; short: string; synergy?: Synergy; /** How much of that strength it has, 1 when absent. */ might?: number; /** Whose men count as local. */ land?: string; style?: Style; /** Team Chemistry of the nine who start, 0 to 100. Absent outside a season. */ chemistry?: number; /** Manager-selected formation, strategy, trailing plan and weekly training. */ tactics?: Tactics; /** The club's own style, under those tactics: every new plan starts from it. */ own?: Style; members: Member[]; bench?: Member[] }

const a = (AGR: number, ATT: number, DEF: number, SPD: number, THR: number, POW: number, STA: number, INT: number): Attributes => ({ AGR, ATT, DEF, SPD, THR, POW, STA, INT });
export const ARCHETYPE: Record<Role, Attributes> = {
  Goalkeeper: a(50, 45, 82, 62, 74, 66, 74, 80),
  Tank: a(66, 66, 80, 64, 60, 88, 82, 62),
  Enforcer: a(86, 80, 60, 74, 55, 72, 68, 56),
  Disruptor: a(64, 78, 76, 75, 60, 62, 70, 76),
  Playmaker: a(48, 56, 56, 74, 82, 52, 68, 86),
  Striker: a(54, 58, 46, 84, 82, 54, 66, 76),
};
/** 1 = an ordinary athlete in armour. Mass drives launch, braking, shoves and knockback. */
export const MASS: Record<Role, number> = { Goalkeeper: 1.1, Tank: 1.6, Enforcer: 1.3, Disruptor: 1, Playmaker: 0.85, Striker: 0.85 };
/** The numbers of his trade, then what is his alone. */
function own(role: Role, name: string, apart = RATINGS): Attributes { const attr = { ...ARCHETYPE[role] }; for (const [k, v] of Object.entries(apart[name][0])) attr[k as keyof Attributes] += v; return attr; }
/** Positions in the attacking frame: own goal at x = -30, opposing goal at x = +30. */
const HOME: [number, number][] = [[-28.3, 0], [-17, -6], [-17, 6], [-5, -10.5], [-7, 0], [-5, 10.5], [11, -9.5], [13, 0], [11, 9.5]];
/** `abroad`: those of the club who come from somewhere else, and where. */
export const build = (land: string, roles: Role[], names: string[], star: number, abroad: Record<string, string> = {}, apart = RATINGS): Member[] =>
  roles.map((role, i) => ({ role, number: i + 1, name: names[i], home: HOME[i], attr: own(role, names[i], apart), star: i === star, from: abroad[names[i]] ?? land }));
/** Three on the bench. They take the place, and the ground, of the man they replace. */
export const reserve = (land: string, roles: Role[], names: string[], abroad: Record<string, string> = {}, apart = RATINGS): Member[] => roles.map((role, i) => ({ role, number: 10 + i, name: names[i], home: [-5, 0], attr: own(role, names[i], apart), from: abroad[names[i]] ?? land }));

export const BOILERMEN: Squad = {
  club: 'New Sheffield Boilermen', short: 'BOILERMEN', synergy: 'Pack Mentality', might: 0.5, land: 'Britain',
  style: { posts: [[-17, -5], [-17, 5], [-3, -10], [-9, 0], [-3, 10], [5, -5], [13, 0], [5, 5]], pull: [0.5, 0.1], zone: true, trailing: { line: 2, press: true } },
  members: build('Britain', ['Goalkeeper', 'Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Stannard', 'Garrick', 'Thackray', 'Boothroyd', 'Quill', 'Ludlam', 'Priestley', 'Mercer', 'Ramsden'], 7, { Quill: 'Canada', Ludlam: 'Canada', Priestley: 'USA', Ramsden: 'Australia' }),
  bench: reserve('Britain', ['Striker', 'Disruptor', 'Enforcer'], ['Wragg', 'Oakes', 'Cinder'], { Wragg: 'Canada', Oakes: 'USA', Cinder: 'USA' }),
};
export const ANVIL: Squad = {
  club: 'Krasnometal Anvil', short: 'ANVIL', synergy: 'Heavy Impact', land: 'Russia',
  style: { posts: [[-11, -4], [-11, 4], [-4, -7.5], [-15, 0], [-4, 7.5], [5, -5], [2, 0], [5, 5]], pull: [0.65, 0.5], zone: true },
  members: build('Russia', ['Goalkeeper', 'Tank', 'Disruptor', 'Enforcer', 'Playmaker', 'Enforcer', 'Striker', 'Tank', 'Striker'], ['Zatvorov', 'Gromov', 'Lisenko', 'Volkov', 'Sorokin', 'Drozdov', 'Kasatkin', 'Morozov', 'Ryabin'], 7),
  bench: reserve('Russia', ['Striker', 'Enforcer', 'Tank'], ['Zimin', 'Kuvaldin', 'Medvedko']),
};
/** Shipyard men: a wall in front of a great keeper, and long throws to the few who wait up the floor. */
export const IRONPORT: Squad = {
  club: 'Ironport Dreadnoughts', short: 'IRONPORT', synergy: 'Iron Grip', land: 'Britain',
  style: { posts: [[-19, -4], [-19, 4], [-18, -12], [12, -4], [-18, 12], [14, -12], [12, 4], [14, 12]], pull: [0.45, 0.15], long: 0.1, trailing: { press: true } },
  members: build('Britain', ['Goalkeeper', 'Tank', 'Tank', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Disruptor', 'Striker'], ['Reid', 'Galbraith', 'Struthers', 'Tulloch', 'Penhallow', 'Haldane', 'Lockhart', 'Rennick', 'Kinnaird'], 0),
  bench: reserve('Britain', ['Striker', 'Disruptor', 'Tank'], ['Muir', 'Dunmore', 'Balfour']),
};
/** The Nightshift comes to hurt and to score, in that order. */
export const VESPERA: Squad = {
  club: 'Vespera Nightshift', short: 'VESPERA', synergy: 'Overdrive', land: 'USA',
  style: { posts: [[-15, 0], [0, -4.5], [0, 4.5], [0, -9], [0, 9], [1, -13.5], [3, 0], [1, 13.5]], pull: [0.7, 0.15], press: true, line: 2 },
  members: build('USA', ['Goalkeeper', 'Tank', 'Enforcer', 'Enforcer', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Calloway', 'Broussard', 'Vance', 'Rourke', 'Delacroix', 'Montoya', 'Fontaine', 'Escarra', 'Whitlock'], 2, { Delacroix: 'Canada', Montoya: 'Mexico', Escarra: 'Cuba' }),
  bench: reserve('USA', ['Striker', 'Enforcer', 'Disruptor'], ['Ledoux', 'Barragan', 'Pruitt']),
};
/** Four strikers and not one Tank: they run, they shoot, and they break. */
export const VALKYRION: Squad = {
  club: 'Valkyrion Icebreakers', short: 'VALKYRION', synergy: 'Glass Cannon', land: 'Scandinavia',
  style: { posts: [[-17, -11], [-17, 11], [-5, -13], [-12, 0], [-5, 13], [8, -13], [11, 0], [8, 13]], pull: [0.6, 0.1], long: 0.2, line: 1, trailing: { line: 3 } },
  members: build('Scandinavia', ['Goalkeeper', 'Enforcer', 'Disruptor', 'Disruptor', 'Playmaker', 'Striker', 'Striker', 'Striker', 'Striker'], ['Halvorsen', 'Brekke', 'Sandvik', 'Kowalczyk', 'Ekstrom', 'Thorsen', 'Dahl', 'Lindqvist', 'Rask'], 7, { Kowalczyk: 'Poland' }),
  bench: reserve('Scandinavia', ['Striker', 'Disruptor', 'Enforcer'], ['Aalto', 'Skov', 'Ravn']),
};
/** A low wall that takes everything and waits. */
export const TARRAGONA: Squad = {
  club: 'Tarragona Bastion', short: 'TARRAGONA', synergy: 'Bunker Down', land: 'Spain',
  style: { posts: [[-17, -4], [-17, 4], [-17, -12], [-4, 0], [-17, 12], [10, -7], [-17, 0], [10, 7]], pull: [0.4, 0.15], zone: true, trailing: { line: 5 } },
  members: build('Spain', ['Goalkeeper', 'Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Enforcer', 'Striker'], ['Ferrer', 'Cruz', 'Bastida', 'Olmos', 'Serrano', 'Vidal', 'Navarro', 'Ibarra', 'Quiroga'], 1, { Quiroga: 'Argentina' }),
  bench: reserve('Spain', ['Striker', 'Disruptor', 'Tank'], ['Prat', 'Soler', 'Carranza'], { Carranza: 'Mexico' }),
};
/** What a clinic can bolt on a man, by trade: something gained, something lost. */
export interface Implant { name: string; gain: Partial<Attributes>; loss: Partial<Attributes>; says: string }
export const IMPLANTS: Record<Role, Implant> = {
  Goalkeeper: { name: 'Hydraulic Reach Arms', gain: { DEF: 16, THR: 6 }, loss: { SPD: -8 }, says: 'Stops more and throws further. Slower on his feet.' },
  Tank: { name: 'Titanium Core', gain: { DEF: 14, POW: 16 }, loss: { SPD: -6 }, says: 'Harder to move and to hurt. Slower on his feet.' },
  Enforcer: { name: 'Kinetic Pauldrons', gain: { POW: 18 }, loss: { STA: -10 }, says: 'Hits harder. Out of breath sooner.' },
  Disruptor: { name: 'Servo-Knee Slides', gain: { ATT: 20, POW: 12 }, loss: { STA: -10 }, says: 'Slides further and hits harder. Out of breath sooner.' },
  Playmaker: { name: 'Neural Predictor', gain: { INT: 14, SPD: 12 }, loss: { DEF: -6 }, says: 'Reads the ball sooner and gets there first. Easier to hurt.' },
  Striker: { name: 'Reflex Boosters', gain: { SPD: 10, POW: 12 }, loss: { DEF: -8 }, says: 'Faster, and harder to stop. Easier to hurt.' },
};
/** What comes after it, for a man who has lived enough. Each goes where the first one is not. Nobody ever doubles it, and nobody takes it back. */
export const SECOND: Record<Role, Implant> = {
  Goalkeeper: { name: 'Impact Visor', gain: { INT: 18 }, loss: { THR: -8 }, says: 'Sees the shot sooner. Throws shorter.' },
  Tank: { name: 'Shock Gauntlets', gain: { ATT: 16, AGR: 8 }, loss: { STA: -10 }, says: 'Holds hard passes and hits harder. Out of breath sooner.' },
  Enforcer: { name: 'Shock Gauntlets', gain: { DEF: 14, SPD: 10 }, loss: { STA: -10 }, says: 'Faster, and harder to hurt. Out of breath sooner.' },
  Disruptor: { name: 'Neural Predictor', gain: { INT: 14, SPD: 12 }, loss: { DEF: -6 }, says: 'Reads the ball sooner and gets there first. Easier to hurt.' },
  Playmaker: { name: 'Mag-Grip Gloves', gain: { ATT: 20, DEF: 10 }, loss: { POW: -8 }, says: 'Holds hard passes, and keeps the ball when he is hit. Hits softer.' },
  Striker: { name: 'Curve Stabilizers', gain: { THR: 12, INT: 10 }, loss: { STA: -10 }, says: 'Throws harder and reads the ball sooner. Out of breath sooner.' },
};
/** What the implant of his trade does to him, once. */
export const effect = (p: Pick<Member, 'role'>): Pick<Implant, 'gain' | 'loss'> => IMPLANTS[p.role];
/** What the one he wears does to him, all told. */
export function total(p: Pick<Member, 'role' | 'proto'>): Pick<Implant, 'gain' | 'loss'> { const twice = (l: Partial<Attributes>) => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, v * (p.proto ? 2 : 1)])), { gain, loss } = effect(p); return { gain: twice(gain), loss: twice(loss) }; }
export function fitted(p: Member): Member {
  const { name, gain, loss } = IMPLANTS[p.role], attr = { ...p.attr }; for (const d of [gain, loss]) for (const [k, v] of Object.entries(d)) attr[k as keyof Attributes] += v; return { ...p, attr, implant: name };
}
/** The man with his second one on, over whatever else he wears. */
export function doubled(p: Member): Member { const { name, gain, loss } = SECOND[p.role], attr = { ...p.attr }; for (const d of [gain, loss]) for (const [k, v] of Object.entries(d)) attr[k as keyof Attributes] = Math.max(1, attr[k as keyof Attributes] + v); return { ...p, attr, second: name }; }
/** Men without a club, one for every match of mine. Each is better than most at his own trade. */
export const EDGE = 10;
export const STRONG: Record<Role, [keyof Attributes, keyof Attributes]> = { Goalkeeper: ['DEF', 'INT'], Tank: ['POW', 'DEF'], Enforcer: ['POW', 'AGR'], Disruptor: ['ATT', 'DEF'], Playmaker: ['THR', 'INT'], Striker: ['SPD', 'THR'] };
export const better = (role: Role, by: number): Attributes => { const attr = { ...ARCHETYPE[role] }; for (const k of STRONG[role]) attr[k] += by; return attr; };
export const FREE: Member[] = ([['Corrigan', 'Enforcer', 'Britain'], ['Adeyemi', 'Striker', 'Nigeria'], ['Steenkamp', 'Tank', 'South Africa'], ['Quarles', 'Disruptor', 'USA'], ['Moreau', 'Playmaker', 'France'], ['Takeda', 'Striker', 'Japan'], ['Holloway', 'Enforcer', 'Britain']] as [string, Role, string][]).map(([name, role, from], i) => ({ role, number: 13 + i, name, home: [-5, 0], attr: better(role, EDGE), from }));
/** The six clubs of the season, mine first. */
export const CLUBS = [BOILERMEN, ANVIL, IRONPORT, VESPERA, VALKYRION, TARRAGONA] as const;
/** In a season, each of the five others has one man everybody wants: well above his trade, and for sale when the window opens. In my club he wears 20 and the rank of the club he left. A boy of their own takes his place, not ready yet, under the same number. */
export const WANTED: { was: number; man: Member; boy: Member }[] = ([[2, 'Yegorov'], [7, 'Sorley'], [5, 'Beckett'], [7, 'Lund'], [4, 'Ortega']] as [number, string][]).map(([was, name], i) => {
  const club = CLUBS[i + 1], p = club.members[was - 1], number = 21 + i; return { was, man: { ...p, number, attr: { ...p.attr } }, boy: { ...p, number, name, attr: better(p.role, -EDGE), from: club.land } };
});
export const local = (p: Member, club: Squad): boolean => p.from === club.land;
