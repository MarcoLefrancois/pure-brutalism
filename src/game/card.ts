import type { Club, Season } from '../core/season';
import { shirtOf, STRONG, type Attributes, type Member } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { PLAYABLE, wordOn } from '../core/invited';
import type { Scar } from '../core/scars';
import { overall } from '../core/overall';
import { worthOf, type Worth } from './choices';
import { portrait, scarred, sonOf, type Later } from './roster';
import { NAMES, el, gauge, many, money, relic, signed, tone } from './parts';
import { painting } from './poster';
import { Stick, actionOf, type Action } from './menu';
import { LINES, STATS, face, pictured } from './versus';

/** What he has done since the career began. */
export interface Career { /** How it stands with him when it is about to end. */ last: string; medals: string[]; matches: number; goals: number; crane: number }
/** What he has learned, and a word on the points that wait. */
export interface Grown { total: number; word: string }
/** A man as a screen knows him: `club` paints the card, `state` is a word on his health, `where` what he is doing here. */
export interface Shown {
  man: Member; club: number; /** The season he is seen in: it knows the face of a recruit. */ season: Season | undefined; energy: number; state?: string; where: string; /** The row of faces he stands in. */ group: 'Nine' | 'Bench' | 'Market';
  /** Only a season has birthdays, a career, scars and stories. */ age?: number; career?: Career; scars?: Scar[]; /** What he lived through with my club, a line each. */ stories?: string[]; grown?: Grown;
  /** What stands between him and a second implant. Only for my men, in a season. */ later?: Later;
}
export interface Row { key: keyof Attributes; name: string; value: number; /** Against the man he is measured with. */ gap: number }
const same = (a: Member, b: Member) => a.number === b.number && a.name === b.name;
/** His eight numbers beside those of the man the card opened on. Nothing to say about that man himself. */
export function read(p: Member, first: Member): { rows: Row[]; says: string } {
  const rows = STATS.map(([key, name]) => ({ key, name, value: p.attr[key], gap: p.attr[key] - first.attr[key] }));
  return { rows, says: same(p, first) ? '' : rows.every((r) => !r.gap) ? 'Same numbers as' : 'Against' };
}

/** One implant on the card. `wait`: why he cannot have it yet. */
export interface Piece extends Worth { on: boolean; wait?: string }
/** What he wears, or what he could wear. The second is told only when there is something to say about it. */
export function pieces(p: Member, next?: Later): Piece[] {
  const l: Piece[] = [{ ...worthOf(p, 'fit'), on: !!p.implant }]; if (p.second || next?.shut || next?.price) l.push({ ...worthOf(p, 'second'), on: !!p.second, ...(!p.second && next?.shut && { wait: next.shut }) }); return l;
}
/** One line of his life. */
export interface Mark { kind: 'cup' | 'scar' | 'tale'; head: string; text: string }
/** His titles and the end that comes, then his scars, then his stories. */
export function marksOf(q: Pick<Shown, 'career' | 'scars' | 'stories'>): Mark[] {
  const first = [q.career?.last, q.career?.medals.length && `${q.career.medals.join(', ')}.`].filter(Boolean).join(' ');
  return [...(first ? [{ kind: 'cup' as const, head: first, text: '' }] : []), ...(q.scars ?? []).map((v): Mark => ({ kind: 'scar', ...scarred(v) })), ...(q.stories ?? []).map((v): Mark => { const cut = v.indexOf(', '); return { kind: 'tale', head: v.slice(0, cut), text: v.slice(cut + 2) }; })];
}

const $ = (id: string) => document.getElementById(id)!;
const box = (cls: string, ...l: (Node | string)[]): HTMLElement => { const d = el('div', '', cls); d.append(...l); return d; };
const nameOf = (p: Member): string => p.name ?? `Number ${shirtOf(p)}`;
/** A bar is full at that many points: past a hundred, an implant still shows. */
const FULL = 120, share = (n: number): string => `${Math.max(0, Math.min(100, (n / FULL) * 100))}%`;

/** The man himself, as large as the page allows, with all that names him on his own picture. */
function hero(q: Shown): HTMLElement {
  const { man: p, club } = q, seen = pictured(p, club as Club), d = box('pc-hero', el('span', String(shirtOf(p)), 'pc-shirt')), line = LINES[p.name ?? ''] ?? RATINGS[p.name ?? '']?.[1] ?? wordOn(p.name ?? '');
  d.dataset.club = String(club); d.dataset.face = String(seen); d.firstElementChild!.setAttribute('aria-hidden', 'true');
  if (seen && q.season) d.append(painting(q.season, club as Club, p)); else if (seen) { const i = el('img') as HTMLImageElement; i.src = face(p.name!, club, q.season); i.alt = p.name!; i.dataset.cut = 'false'; d.append(i); }
  const name = el('h2', nameOf(p)), score = el('strong', String(overall(p)), 'pc-ov'), tags = box('pc-tags', el('em', q.where)); name.id = 'card-name'; score.append(el('small', 'Overall')); if (q.state) tags.append(el('em', q.state, 'bad'));
  d.append(box('pc-name', el('p', `#${shirtOf(p)} ${p.role}`, 'pc-role'), name, el('p', [PLAYABLE[club]?.club, p.from, q.age && `Age ${q.age}`, sonOf(p.name)].filter(Boolean).join(', '), 'pc-from'), ...(line ? [el('p', line, 'pc-line')] : [])), score, tags, box('pc-energy', el('span', 'Energy'), gauge(q.energy), el('b', String(Math.round(q.energy)))));
  return d;
}
/** His eight numbers, those of his role first. The amber tick on a bar is the man he is measured with. */
function numbers(q: Shown, first: Shown): HTMLElement {
  const { rows, says } = read(q.man, first.man), strong = STRONG[q.man.role] as (keyof Attributes)[], head = box('pc-head', el('h3', 'Numbers')), stats = box('pc-stats');
  if (says) head.append(box('pc-vs', el('span', says), el('b', nameOf(first.man)), portrait(first.man, first.club, first.season)));
  for (const r of [...strong.map((k) => rows.find((v) => v.key === k)!), ...rows.filter((v) => !strong.includes(v.key))]) {
    const d = box(strong.includes(r.key) ? 'strong' : '', el('span', r.name)), bar = el('i'); if (r.gap) d.append(el('em', signed(r.gap), tone(r.gap)));
    bar.style.setProperty('--now', share(r.value)); if (says) bar.style.setProperty('--was', share(r.value - r.gap)); d.append(el('strong', String(r.value)), bar); stats.append(d);
  }
  return box('pc-numbers', head, stats);
}
/** What he wears, in colour; what he could wear, in grey, with what it would give him. */
function kit(q: Shown): HTMLElement {
  return box('pc-kit', box('pc-head', el('h3', 'Implants')), box('pc-implants', ...pieces(q.man, q.later).map((v) => {
    const gives = v.effects.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', '), d = box(v.on ? 'on' : v.wait ? 'wait' : '', relic(v.name), el('b', v.name)); if (!v.wait) d.append(el('em', v.on ? `${signed(v.to - v.from)} Overall` : `${v.from} › ${v.to}`));
    d.append(el('small', v.on ? `${v.word === 'Fitted' ? '' : `${v.word}. `}${gives}` : v.wait ?? `Not fitted. ${gives}`)); if (v.heirs) d.append(el('small', `From ${v.heirs.names.join(', then ')}: ${v.heirs.gives.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}`)); return d;
  })));
}
/** Matches, goals, victims, then what stays with him. A small screen shows the first lines and counts the others. Nothing outside a season. */
function life(q: Shown): HTMLElement | undefined {
  const { career: c, grown: g } = q, l = marksOf(q); if (!c && !g && !l.length) return undefined;
  const d = box('pc-life', box('pc-head', el('h3', 'Career'), ...(g ? [el('span', g.word)] : []))), did: [string, number][] = [...(c ? [['Matches', c.matches], ['Goals', c.goals], ['Sent to the crane', c.crane]] as [string, number][] : []), ...(g ? [['Experience', g.total]] as [string, number][] : [])];
  if (did.length) d.append(box('pc-did', ...did.map(([k, n]) => box('', el('strong', money(n)), el('span', k))))); if (!l.length) return d;
  const marks = box('pc-marks', ...l.map((m) => { const p = el('p', '', m.kind); p.append(el('b', m.head)); if (m.text) p.append(el('span', m.text)); return p; })); d.append(marks); d.classList.toggle('long', l.length > 3);
  // How many lines are out of sight depends on the window: the sheet hides them, one count for each case.
  for (const n of [1, 2, 3]) if (l.length > n) marks.append(el('small', `And ${many(l.length - n, 'more', 'more')}`, `past-${n}`));
  return d;
}

/** One man at a time, over whatever screen asked for him. His team stands in a row above: press a face, or go left and right. */
export class Card {
  on = false; private list: Shown[] = []; private at = 0; private first!: Shown; private since = 0; private held = false; private from: HTMLElement | null = null; private readonly stick = new Stick();
  private rail: HTMLElement[] = []; private readonly count = el('span'); private readonly shut: HTMLElement;
  constructor(private readonly told: { tick(): void; press(): void }) {
    const button = (text: string, cls: string, go: () => void): HTMLElement => { const b = el('button', text, cls); b.onclick = go; return b; }, prev = button('‹', 'btn-secondary', () => this.turn(-1)), next = button('›', 'btn-secondary', () => this.turn(1));
    this.shut = button('BACK', 'btn-secondary back', () => this.close()); this.shut.id = 'card-close'; prev.id = 'card-prev'; next.id = 'card-next'; prev.setAttribute('aria-label', 'Previous player'); next.setAttribute('aria-label', 'Next player'); this.count.id = 'card-at'; this.count.setAttribute('aria-live', 'polite');
    $('card').replaceChildren(el('div', '', 'pc-rail'), el('div', '', 'pc-hero'), el('div', '', 'pc-what'), box('foot', this.shut, box('pages', prev, this.count, next)));
  }
  /** `against`: the man the others are measured with, when it is not the one shown first. */
  open(list: Shown[], at: number, against = list[at].man): void {
    this.list = list; this.at = at; this.first = list.find((q) => same(q.man, against)) ?? { ...list[at], man: against }; this.on = true; this.since = performance.now(); this.from = document.activeElement as HTMLElement | null; this.stick.arm(); $('card').hidden = false; this.line(); this.draw(); this.shut.focus({ preventScroll: true });
  }
  close(): void { if (!this.on || performance.now() - this.since < 200) return; this.on = false; this.held = true; $('card').hidden = true; this.told.press(); this.from?.focus({ preventScroll: true }); }
  private turn(step: number): void { this.show((this.at + step + this.list.length) % this.list.length); }
  private show(i: number): void { if (i === this.at) return; this.at = i; this.told.tick(); this.draw(); }
  /** The faces: my nine, my bench, then those I could buy. Built once, so the finger keeps its place. */
  private line(): void {
    const groups = new Map<string, HTMLElement>();
    this.rail = this.list.map((q, i) => {
      const b = el('button', '', 'pc-man'); b.dataset.club = String(q.club); b.setAttribute('aria-label', `${nameOf(q.man)}, Overall ${overall(q.man)}`); b.append(portrait(q.man, q.club, q.season), el('b', String(overall(q.man)))); if (same(q.man, this.first.man)) b.append(el('em', 'vs')); b.onclick = () => this.show(i);
      if (!groups.has(q.group)) groups.set(q.group, box('pc-group', el('h3', q.group))); groups.get(q.group)!.append(b); return b;
    });
    document.querySelector('#card .pc-rail')!.replaceChildren(...groups.values());
  }
  private draw(): void {
    const q = this.list[this.at], card = $('card'), v = life(q), rail = card.querySelector('.pc-rail')!, on = this.rail[this.at]; card.dataset.club = String(q.club);
    this.rail.forEach((b, i) => b.setAttribute('aria-pressed', String(i === this.at)));
    const mid = (b: Element): number => { const r = b.getBoundingClientRect(); return r.left + r.width / 2; }; rail.scrollLeft += mid(on) - mid(rail);
    card.querySelector('.pc-hero')!.replaceWith(hero(q)); card.querySelector('.pc-what')!.replaceChildren(numbers(q, this.first), box('pc-side', kit(q), ...(v ? [v] : [])));
    this.count.textContent = `${this.at + 1} of ${this.list.length}`; this.count.setAttribute('aria-label', `${nameOf(q.man)}, ${this.count.textContent}`);
  }
  /** A button reached with Tab is pressed; anywhere else, OK is the way back. */
  act(a: Action): void {
    if (a === 'left' || a === 'right') { this.turn(a === 'left' ? -1 : 1); this.shut.focus({ preventScroll: true }); return; } if (a !== 'ok' && a !== 'back') return;
    const b = document.activeElement as HTMLElement | null; if (a === 'ok' && b !== this.shut && b !== this.rail[this.at] && b?.matches('#card button:focus-visible')) b.click(); else this.close();
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to the card. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
