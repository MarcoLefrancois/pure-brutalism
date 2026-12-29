import { PLAYABLE } from '../core/invited';
import { head } from './commands';
import { inRow } from './compass';
import { heroOf } from './home';
import { Stick, actionOf, type Action } from './menu';
import { el } from './parts';
import { drillOf, parts, type Part } from './rules';
import { figure } from './versus';

/** What is seen beside a rule, and the club whose light is behind it. */
interface Show { club?: number; draw(): HTMLElement[] }
const image = (src: string, cls = ''): HTMLImageElement => { const i = document.createElement('img'); i.src = src; i.alt = ''; i.className = cls; return i; };
const crest = (club: number): HTMLElement => { const i = el('i', '', 'hw-crest'); i.dataset.club = String(club); return i; };
/** The arena, as a match shows it. */
const scene = (file: string): Show => ({ draw: () => [image(`./rules/${file}.webp`, 'hw-shot')] });
const star = (club: number, cls = ''): Show => ({ club, draw: () => [image(heroOf(club).src, `hw-hero ${cls}`)] });
const relics = (...l: string[]): Show => ({ draw: () => { const s = el('span', '', 'hw-things'); s.append(...l.map((n) => image(`./relics/${n}.webp`))); return [s]; } });
const ways = (...l: string[]): Show => ({ draw: () => { const s = el('span', '', 'hw-ways'); s.append(...l.map((n) => image(`./ways/${n}.webp`))); return [s]; } });
const men = (...l: [string, string?][]): Show => ({ draw: () => l.map(([n, cls = '']) => { const i = el('span', '', `hw-man ${cls}`); i.style.backgroundImage = `url("./portraits/${n}.webp")`; return i; }) });
const plan = (club: number): Show => ({ club, draw: () => { const s = el('span', '', 'hw-fig'); s.innerHTML = figure(club); return [s]; } });

/** One picture for each rule, part by part, under its name. */
export const SHOWN: readonly Record<string, Show>[] = [
  { 'The match': scene('points'), 'The drop': scene('drop'), Breakers: scene('breakers'), Shutters: scene('shutters'), Overloads: scene('overloads'), 'Link-Ups': scene('links'), Energy: { draw: () => [image('./settings/impact.webp', 'hw-shot')] }, 'Two buttons': scene('shot') },
  { 'One match': scene('free'), 'Two clubs': { draw: () => [image(heroOf(0).src, 'hw-hero l'), image(heroOf(PLAYABLE.length - 1).src, 'hw-hero r')] }, 'A way to play': plan(0), 'The arena': scene('arena'), Level: star(11), Locker: relics('impact-visor', 'shock-gauntlets', 'servo-knee-slides'), WATCH: ways('watch') },
  {
    'The season': star(0), 'The table': { draw: () => { const t = el('span', '', 'hw-table'); [0, 2, 4, 1, 3, 5].forEach((c, i) => { const s = el('span', String(i + 1)); s.append(crest(c)); t.append(s); }); return [t]; } },
    'Season goal': star(5), 'Match day': ways('play', 'simulate', 'watch'), 'Tired men': men(['mercer', 'tired'], ['holloway']), 'Hurt men': star(1, 'hurt'), LOCKER: men(['mercer'], ['marsden'], ['ramsden']), 'GAME PLAN': plan(2),
    Credits: star(8), MARKET: relics('kinetic-pauldrons', 'titanium-core', 'reflex-boosters'), 'Points to place': star(4), Rivals: star(3), 'The terminal': relics('neural-predictor'), Winter: star(7, 'grey'), 'Your file': { draw: () => [crest(0)] },
  },
  { 'The drills': scene('free'), 'Pass and shoot': scene('passing'), 'Win the ball': scene('tackle'), 'Wall breakers': scene('breakers'), 'Link-Up': scene('links'), 'The drop': scene('drop'), 'Free play': scene('free'), 'Your pace': scene('passing') },
];

const $ = (id: string) => document.getElementById(id)!;
interface Told { tick(): void; press(): void; closed(): void; /** Opens a drill, or with -1 the first one not done. */ train(at: number): void }

/** HOW TO PLAY: one page over the title screen, in the frame of CONTROLS. One rule at a time, seen and told, and the names of all the others of its part. */
export class Guide {
  on = false; private readonly all: Part[] = parts(); private part = 0; private rule = 0; /** Where the cursor is: on the rules, or on a button of the foot. */ private at = 'rule'; private from?: HTMLElement; private readonly stick = new Stick();
  constructor(private readonly told: Told) {}

  /** Where it was left: whoever comes back from a drill goes on reading. */
  open(): void { this.on = true; this.from = document.activeElement instanceof HTMLElement ? document.activeElement : undefined; this.stick.arm(); $('title').inert = true; this.at = 'rule'; $('guide').hidden = false; this.draw(); }
  close(): void { if (!this.leave()) return; this.told.tick(); this.from?.focus({ preventScroll: true }); this.told.closed(); }
  private leave(): boolean { if (!this.on) return false; this.on = false; $('guide').hidden = true; $('title').inert = false; return true; }

  private get rules(): Part['rules'] { return this.all[this.part].rules; }
  /** The one after this one: past the last of a part comes the next part. */
  private get after(): [number, number] { return this.rule + 1 < this.rules.length ? [this.part, this.rule + 1] : [(this.part + 1) % this.all.length, 0]; }
  private get names(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#guide .hw-list button')]; }
  private get foot(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#guide .ct-foot button:not([hidden])')]; }

  private button(key: string, text: string, press: () => void, cls = ''): HTMLButtonElement {
    const b = document.createElement('button'); b.textContent = text; b.className = cls; b.dataset.key = key; b.onclick = press; b.onfocus = () => { if (this.at !== key) { this.at = key; this.mark(); } }; return b;
  }
  private draw(): void {
    const box = $('guide'), top = head('How to play', 'guide-title'), side = el('div', '', 'ct-side hw-side'), tabs = el('div', '', 'ct-tabs'), list = el('div', '', 'hw-list'), foot = el('footer', '', 'ct-foot');
    top.append(el('small', '', 'hw-count')); tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'How to play');
    this.all.forEach((p, i) => { const b = el('button', p.name); b.id = `guide-tab-${i}`; b.dataset.part = String(i); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'guide-list'); b.onclick = () => this.show(i, 0); tabs.append(b); });
    list.id = 'guide-list'; list.setAttribute('role', 'tabpanel'); side.append(tabs, list);
    const next = this.button('next', '', () => this.show(...this.after, false), 'hw-next'); next.append(el('b', 'Next'), el('small'));
    foot.append(this.button('back', 'Back', () => this.close(), 'back'), this.button('try', 'Try it', () => { const at = drillOf(this.rules[this.rule]); this.told.press(); this.leave(); this.told.train(at); }, 'hw-try'), next);
    const left = el('div', '', 'ct-hand hw-left'); left.setAttribute('aria-live', 'polite'); box.replaceChildren(top, left, side, foot); this.fill(); this.tell(); this.mark();
  }
  /** The names of a part. They stay while its rules are read: the cursor and a screen reader keep their place. */
  private fill(): void {
    const list = document.querySelector<HTMLElement>('#guide .hw-list')!; list.dataset.long = String(this.rules.length > 8); list.setAttribute('aria-labelledby', `guide-tab-${this.part}`);
    list.replaceChildren(...this.rules.map((r, i) => { const b = el('button'); b.append(el('b', r.name)); b.onclick = b.onfocus = () => { if (this.at !== 'rule' || i !== this.rule) this.show(this.part, i); }; return b; }));
    document.querySelectorAll<HTMLElement>('#guide [data-part]').forEach((b, i) => { b.setAttribute('aria-selected', String(i === this.part)); b.tabIndex = i === this.part ? 0 : -1; });
  }
  /** The rule on show: its picture, its number, its words. */
  private tell(): void {
    const r = this.rules[this.rule], view = SHOWN[this.part][r.name], pic = el('div', '', 'hw-pic'), say = el('div', '', 'ct-say hw-say'), box = $('guide'); pic.setAttribute('aria-hidden', 'true'); pic.dataset.club = String(view.club ?? 0); pic.append(...view.draw(), el('strong', r.tag)); say.append(el('h3', r.name));
    if (r.points) { const l = el('div', '', 'hw-points'); for (const p of r.points) { const s = el('span'); s.append(el('b', String(p.worth)), el('i', p.name), el('small', p.how)); l.append(s); } say.append(l); }
    say.append(el('p', r.says)); box.querySelector('.hw-left')!.replaceChildren(pic, say);
    box.querySelector('.hw-count')!.textContent = `${this.rule + 1} / ${this.rules.length}`; const [p, i] = this.after; box.querySelector('.hw-next small')!.textContent = this.all[p].rules[i].name;
    box.querySelector<HTMLElement>('.hw-try')!.hidden = r.drill === undefined; this.names.forEach((b, n) => { if (n === this.rule) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  private mark(): void {
    const b = this.at === 'rule' ? this.names[this.rule] : this.foot.find((q) => q.dataset.key === this.at) ?? this.names[this.rule];
    for (const q of [...this.names, ...this.foot]) q.classList.toggle('on', q === b); if (document.activeElement !== b) b.focus({ preventScroll: true });
  }
  /** `hold`: the cursor goes with the rule. NEXT keeps it, to be pressed again. */
  private show(part: number, rule: number, hold = true): void { const other = part !== this.part; this.part = part; this.rule = rule; if (hold) this.at = 'rule'; if (other) this.fill(); this.tell(); this.mark(); this.told.tick(); }
  private stand(key: string): void { this.at = key; this.mark(); this.told.tick(); }

  act(a: Action): void {
    const tab = document.activeElement as HTMLElement | null, foot = this.foot, i = foot.findIndex((b) => b.dataset.key === this.at), n = this.all.length;
    if (a === 'back') this.close();
    else if (a === 'ok') { if (tab?.dataset.part) tab.click(); else if (i >= 0) foot[i].click(); else this.show(...this.after); }
    else if (i >= 0) { // In the foot: along it, then back to the rules.
      const to = i + (a === 'left' || a === 'up' ? -1 : 1);
      if (foot[to]) this.stand(foot[to].dataset.key!); else if (a === 'up') this.stand('rule'); else if (a === 'down') this.show(this.part, 0);
    } else {
      const l = this.names, to = inRow(l[this.rule].getBoundingClientRect(), l.map((b, k) => (k === this.rule ? new DOMRect() : b.getBoundingClientRect())), a);
      if (to >= 0) this.show(this.part, to); else if (a === 'down') this.stand(foot[0].dataset.key!); else if (a === 'up') this.stand(foot[foot.length - 1].dataset.key!); else this.show((this.part + (a === 'left' ? n - 1 : 1)) % n, 0);
    }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** Once per image. */
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
