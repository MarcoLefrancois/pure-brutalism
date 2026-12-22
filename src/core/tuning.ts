/** Every feel-related number. Units: metres, seconds, ticks (60 per second). */
export const defaultTuning = {
  runSpeed: 8.5,
  sprintSpeed: 11.5,
  /** Launch and braking of a body of mass 1. At 70 everyone hit top speed in 0.12 s and felt like foam. */
  accel: 34,
  brake: 44,
  /** Deceleration of a body sliding on concrete. */
  slide: 46,
  shotSpeed: 34,
  lobSpeed: 23,
  lobLift: 9,
  ballDrag: 0.55,
  wallBounce: 0.76,
  pylonBounce: 1.02,
  curve: 46,
  tackleSpeed: 17,
  chargeSpeed: 22,
  knockback: 13,
  heavyKnockback: 22,
  /** Design sheet: 35 ms standard, 75 ms heavy. */
  hitstopTicks: 2,
  heavyHitstopTicks: 5,
  downTicks: 50,
  heavyDownTicks: 80,
  /** Points. An injury (next slice) will be worth half a goal. */
  goalPoints: 10,
  pylonPoints: 2,
  halfSeconds: 90,
};
export type Tuning = typeof defaultTuning;
