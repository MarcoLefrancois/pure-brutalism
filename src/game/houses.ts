import type { Tubes } from './tubes';

/** The club at home dresses the arena: its light, its floor, its emblem, its boards, its banners, its scarves. Walls and rules never change; where the pylons stand is in layout.ts. */
export type Club = 'BOILERMEN' | 'ANVIL' | 'IRONPORT' | 'VESPERA' | 'VALKYRION' | 'TARRAGONA' | 'SHINKURO' | 'AETHERIS' | 'CINDERFALL' | 'DUSTHAVEN' | 'OAKHAVEN' | 'MANIACS' | 'RHEINWERK';
type Words = [text: string, ink: string, paper: string];
/** What the floor and the far wall are made of. */
export type Matter = 'plate' | 'concrete' | 'hull' | 'vault' | 'ice' | 'brick' | 'glass' | 'alloy' | 'sand' | 'scrap' | 'bunker' | 'slab' | 'keys';
/** Everything steel that changes colour from one arena to the next, by the name of its material. */
export type Coat = 'plate' | 'cap' | 'step' | 'rail' | 'iron';
/** The light of the place and what it falls on. Colours and strengths only: an arena never costs a new shader. */
export interface Air {
  matter: Matter; dark: number; haze: number; sky: [top: number, floor: number, power: number]; sun: [number, number]; rear: [number, number]; lamp: number; /** The sign of the hall. */ neon: string;
  /** Under the gratings and behind the windows: colour, strength, how much it flickers. */ fire: [color: number, power: number, unrest: number];
  /** How rough the floor is: wet steel shines, concrete does not. */ gloss: number; /** Light set in the lines of the floor, which is then darker. */ tubes?: Tubes; falls?: 'rain' | 'frost' | 'embers' | 'dust'; coats: Partial<Record<Coat, number>>;
}
export interface House {
  /** Whose logo it wears. */ club: Club;
  air: Air;
  hall: string; /** Written across each end of the floor. */ ends: [string, string]; /** On top of the long walls. */ caps: [string, string];
  boards: Words[]; banners: Words[];
  /** Old lines on the floor, the wheel round the logo, and the ink of the logo itself (crest.ts draws it). */
  wash: string; wheel: string; mark: string;
  /** The crowd: coats in the colour of the club, how many wear one, scarf and cap. */
  coat: number; share: number; scarf: number; cap: number;
}
const BONE = '#a9a493', COAL = '#1a1b1c', GOLD = '#b98a2c', BRASS = '#96702a', SOOT = '#151617';
export const HOUSES: Record<Club, House> = {
  BOILERMEN: {
    club: 'BOILERMEN',
    air: { matter: 'plate', dark: 0x07080b, haze: 0x0a090c, sky: [0x9aa9b4, 0x2c2622, 1.1], sun: [0xfff0da, 3.1], rear: [0x79b4c6, 0.7], lamp: 0xeaf6ff, neon: '#ffae3a', fire: [0xc85a1c, 1, 1], gloss: 0.62, tubes: { club: '#13b8dc', yard: '#ff9d1e' }, coats: {} },
    hall: 'THE IRON BOILER', ends: ['NEW SHEFFIELD', 'IRON BOILER'], caps: ['NEW SHEFFIELD BOILERMEN', 'BUILT HERE. BROKEN HERE.'],
    boards: [['MIND THE STEAM', BONE, '#1b3138'], ['NEW SHEFFIELD BOILERMEN', GOLD, COAL], ['BUILT HERE. BROKEN HERE.', COAL, BRASS], ['FORGED ON SHIFT', BONE, '#4a1f1b'], ['THE IRON BOILER', GOLD, COAL]],
    banners: [['BOILERMEN', '#a9a493', '#164451'], ['STEAM', SOOT, '#7d5a20'], ['PRESSURE', SOOT, '#7d5a20'], ['BOILERMEN', '#a9a493', '#164451']],
    wash: '#2b7f92', wheel: '#1d5b6b', mark: '#b87a26', coat: 0x123f4c, share: 0.2, scarf: 0x12424f, cap: 0x133f4b,
  },
  ANVIL: {
    club: 'ANVIL',
    air: { matter: 'concrete', dark: 0x0b0c0e, haze: 0x15171a, sky: [0xa9b2ba, 0x2b2c2f, 1.15], sun: [0xffdba6, 3], rear: [0x9fb4c8, 0.7], lamp: 0xffc77a, neon: '#ff6a48', fire: [0xa8741f, 0.9, 0.2], gloss: 0.8, falls: 'dust', coats: { plate: 0xb9bcc0, cap: 0xd4d8de, step: 0x33363a, rail: 0x3f4348, iron: 0x3a3d41 } },
    hall: 'THE ANVIL DOME', ends: ['KRASNOMETAL', 'ANVIL DOME'], caps: ['KRASNOMETAL ANVIL', 'EVERYTHING BENDS HERE.'],
    boards: [['STAND CLEAR OF THE HAMMER', BONE, '#3a1513'], ['KRASNOMETAL ANVIL', '#b5463a', COAL], ['EVERYTHING BENDS HERE.', BONE, '#6b211c'], ['STRIKE WHILE COLD', COAL, '#8d8a82'], ['THE ANVIL DOME', '#b5463a', COAL]],
    banners: [['ANVIL', BONE, '#5e1b18'], ['HAMMER', SOOT, '#8d8a82'], ['WEIGHT', SOOT, '#8d8a82'], ['ANVIL', BONE, '#5e1b18']],
    wash: '#8c3a30', wheel: '#6b1f1b', mark: '#b3ad9c', coat: 0x5c1b17, share: 0.34, scarf: 0x64201b, cap: 0x541a17,
  },
  IRONPORT: {
    club: 'IRONPORT',
    air: { matter: 'hull', dark: 0x050a0b, haze: 0x0c1617, sky: [0x86a4a4, 0x1d2829, 1.15], sun: [0xe4f2ea, 2.7], rear: [0x4fb0a8, 0.8], lamp: 0xe8fff4, neon: '#62e6d6', fire: [0x1c7a70, 1, 0.5], gloss: 0.5, falls: 'rain', coats: { plate: 0x93aaa8, cap: 0xa4bfbd, step: 0x1f2829, rail: 0x5d3a22, iron: 0x2a3436 } },
    hall: 'THE SHIPYARD VAULT', ends: ['IRONPORT', 'SHIPYARD VAULT'], caps: ['IRONPORT DREADNOUGHTS', 'NOTHING GETS PAST.'],
    boards: [['WET DECK', BONE, '#2b2f31'], ['IRONPORT DREADNOUGHTS', '#cf9226', COAL], ['NOTHING GETS PAST.', COAL, '#a8751d'], ['HOLD THE LINE', BONE, '#3c2c12'], ['THE SHIPYARD VAULT', '#cf9226', COAL]],
    banners: [['IRONPORT', COAL, '#a26d17'], ['FOGHORN', BONE, '#2b2f31'], ['HOLD FAST', BONE, '#2b2f31'], ['IRONPORT', COAL, '#a26d17']],
    wash: '#a5731f', wheel: '#85570f', mark: '#c4bda9', coat: 0x573a0e, share: 0.32, scarf: 0x64430d, cap: 0x50360d,
  },
  VESPERA: {
    club: 'VESPERA',
    air: { matter: 'vault', dark: 0x060509, haze: 0x0c0a12, sky: [0x8a82ae, 0x1a1622, 1.05], sun: [0xe2dcff, 2.8], rear: [0x7c48e0, 0.7], lamp: 0xe6deff, neon: '#c09aff', fire: [0x7a1218, 0.8, 0.1], gloss: 0.46, coats: { plate: 0x8c88a0, cap: 0x9a94b4, step: 0x1f1d27, rail: 0x34313f, iron: 0x2b2934 } },
    hall: 'THE VAULT', ends: ['VESPERA', 'THE VAULT'], caps: ['VESPERA NIGHTSHIFT', 'NOBODY CLOCKS OUT.'],
    boards: [['LIGHTS OUT', BONE, '#1d1a26'], ['VESPERA NIGHTSHIFT', '#9b78d6', COAL], ['NOBODY CLOCKS OUT.', BONE, '#432a70'], ['PAID IN BRUISES', COAL, '#8d8a94'], ['THE VAULT', '#9b78d6', COAL]],
    banners: [['VESPERA', '#b9b2c4', '#3f2769'], ['MIDNIGHT', '#9b78d6', '#17151d'], ['OVERTIME', '#9b78d6', '#17151d'], ['VESPERA', '#b9b2c4', '#3f2769']],
    wash: '#6a4a9c', wheel: '#452a78', mark: '#b7adc9', coat: 0x3f2769, share: 0.34, scarf: 0x482c78, cap: 0x382260,
  },
  VALKYRION: {
    club: 'VALKYRION',
    air: { matter: 'ice', dark: 0x0a1118, haze: 0x13202a, sky: [0xb4d4e8, 0x2b3a46, 1.2], sun: [0xe8f5ff, 3.2], rear: [0x9adcff, 0.75], lamp: 0xf2fbff, neon: '#c4ecff', fire: [0x4aa6d8, 1, 0.25], gloss: 0.6, falls: 'frost', coats: { plate: 0xb4cddc, cap: 0xc2dcec, step: 0x2a3640, rail: 0x7690a0, iron: 0x43525e } },
    hall: 'FROSTFORGE DOME', ends: ['VALKYRION', 'FROSTFORGE DOME'], caps: ['VALKYRION ICEBREAKERS', 'NO ICE HOLDS US.'],
    boards: [['NOBODY LIGHTS A FIRE', BONE, '#1c2833'], ['VALKYRION ICEBREAKERS', '#cfdde6', COAL], ['NO ICE HOLDS US.', COAL, '#9fb0bc'], ['COLD HANDS, FAST FEET', BONE, '#33485a'], ['FROSTFORGE DOME', '#cfdde6', COAL]],
    banners: [['VALKYRION', COAL, '#a7b6c0'], ['FROST', '#cfdde6', '#1c2833'], ['BREAK THROUGH', '#cfdde6', '#1c2833'], ['VALKYRION', COAL, '#a7b6c0']],
    wash: '#7f97a6', wheel: '#465d6e', mark: '#d3dde2', coat: 0x7d8b95, share: 0.3, scarf: 0x91a1ac, cap: 0x6f7e88,
  },
  TARRAGONA: {
    club: 'TARRAGONA',
    air: { matter: 'brick', dark: 0x0c0604, haze: 0x1b0d07, sky: [0xbc9a7c, 0x3a1c10, 1.1], sun: [0xffdcb4, 3], rear: [0xff7a2a, 1.1], lamp: 0xffe2b8, neon: '#ff8f34', fire: [0xff7a18, 1.5, 0.7], gloss: 0.78, falls: 'embers', coats: { plate: 0xb09a86, cap: 0xc2a488, step: 0x2c221c, rail: 0x4a3a2c, iron: 0x352a23 } },
    hall: 'LA FUNDICIÓN', ends: ['TARRAGONA', 'LA FUNDICIÓN'], caps: ['TARRAGONA BASTION', 'THE WALL WAITS.'],
    boards: [['MOLTEN METAL. KEEP BACK', BONE, '#4a1d0b'], ['TARRAGONA BASTION', '#a9b84a', COAL], ['THE WALL WAITS.', COAL, '#808f33'], ['POURED, NOT BUILT', BONE, '#2f3714'], ['LA FUNDICIÓN', '#e0742a', COAL]],
    banners: [['TARRAGONA', '#c9cfa4', '#434f18'], ['BASTION', '#e0742a', '#191a14'], ['HOLD', '#e0742a', '#191a14'], ['TARRAGONA', '#c9cfa4', '#434f18']],
    wash: '#76863a', wheel: '#4c5a1c', mark: '#c67a35', coat: 0x434f18, share: 0.32, scarf: 0x4f5c20, cap: 0x3b4615,
  },
  /** Makers of precision bearings. Pink belongs to the club, never to the light: their trail has to show on the floor. */
  SHINKURO: {
    club: 'SHINKURO',
    air: { matter: 'glass', dark: 0x05080c, haze: 0x0a1118, sky: [0x8fb0c4, 0x18222c, 1.1], sun: [0xe8f4ff, 2.8], rear: [0x58c4e4, 0.8], lamp: 0xeafaff, neon: '#ff86c6', fire: [0x3fb4cc, 1, 0.15], gloss: 0.4, falls: 'rain', coats: { plate: 0x93a4b0, cap: 0xa8bac6, step: 0x1c242b, rail: 0x55626c, iron: 0x2b343b } },
    hall: 'NEON CIRCUIT ARENA', ends: ['SHINKURO', 'NEON CIRCUIT'], caps: ['SHINKURO PHANTOMS', 'THE DOOR WAITS FOR NOBODY.'],
    boards: [['MIND THE DOOR', BONE, '#1b2a33'], ['SHINKURO PHANTOMS', '#e0569c', COAL], ['NO PLAY IN THE BEARING', BONE, '#6b1c47'], ['TRUE TO A THOUSANDTH', COAL, '#8b969c'], ['NEON CIRCUIT ARENA', '#e0569c', COAL]],
    banners: [['SHINKURO', '#d8bccb', '#6b1c47'], ['PRECISION', '#8fc4d2', '#141b20'], ['ON TIME', '#8fc4d2', '#141b20'], ['SHINKURO', '#d8bccb', '#6b1c47']],
    wash: '#8f3a68', wheel: '#2b4a59', mark: '#c9b3bf', coat: 0x651a43, share: 0.32, scarf: 0x74204e, cap: 0x561638,
  },
  /** They grind blades, and polish what they stand on. The light is white: mint belongs to the club and to the ball that leaves a wall. */
  AETHERIS: {
    club: 'AETHERIS',
    air: { matter: 'alloy', dark: 0x07090a, haze: 0x0f1416, sky: [0xb2bec4, 0x23282b, 1.1], sun: [0xf6fafb, 2.8], rear: [0xb8d0d8, 0.8], lamp: 0xfafeff, neon: '#eaf4f4', fire: [0xb4c8cc, 0.85, 0.04], /* Any smoother, and the lamp behind the far wall drowns the men who stand in its reflection. */ gloss: 0.48, coats: { plate: 0xa6b0b4, cap: 0xbcc7ca, step: 0x1e2427, rail: 0x717c81, iron: 0x343b3f } },
    hall: 'THE CHROME SPIRE', ends: ['AETHERIS', 'CHROME SPIRE'], caps: ['AETHERIS RAZORS', 'MEASURED TWICE.'],
    boards: [['ANGLE IN, ANGLE OUT', BONE, '#1c2a26'], ['AETHERIS RAZORS', '#6fce9b', COAL], ['CUT ONCE.', COAL, '#93a19c'], ['NO FINGERPRINTS', BONE, '#1f4a38'], ['THE CHROME SPIRE', '#6fce9b', COAL]],
    banners: [['AETHERIS', '#c4dccf', '#1f5641'], ['TRUE EDGE', '#c9d6d8', '#161b1d'], ['CUT ONCE', '#c9d6d8', '#161b1d'], ['AETHERIS', '#c4dccf', '#1f5641']],
    wash: '#3f8264', wheel: '#33504a', mark: '#a6c6b5', coat: 0x3c5f52, share: 0.32, scarf: 0x4c7a68, cap: 0x2c4a3f,
  },
  /** Smelter crews, and the furnace they look after badly. La Fundición is orange brick; this is black sand under a white lamp, and the red stays behind the glass. Coral belongs to the club, never to the light. */
  CINDERFALL: {
    club: 'CINDERFALL',
    air: { matter: 'sand', dark: 0x090607, haze: 0x130b0b, sky: [0xbab4ae, 0x342826, 1.2], sun: [0xfff3e2, 3.2], rear: [0xe8a890, 0.85], lamp: 0xfff6ea, neon: '#ffe0a8', fire: [0xc42c14, 1.25, 0.6], gloss: 0.84, falls: 'dust', coats: { plate: 0x9c928c, cap: 0xb4a8a0, step: 0x241e1d, rail: 0x4c4240, iron: 0x322c2b } },
    hall: 'THE SMELTER PIT', ends: ['CINDERFALL', 'SMELTER PIT'], caps: ['CINDERFALL FURNACE', 'TOO HOT TO HOLD.'],
    boards: [['DO NOT LEAN ON THE GLASS', BONE, '#3a1716'], ['CINDERFALL FURNACE', '#d4727c', COAL], ['TOO HOT TO HOLD.', COAL, '#99938c'], ['IT ALWAYS BOILS OVER', BONE, '#5e2329'], ['THE SMELTER PIT', '#d4727c', COAL]],
    banners: [['CINDERFALL', '#dcc2bf', '#6a2a31'], ['SLAG', '#c9a79c', '#1b1615'], ['RUNNING HOT', '#c9a79c', '#1b1615'], ['CINDERFALL', '#dcc2bf', '#6a2a31']],
    wash: '#8e444c', wheel: '#4f2a2e', mark: '#cba39f', coat: 0x6a2a31, share: 0.32, scarf: 0x7c333b, cap: 0x572229,
  },
  /** Kids of the scrapyard, on a floor made of what others threw away. The light on the play is white: sodium burns on the walls and over the crowd only, or men in yellow would be lost in it. */
  DUSTHAVEN: {
    club: 'DUSTHAVEN',
    air: { matter: 'scrap', dark: 0x090806, haze: 0x14100a, sky: [0xb0b4b4, 0x2c2820, 1.15], sun: [0xfbf6ec, 3], rear: [0xffa63c, 0.9], lamp: 0xfff4e0, neon: '#ffc65a', fire: [0xd98a16, 1.2, 0.35], gloss: 0.74, falls: 'dust', coats: { plate: 0xa09a8c, cap: 0xb6ae9c, step: 0x24211c, rail: 0x5a4632, iron: 0x33302a } },
    hall: 'THE SCRAPYARD BOWL', ends: ['DUSTHAVEN', 'SCRAPYARD BOWL'], caps: ['DUSTHAVEN STRAYS', "NOBODY'S DOGS."],
    boards: [['MIND THE MAGNET', BONE, '#33291c'], ['DUSTHAVEN STRAYS', '#c4be52', COAL], ["NOBODY'S DOGS.", COAL, '#98927e'], ['FINDERS KEEPERS', BONE, '#46431b'], ['THE SCRAPYARD BOWL', '#c4be52', COAL]],
    banners: [['DUSTHAVEN', '#dcd8b4', '#57531c'], ['STRAYS BITE', '#c0b69c', '#1a1814'], ['NO OWNER', '#c0b69c', '#1a1814'], ['DUSTHAVEN', '#dcd8b4', '#57531c']],
    wash: '#7f7a34', wheel: '#4a4722', mark: '#c4bf90', coat: 0x57531c, share: 0.32, scarf: 0x6b6624, cap: 0x474317,
  },
  /** Under a hill, behind three slabs. Concrete like The Anvil Dome, but poured in one go, paler and warmer, under a low ceiling and a white light. Moss belongs to the club, never to the floor nor to the light. */
  OAKHAVEN: {
    club: 'OAKHAVEN',
    air: { matter: 'bunker', dark: 0x080807, haze: 0x12120f, sky: [0xb8b8b0, 0x2e2d29, 1.15], sun: [0xf8f7f0, 2.9], rear: [0xc8d4dc, 0.8], lamp: 0xfbfaf2, neon: '#f0ead2', fire: [0xd8d2b4, 1.3, 0.06], gloss: 0.86, falls: 'dust', coats: { plate: 0xb2afa2, cap: 0xc8c4b4, step: 0x2a2925, rail: 0x55554c, iron: 0x35352f } },
    hall: 'BUNKER 09', ends: ['OAKHAVEN', 'BUNKER 09'], caps: ['OAKHAVEN SENTINELS', 'STILL STANDING.'],
    boards: [['MIND YOUR HEAD', BONE, '#2a2b20'], ['OAKHAVEN SENTINELS', '#a3b36c', COAL], ['STILL STANDING.', COAL, '#949482'], ['SHUT THE DOOR', BONE, '#3b4426'], ['BUNKER 09', '#a3b36c', COAL]],
    banners: [['OAKHAVEN', '#d2d8b8', '#465028'], ['KEEP OUT', '#c0bfae', '#191a15'], ['OUTLAST', '#c0bfae', '#191a15'], ['OAKHAVEN', '#d2d8b8', '#465028']],
    wash: '#667240', wheel: '#3c4526', mark: '#a09c8c', coat: 0x465028, share: 0.32, scarf: 0x566233, cap: 0x394220,
  },
  /** Nobody knows their city, and the wall says so. Bare concrete under cold tubes that flicker: the amber is on the men and in the eyes of the giant, never in the light. At the far end, the stage of a game show (studio.ts). */
  MANIACS: {
    club: 'MANIACS',
    air: { matter: 'slab', dark: 0x08090a, haze: 0x101314, sky: [0xacb6b8, 0x282a29, 1.12], sun: [0xf3f7f6, 2.9], rear: [0x8fc0cc, 0.8], lamp: 0xf4fcff, neon: '#ffd08a', fire: [0x86b4bc, 0.85, 0.6], gloss: 0.82, falls: 'dust', coats: { plate: 0x969a98, cap: 0xaeb2ae, step: 0x202324, rail: 0x4a4540, iron: 0x303435 } },
    hall: 'THE ASSEMBLY HALL', ends: ['NO ADDRESS', 'ASSEMBLY HALL'], caps: ['CYBER MANIACS', 'DOWN IS NOT OUT.'],
    boards: [['DO NOT WAKE IT TWICE', BONE, '#2a2c2b'], ['CYBER MANIACS', '#d39a45', COAL], ['DOWN IS NOT OUT.', COAL, '#98958a'], ['SPARE PARTS WANTED', BONE, '#4d3513'], ['THE ASSEMBLY HALL', '#d39a45', COAL]],
    banners: [['MANIACS', '#e2cda6', '#5f4115'], ['GET UP', '#bfc2bd', '#171918'], ['NO ADDRESS', '#bfc2bd', '#171918'], ['MANIACS', '#e2cda6', '#5f4115']],
    wash: '#87622a', wheel: '#4c391d', mark: '#c9ae82', coat: 0x5f4115, share: 0.32, scarf: 0x74501c, cap: 0x4a3310,
  },
  /** Wreckers who work with a ruler. Steel like four others, but neither riveted, wet nor polished: graphite keys laid across the pitch, brass in every joint, and thin beams at one same distance. Slate belongs to the club, never to the floor nor to the light. */
  RHEINWERK: {
    club: 'RHEINWERK',
    air: { matter: 'keys', dark: 0x08080a, haze: 0x101113, sky: [0xb0b6bc, 0x2a2824, 1.12], sun: [0xfaf9f5, 3], rear: [0xe6cf9c, 0.75], lamp: 0xfcfbf6, neon: '#f4d894', fire: [0xd2a244, 1.05, 0.03], gloss: 0.68, coats: { plate: 0x9a9da0, cap: 0xb0b3b5, step: 0x222427, rail: 0x7a6334, iron: 0x33363a } },
    hall: 'THE PENDULUM HALL', ends: ['RHEINWERK', 'PENDULUM HALL'], caps: ['RHEINWERK WRECKERS', 'IT ALWAYS SWINGS BACK.'],
    boards: [['STAND CLEAR OF THE ARC', BONE, '#232830'], ['RHEINWERK WRECKERS', '#8da3cc', COAL], ['IT ALWAYS SWINGS BACK.', COAL, '#93969a'], ['MEASURE. THEN BREAK.', BONE, '#2f3d59'], ['THE PENDULUM HALL', '#8da3cc', COAL]],
    banners: [['RHEINWERK', '#c3cfe6', '#34425f'], ['ON THE BEAT', '#cdb980', '#17181a'], ['FOUR SECONDS', '#cdb980', '#17181a'], ['RHEINWERK', '#c3cfe6', '#34425f']],
    wash: '#4f6186', wheel: '#333d50', mark: '#a4b0c6', coat: 0x34425f, share: 0.32, scarf: 0x43547a, cap: 0x2b3750,
  },
};
