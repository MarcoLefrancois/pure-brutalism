/** Which button does what, on the keyboard and mouse and on the gamepad. No page here: the list on screen is in keys.ts. */
export type Device = 'keys' | 'pad';
/** `auto`: whatever was used last. Otherwise the other one is out of the match. */
export type Play = 'auto' | Device;
export const ACTS = ['up', 'down', 'left', 'right', 'pass', 'shoot', 'sprint', 'switch', 'link', 'bench', 'camera', 'pause'] as const;
export type Act = (typeof ACTS)[number];
/** Keys by physical place (event.code), Mouse0 to Mouse4, and B0 to B31 for the buttons of a gamepad. */
export type Map12 = Record<Act, string[]>;
export type Binds = Record<Device, Map12>;
export const LABELS: Record<Act, string> = { up: 'Up', down: 'Down', left: 'Left', right: 'Right', pass: 'Pass, slide', shoot: 'Shoot, tackle', sprint: 'Sprint', switch: 'Switch player', link: 'Link-Up', bench: 'Bench', camera: 'Camera', pause: 'Pause' };
/** The stick and the cross move the man on a gamepad: only the rest is chosen. */
export const CHOSEN: Record<Device, readonly Act[]> = { keys: ACTS, pad: ACTS.slice(4) };

export const defaults = (): Binds => ({
  keys: { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], pass: ['Space', 'Mouse0'], shoot: ['KeyJ', 'KeyF', 'Mouse2'], sprint: ['ShiftLeft', 'ShiftRight'], switch: ['KeyQ'], link: ['KeyE'], bench: ['KeyB'], camera: ['KeyC'], pause: ['KeyP'] },
  pad: { up: [], down: [], left: [], right: [], pass: ['B0'], shoot: ['B2'], sprint: ['B1', 'B7'], switch: ['B4', 'B6'], link: ['B3'], bench: ['B8'], camera: [], pause: ['B9'] },
});

/** Escape always pauses. With Control held, a W closes the page. The rest belongs to the browser or to the machine. */
const REFUSED = /^(Escape|Control.*|Meta.*|Alt.*|OS.*|ContextMenu|F\d+|Tab|CapsLock|PrintScreen|Unidentified|)$/;
/** The mouse plays, but the three calls outside of play stay on real keys. */
export const takes = (device: Device, act: Act, code: string): boolean => (device === 'pad' ? /^B([0-9]|[12]\d|3[01])$/.test(code) : !/^B\d+$/.test(code) && !REFUSED.test(code) && !(code.startsWith('Mouse') && ['bench', 'camera', 'pause'].includes(act)));

/** One button, one act. Whoever loses his only button gets the one that was just freed. Undefined when there is none to give. */
export function rebind(map: Map12, act: Act, code: string): Map12 | undefined {
  const had = map[act], out = Object.fromEntries(ACTS.map((a) => [a, a === act ? [code] : map[a].filter((c) => c !== code)])) as Map12;
  for (const a of ACTS) if (!out[a].length && map[a].length) { if (!had.length) return undefined; out[a] = [had[0]]; }
  return out;
}
/** What the browser kept, or the defaults: a file changed by hand never leaves a man without his buttons. */
export function honestBinds(o: unknown): Binds {
  const own = defaults(), kept = o as Partial<Record<Device, Partial<Record<Act, unknown>>>> | undefined;
  for (const d of ['keys', 'pad'] as const) {
    const seen = new Set<string>(), map = {} as Map12;
    for (const a of ACTS) { const l = kept?.[d]?.[a]; map[a] = Array.isArray(l) ? l.filter((c): c is string => typeof c === 'string' && takes(d, a, c) && !seen.has(c) && !!seen.add(c)).slice(0, 4) : []; }
    if (CHOSEN[d].every((a) => map[a].length || !own[d][a].length)) own[d] = map;
  }
  return own;
}
export const honestPlay = (o: unknown): Play => (o === 'pad' || o === 'keys' ? o : 'auto');

const SONY = ['Cross', 'Circle', 'Square', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options', 'L3', 'R3', 'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'PS', 'Touchpad'];
const XBOX = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS', 'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'Xbox'];
const MOUSE = ['Left click', 'Middle click', 'Right click', 'Mouse 4', 'Mouse 5'];
export const isSony = (id = ''): boolean => /054c|dualsense|dualshock/i.test(id);
/** What is written on the button. `pad`: the name the gamepad gives itself. */
export function nameOf(code: string, pad = ''): string {
  if (/^B\d+$/.test(code)) { const n = Number(code.slice(1)); return (isSony(pad) ? SONY : XBOX)[n] ?? `Button ${n + 1}`; }
  if (code.startsWith('Mouse')) return MOUSE[Number(code.slice(5))] ?? code;
  return code.replace(/^(Key|Digit)/, '').replace(/^Numpad/, 'Num ').replace(/^Arrow(.+)/, '$1 arrow').replace(/(Left|Right)$/, (s, _, at) => (at ? '' : s)).replace(/([a-z])([A-Z])/g, '$1 $2');
}
/** What goes back in every menu, as short as it is printed: it fits on the button. */
export const backMark = (pad = ''): string => (isSony(pad) ? '○' : 'B');
export const namesOf = (l: readonly string[], pad = ''): string => [...new Set(l.map((c) => nameOf(c, pad)))].join(' or ') || 'Not set';

/** Rest, and the tilt that is already full speed: a thumb that has gone three quarters of the way means "run". Closer to an axis than `straight`, it is on it. */
export const TILT = { rest: 0.15, full: 0.75, least: 0.25, straight: 0.14 };
/** A stick never comes back to a true zero, and the rules read any sideways push as a choice of corner. */
export function tilt(x = 0, y = 0): { x: number; y: number } {
  const r = Math.hypot(x, y); if (!(r > TILT.rest)) return { x: 0, y: 0 };
  if (Math.abs(y) < TILT.straight * Math.abs(x)) y = 0; else if (Math.abs(x) < TILT.straight * Math.abs(y)) x = 0;
  const k = (TILT.least + (1 - TILT.least) * Math.min(1, (r - TILT.rest) / (TILT.full - TILT.rest))) / Math.hypot(x, y); return { x: x * k, y: y * k };
}
