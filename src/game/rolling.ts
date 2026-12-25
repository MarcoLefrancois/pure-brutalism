/** Metres per second under which a loose ball trails. Above `gone` it is a throw, and a throw makes no noise on the floor. */
const TRAILS = 8, GONE = 11;
/** How loud a loose ball rolls, 0 to 1, from its speed and its height. */
export const rolling = (speed: number, z: number): number => (z < 0.12 && speed < GONE ? (speed / 26) * Math.min(1, (GONE - speed) / (GONE - TRAILS)) : 0);
