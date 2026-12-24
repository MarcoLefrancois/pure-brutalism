import type { Bone } from './body';

/** Slow to load, sudden to strike, then held: weight reads in the contrast. Both boots stay on the concrete. */
export type Celebration = 'hammer' | 'stomp' | 'pound' | 'flex' | 'stare' | 'fist';
export const CELEBRATIONS: Record<string, Celebration[]> = {
  Tank: ['hammer', 'stomp', 'flex'], Enforcer: ['pound', 'stomp', 'hammer'], Disruptor: ['stare', 'fist', 'stomp'],
  Playmaker: ['stare', 'fist', 'flex'], Striker: ['fist', 'pound', 'flex', 'hammer'], Goalkeeper: ['pound', 'hammer', 'stare'],
};
/** Instants, in seconds, when something strikes: the floor, or a fist on the chest plate. `by`: what strikes it, each time. */
export const STRIKES: Record<Celebration, { at: number[]; floor: boolean; by: Bone[][] }> = {
  hammer: { at: [0.74], floor: true, by: [['handL', 'handR']] }, stomp: { at: [0.62, 1.5], floor: true, by: [['footR'], ['footL']] }, pound: { at: [0.42, 0.78, 1.14, 1.5], floor: false, by: [['handR'], ['handL'], ['handR'], ['handL']] },
  flex: { at: [1.45], floor: false, by: [[]] }, stare: { at: [], floor: false, by: [] }, fist: { at: [], floor: false, by: [] },
};
type Set = (n: Bone, x: number, z?: number, y?: number) => void;
export interface Stance { drop: number; stiff: number; feet: number[] }

export function celebrate(kind: Celebration, t: number, set: Set): Stance {
  const wide = [0.36, 0.08, 0, -0.36, -0.06, 0];
  /** Chin up, chest open, arms out and loaded. */
  const roar = (stiff = 13): Stance => {
    const shake = Math.sin(t * 38) * 0.02; set('spine', -0.1); set('chest', -0.24 + shake); set('neck', -0.1); set('head', -0.24 + shake); set('clavL', 0, 0.16); set('clavR', 0, -0.16);
    set('armL', 0.2, 0.62); set('armR', 0.2, -0.62); set('foreL', -1.0, 0.1); set('foreR', -1.0, -0.1); return { drop: 0.17, stiff, feet: wide };
  };
  switch (kind) {
    case 'hammer':
      if (t < 0.58) { set('spine', -0.16); set('chest', -0.26); set('head', -0.12); set('clavL', 0, 0.25); set('clavR', 0, -0.25); set('armL', -2.75, 0.2); set('armR', -2.75, -0.2); set('foreL', -0.7, -0.25); set('foreR', -0.7, 0.25); return { drop: 0.03, stiff: 11, feet: wide }; }
      if (t < 1.5) { set('hips', 0.62); set('spine', 0.42); set('chest', 0.36); set('neck', -0.2); set('head', t < 1.1 ? 0.1 : -0.55); set('armL', -1.15, 0.12); set('armR', -1.15, -0.12); set('foreL', -0.15, -0.12); set('foreR', -0.15, 0.12); return { drop: 0.45, stiff: 34, feet: [0.36, 0.34, 0, -0.32, -0.3, 0.04] }; }
      return roar(9);
    case 'stomp': {
      const beat = t < 0.95 ? 0 : 1, u = beat ? t - 0.95 : t, s = beat ? -1 : 1, up = beat ? 0.42 : 0.5;
      if (t > 2.05) return roar(10);
      if (u < up) { const feet = [...wide], i = s > 0 ? 3 : 0; feet[i] *= 0.7; feet[i + 1] = 0.34; feet[i + 2] = 0.52; set('hips', -0.05, -s * 0.1); set('chest', -0.12, -s * 0.12); set('head', -0.05); set('armL', 0.1, 0.75); set('armR', 0.1, -0.75); set('foreL', -1.25, 0); set('foreR', -1.25, 0); return { drop: 0.05, stiff: 14, feet }; }
      set('hips', 0.3); set('spine', 0.2); set('chest', 0.18); set('head', -0.42); set('armL', 0.35, 0.6); set('armR', 0.35, -0.6); set('foreL', -0.5); set('foreR', -0.5); return { drop: 0.32, stiff: 32, feet: [0.42, 0.14, 0, -0.42, 0.1, 0] };
    }
    case 'pound': {
      if (t > 1.72) return roar(17);
      const right = Math.floor((t - 0.24) / 0.36) % 2 === 0, hit = ((t + 0.12) % 0.36) < 0.2; set('chest', hit ? 0.06 : -0.2, 0, right ? 0.34 : -0.34); set('head', -0.15); set('spine', -0.05);
      const on = (l: boolean) => { const s = l ? 1 : -1, strike = l !== right && t > 0.24 && hit; set(l ? 'armL' : 'armR', strike ? -0.62 : 0.1, s * (strike ? 0.15 : 0.85)); set(l ? 'foreL' : 'foreR', strike ? -1.5 : -1.1, -s * (strike ? 1.45 : 0)); }; on(true); on(false);
      return { drop: 0.16, stiff: 27, feet: wide };
    }
    case 'flex':
      if (t < 0.35) { set('chest', 0.12); set('head', 0.2); set('armL', -0.2, 0.5); set('armR', -0.2, -0.5); set('foreL', -0.9); set('foreR', -0.9); return { drop: 0.16, stiff: 12, feet: wide }; }
      if (t < 1.4) { const turn = t < 0.95 ? 0.32 : -0.32; set('chest', -0.16, 0, turn); set('spine', -0.06, 0, turn * 0.5); set('head', -0.05, 0, turn * 1.3); set('clavL', 0, 0.2); set('clavR', 0, -0.2); set('armL', -0.1, 1.5); set('armR', -0.1, -1.5); set('foreL', -0.25, 1.95); set('foreR', -0.25, -1.95); return { drop: 0.12, stiff: 10, feet: wide }; }
      set('hips', 0.16); set('spine', 0.16); set('chest', 0.24 + Math.sin(t * 40) * 0.015); set('head', -0.3); set('clavL', 0, 0.2, -0.25); set('clavR', 0, -0.2, 0.25); set('armL', -0.5, 0.62); set('armR', -0.5, -0.62); set('foreL', -1.0, -1.05); set('foreR', -1.0, 1.05); return { drop: 0.27, stiff: 24, feet: wide };
    case 'stare':
      // No joy at all: turns, folds the arms, lifts the chin, then points.
      if (t < 1.35) { set('chest', -0.1); set('head', t < 0.7 ? 0.26 : -0.16); set('armL', -0.55, 0.12); set('armR', -0.62, -0.12); set('foreL', -1.15, -1.25); set('foreR', -1.05, 1.3); return { drop: 0.06, stiff: 9, feet: wide }; }
      set('chest', -0.04, 0, 0.3); set('head', -0.06, 0, -0.2); set('armR', -1.52, 0.02); set('foreR', -0.06); set('handR', 0.05); set('armL', 0.12, 0.35); set('foreL', -0.55, -0.1); return { drop: 0.1, stiff: 12, feet: wide };
    case 'fist':
      if (t < 0.55) { set('hips', 0.3); set('spine', 0.25); set('chest', 0.2, 0, -0.35); set('head', 0.15); set('armR', 0.35, -0.3); set('foreR', -1.9); set('armL', -0.45, 0.4); set('foreL', -1.2); return { drop: 0.34, stiff: 11, feet: wide }; }
      set('chest', -0.14, 0.05, 0.3); set('spine', -0.05); set('head', -0.32, 0, -0.1); set('clavR', 0, -0.35); set('armR', -2.95, -0.12); set('foreR', -0.2); set('armL', 0.2, 0.5); set('foreL', -1.15); return { drop: 0.1, stiff: t < 0.9 ? 30 : 16, feet: wide };
  }
}

/** Steps of play before the gesture starts: enough to stand up straight, and at most this long to stop running. */
const SETTLE = { least: 10, most: 18 };
/** What the scorer shows, `t` steps after the goal. Whatever he was doing is over: no tackle, no fall, no ball under the arm. The rules still let him slide to a stop. */
export function acclaimed(t: number, speed: number, lift: number, cheering: boolean): 'air' | 'run' | 'cheer' {
  if (cheering) return 'cheer'; if (lift > 0.05 && t < SETTLE.most) return 'air';
  return t < (speed > 0.6 ? SETTLE.most : SETTLE.least) ? 'run' : 'cheer';
}
