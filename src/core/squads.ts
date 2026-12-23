/** Attributes and roles from the archetype sheet. 70 is neutral: it reproduces the feel validated in The Hit. */
export type Role = 'Goalkeeper' | 'Tank' | 'Enforcer' | 'Disruptor' | 'Playmaker' | 'Striker';
export interface Attributes { AGR: number; ATT: number; DEF: number; SPD: number; THR: number; POW: number; STA: number; INT: number }
export interface Member { role: Role; number: number; name?: string; home: [number, number]; attr: Attributes; /** The club's name on the poster. */ star?: boolean; /** Carried off last time, and playing anyway. */ hurt?: boolean; /** What the matches before have left him, 100 when absent. */ energy?: number }
/** What a club's Starting Nine has that no other has. */
export type Synergy = 'Pack Mentality' | 'Heavy Impact' | 'Iron Grip' | 'Overdrive';
export interface Squad { club: string; short: string; synergy?: Synergy; members: Member[]; bench?: Member[] }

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
/** Positions in the attacking frame: own goal at x = -30, opposing goal at x = +30. */
const HOME: [number, number][] = [[-28.3, 0], [-17, -6], [-17, 6], [-5, -10.5], [-7, 0], [-5, 10.5], [11, -9.5], [13, 0], [11, 9.5]];
const build = (roles: Role[], names: string[], star: number): Member[] =>
  roles.map((role, i) => ({ role, number: i + 1, name: names[i], home: HOME[i], attr: { ...ARCHETYPE[role] }, star: i === star }));
/** Three on the bench. They take the place, and the ground, of the man they replace. */
const reserve = (roles: Role[], names: string[]): Member[] => roles.map((role, i) => ({ role, number: 10 + i, name: names[i], home: [-5, 0], attr: { ...ARCHETYPE[role] } }));

export const BOILERMEN: Squad = {
  club: 'New Sheffield Boilermen', short: 'BOILERMEN', synergy: 'Pack Mentality',
  members: build(['Goalkeeper', 'Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Stannard', 'Garrick', 'Thackray', 'Boothroyd', 'Quill', 'Ludlam', 'Priestley', 'Mercer', 'Ramsden'], 7),
  bench: reserve(['Striker', 'Disruptor', 'Enforcer'], ['Wragg', 'Oakes', 'Cinder']),
};
export const ANVIL: Squad = {
  club: 'Krasnometal Anvil', short: 'ANVIL', synergy: 'Heavy Impact',
  members: build(['Goalkeeper', 'Tank', 'Disruptor', 'Enforcer', 'Playmaker', 'Enforcer', 'Striker', 'Tank', 'Striker'], ['Zatvorov', 'Gromov', 'Lisenko', 'Volkov', 'Sorokin', 'Drozdov', 'Kasatkin', 'Morozov', 'Ryabin'], 7),
  bench: reserve(['Striker', 'Enforcer', 'Tank'], ['Zimin', 'Kuvaldin', 'Medvedko']),
};
/** Shipyard men: a wall in front of a great keeper, and long throws to the few who wait up the floor. */
export const IRONPORT: Squad = {
  club: 'Ironport Dreadnoughts', short: 'IRONPORT', synergy: 'Iron Grip',
  members: build(['Goalkeeper', 'Tank', 'Tank', 'Disruptor', 'Playmaker', 'Disruptor', 'Striker', 'Disruptor', 'Striker'], ['Reid', 'Galbraith', 'Struthers', 'Tulloch', 'Penhallow', 'Haldane', 'Lockhart', 'Rennick', 'Kinnaird'], 0),
  bench: reserve(['Striker', 'Disruptor', 'Tank'], ['Muir', 'Dunmore', 'Balfour']),
};
/** The Nightshift comes to hurt and to score, in that order. */
export const VESPERA: Squad = {
  club: 'Vespera Nightshift', short: 'VESPERA', synergy: 'Overdrive',
  members: build(['Goalkeeper', 'Tank', 'Enforcer', 'Enforcer', 'Playmaker', 'Disruptor', 'Striker', 'Striker', 'Striker'], ['Calloway', 'Broussard', 'Vance', 'Rourke', 'Delacroix', 'Montoya', 'Fontaine', 'Escarra', 'Whitlock'], 2),
  bench: reserve(['Striker', 'Enforcer', 'Disruptor'], ['Ledoux', 'Barragan', 'Pruitt']),
};
/** The four clubs of the season, mine first. */
export const CLUBS = [BOILERMEN, ANVIL, IRONPORT, VESPERA] as const;
