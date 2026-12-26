import type { Bone } from './body';

/** Slow to load, sudden to strike, then held: weight reads in the contrast. A boot or a knee stays on the concrete. Each one ends in a pose of its own. */
export type Trade = 'hammer' | 'stomp' | 'pound' | 'flex' | 'stare' | 'fist';
/** Those that belong to one man. */
export type Signature = 'blows' | 'valve';
export type Celebration = Trade | Signature;
/** It goes with the man, not with the poster: when he retires, nobody inherits it. */
export const SIGNATURES: Partial<Record<string, Signature>> = { Mercer: 'valve', Morozov: 'blows' };
export const CELEBRATIONS: Record<string, Trade[]> = {
  Tank: ['hammer', 'stomp', 'flex'], Enforcer: ['pound', 'stomp', 'hammer'], Disruptor: ['stare', 'fist', 'stomp'],
  Playmaker: ['stare', 'fist', 'flex'], Striker: ['fist', 'pound', 'flex', 'hammer'], Goalkeeper: ['pound', 'hammer', 'stare'],
};
/** Instants, in seconds, when something strikes: the floor, or a fist on the chest plate. `by`: what strikes it, each time. `power`: how hard, 1 when it is not said. */
export const STRIKES: Record<Celebration, { at: number[]; floor: boolean; by: Bone[][]; power?: number[] }> = {
  hammer: { at: [0.74], floor: true, by: [['handL', 'handR']] }, stomp: { at: [0.62, 1.5], floor: true, by: [['footR'], ['footL']] }, pound: { at: [0.42, 0.78, 1.14, 1.5], floor: false, by: [['handR'], ['handL'], ['handR'], ['handL']] },
  flex: { at: [1.45], floor: false, by: [[]] }, stare: { at: [], floor: false, by: [] }, fist: { at: [], floor: false, by: [] },
  blows: { at: [0.7, 1.3, 2.12], floor: true, by: [['handR'], ['handR'], ['handR']], power: [0.6, 1, 1.6] }, valve: { at: [0.5, 0.98, 1.62], floor: false, by: [[], [], []], power: [0.25, 0.45, 1] },
};
type Set = (n: Bone, x: number, z?: number, y?: number) => void;
/** `feet`: x, z and height of the left boot, then of the right one. `tip`: how far each one points down, for a man on one knee. */
export interface Stance { drop: number; stiff: number; feet: number[]; tip?: [number, number] }
/** Steam out of his shoulders, from one instant to another, in seconds. */
export const STEAM: Partial<Record<Celebration, [from: number, to: number]>> = { valve: [1.62, 2.75] };
/** When the wheel of the valve gives. */
export const GIVES = 1.62;
/** The wheel of the valve, in the frame of the chest: where it is, and how far from its axis he holds it. */
export const WHEEL = { y: -0.2, plate: 0.18, z: 0.46, r: 0.24 };
/** The arm that holds the wheel, every 30 degrees from its fist at the bottom to its fist at the top: x and z of the arm, x and z of the forearm, then how far the shoulder comes forward, for the left one. Solved once for the skeleton of body.ts. */
const GRIP = [[-0.48, -0.24, -0.15, -0.11, -0.45], [-0.4, -0.18, -0.47, -0.37, -0.12], [-0.4, -0.05, -0.79, -0.67, 0], [-0.32, -0.16, -1.2, -0.65, 0], [-0.47, -0.26, -1.16, -0.77, 0]];
/** Both fists on the wheel, turned by `a` degrees: the left one that high above the axis, the right one that low. */
function crank(a: number, set: Set): void {
  for (const s of [1, -1]) { const u = Math.max(0, Math.min(3.999, (s * a + 60) / 30)), i = Math.floor(u), k = u - i, [ax, az, fx, fz, cy] = GRIP[i].map((v, j) => v + (GRIP[i + 1][j] - v) * k), l = s > 0 ? 'L' : 'R'; set(`arm${l}`, ax, s * az); set(`fore${l}`, fx, s * fz); set(`clav${l}`, 0, 0, s * cy); }
}
const ease = (a: number, b: number, t: number) => { const v = Math.max(0, Math.min(1, (t - a) / (b - a))); return v * v * (3 - 2 * v); };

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
  }
}

/** Steps of play before the gesture starts: enough to stand up straight, and at most this long to stop running. */
const SETTLE = { least: 10, most: 18 };
/** What the scorer shows, `t` steps after the goal. Whatever he was doing is over: no tackle, no fall, no ball under the arm. The rules still let him slide to a stop. */
export function acclaimed(t: number, speed: number, lift: number, cheering: boolean): 'air' | 'run' | 'cheer' {
  if (cheering) return 'cheer'; if (lift > 0.05 && t < SETTLE.most) return 'air';
  return t < (speed > 0.6 ? SETTLE.most : SETTLE.least) ? 'run' : 'cheer';
}
