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
  pad: { up: [], down: [], left: [], right: [], pass: ['B0', 'B5'], shoot: ['B7', 'B2'], sprint: ['B6', 'B1'], switch: ['B4'], link: ['B3'], bench: ['B8'], camera: [], pause: ['B9'] },
});

/** The gamepad before the right stick aimed, up to 0.6.112. Whoever never touched it gets the new one: his thumb is on that stick now, away from the four buttons. */
const BEFORE: Partial<Map12> = { pass: ['B0'], shoot: ['B2'], sprint: ['B1', 'B7'], switch: ['B4', 'B6'], link: ['B3'], bench: ['B8'], camera: [], pause: ['B9'] };
/** Written next to the buttons that are kept, since the right stick aims. */
export const LAYOUT = 2;

/** Escape always pauses. With Control held, a W closes the page. The rest belongs to the browser or to the machine. */
const REFUSED = /^(Escape|Control.*|Meta.*|Alt.*|OS.*|ContextMenu|F\d+|Tab|CapsLock|PrintScreen|Unidentified|)$/;
/** The mouse plays, but the three calls outside of play stay on real keys. */
export const takes = (device: Device, act: Act, code: string): boolean => (device === 'pad' ? /^B([0-9]|[12]\d|3[01])$/.test(code) : !/^B\d+$/.test(code) && !REFUSED.test(code) && !(code.startsWith('Mouse') && ['bench', 'camera', 'pause'].includes(act)));

/** As many buttons as one act can have. */
export const MOST = 4;
/** One button, one act, but an act may have several. A new button is added; one the act already has becomes its only one, so that whoever presses LT for LT alone gets LT. Whoever loses his only button gets one of this act in exchange. A text: why not. */
export function rebind(map: Map12, act: Act, code: string): Map12 | string {
  const had = map[act]; if (had.includes(code)) return { ...map, [act]: [code] };
  const out = Object.fromEntries(ACTS.map((a) => [a, map[a].filter((c) => c !== code)])) as Map12;
  const bare = ACTS.find((a) => a !== act && map[a].length && !out[a].length);
  if (bare) { if (!had.length) return 'Already in use'; out[bare] = [had[0]]; out[act] = had.slice(1); }
  if (out[act].length >= MOST) return `${MOST} at most`;
  out[act] = [...out[act], code]; return out;
}
/** `layout`: what was written next to them, nothing before LAYOUT. What the browser kept, or the defaults: a file changed by hand never leaves a man without his buttons. */
export function honestBinds(o: unknown, layout?: unknown): Binds {
  const own = defaults(), kept = o as Partial<Record<Device, Partial<Record<Act, unknown>>>> | undefined;
  for (const d of ['keys', 'pad'] as const) {
    const seen = new Set<string>(), map = {} as Map12;
    for (const a of ACTS) { const l = kept?.[d]?.[a]; map[a] = Array.isArray(l) ? l.filter((c): c is string => typeof c === 'string' && takes(d, a, c) && !seen.has(c) && !!seen.add(c)).slice(0, MOST) : []; }
    if (d === 'pad' && layout !== LAYOUT && CHOSEN.pad.every((a) => map[a].join() === BEFORE[a]!.join())) continue;
    if (CHOSEN[d].every((a) => map[a].length || !own[d][a].length)) own[d] = map;
  }
  return own;
}
/** ADVANCED, for the gamepad. `aim`: the right stick aims. `corners`: its shots go to a corner. `rest` and `restAim`: what each stick has to cross before it counts. `rumble`: 0 to 1. */
export interface Feel { aim: boolean; corners: boolean; rest: number; restAim: number; rumble: number }
export const feelOf = (): Feel => ({ aim: true, corners: false, rest: 0.15, restAim: 0.3, rumble: 1 });
/** The widest rest there is: past it, a stick would have no way left to run. */
export const WIDEST = 0.5;
export function honestFeel(o: unknown): Feel {
  const own = feelOf(), k = (o && typeof o === 'object' ? o : {}) as Partial<Record<keyof Feel, unknown>>, yes = (v: unknown, or: boolean) => (typeof v === 'boolean' ? v : or), upTo = (v: unknown, most: number, or: number) => (typeof v === 'number' && v >= 0 && v <= most ? v : or);
  return { aim: yes(k.aim, own.aim), corners: yes(k.corners, own.corners), rest: upTo(k.rest, WIDEST, own.rest), restAim: upTo(k.restAim, WIDEST, own.restAim), rumble: upTo(k.rumble, 1, own.rumble) };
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
export function tilt(x = 0, y = 0, rest = TILT.rest): { x: number; y: number } {
  const r = Math.hypot(x, y); if (!(r > rest)) return { x: 0, y: 0 };
  if (Math.abs(y) < TILT.straight * Math.abs(x)) y = 0; else if (Math.abs(x) < TILT.straight * Math.abs(y)) x = 0;
  const k = (TILT.least + (1 - TILT.least) * Math.min(1, (r - rest) / (TILT.full - rest))) / Math.hypot(x, y); return { x: x * k, y: y * k };
}
/** The right stick only says a way, one long. Undefined at rest. */
export function pointed(x = 0, y = 0, rest = feelOf().restAim): { x: number; y: number } | undefined { const t = tilt(x, y, rest), n = Math.hypot(t.x, t.y); return n ? { x: t.x / n, y: t.y / n } : undefined; }
