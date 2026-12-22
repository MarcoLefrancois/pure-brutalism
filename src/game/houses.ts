/** The club at home dresses the arena: its emblem on the floor, its boards, its banners, its scarves. Plan, walls and rules never change. */
export type Club = 'BOILERMEN' | 'ANVIL' | 'IRONPORT' | 'VESPERA';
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
};
