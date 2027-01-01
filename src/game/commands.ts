import { CHOSEN, isSony, nameOf, type Act, type Device, type Play } from './bindings';
import type { Match } from '../core/match';
import { PLAYABLE } from '../core/invited';
import { nearest } from './compass';
import type { Keys } from './keys';
import { Stick, actionOf, type Action } from './menu';
import { el } from './parts';

/** One line of the page. The four ways are one thing to the hand: they share theirs. Two buttons do one thing with the ball and another without: a line for each, `slide` and `tackle` being the second. */
export type Line = 'move' | 'aim' | 'slide' | 'tackle' | Exclude<Act, 'up' | 'down' | 'left' | 'right'>;
type Hand = Device | 'touch';
const WAYS = ['up', 'down', 'left', 'right'] as const;
export const lineOf = (act: Act): Line => ((WAYS as readonly string[]).includes(act) ? 'move' : (act as Line));
/** The line whose button this one shares. */
export const sharedBy = (line: Line): Line => (line === 'slide' ? 'pass' : line === 'tackle' ? 'shoot' : line);
/** With the ball, without it, and always. ATTACK and DEFENSE stand side by side: the same button on the same row. A finger has no other camera. */
export const groupsOf = (hand: Hand): [name: string, lines: Line[]][] => [['Attack', ['pass', 'shoot', 'link']], ['Defense', ['slide', 'tackle', 'switch']], ['General', ['move', ...(hand === 'pad' ? ['aim' as const] : []), 'sprint', 'bench', ...(hand === 'touch' ? [] : ['camera' as const]), 'pause']]];
export const linesOf = (hand: Hand): Line[] => groupsOf(hand).flatMap(([, l]) => l);
const NAMES: Record<Line, string> = { move: 'Move', aim: 'Aim', pass: 'Pass', shoot: 'Shoot', slide: 'Slide', tackle: 'Tackle', sprint: 'Sprint', switch: 'Switch', link: 'Link-Up', bench: 'Bench', camera: 'Camera', pause: 'Pause' };
const SAYS: Record<Line, string> = { move: '', aim: '', pass: 'Hold it for a lob: longer, higher, over a shutter. Without the ball, this button slides.', shoot: 'Hold it for power. Press again while the ball flies, and steer, to curve it. Without the ball, it tackles.', slide: 'Throws your player at the ball. Same button as Pass: change one, and both change.', tackle: 'Hits the man in front of you. Same button as Shoot: change one, and both change.', sprint: 'Hold it to run faster. Out of breath, your player has to rest before the next sprint.', switch: 'Without the ball: takes another of your players.', link: 'It works when the floor lights up: two of your players make a move together.', bench: 'The match waits while you change a player.', camera: 'The next view of the arena.', pause: 'Stops the match.' };
/** Where the hand changes the answer. */
const OWN: Record<Hand, Partial<Record<Line, string>>> = { keys: { move: 'One key for each way. Press one of the four to change it.' }, pad: { move: 'Left stick or D-pad, always.', aim: 'Run one way, aim another. Your pass, your shot and your tackle go where the right stick points.' }, touch: { move: 'Left thumb, anywhere on that side.', slide: 'Throws your player at the ball. Without the ball, the Pass button does it.', tackle: 'Hits the man in front of you. Without the ball, the Shoot button does it.', sprint: 'Push your thumb past the ring.', switch: 'Its button shows up when you do not have the ball.' } };
export const saysOf = (hand: Hand, line: Line): string => OWN[hand][line] ?? SAYS[line];
const THUMB: Partial<Record<Line, string>> = { move: 'Left thumb', pass: 'Hold: lob', shoot: 'Hold: power', slide: 'Pass button', tackle: 'Shoot button', sprint: 'Past the ring', switch: 'When it shows', link: 'When it shows', bench: 'Top right', pause: 'Top left' };

const SIGN: Record<string, string> = { Minus: '-', Equal: '=', Backquote: '`', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backspace: 'Bksp', NumpadSubtract: 'Num -', NumpadAdd: 'Num +', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' };
/** What fits on a key cap. */
export const capOf = (code: string, pad = ''): string => SIGN[code] ?? nameOf(code, pad);
type Key = [code: string, wide?: number];
const letters = (s: string): Key[] => [...s].map((c) => [`Key${c}`]);
/** The keyboard as it is drawn, row by row, a letter being one wide. */
export const BOARD: Key[][] = [
  [['Escape', 1.5], ...[...'1234567890'].map((c): Key => [`Digit${c}`]), ['Minus'], ['Equal'], ['Backspace', 1.5]],
  [['Tab', 1.5], ...letters('QWERTYUIOP'), ['BracketLeft'], ['BracketRight'], ['Backslash', 1.5]],
  [['CapsLock', 1.75], ...letters('ASDFGHJKL'), ['Semicolon'], ['Quote'], ['Enter', 2.25]],
  [['ShiftLeft', 2.25], ...letters('ZXCVBNM'), ['Comma'], ['Period'], ['Slash'], ['ShiftRight', 2.75]],
  [['ControlLeft', 1.25], ['MetaLeft', 1.25], ['AltLeft', 1.25], ['Space', 6.25], ['AltRight', 1.25], ['MetaRight', 1.25], ['ContextMenu', 1.25], ['ControlRight', 1.25]],
];
/** The arrows stand apart: column and row. */
const ARROWS = [['ArrowUp', 16.5, 4], ['ArrowLeft', 15.5, 5], ['ArrowDown', 16.5, 5], ['ArrowRight', 17.5, 5]] as const;

const $ = (id: string) => document.getElementById(id)!;
const svg = (tag: string, at: Record<string, string | number> = {}, text = ''): SVGElement => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in at) e.setAttribute(k, String(at[k])); e.textContent = text; return e; };
/** The paintings carry no letter and no light: both are written over them, from what is really set. */
const painting = (name: string): string => new URL(`./devices/${name}.webp`, document.baseURI).href;
const art = (name: string, width: number, height: number): SVGElement => svg('image', { width, height, preserveAspectRatio: 'none', href: painting(name) });
const word = (x: number, y: number, size: number, text: string, cls = ''): SVGElement => svg('text', { x, y: y + size * 0.36, 'font-size': size, 'data-size': size, ...(cls && { class: cls }) }, text);
/** Something on the drawing, and the line it belongs to: none, and it is dark. */
const lit = (line: Line | undefined, ...l: SVGElement[]): SVGElement => { const g = svg('g', { 'data-is': line ?? '' }); g.append(...l); return g; };
type Of = (code: string) => Line | undefined;

function keyboard(of: Of): HTMLElement {
  const board = el('div', '', 'ct-board'), keys = el('div', '', 'ct-keys'), mouse = svg('svg', { viewBox: '0 0 279 434', class: 'ct-mouse' });
  const put = (code: string, x: number, y: number, wide: number) => { const line = of(code), k = el('i', line ? capOf(code).replace(/^Escape$/, 'Esc') : ''); k.dataset.is = line ?? ''; k.style.gridArea = `${y} / ${x * 4 + 1} / ${y + 1} / ${(x + wide) * 4 + 1}`; keys.append(k); };
  BOARD.forEach((row, y) => { let x = 0; for (const [code, wide = 1] of row) { put(code, x, y + 1, wide); x += wide; } }); for (const [code, x, y] of ARROWS) put(code, x, y, 1);
  keys.style.setProperty('--frame', `url("${painting('keyboard-frame')}")`); mouse.append(art('mouse', 279, 434));
  for (const [code, d] of [['Mouse0', 'M50 34 L117 3 V164 L104 170 L98 188 L54 203 L44 150 Z'], ['Mouse1', 'M126 52 h27 v76 h-27 z'], ['Mouse2', 'M229 34 L162 3 V164 L175 170 L181 188 L225 203 L235 150 Z']] as const) mouse.append(lit(of(code), svg('path', { d })));
  board.append(keys, mouse); return board;
}
function gamepad(of: Of, id: string): SVGElement {
  const sony = isSony(id), s = svg('svg', { viewBox: '0 -62 658 497', class: 'ct-pad' }), [lx, ly, dx, dy, k] = sony ? [226, 239, 144, 140, 55] : [142, 134, 233, 246, 50];
  s.append(art(sony ? 'gamepad-symmetric' : 'gamepad-offset', 658, 435));
  for (const [code, x] of [['B6', 84], ['B4', 160], ['B5', 428], ['B7', 504]] as const) s.append(lit(of(code), svg('path', { class: 'ct-plate', d: `M${x + 8} -56 H${x + 62} L${x + 70} -48 V-14 H${x} V-48 Z` }), word(x + 35, -34, 29, nameOf(code, id))));
  const [rx, ry] = sony ? [424, 240] : [422, 240]; s.append(lit('aim', svg('circle', { class: 'ct-ring', cx: rx, cy: ry, r: 34 })));
  s.append(lit('move', svg('circle', { class: 'ct-ring', cx: lx, cy: ly, r: 34 })), lit('move', svg('path', { class: 'ct-ring', d: `M-15 -${k} h30 v${k - 15} h${k - 15} v30 h-${k - 15} v${k - 15} h-30 v-${k - 15} h-${k - 15} v-30 h${k - 15} z`, transform: `translate(${dx} ${dy})` })));
  // A stick pressed in only shows when something was put there.
  for (const [code, x, y] of [['B10', lx, ly], ['B11', rx, ry]] as const) if (of(code)) s.append(lit(of(code), svg('circle', { cx: x, cy: y, r: 24 }), word(x, y, 27, nameOf(code, id))));
  for (const [code, x, y, sign] of [['B3', 512, 95, '△'], ['B2', 466, 139, '□'], ['B1', 557, 139, '○'], ['B0', 512, 184, '✕']] as const) s.append(lit(of(code), svg('circle', { cx: x, cy: y, r: 22 }), word(x, y, 30, sony ? sign : nameOf(code, id))));
  for (const [code, x, at] of [['B8', 283, 276], ['B9', 376, 385]] as const) { s.append(lit(of(code), svg('rect', { x: x - 19, y: 130, width: 38, height: 20, rx: 10 }))); if (of(code)) s.append(word(at, 82, 27, nameOf(code, id), 'ct-out')); }
  return s;
}
function phone(): SVGElement {
  const s = svg('svg', { viewBox: '0 0 824 424', class: 'ct-phone' }), round = (line: Line, cx: number, cy: number, r: number, size: number, text: string) => lit(line, svg('circle', { cx, cy, r }), word(cx, cy, size, text));
  s.append(art('phone', 824, 424), svg('path', { class: 'ct-lines', d: 'M416 58 V364 M416 155 a56 56 0 1 0 .1 0 M62 150 h54 v122 h-54 M771 150 h-54 v122 h54' }),
    lit('sprint', svg('circle', { cx: 182, cy: 250, r: 86, class: 'ct-ring' })), lit('move', svg('circle', { cx: 182, cy: 250, r: 58, class: 'ct-ring' }), svg('circle', { cx: 200, cy: 236, r: 31 })),
    lit('pause', svg('rect', { x: 80, y: 66, width: 46, height: 42 }), svg('path', { class: 'ct-bars', d: 'M95 77 v20 M111 77 v20' })), lit('bench', svg('rect', { x: 662, y: 66, width: 94, height: 42 }), word(709, 87, 30, 'Bench')),
    round('switch', 724, 160, 48, 30, 'Switch'), round('link', 592, 188, 52, 30, 'Link-Up'), round('pass', 584, 302, 54, 34, 'Pass'), round('shoot', 694, 258, 54, 34, 'Shoot'));
  return s;
}

/** The match behind the page. `named`: its clubs may be told, which a blind test forbids. */
export interface Behind { match: Match; clock: string; named: boolean }
/** The top of a page laid over the title screen or over the pause, which adds the score. */
export function head(name: string, id: string, behind?: Behind): HTMLElement {
  const top = el('header', '', 'ct-top'), title = el('h2', name); title.id = id; top.append(title); if (!behind) return top;
  const { match, clock, named } = behind, score = el('div', '', 'ct-score'), crest = (k: 0 | 1) => { const c = el('i', '', 'ct-crest'), club = PLAYABLE.findIndex((q) => q.club === match.squads[k].club); if (!named || club < 0) return []; c.dataset.club = String(club); return [c]; };
  score.append(...crest(0), el('strong', String(match.score[0])), el('span', clock), el('strong', String(match.score[1])), ...crest(1)); top.append(score); return top;
}
interface Told { tick(): void; press(): void; /** The last match in numbers, or nothing. */ last(): string; touch(): boolean; closed(): void; /** ADVANCED, over this page. */ more(): void; /** Does the right stick aim? */ aims(): boolean }
const PLAYS: [Play, string][] = [['auto', 'Auto'], ['keys', 'Keyboard'], ['pad', 'Gamepad']];

/** CONTROLS: one page over the title screen and over the pause. What is in the hands, drawn, then the lines, and what the chosen one does. */
export class Commands {
  on = false; private line: Line = 'move'; private at = ''; private seen = ''; private behind?: Behind; private from?: HTMLElement; private readonly stick = new Stick(); private readonly eye?: ResizeObserver;
  constructor(private readonly keys: Keys, private readonly told: Told) { if (typeof ResizeObserver !== 'undefined') this.eye = new ResizeObserver(() => this.fit()); }
  private get hand(): Hand { return this.told.touch() ? 'touch' : this.keys.device; }
  /** What the page depends on, and nobody announces: a gamepad plugged in, a finger on the glass. */
  private get around(): string { return `${this.hand} ${this.keys.pad} ${this.keys.there}`; }

  open(of: Device, behind?: Behind): void {
    this.on = true; this.behind = behind; this.line = 'move'; this.at = ''; this.from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined; this.keys.open(of); this.stick.arm();
    for (const id of ['title', 'halt']) $(id).inert = true;
    $('controls').hidden = false; this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; this.eye?.disconnect(); $('controls').hidden = true; for (const id of ['title', 'halt']) $(id).inert = false; this.told.tick(); this.from?.focus({ preventScroll: true }); this.told.closed(); }
  /** ADVANCED is closed: its button has the cursor again, and B must be let go. */
  back(): void { this.at = 'advanced'; this.stick.arm(); this.draw(); }
  /** Something changed under the hand. */
  paint(): void { if (this.on) this.draw(); }

  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#controls button')]; }
  private button(key: string, text: string, press: () => void, cls = ''): HTMLButtonElement {
    const b = document.createElement('button'); b.textContent = text; b.className = cls; b.dataset.key = key;
    b.onclick = () => { this.at = key; press(); }; b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(b); }; b.onfocus = () => { if (b.matches(':focus-visible')) this.go(b); }; return b;
  }
  /** Which code belongs to which line, as it is set now. */
  private readonly of: Of = (code) => { const d = this.keys.device; if (code === 'Escape' && d === 'keys') return 'pause'; const map = this.keys.binds, act = CHOSEN[d].find((a) => map[a].includes(code)); return act && lineOf(act); };

  private draw(): void {
    const { keys } = this, hand = this.hand, box = $('controls'), wait = keys.waiting, no = keys.refused; this.seen = this.around;
    if (wait && (sharedBy(this.line) !== lineOf(wait) || this.line === 'move')) { this.line = lineOf(wait); this.at = wait; } if (!linesOf(hand).includes(this.line)) this.line = 'move';

    const left = el('div', '', 'ct-hand'), pic = el('div', '', 'ct-pic'), say = el('div', '', 'ct-say'); say.setAttribute('aria-live', 'polite'); pic.setAttribute('aria-hidden', 'true');
    if (hand !== 'touch' && keys.play === 'auto') { const tabs = el('div', '', 'ct-tabs'); for (const [d, name] of [['keys', 'Keyboard and mouse'], ['pad', isSony(keys.pad) ? 'PlayStation gamepad' : 'Gamepad']] as [Device, string][]) { const b = this.button(`show-${d}`, name, () => { this.told.press(); keys.look(d); }); b.setAttribute('aria-pressed', String(d === hand)); tabs.append(b); } left.append(tabs); }
    pic.append(hand === 'keys' ? keyboard(this.of) : hand === 'pad' ? gamepad(this.of, keys.pad) : phone()); left.append(pic, say);

    const right = el('div', '', 'ct-side'), list = el('div', '', 'ct-list');
    if (hand !== 'touch') { const p = el('div', '', 'ct-play'); p.append(el('span', 'Play with')); for (const [play, name] of PLAYS) { const b = this.button(`play-${play}`, name, () => { this.told.press(); keys.lock(play); }); b.setAttribute('aria-pressed', String(play === keys.play)); p.append(b); } if (keys.play === 'pad' && !keys.there) p.append(el('small', 'No gamepad found')); right.append(p); }
    const caps = (l: string[]) => { const s = el('span', '', 'ct-caps'), all = [...new Set(l)]; s.append(...(all.length ? all.map((c) => el('kbd', c)) : [el('small', 'Not set')])); return s; }, set = (a: Act) => keys.binds[a].map((c) => capOf(c, keys.pad));
    for (const [group, lines] of groupsOf(hand)) { const part = el('section', '', 'ct-part'); part.dataset.part = group.toLowerCase(); part.append(el('h3', group)); list.append(part); for (const line of lines) {
      const act = sharedBy(line) as Act, here = line === this.line, four = line === 'move' && hand === 'keys', name = el('b', NAMES[line]), r = four ? el('div') : this.button(line, '', () => { if (hand === 'touch' || line === 'move' || line === 'aim') { this.told.tick(); this.mark(); } else { this.line = line; this.told.press(); keys.wait(act); } }); r.classList.add('ct-row'); r.dataset.line = line; r.append(name);
      if (four) { const g = el('span', '', 'ct-four'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Move'); for (const w of WAYS) { const b = this.button(w, '', () => { this.told.press(); keys.wait(w); }), l = set(w); b.dataset.line = line; b.append(wait === w ? caps(['?']) : caps(l)); b.setAttribute('aria-label', `Move ${w}: ${wait === w ? 'press a key' : l.join(' or ')}`); g.append(b); } r.append(g); }
      else if (hand === 'touch') r.append(el('small', THUMB[line]));
      else r.append(wait === act && here ? el('em', hand === 'pad' ? 'Press a button' : 'Press a key') : no?.act === act && here ? el('em', no.why, 'no') : line === 'move' ? caps(['Left stick', 'D-pad']) : line === 'aim' ? (this.told.aims() ? caps(['Right stick']) : el('small', 'Off')) : caps([...set(act), ...(line === 'pause' && hand === 'keys' ? ['Esc'] : [])]));
      part.append(r);
    } }
    right.append(list);

    const foot = el('footer', '', 'ct-foot'), last = this.told.last(); foot.append(this.button('back', 'Back', () => this.close(), 'back')); if (hand !== 'touch') foot.append(this.button('defaults', 'Defaults', () => { this.told.press(); keys.reset(); })); if (hand === 'pad') foot.append(this.button('advanced', 'Advanced', () => { this.told.press(); this.told.more(); })); if (last) foot.append(el('small', `Last match: ${last}`));
    box.dataset.hand = hand; box.replaceChildren(head('Controls', 'controls-title', this.behind), left, right, foot); this.eye?.disconnect(); this.eye?.observe(pic); this.fit();
    this.mark();
  }
  /** The letters of a drawing shrink with it: never under what can be read. The two names between the sticks go first, the lines have them. */
  private fit(): void {
    const s = document.querySelector<SVGSVGElement>('#controls .ct-pic > svg'); if (!s) return; const k = s.getBoundingClientRect().width / s.viewBox.baseVal.width; if (!k) return;
    s.querySelectorAll<SVGElement>('text').forEach((t) => { const own = Number(t.dataset.size), size = Math.max(own, LEAST / k), y = Number(t.getAttribute('y')) - Number(t.getAttribute('font-size')) * 0.36; t.setAttribute('font-size', String(size)); t.setAttribute('y', String(y + size * 0.36)); if (t.classList.contains('ct-out')) t.style.display = size > own ? 'none' : ''; });
  }
  /** The cursor, and the light that goes with its line. On a tab or at the foot, the last line stays lit. */
  private mark(): void {
    const l = this.items, b = l.find((q) => q.dataset.key === this.at) ?? l.find((q) => q.dataset.line) ?? l[0], hand = this.hand, wait = this.keys.waiting; this.at = b.dataset.key!; if (b.dataset.line) this.line = b.dataset.line as Line;
    l.forEach((q) => q.classList.toggle('on', q === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    document.querySelectorAll<HTMLElement>('#controls [data-is]').forEach((q) => q.classList.toggle('ct-on', q.dataset.is === sharedBy(this.line))); document.querySelectorAll<HTMLElement>('#controls .ct-row').forEach((q) => q.classList.toggle('ct-on', sharedBy(q.dataset.line as Line) === sharedBy(this.line)));
    const say = document.querySelector<HTMLElement>('#controls .ct-say')!, way = wait && this.line === 'move' ? ` ${wait}` : ''; say.classList.toggle('ct-wait', !!wait);
    say.replaceChildren(el('h3', NAMES[this.line] + way), ...(wait ? [el('p', hand === 'pad' ? 'A new button is added. Press one it has to keep only that one.' : 'A new key or mouse button is added. Press one it has to keep only that one.'), el('small', hand === 'pad' ? 'Wait 8 seconds to change nothing.' : 'Esc changes nothing.')] : [el('p', saysOf(hand, this.line)), ...(this.line === 'shoot' ? [el('small', 'One-timer, near their goal: pass, then shoot before the ball gets there.')] : [])]));
  }
  private go(b: HTMLElement): void { if (b.dataset.key === this.at || this.keys.waiting) return; this.at = b.dataset.key!; this.told.tick(); this.mark(); }
  act(a: Action): void {
    const l = this.items, c = l.find((b) => b.classList.contains('on')) ?? l[0]; if (a === 'back') { this.close(); return; } if (a === 'ok') { c.click(); return; }
    const foot = (b: HTMLElement) => !!b.closest('.ct-foot'), flat = a === 'left' || a === 'right', all = l.filter((b) => b !== c && !(flat && foot(b) !== foot(c))), to = all[nearest(c.getBoundingClientRect(), all.map((b) => b.getBoundingClientRect()), a)]; if (to) this.go(to);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** Once per image. */
  pad(g: Gamepad | undefined, now: number): void { if (this.seen !== this.around) this.draw(); const a = this.stick.read(g, now); if (a) this.act(a); }
}
/** The smallest letter on a drawing, in pixels. */
const LEAST = 12.2;
