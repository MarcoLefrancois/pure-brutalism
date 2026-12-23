/** Attributes and roles from the archetype sheet. 70 is neutral: it reproduces the feel validated in The Hit. */
export type Role = 'Goalkeeper' | 'Tank' | 'Enforcer' | 'Disruptor' | 'Playmaker' | 'Striker';
export interface Attributes { AGR: number; ATT: number; DEF: number; SPD: number; THR: number; POW: number; STA: number; INT: number }
export interface Member { role: Role; number: number; name?: string; home: [number, number]; attr: Attributes; /** The club's name on the poster. */ star?: boolean; /** Carried off last time, and playing anyway. */ hurt?: boolean; /** What the matches before have left him, 100 when absent. */ energy?: number; /** Paid for in the locker room. His attributes already count it. */ implant?: string }
/** What a club's Starting Nine has that no other has. */
export type Synergy = 'Pack Mentality' | 'Heavy Impact' | 'Iron Grip' | 'Overdrive';
export interface Squad { club: string; short: string; synergy?: Synergy; /** Team Chemistry of the nine who start, 0 to 100. Absent outside a season. */ chemistry?: number; members: Member[]; bench?: Member[] }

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
export function fitted(p: Member): Member {
  const { name, gain, loss } = IMPLANTS[p.role], attr = { ...p.attr }; for (const d of [gain, loss]) for (const [k, v] of Object.entries(d)) attr[k as keyof Attributes] += v; return { ...p, attr, implant: name };
}
/** Men without a club, one for every match of mine. Each is better than most at his own trade. */
export const EDGE = 10;
const STRONG: Record<Role, [keyof Attributes, keyof Attributes]> = { Goalkeeper: ['DEF', 'INT'], Tank: ['POW', 'DEF'], Enforcer: ['POW', 'AGR'], Disruptor: ['ATT', 'DEF'], Playmaker: ['THR', 'INT'], Striker: ['SPD', 'THR'] };
export const FREE: Member[] = ([['Corrigan', 'Enforcer'], ['Adeyemi', 'Striker'], ['Steenkamp', 'Tank'], ['Quarles', 'Disruptor'], ['Moreau', 'Playmaker'], ['Takeda', 'Striker'], ['Holloway', 'Enforcer']] as [string, Role][]).map(([name, role], i) => {
  const attr = { ...ARCHETYPE[role] }; for (const k of STRONG[role]) attr[k] += EDGE; return { role, number: 13 + i, name, home: [-5, 0], attr };
});
/** The four clubs of the season, mine first. */
export const CLUBS = [BOILERMEN, ANVIL, IRONPORT, VESPERA] as const;
