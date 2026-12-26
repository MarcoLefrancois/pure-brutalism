import type { Bone } from './body';

/** Slow to load, sudden to strike, then held: weight reads in the contrast. A boot or a knee stays on the concrete. Each one ends in a pose of its own. */
export type Trade = 'hammer' | 'stomp' | 'pound' | 'flex' | 'stare' | 'fist';
/** Those that belong to one man. */
export type Signature = 'blows' | 'valve' | 'anchor' | 'lights' | 'ice' | 'gate' | 'shutter' | 'angle' | 'stoke' | 'dust';
export type Celebration = Trade | Signature;
/** It goes with the man, not with the poster: when he retires, nobody inherits it. */
export const SIGNATURES: Partial<Record<string, Signature>> = { Mercer: 'valve', Morozov: 'blows', Reid: 'anchor', Vance: 'lights', Lindqvist: 'ice', Cruz: 'gate', Sato: 'shutter', Takahashi: 'angle', Kowalski: 'stoke', Miller: 'dust' };
/** Judged on the trial page first: a match does not know them yet. */
export const ON_TRIAL: Partial<Record<string, Signature>> = {};
export const CELEBRATIONS: Record<string, Trade[]> = {
  Tank: ['hammer', 'stomp', 'flex'], Enforcer: ['pound', 'stomp', 'hammer'], Disruptor: ['stare', 'fist', 'stomp'],
  Playmaker: ['stare', 'fist', 'flex'], Striker: ['fist', 'pound', 'flex', 'hammer'], Goalkeeper: ['pound', 'hammer', 'stare'],
};
/** Instants, in seconds, when something strikes: the floor, or a fist on the chest plate. `by`: what strikes it, each time. `power`: how hard, 1 when it is not said. */
export const STRIKES: Record<Celebration, { at: number[]; floor: boolean; by: Bone[][]; power?: number[]; /** Where, from his feet, when it is no part of him. */ spot?: [x: number, z: number] }> = {
  hammer: { at: [0.74], floor: true, by: [['handL', 'handR']] }, stomp: { at: [0.62, 1.5], floor: true, by: [['footR'], ['footL']] }, pound: { at: [0.42, 0.78, 1.14, 1.5], floor: false, by: [['handR'], ['handL'], ['handR'], ['handL']] },
  flex: { at: [1.45], floor: false, by: [[]] }, stare: { at: [], floor: false, by: [] }, fist: { at: [], floor: false, by: [] },
  blows: { at: [0.7, 1.3, 2.12], floor: true, by: [['handR'], ['handR'], ['handR']], power: [0.6, 1, 1.6] }, valve: { at: [0.5, 0.98, 1.62], floor: false, by: [[], [], []], power: [0.25, 0.45, 1] },
  anchor: { at: [0.2, 0.6, 1.04, 2.06], floor: true, by: [[], [], [], []], power: [0.5, 0.6, 0.7, 1.8], spot: [1.05, 0.25] }, lights: { at: [1.25], floor: false, by: [['handR']] }, ice: { at: [0.78], floor: true, by: [['footR']], power: [1.3] }, gate: { at: [0.42, 0.98, 1.62], floor: false, by: [['handL', 'handR'], ['handL', 'handR'], ['handL', 'handR']], power: [0.5, 0.4, 1] },
  shutter: { at: [0.9], floor: false, by: [['handL', 'handR']] }, angle: { at: [0.98], floor: false, by: [['handL']] }, stoke: { at: [0.44, 1.2, 2.06], floor: true, by: [[], [], []], power: [0.4, 0.5, 1] }, /* Two shoulders, then the stands wake up. */ dust: { at: [0.98, 1.4, 1.86], floor: false, by: [['handR'], ['handL'], []], power: [0.6, 0.6, 1] },
};
const ease = (a: number, b: number, t: number) => { const v = Math.max(0, Math.min(1, (t - a) / (b - a))); return v * v * (3 - 2 * v); };
type Set = (n: Bone, x: number, z?: number, y?: number) => void;
/** `feet`: x, z and height of the left boot, then of the right one. `tip`: how far each one points down, for a man on one knee. */
export interface Stance { drop: number; stiff: number; feet: number[]; tip?: [number, number] }
/** Steam out of his shoulders, from one instant to another, in seconds. */
export const STEAM: Partial<Record<Celebration, [from: number, to: number]>> = { valve: [1.62, 2.75], stoke: [2.1, 2.95] };
/** When the wheel of the valve gives. */
export const GIVES = 1.62;
/** Reid's anchor hangs from the roof on a chain he hauls down, hand over hand. When he lets go, and how high it was. It lands with the last blow; the others are his hauls. */
export const ANCHOR = { goes: 1.62, lands: 2.06, high: 9 };
/** Each haul, in seconds: one fist brings the chain down while the other one goes back up for more. Slower and slower, the anchor is heavy. */
const HAULS = [[0.2, 0.54], [0.6, 0.98], [1.04, 1.5]], TOP = 0.8, LOW = -0.08;
/** Metres of chain hauled down at that instant. */
export const hauled = (t: number): number => HAULS.reduce((n, [a, b]) => n + (TOP - LOW) * ease(a, b, t), 0);
/** How much of the chain the left fist holds, 0 to 1: the other one has let go, on its way back up. */
export const gripped = (t: number): number => { const i = HAULS.findIndex(([, b]) => t < b); if (i < 0) return 0.5; const k = Math.sin(ease(HAULS[i][0], HAULS[i][1], t) * Math.PI); return 0.5 + (i % 2 ? 0.5 : -0.5) * Math.min(1, k * 4); };
/** Vance puts the arena out: from one instant to another, in seconds. The light is back before the gesture ends. */
export const DARK: Partial<Record<Celebration, [from: number, to: number]>> = { lights: [1.25, 2.85] };
/** How dark it is, 0 to 1. It goes at once, like a switch, and comes back slower. */
export const dark = (act: Celebration, t: number): number => { const d = DARK[act]; return !d || t < d[0] ? 0 : Math.min(1, (t - d[0]) / 0.05) * (1 - ease(d[1], d[1] + 0.25, t)); };
/** Sato's door: shut with his arms, open again half a second after it moved. */
export const DOOR = { shut: 0.9, opens: 1.18, open: 1.32 };
/** Takahashi's line: from the floor to his left fist, off it, and how long it stays in the air. */
export const LINE = { from: 0.42, hit: 0.98, out: 1.16, fades: 2.85 };
/** Kowalski's coal: when each load leaves the shovel, and how long it flies. */
export const COAL = { thrown: [0.74, 1.5], flies: 0.36, planted: 1.9 };
/** The wheel of the valve, in the frame of the chest: where it is, and how far from its axis he holds it. */
export const WHEEL = { y: -0.2, plate: 0.18, z: 0.46, r: 0.24 };
/** The arm that holds the wheel, every 30 degrees from its fist at the bottom to its fist at the top: x and z of the arm, x and z of the forearm, then how far the shoulder comes forward, for the left one. Solved once for the skeleton of body.ts. */
const GRIP = [[-0.48, -0.24, -0.15, -0.11, -0.45], [-0.4, -0.18, -0.47, -0.37, -0.12], [-0.4, -0.05, -0.79, -0.67, 0], [-0.32, -0.16, -1.2, -0.65, 0], [-0.47, -0.26, -1.16, -0.77, 0]];
/** Both fists on the wheel, turned by `a` degrees: the left one that high above the axis, the right one that low. */
function crank(a: number, set: Set): void {
  for (const s of [1, -1]) { const u = Math.max(0, Math.min(3.999, (s * a + 60) / 30)), i = Math.floor(u), k = u - i, [ax, az, fx, fz, cy] = GRIP[i].map((v, j) => v + (GRIP[i + 1][j] - v) * k), l = s > 0 ? 'L' : 'R'; set(`arm${l}`, ax, s * az); set(`fore${l}`, fx, s * fz); set(`clav${l}`, 0, 0, s * cy); }
}

/** The left arm with its fist on a chain in front of him, every 20 cm from 10 cm under the chest joint: shoulder forward, x, z and turn of the arm, x and z of the forearm. Solved like GRIP. */
const REACH = [[-0.17, -0.37, -0.36, -0.02, -0.94, -0.63], [-0.01, -0.58, -0.47, 0, -1.09, -0.82], [-0.05, -0.74, -0.64, 0.07, -1.3, -0.73], [-0.07, -1.17, -0.73, 0.1, -1.19, -0.55], [-0.41, -1.63, -0.55, 0.15, -1.12, -0.3], [-0.45, -2.14, -0.45, 0.11, -0.58, -0.1]];
/** One fist at that height on the chain. `off`: how far it swings wide of it, on its way back up. */
function reach(s: 1 | -1, y: number, off: number, set: Set): void {
  const u = Math.max(0, Math.min(4.999, (y + 0.1) / 0.2)), i = Math.floor(u), k = u - i, [cy, ax, az, ay, fx, fz] = REACH[i].map((v, j) => v + (REACH[i + 1][j] - v) * k), l = s > 0 ? 'L' : 'R';
  set(`clav${l}`, 0, 0, s * cy); set(`arm${l}`, ax, s * (az + off * 0.5), s * ay); set(`fore${l}`, fx, s * (fz + off * 0.5));
}

/** An arm as REACH writes it. */
type Arm = readonly number[];
function lay(s: 1 | -1, [cy, ax, az, ay, fx, fz]: Arm, set: Set): void { const l = s > 0 ? 'L' : 'R'; set(`clav${l}`, 0, 0, s * cy); set(`arm${l}`, ax, s * az, s * ay); set(`fore${l}`, fx, s * fz); }
const between = (a: Arm, b: Arm, k: number): Arm => a.map((v, i) => v + (b[i] - v) * k);
/** Solved like GRIP, all written for the left arm. */
const LOW_BAR: Arm = [-0.38, -0.81, -0.19, 0, -0.64, -1.05], HIGH_BAR: Arm = [-0.04, -1.45, -0.46, 0.05, -0.02, -1.04], BANK: Arm = [0, -0.36, 0.47, -0.03, -1.83, 0.48], TRACE: Arm[] = [[-0.44, -0.07, 0.19, -0.05, 0, 0.3], [-0.19, -0.57, -0.42, -0.01, -0.86, -0.57], [-0.23, -0.16, 1.99, -0.03, -0.35, 0.93]];
const BRUSH: Arm = [-0.45, -0.96, -1.24, 0.27, -0.44, -0.27], SCOOP: Arm[] = [[-0.29, -0.57, -0.27, 0.01, -0.7, -0.18], [0, -0.51, 0.16, 0.06, -0.18, -1.57]], THROW: Arm[] = [[0, -0.21, 0.21, 0.06, -1.64, -0.06], [-0.35, -0.47, -0.37, 0.04, -0.68, -0.67]], PLANT: Arm = [0, 0.19, 0.21, 0.07, -1.62, -0.07];

export function celebrate(kind: Celebration, t: number, set: Set): Stance {
  const wide = [0.36, 0.08, 0, -0.36, -0.06, 0];
  switch (kind) {
    case 'hammer':
      if (t < 0.58) { set('spine', -0.16); set('chest', -0.26); set('head', -0.12); set('clavL', 0, 0.25); set('clavR', 0, -0.25); set('armL', -2.75, 0.2); set('armR', -2.75, -0.2); set('foreL', -0.7, -0.25); set('foreR', -0.7, 0.25); return { drop: 0.03, stiff: 11, feet: wide }; }
      // He stays down on the crack he made: only the head comes up, to the stands.
      set('hips', 0.62); set('spine', 0.42); set('chest', 0.36 + (t > 1.1 ? Math.sin(t * 5) * 0.03 : 0)); set('neck', -0.2); set('head', t < 1.1 ? 0.1 : -0.55); set('armL', -1.15, 0.12); set('armR', -1.15, -0.12); set('foreL', -0.15, -0.12); set('foreR', -0.15, 0.12); return { drop: 0.45, stiff: t < 1.1 ? 34 : 14, feet: [0.36, 0.34, 0, -0.32, -0.3, 0.04] };
    case 'stomp': {
      const beat = t < 0.95 ? 0 : 1, u = beat ? t - 0.95 : t, s = beat ? -1 : 1, up = beat ? 0.42 : 0.5;
      // He leans over what he just crushed and roars at the stands, both arms thrown back.
      if (t > 2.05) { const shake = Math.sin(t * 38) * 0.02; set('hips', 0.36); set('spine', 0.16); set('chest', 0.12 + shake); set('neck', -0.2); set('head', -0.5 + shake); set('clavL', 0, 0.1, 0.2); set('clavR', 0, -0.1, -0.2); set('armL', 0.6, 0.62); set('armR', 0.6, -0.62); set('foreL', -0.25); set('foreR', -0.25); return { drop: 0.24, stiff: 12, feet: [0.42, 0.14, 0, -0.42, 0.1, 0] }; }
      if (u < up) { const feet = [...wide], i = s > 0 ? 3 : 0; feet[i] *= 0.7; feet[i + 1] = 0.34; feet[i + 2] = 0.52; set('hips', -0.05, -s * 0.1); set('chest', -0.12, -s * 0.12); set('head', -0.05); set('armL', 0.1, 0.75); set('armR', 0.1, -0.75); set('foreL', -1.25, 0); set('foreR', -1.25, 0); return { drop: 0.05, stiff: 14, feet }; }
      set('hips', 0.3); set('spine', 0.2); set('chest', 0.18); set('head', -0.42); set('armL', 0.35, 0.6); set('armR', 0.35, -0.6); set('foreL', -0.5); set('foreR', -0.5); return { drop: 0.32, stiff: 32, feet: [0.42, 0.14, 0, -0.42, 0.1, 0] };
    }
    case 'pound': {
      // The chest he just beat, offered: both arms wide open.
      if (t > 1.72) { const shake = Math.sin(t * 38) * 0.015; set('spine', -0.12); set('chest', -0.26 + shake); set('neck', -0.12); set('head', -0.3 + shake); set('clavL', 0, 0.2); set('clavR', 0, -0.2); set('armL', -0.05, 1.42); set('armR', -0.05, -1.42); set('foreL', -0.3, 0.1); set('foreR', -0.3, -0.1); return { drop: 0.12, stiff: 15, feet: wide }; }
      const right = Math.floor((t - 0.24) / 0.36) % 2 === 0, hit = ((t + 0.12) % 0.36) < 0.2; set('chest', hit ? 0.06 : -0.2, 0, right ? 0.34 : -0.34); set('head', -0.15); set('spine', -0.05);
      const on = (l: boolean) => { const s = l ? 1 : -1, strike = l !== right && t > 0.24 && hit; set(l ? 'armL' : 'armR', strike ? -0.62 : 0.1, s * (strike ? 0.15 : 0.85)); set(l ? 'foreL' : 'foreR', strike ? -1.5 : -1.1, -s * (strike ? 1.45 : 0)); }; on(true); on(false);
      return { drop: 0.16, stiff: 27, feet: wide };
    }
    case 'flex':
      if (t < 0.35) { set('chest', 0.12); set('head', 0.2); set('armL', -0.2, 0.5); set('armR', -0.2, -0.5); set('foreL', -0.9); set('foreR', -0.9); return { drop: 0.16, stiff: 12, feet: wide }; }
      if (t < 1.4) { const turn = t < 0.95 ? 0.32 : -0.32; set('chest', -0.16, 0, turn); set('spine', -0.06, 0, turn * 0.5); set('head', -0.05, 0, turn * 1.3); set('clavL', 0, 0.2); set('clavR', 0, -0.2); set('armL', -0.1, 1.5); set('armR', -0.1, -1.5); set('foreL', -0.25, 1.95); set('foreR', -0.25, -1.95); return { drop: 0.12, stiff: 10, feet: wide }; }
      set('hips', 0.16); set('spine', 0.16); set('chest', 0.24 + Math.sin(t * 40) * 0.015); set('head', -0.3); set('clavL', 0, 0.2, -0.25); set('clavR', 0, -0.2, 0.25); set('armL', -0.5, 0.62); set('armR', -0.5, -0.62); set('foreL', -1.0, -1.05); set('foreR', -1.0, 1.05); return { drop: 0.27, stiff: 24, feet: wide };
    case 'stare':
      // No joy at all: bars the way with both forearms, the right one over the left, lifts the chin, then points.
      if (t < 1.35) { set('chest', -0.06); set('head', t < 0.7 ? 0.26 : -0.16); set('clavL', 0, 0, -0.45); set('clavR', 0, 0, 0.45); set('armL', -0.78, -0.29); set('foreL', -0.41, -0.98); set('armR', -1.01, 0.23); set('foreR', -0.64, 1.01); return { drop: 0.06, stiff: 9, feet: wide }; }
      set('chest', -0.04, 0, 0.3); set('head', -0.06, 0, -0.2); set('armR', -1.52, 0.02); set('foreR', -0.06); set('handR', 0.05); set('armL', 0.12, 0.35); set('foreL', -0.55, -0.1); return { drop: 0.1, stiff: 12, feet: wide };
    case 'fist':
      if (t < 0.55) { set('hips', 0.3); set('spine', 0.25); set('chest', 0.2, 0, -0.35); set('head', 0.15); set('armR', 0.35, -0.3); set('foreR', -1.9); set('armL', -0.45, 0.4); set('foreL', -1.2); return { drop: 0.34, stiff: 11, feet: wide }; }
      set('chest', -0.14, 0.05, 0.3); set('spine', -0.05); set('head', -0.32, 0, -0.1); set('clavR', 0, -0.35); set('armR', -2.95, -0.12); set('foreR', -0.2); set('armL', 0.2, 0.5); set('foreL', -1.15); return { drop: 0.1, stiff: t < 0.9 ? 30 : 16, feet: wide };
    case 'blows': {
      // The drop hammer of the dome: one knee, then three blows, each one slower to load and heavier than the last.
      const knee = { feet: [0.3, 0.3, 0, -0.24, -0.4, 0.1], tip: [0, 1.05] as [number, number] }, at = STRIKES.blows.at, next = at.findIndex((a) => t < a - 0.1);
      const down = (stiff: number, lean: number): Stance => { set('hips', 0.5 * lean); set('spine', 0.42 * lean); set('chest', 0.4 * lean, 0, 0.34 * lean); set('armR', -1.05, -0.05); set('foreR', -0.12, 0.05); set('armL', -0.55, 0.3); set('foreL', -1.1, -0.5); return { drop: 0.47, stiff, ...knee }; };
      if (next < 0 && t > 2.75) { set('hips', 0.06); set('spine', 0.02); set('chest', -0.1, 0, 0.06); set('neck', -0.08); set('head', -0.3); set('armL', -0.62, 0.22); set('foreL', -0.85, -0.35); set('armR', 0.12, -0.42); set('foreR', -0.5, 0); return { drop: 0.47, stiff: 9, ...knee }; }
      const last = next < 0 ? 2 : next - 1;
      if (last >= 0 && t < at[last] + (last < 2 ? 0.16 : 1)) { set('head', last < 2 ? 0.05 : 0.2); return down(36, 1.12); }
      if (next < 0) { set('head', 0); return down(36, 1.12); }
      const far = [0.6, 0.85, 1.15][next]; set('hips', 0.12); set('spine', -0.05 * far); set('chest', -0.16 * far, 0, -0.4 * far); set('head', 0.05, 0, 0.3 * far); set('clavR', 0, -0.25 * far); set('armR', -2.1 - 0.6 * far, -0.3); set('foreR', -1.35 + 0.35 * far, 0.1); set('armL', -0.6, 0.35); set('foreL', -1.0, -0.4);
      return { drop: 0.45, stiff: [17, 13, 9.5][next], ...knee };
    }
    case 'valve': {
      // The boiler he was built on: he fights the wheel on his own chest, it gives, and the pressure leaves through the shoulders.
      const feet = [0.42, 0.06, 0, -0.42, -0.2, 0];
      if (t < GIVES) {
        const turn = 45 - 22 * ease(0.5, 0.72, t) - 26 * ease(0.98, 1.2, t) - 57 * ease(1.44, 1.6, t), strain = Math.max(ease(0.5, 0.6, t) * (1 - ease(0.86, 0.95, t)), ease(0.98, 1.08, t)), shake = Math.sin(t * 55) * 0.025 * strain, side = turn / 45;
        crank(turn + shake * 60, set); set('hips', -0.02 + 0.03 * strain); set('spine', 0.06, 0, -0.1 * side); set('chest', 0.06 + 0.1 * strain + shake, -0.12 * side, -0.1 * side); set('neck', 0.05); set('head', 0.22 + shake, 0.08 * side); return { drop: 0.08 + 0.06 * strain, stiff: t < 0.4 ? 14 : 24, feet };
      }
      const hiss = Math.sin(t * 46) * 0.018 * (1 - ease(2.4, 2.9, t)); set('hips', 0.02); set('spine', -0.06); set('chest', -0.16 + hiss); set('neck', -0.05); set('head', -0.14 + hiss); set('clavL', 0, 0.1, 0.25); set('clavR', 0, -0.1, -0.25); set('armL', 0.62, 0.5); set('armR', 0.62, -0.5); set('foreL', -0.22, 0.08); set('foreR', -0.22, -0.08); return { drop: 0.1, stiff: t < 1.9 ? 24 : 12, feet };
    }
    case 'anchor': {
      // The shipyard: he hauls the chain down hand over hand, looks up, lets go. What he was holding up there comes down beside him.
      const feet = [0.4, 0.12, 0, -0.4, -0.14, 0], land = ANCHOR.lands;
      if (t < ANCHOR.goes) {
        let right = TOP, left = LOW, off = 0, turn = 0, pull = 0;
        HAULS.forEach(([a, b], i) => { if (t < a) return; const k = ease(a, b, t), down = TOP + (LOW - TOP) * k, up = LOW + (TOP - LOW) * k, swing = Math.sin(k * Math.PI); [right, left] = i % 2 ? [up, down] : [down, up]; off = (i % 2 ? -1 : 1) * swing; turn = (i % 2 ? 1 : -1) * (k - 0.5); pull = swing; });
        reach(1, left, Math.max(0, off), set); reach(-1, right, Math.max(0, -off), set); const strain = Math.sin(t * 52) * 0.018 * pull;
        set('hips', 0.02 + 0.1 * pull); set('spine', 0.04 * pull, 0, 0.1 * turn); set('chest', -0.02 + 0.08 * pull + strain, 0, 0.12 * turn); set('neck', -0.08); set('head', -0.16 + 0.14 * pull); return { drop: 0.07 + 0.13 * pull, stiff: t < 0.2 ? 15 : 26, feet };
      }
      if (t < land) { set('spine', -0.1); set('chest', -0.16); set('neck', -0.14); set('head', -0.34, 0, 0.35); set('clavL', 0, 0.15); set('clavR', 0, -0.15); set('armL', -1.25, 0.95); set('armR', -1.25, -0.95); set('foreL', -0.55); set('foreR', -0.55); return { drop: 0.05, stiff: 22, feet }; }
      if (t < land + 0.3) { set('hips', 0.14); set('spine', 0.1); set('chest', 0.12); set('head', -0.1, 0, 0.3); set('armL', -0.1, 0.62); set('armR', -0.1, -0.62); set('foreL', -0.6); set('foreR', -0.6); return { drop: 0.22, stiff: 34, feet }; }
      // One hand on it, as on the shoulder of an old friend.
      set('hips', 0, -0.05); set('spine', -0.02, -0.05); set('chest', -0.08, -0.06, 0.05); set('neck', -0.05); set('head', -0.1, 0.05, -0.1); set('armL', -0.11, 0.3, -0.06); set('foreL', -0.8, 0.67); set('armR', 0.14, -0.5); set('foreR', -0.75, 0.85); return { drop: 0.06, stiff: 12, feet };
    }
    case 'lights': {
      // The night shift: he finds the switch above him, looks at the stands, and puts them out.
      const feet = [0.34, 0.05, 0, -0.34, -0.05, 0], off = STRIKES.lights.at[0];
      if (t < off - 0.1) { const up = ease(0.05, 0.6, t); set('chest', -0.08 * up, 0.04, 0.12 * up); set('head', 0.12 - 0.1 * up, 0, -0.1); set('clavR', 0, -0.3 * up); set('armR', -2.75 * up, -0.16); set('foreR', -0.5 + 0.3 * up, 0.05); set('armL', 0.08, 0.22); set('foreL', -0.3); return { drop: 0.04, stiff: 11, feet }; }
      set('hips', 0.06); set('spine', 0.06); set('chest', 0.1, 0, -0.12); set('neck', 0.04); set('head', t < 2.1 ? 0.3 : 0.06, 0, t < 2.1 ? 0.1 : 0.12); set('clavR', 0, 0.08); set('armR', 0.1, -0.24); set('foreR', -1.0, 0.1); set('armL', 0.08, 0.26); set('foreL', -0.4, -0.05); return { drop: 0.1, stiff: t < off + 0.3 ? 38 : 9, feet };
    }
    case 'ice': {
      // One heel, once. Then nothing moves any more, not even a breath.
      const hit = STRIKES.ice.at[0];
      if (t < hit - 0.1) { const up = ease(0.12, 0.45, t); set('hips', -0.04 * up, 0.05 * up); set('chest', -0.06 * up); set('head', 0.16 * up); set('armL', 0.05, 0.2 + 0.15 * up); set('armR', 0.05, -0.2 - 0.15 * up); set('foreL', -0.3); set('foreR', -0.3); return { drop: 0.03, stiff: 15, feet: [0.2, 0, 0, -0.17, 0.3 * up, 0.62 * up] }; }
      set('spine', -0.03); set('chest', -0.07); set('neck', -0.03); set('head', -0.1); set('clavL', 0, 0, 0.12); set('clavR', 0, 0, -0.12); set('armL', 0.16, 0.17); set('armR', 0.16, -0.17); set('foreL', -0.12); set('foreR', -0.12); return { drop: t < hit + 0.22 ? 0.12 : 0.03, stiff: t < hit + 0.22 ? 34 : 16, feet: [0.2, 0, 0, -0.17, 0.2, 0] };
    }
    case 'gate': {
      // The bastion: both forearms shut in front of the face, two rams on the door, then he throws it open himself.
      const [shut, ram, open] = STRIKES.gate.at, feet = [0.42, 0.14, 0, -0.42, -0.12, 0];
      if (t < shut - 0.12) { set('spine', -0.04); set('chest', -0.1); set('head', 0.05); set('armL', -0.7, 0.85); set('armR', -0.7, -0.85); set('foreL', -1.7, 0.2); set('foreR', -1.7, -0.2); return { drop: 0.06, stiff: 14, feet }; }
      if (t < open - 0.08) {
        const jolt = Math.max(0, 1 - Math.abs(t - ram) / 0.12), load = ease(open - 0.42, open - 0.12, t), shake = Math.sin(t * 58) * 0.02 * load;
        for (const s of [1, -1] as const) { const l = s > 0 ? 'L' : 'R'; set(`clav${l}`, 0, 0, -0.48 * s); set(`arm${l}`, -0.94, -0.4 * s, 0.02 * s); set(`fore${l}`, -1.93, -0.42 * s); }
        set('hips', 0.1 + 0.1 * load - 0.12 * jolt); set('spine', 0.08 + 0.1 * load); set('chest', 0.06 + 0.12 * load - 0.14 * jolt + shake); set('head', 0.14 + 0.1 * load); return { drop: 0.16 + 0.12 * load + 0.05 * jolt, stiff: jolt ? 40 : 26, feet };
      }
      const roar = Math.sin(t * 40) * 0.016 * (1 - ease(2.4, 3, t)); set('hips', -0.02); set('spine', -0.08); set('chest', -0.2 + roar); set('neck', -0.1); set('head', -0.2 + roar); set('clavL', 0, 0.12, 0.3); set('clavR', 0, -0.12, -0.3); set('armL', 0.12, 1.4); set('armR', 0.12, -1.4); set('foreL', -0.2, 1.42); set('foreR', -0.2, -1.42); return { drop: 0.14, stiff: t < open + 0.3 ? 40 : 14, feet };
    }
    case 'shutter': {
      // The door closes behind him. He does not move, his forearms shut like two blades of steel, open again, and it is over.
      const feet = [0.2, 0.02, 0, -0.2, -0.02, 0], { shut, opens } = DOOR;
      if (t > shut - 0.09 && t < opens) { set('spine', 0.02); set('chest', 0.03); set('head', 0.12); lay(1, LOW_BAR, set); lay(-1, HIGH_BAR, set); return { drop: 0.06, stiff: 46, feet }; }
      // Before, he looks at nobody. After, he listens to it over his shoulder.
      const after = ease(opens + 0.25, opens + 0.7, t); set('chest', -0.04, 0, 0.24 * after); set('spine', -0.02, 0, 0.1 * after); set('neck', 0.02, 0, 0.18 * after); set('head', 0.2 - 0.22 * after, 0, 0.62 * after); set('armL', 0.1, 0.16); set('armR', 0.1, -0.16); set('foreL', -0.2); set('foreR', -0.2); return { drop: 0.02, stiff: t > shut && t < opens + 0.2 ? 34 : 11, feet };
    }
    case 'angle': {
      // One arm draws the line, the other one is the wall it comes off.
      const feet = [0.4, 0.1, 0, -0.34, -0.1, 0], { from, hit, out } = LINE, low = ease(0.05, from - 0.05, t), draw = ease(from, hit, t), up = ease(hit, out + 0.1, t), jolt = Math.max(0, 1 - Math.abs(t - hit - 0.03) / 0.09);
      lay(-1, up ? between(TRACE[1], TRACE[2], up) : between(TRACE[0], TRACE[1], draw), set); lay(1, between([0, 0.1, 0.2, 0, -0.4, 0], BANK, ease(0.1, 0.5, t)), set);
      set('hips', 0.02, 0.06 * low * (1 - draw)); set('spine', 0.02, -0.04 * up); set('chest', 0.06 * (1 - up) - 0.06 * up, -0.06 * jolt, -0.22 * low * (1 - draw) + 0.12 * draw * (1 - up)); set('neck', -0.04 * up); set('head', 0.12 * low * (1 - draw) - 0.22 * up, 0, -0.35 * low * (1 - draw) + 0.4 * draw * (1 - up) - 0.35 * up); return { drop: 0.1 + 0.05 * (1 - up), stiff: t < from ? 14 : t < out + 0.3 ? 28 : 12, feet };
    }
    case 'stoke': {
      // The blast furnace: two loads of coal, then the fire is in him.
      const feet = [0.42, 0.16, 0, -0.4, -0.16, 0], { thrown, planted } = COAL;
      if (t < planted) {
        const n = t < thrown[0] + 0.24 ? 0 : 1, bite = STRIKES.stoke.at[n], load = ease(bite + 0.06, thrown[n], t), back = n ? 0 : ease(thrown[0] + 0.08, thrown[0] + 0.24, t), k = load * (1 - back);
        lay(1, between(SCOOP[0], THROW[0], k), set); lay(-1, between(SCOOP[1], THROW[1], k), set); const heave = Math.sin(Math.PI * load);
        set('hips', 0.36 - 0.3 * k); set('spine', 0.24 - 0.22 * k); set('chest', 0.18 - 0.2 * k, -0.06 * heave, -0.16 + 0.56 * k); set('head', 0.05 - 0.05 * k, 0, 0.3 * k); return { drop: 0.36 - 0.22 * k, stiff: load > 0 && load < 1 ? 26 : 19, feet };
      }
      const breath = Math.sin(t * 4.2) * 0.035; set('hips', -0.02); set('spine', -0.05); set('chest', -0.16 + breath, 0, -0.06); set('neck', -0.06); set('head', -0.16 + breath * 0.5); lay(-1, PLANT, set); set('clavL', 0, 0.06, 0.2); set('armL', 0.2, 0.62); set('foreL', -0.7, 0.05); return { drop: 0.08, stiff: t < STRIKES.stoke.at[2] + 0.1 ? 24 : 12, feet };
    }
    case 'dust': {
      // The rookie. Was that him? He looks left, looks right, brushes the dust off, and then it dawns on him.
      const [one, two] = STRIKES.dust.at, up = two + 0.32, feet = [0.28, 0.04, 0, -0.28, -0.04, 0];
      if (t < up) {
        const side = t < 0.36 ? 0.75 : t < 0.76 ? -0.75 : t < one + 0.2 ? 0.5 : -0.5, shrug = ease(0.05, 0.2, t) * (1 - ease(0.62, 0.78, t));
        set('chest', 0.02, 0, side * 0.2); set('neck', 0, 0, side * 0.35); set('head', t < 0.76 ? 0 : 0.24, 0, side * 0.75);
        for (const s of [1, -1] as const) { const at = s < 0 ? one : two, k = ease(at - 0.26, at - 0.12, t) * (1 - ease(at + 0.14, at + 0.3, t)), flick = Math.sin(Math.max(0, Math.min(1, (t - at + 0.06) / 0.18)) * Math.PI) * 0.35, rest: Arm = [0, -0.12 - 0.25 * shrug, 0.24 + 0.4 * shrug, 0, -0.5 - 0.7 * shrug, 0.35 * shrug], a = [...between(rest, BRUSH, k)]; a[4] -= flick * k; a[5] += flick * 1.4 * k; lay(s, a, set); }
        return { drop: 0.04 + 0.03 * shrug, stiff: t < 0.76 ? 17 : 24, feet };
      }
      // Both boots stay down, only just.
      const hop = Math.abs(Math.sin((t - up) * 7)) * (1 - ease(2.5, 3, t)); set('spine', -0.06); set('chest', -0.16); set('neck', -0.08); set('head', -0.26, 0.05 * Math.sin((t - up) * 7)); set('clavL', 0, 0.3); set('clavR', 0, -0.3); set('armL', -0.12, 2.28); set('armR', -0.12, -2.28); set('foreL', -0.25 - 0.15 * hop, 0.1); set('foreR', -0.25 - 0.15 * hop, -0.1); return { drop: 0.02 + 0.12 * hop, stiff: 24, feet };
    }
  }
}

/** Steps of play before the gesture starts: enough to stand up straight, and at most this long to stop running. */
const SETTLE = { least: 10, most: 18 };
/** What the scorer shows, `t` steps after the goal. Whatever he was doing is over: no tackle, no fall, no ball under the arm. The rules still let him slide to a stop. */
export function acclaimed(t: number, speed: number, lift: number, cheering: boolean): 'air' | 'run' | 'cheer' {
  if (cheering) return 'cheer'; if (lift > 0.05 && t < SETTLE.most) return 'air';
  return t < (speed > 0.6 ? SETTLE.most : SETTLE.least) ? 'run' : 'cheer';
}
