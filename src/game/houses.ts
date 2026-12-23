/** The club at home dresses the arena: its emblem on the floor, its boards, its banners, its scarves. Plan, walls and rules never change. */
export type Club = 'BOILERMEN' | 'ANVIL' | 'IRONPORT' | 'VESPERA' | 'VALKYRION' | 'TARRAGONA';
type Words = [text: string, ink: string, paper: string];
export interface House {
  hall: string; /** Written across each end of the floor. */ ends: [string, string]; /** On top of the long walls. */ caps: [string, string];
  boards: Words[]; banners: Words[];
  /** Old lines on the floor, the wheel of the emblem, and the emblem itself. */
  wash: string; wheel: string; mark: string; emblem: (g: CanvasRenderingContext2D, S: number) => void;
  /** The crowd: coats in the colour of the club, how many wear one, scarf and cap. */
  coat: number; share: number; scarf: number; cap: number;
}
const BONE = '#a9a493', COAL = '#1a1b1c', GOLD = '#b98a2c', BRASS = '#96702a', SOOT = '#151617';
const shape = (pts: [number, number][]) => (g: CanvasRenderingContext2D, S: number) => { g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x * S, y * S)); g.closePath(); g.fill(); };
export const HOUSES: Record<Club, House> = {
  BOILERMEN: {
    hall: 'THE IRON BOILER', ends: ['NEW SHEFFIELD', 'IRON BOILER'], caps: ['NEW SHEFFIELD BOILERMEN', 'BUILT HERE. BROKEN HERE.'],
    boards: [['MIND THE STEAM', BONE, '#1b3138'], ['NEW SHEFFIELD BOILERMEN', GOLD, COAL], ['BUILT HERE. BROKEN HERE.', COAL, BRASS], ['FORGED ON SHIFT', BONE, '#4a1f1b'], ['THE IRON BOILER', GOLD, COAL]],
    banners: [['BOILERMEN', '#a9a493', '#164451'], ['STEAM', SOOT, '#7d5a20'], ['PRESSURE', SOOT, '#7d5a20'], ['BOILERMEN', '#a9a493', '#164451']],
    wash: '#2b7f92', wheel: '#1d5b6b', mark: '#b87a26', coat: 0x123f4c, share: 0.2, scarf: 0x12424f, cap: 0x133f4b,
    emblem: (g, S) => { g.beginPath(); g.moveTo(-1.9 * S, 2.9 * S); g.bezierCurveTo(-4.2 * S, -0.4 * S, -0.9 * S, -1 * S, -0.6 * S, -4.4 * S); g.bezierCurveTo(1.6 * S, -2.6 * S, 1.2 * S, -1.1 * S, 1.7 * S, -0.7 * S); g.bezierCurveTo(2 * S, -1.2 * S, 2 * S, -1.6 * S, 2 * S, -2 * S); g.bezierCurveTo(4 * S, 0.4 * S, 3 * S, 2.4 * S, 1.8 * S, 2.9 * S); g.closePath(); g.fill(); },
  },
  ANVIL: {
    hall: 'THE ANVIL DOME', ends: ['KRASNOMETAL', 'ANVIL DOME'], caps: ['KRASNOMETAL ANVIL', 'EVERYTHING BENDS HERE.'],
    boards: [['STAND CLEAR OF THE HAMMER', BONE, '#3a1513'], ['KRASNOMETAL ANVIL', '#b5463a', COAL], ['EVERYTHING BENDS HERE.', BONE, '#6b211c'], ['STRIKE WHILE COLD', COAL, '#8d8a82'], ['THE ANVIL DOME', '#b5463a', COAL]],
    banners: [['ANVIL', BONE, '#5e1b18'], ['HAMMER', SOOT, '#8d8a82'], ['WEIGHT', SOOT, '#8d8a82'], ['ANVIL', BONE, '#5e1b18']],
    wash: '#8c3a30', wheel: '#6b1f1b', mark: '#b3ad9c', coat: 0x5c1b17, share: 0.34, scarf: 0x64201b, cap: 0x541a17,
    emblem: shape([[-4, -2.4], [-1.6, -2.7], [3.2, -2.7], [3.2, -1.1], [1.5, -0.7], [1.1, 1.1], [2.5, 1.9], [2.5, 2.9], [-2.5, 2.9], [-2.5, 1.9], [-1.1, 1.1], [-1.4, -0.6], [-2.8, -1]]),
  },
  IRONPORT: {
    hall: 'THE SHIPYARD VAULT', ends: ['IRONPORT', 'SHIPYARD VAULT'], caps: ['IRONPORT DREADNOUGHTS', 'NOTHING GETS PAST.'],
    boards: [['WET DECK', BONE, '#2b2f31'], ['IRONPORT DREADNOUGHTS', '#cf9226', COAL], ['NOTHING GETS PAST.', COAL, '#a8751d'], ['HOLD THE LINE', BONE, '#3c2c12'], ['THE SHIPYARD VAULT', '#cf9226', COAL]],
    banners: [['IRONPORT', COAL, '#a26d17'], ['FOGHORN', BONE, '#2b2f31'], ['HOLD FAST', BONE, '#2b2f31'], ['IRONPORT', COAL, '#a26d17']],
    wash: '#a5731f', wheel: '#85570f', mark: '#c4bda9', coat: 0x573a0e, share: 0.32, scarf: 0x64430d, cap: 0x50360d,
    emblem: (g, S) => {
      g.strokeStyle = g.fillStyle; g.lineWidth = 0.75 * S; g.lineCap = 'butt'; g.beginPath(); g.arc(0, -3.3 * S, 0.7 * S, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(0, -2.7 * S); g.lineTo(0, 2.6 * S); g.moveTo(-1.6 * S, -1.6 * S); g.lineTo(1.6 * S, -1.6 * S); g.stroke(); g.beginPath(); g.arc(0, -0.2 * S, 2.8 * S, 0.12 * Math.PI, 0.88 * Math.PI); g.stroke();
      for (const k of [-1, 1]) shape([[k * 3.6, 1.5], [k * 1.75, 1.05], [k * 3, -0.55]])(g, S);
    },
  },
  VESPERA: {
    hall: 'THE VAULT', ends: ['VESPERA', 'THE VAULT'], caps: ['VESPERA NIGHTSHIFT', 'NOBODY CLOCKS OUT.'],
    boards: [['LIGHTS OUT', BONE, '#1d1a26'], ['VESPERA NIGHTSHIFT', '#9b78d6', COAL], ['NOBODY CLOCKS OUT.', BONE, '#432a70'], ['PAID IN BRUISES', COAL, '#8d8a94'], ['THE VAULT', '#9b78d6', COAL]],
    banners: [['VESPERA', '#b9b2c4', '#3f2769'], ['MIDNIGHT', '#9b78d6', '#17151d'], ['OVERTIME', '#9b78d6', '#17151d'], ['VESPERA', '#b9b2c4', '#3f2769']],
    wash: '#6a4a9c', wheel: '#452a78', mark: '#b7adc9', coat: 0x3f2769, share: 0.34, scarf: 0x482c78, cap: 0x382260,
    emblem: (g, S) => { g.beginPath(); g.arc(0, -0.8 * S, 3 * S, Math.PI / 3, (Math.PI * 5) / 3); g.arc(1.7 * S, -0.8 * S, 2.606 * S, -1.647, 1.647, true); g.closePath(); g.fill(); },
  },
  VALKYRION: {
    hall: 'FROSTFORGE DOME', ends: ['VALKYRION', 'FROSTFORGE DOME'], caps: ['VALKYRION ICEBREAKERS', 'NO ICE HOLDS US.'],
    boards: [['NOBODY LIGHTS A FIRE', BONE, '#1c2833'], ['VALKYRION ICEBREAKERS', '#cfdde6', COAL], ['NO ICE HOLDS US.', COAL, '#9fb0bc'], ['COLD HANDS, FAST FEET', BONE, '#33485a'], ['FROSTFORGE DOME', '#cfdde6', COAL]],
    banners: [['VALKYRION', COAL, '#a7b6c0'], ['FROST', '#cfdde6', '#1c2833'], ['BREAK THROUGH', '#cfdde6', '#1c2833'], ['VALKYRION', COAL, '#a7b6c0']],
    wash: '#7f97a6', wheel: '#465d6e', mark: '#d3dde2', coat: 0x7d8b95, share: 0.3, scarf: 0x91a1ac, cap: 0x6f7e88,
    // Six blades of frost.
    emblem: (g, S) => { for (let k = 0; k < 6; k++) { g.save(); g.rotate((k * Math.PI) / 3); shape([[-0.32, 0.55], [0.32, 0.55], [0.32, 1.7], [1.25, 1], [1.25, 1.75], [0.32, 2.5], [0.32, 3.2], [0, 4], [-0.32, 3.2], [-0.32, 2.5], [-1.25, 1.75], [-1.25, 1], [-0.32, 1.7]])(g, S); g.restore(); } },
  },
  TARRAGONA: {
    hall: 'LA FUNDICIÓN', ends: ['TARRAGONA', 'LA FUNDICIÓN'], caps: ['TARRAGONA BASTION', 'THE WALL WAITS.'],
    boards: [['MOLTEN METAL. KEEP BACK', BONE, '#4a1d0b'], ['TARRAGONA BASTION', '#a9b84a', COAL], ['THE WALL WAITS.', COAL, '#808f33'], ['POURED, NOT BUILT', BONE, '#2f3714'], ['LA FUNDICIÓN', '#e0742a', COAL]],
    banners: [['TARRAGONA', '#c9cfa4', '#434f18'], ['BASTION', '#e0742a', '#191a14'], ['HOLD', '#e0742a', '#191a14'], ['TARRAGONA', '#c9cfa4', '#434f18']],
    wash: '#76863a', wheel: '#4c5a1c', mark: '#c67a35', coat: 0x434f18, share: 0.32, scarf: 0x4f5c20, cap: 0x3b4615,
    // A tower with three teeth and its gate.
    emblem: shape([[-3, -3.4], [-1.7, -3.4], [-1.7, -2.3], [-0.65, -2.3], [-0.65, -3.4], [0.65, -3.4], [0.65, -2.3], [1.7, -2.3], [1.7, -3.4], [3, -3.4], [3, -1.1], [2.3, -0.5], [2.7, 3], [1, 3], [1, 1.2], [0.6, 0.5], [0, 0.25], [-0.6, 0.5], [-1, 1.2], [-1, 3], [-2.7, 3], [-2.3, -0.5], [-3, -1.1]]),
  },
};
