import { head, type Behind } from './commands';
import { heroOf } from './home';
import { Stick, actionOf, type Action } from './menu';
import { el } from './parts';

/** One setting: every value it can take is in sight, and `at` is the one it has. */
export interface Option { name: string; group: string; values: readonly string[]; /** A level, from nothing to full: a bar instead of words. */ bar?: boolean; at(): number; set(i: number): void }
/** The steps of a level. */
export const TENTHS: readonly string[] = Array.from({ length: 11 }, (_, i) => String(i));

type Says = { now: string | readonly string[]; more?: string };
/** What it changes: in one line for every value, or in one line each. */
const SAYS: Record<string, Says> = {
  Difficulty: { now: 'How fast the other club reads the game.', more: 'Your own players are always at their best.' },
  'Game speed': { now: 'The pace of the whole match, clock included.', more: 'Fast is the full pace. Medium is a tenth slower, Slow a fifth.' },
  Volume: { now: 'Everything you hear, the songs included.' }, Music: { now: 'The songs of the menus and of the matches.' },
  Camera: { now: ['From above. The goals are at the top and the bottom.', 'From the side, as on television.', 'From above. The goals are left and right. On an upright screen, as Classic.'], more: 'In a match, one button goes from one to the next.' },
  'Screen shake': { now: 'How hard the picture jumps when somebody is hit.' },
  'Impact Cam': { now: 'The hardest hits, up close and slowed down.', more: 'The match goes on as soon as the hit is over.' },
  'Right stick': { now: ['It does nothing in a match. You aim where you run.', 'You run with the left stick and aim with the right one.'], more: 'A pass, a shot and a tackle go where you aim.' },
  'Aim at goal': { now: ['Anywhere in the goal: straight for the middle, slanted for a corner.', 'Slant the stick a little: the shot goes to that corner.'] },
  'Left dead zone': { now: 'How far the stick moves before your man runs.', more: 'Higher if your man walks without you.' }, 'Right dead zone': { now: 'How far the stick moves before you aim.', more: 'Higher if your man looks away without you.' },
  Vibration: { now: 'How hard the gamepad shakes in your hands.' },
  Graphics: { now: ['Without shadows or glow. For a phone or an older computer.', 'Shadows and glow.'] },
};
export const saysOf = (name: string, at: number): string[] => { const s = SAYS[name]; return s ? [typeof s.now === 'string' ? s.now : s.now[at], ...(s.more ? [s.more] : [])] : []; };

/** The arena as each value shows it. */
const VIEWS: Record<string, readonly string[]> = { Camera: ['classic', 'broadcast', 'side'], 'Right stick': ['classic', 'classic'], 'Aim at goal': ['classic', 'classic'], 'Screen shake': ['broadcast', 'broadcast', 'broadcast', 'broadcast'], 'Impact Cam': ['classic', 'impact'], Graphics: ['low', 'classic'] };
/** Where the arena would show nothing: a man for each, by club. */
const MEN: Record<string, readonly number[]> = { Difficulty: [9, 0, 11], 'Game speed': [1, 0, 4] };
const photo = (src: string, cls = ''): HTMLImageElement => { const i = document.createElement('img'); i.src = src; i.alt = ''; i.className = cls; return i; };
function picture(o: Option, at: number): HTMLElement {
  const box = el('div', '', 'ct-pic ss-pic'); box.setAttribute('aria-hidden', 'true');
  if (o.bar) { const l = el('div', '', 'ss-steps'); for (let i = 1; i < o.values.length; i++) { const b = el('i', '', i <= at ? 'lit' : ''); b.style.height = `${10 + i * 9}%`; l.append(b); } box.append(l, el('strong', `${at} / ${o.values.length - 1}`)); return box; }
  const club = MEN[o.name]?.[at], view = VIEWS[o.name]?.[at];
  if (club !== undefined) { box.dataset.club = String(club); box.classList.add('ss-lit'); box.append(photo(heroOf(club).src, 'ss-man')); } else if (view) box.append(photo(`./settings/${view}.webp`, 'ss-view'));
  if (o.name === 'Screen shake' && at) { box.classList.add('ss-shake'); box.style.setProperty('--jolt', String(at)); }
  box.append(el('strong', o.values[at])); return box;
}

const $ = (id: string) => document.getElementById(id)!;
interface Told { tick(): void; closed(): void }
const UNDER = ['title', 'halt', 'controls'];

/** SETTINGS: one page over the title screen and over the pause, in the frame of CONTROLS. What the chosen setting changes, seen, then every setting with all its values. */
export class Options {
  on = false; private title = ''; private at = ''; private list: Option[] = []; private behind?: Behind; private from?: HTMLElement; private readonly stick = new Stick();
  constructor(private readonly told: Told) {}

  open(list: Option[], behind?: Behind, title = 'Settings'): void {
    this.on = true; this.title = title; this.list = list; this.behind = behind; this.from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined; this.stick.arm();
    for (const id of UNDER) $(id).inert = true;
    this.at = this.enter(0); $('options').hidden = false; this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; $('options').hidden = true; /* Over CONTROLS, the pages under CONTROLS stay out of reach. */ for (const id of $('controls').hidden ? UNDER : ['controls']) $(id).inert = false; this.told.tick(); this.from?.focus({ preventScroll: true }); this.told.closed(); }

  /** The button the cursor takes in a line: the value it has, or the plus of a level. */
  private enter(i: number): string { const o = this.list[i]; return o ? `${i}:${o.bar ? 'more' : o.at()}` : 'back'; }
  private get row(): number { return this.at === 'back' ? this.list.length : parseInt(this.at, 10); }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#options button')]; }
  private button(key: string, text: string, press: () => void, cls = ''): HTMLButtonElement {
    const b = document.createElement('button'); b.textContent = text; b.className = cls; b.dataset.key = key;
    b.onclick = () => { this.at = key; press(); }; b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(key); }; b.onfocus = () => { if (b.matches(':focus-visible')) this.go(key); }; return b;
  }
  private put(o: Option, to: number): void { const v = Math.max(0, Math.min(o.values.length - 1, to)); if (v !== o.at()) { o.set(v); this.told.tick(); } this.refresh(); this.mark(); }

  /** What each line has now. The buttons stay: the cursor and a screen reader keep their place. */
  private refresh(): void {
    document.querySelectorAll<HTMLElement>('#options .ss-row').forEach((row) => {
      const o = this.list[Number(row.dataset.row)], at = o.at(), l = row.querySelectorAll('button');
      if (o.bar) { l[0].setAttribute('aria-label', `${o.name}, down from ${at}`); l[1].setAttribute('aria-label', `${o.name}, up from ${at}`); row.querySelectorAll('i').forEach((q, n) => q.classList.toggle('lit', n < at)); } else l.forEach((b, n) => b.setAttribute('aria-pressed', String(n === at)));
    });
  }
  private draw(): void {
    const side = el('div', '', 'ct-side ss-list'), groups = new Map<string, HTMLElement>();
    this.list.forEach((o, i) => {
      const row = el('div', '', 'ss-row'), name = el('b', o.name), set = el('span', '', o.bar ? 'ss-bar' : 'ss-seg'); row.dataset.row = String(i); set.setAttribute('role', 'group'); set.setAttribute('aria-label', o.name);
      if (o.bar) {
        const lit = el('span', '', 'ss-level'); for (let n = 1; n < o.values.length; n++) lit.append(el('i'));
        set.append(this.button(`${i}:less`, '−', () => this.put(o, o.at() - 1)), lit, this.button(`${i}:more`, '+', () => this.put(o, o.at() + 1)));
      } else o.values.forEach((v, n) => set.append(this.button(`${i}:${n}`, v, () => this.put(o, n))));
      let box = groups.get(o.group); if (!box) { box = el('div', '', 'ss-group'); box.append(el('h3', o.group)); groups.set(o.group, box); side.append(box); } row.append(name, set); box.append(row);
    });
    groups.forEach((g) => g.style.setProperty('--rows', String(g.childElementCount - 1)));
    const left = el('div', '', 'ct-hand ss-hand'), foot = el('footer', '', 'ct-foot'); foot.append(this.button('back', 'Back', () => this.close(), 'back'));
    $('options').replaceChildren(head(this.title, 'options-title', this.behind), left, side, foot); this.refresh(); this.mark();
  }
  /** The cursor, and on the left what its line changes. At the foot, the last line stays. */
  private mark(): void {
    const l = this.items, b = l.find((q) => q.dataset.key === this.at) ?? l[0], box = $('options'), left = box.querySelector('.ss-hand')!; this.at = b.dataset.key!;
    l.forEach((q) => q.classList.toggle('on', q === b)); if (document.activeElement !== b) b.focus({ preventScroll: true });
    const row = this.row, o = this.list[row]; box.querySelectorAll<HTMLElement>('.ss-row').forEach((q) => q.classList.toggle('ct-on', Number(q.dataset.row) === row)); if (!o && left.childElementCount) return;
    const now = o ?? this.list[this.list.length - 1], at = now.at(), key = `${now.name} ${at}`; if ((left as HTMLElement).dataset.shows === key) return; (left as HTMLElement).dataset.shows = key;
    const say = el('div', '', 'ct-say'), [first, more] = saysOf(now.name, at); say.setAttribute('aria-live', 'polite'); say.append(el('h3', now.name), el('p', first), ...(more ? [el('small', more)] : [])); left.replaceChildren(picture(now, at), say);
  }
  private go(key: string): void { if (key === this.at) return; const row = this.row; this.at = key; if (this.row !== row) this.told.tick(); this.mark(); }
  act(a: Action): void {
    const i = this.row, o = this.list[i], n = this.list.length + 1;
    if (a === 'back') this.close(); else if (a === 'up' || a === 'down') this.go(this.enter((i + (a === 'up' ? n - 1 : 1)) % n));
    else if (a === 'ok') { // On the value it already has: the next one, and round again.
      if (o && !o.bar && this.at === `${i}:${o.at()}`) { const to = (o.at() + 1) % o.values.length; this.at = `${i}:${to}`; this.put(o, to); } else this.items.find((b) => b.dataset.key === this.at)?.click();
    } else if (o) { const to = (o.bar ? o.at() : Number(this.at.split(':')[1])) + (a === 'left' ? -1 : 1); this.at = `${i}:${o.bar ? (a === 'left' ? 'less' : 'more') : Math.max(0, Math.min(o.values.length - 1, to))}`; this.put(o, to); }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** Once per image. */
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
