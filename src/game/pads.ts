/** The browser reads a gamepad for every window at once, the ones behind too. Ours only listens in front.
    `away`: we were behind. A button still held on the way back was meant for the other window: nothing is heard until all are let go. */
let away = false;
export function pads(): Gamepad[] {
  const l = navigator.getGamepads().filter((g): g is Gamepad => !!g?.connected);
  if (!document.hasFocus()) { away = true; return []; }
  if (away && l.some((g) => g.buttons.some((b) => b.pressed))) return [];
  away = false; return l;
}
