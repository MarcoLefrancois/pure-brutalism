import type { Season } from '../core/season';
import { shirtOf, STRONG, type Attributes, type Member } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { PLAYABLE, wordOn } from '../core/invited';
import type { Scar } from '../core/scars';
import { overall } from '../core/overall';
import { worthOf, type Worth } from './choices';
import { sonOf, carved, type Later } from './roster';
import { Stick, actionOf, type Action } from './menu';
import { turn } from './reader';
import { LINES, STATS, face, pictured } from './versus';

/** A man as a screen knows him: `club` paints the card, `state` is a word on his health, `where` what he is doing here. */
export interface Shown { man: Member; club: number; /** The season he is seen in: it knows the face of a recruit. */ season: Season | undefined; energy: number; state?: string; where: string; /** Only a season has birthdays. */ age?: number; /** What he has done since the career began. */ career?: string; scars?: Scar[]; /** What he lived through with my club, a line each. */ stories?: string[]; /** What he has learned, and the points that wait. */ grown?: string; /** What stands between him and a second implant. Only for my men, in a season. */ later?: Later }
export interface Row { key: keyof Attributes; name: string; value: number; /** Against the man he is measured with. */ gap: number }
const same = (a: Member, b: Member) => a.number === b.number && a.name === b.name;
/** His eight numbers beside those of the man the card opened on. Nothing to say about that man himself. */
export function read(p: Member, first: Member): { rows: Row[]; says: string } {
  const rows = STATS.map(([key, name]) => ({ key, name, value: p.attr[key], gap: p.attr[key] - first.attr[key] }));
  return { rows, says: same(p, first) ? '' : rows.every((r) => !r.gap) ? `Same numbers as ${first.name}.` : `Against ${first.name}, ${first.role}.` };
}

/** One implant on the card. `wait`: why he cannot have it yet. */
export interface Piece extends Worth { on: boolean; wait?: string }
/** What he wears, or what he could wear. The second is told only when there is something to say about it. */
export function pieces(p: Member, next?: Later): Piece[] {
  const l: Piece[] = [{ ...worthOf(p, 'fit'), on: !!p.implant }]; if (p.second || next?.shut || next?.price) l.push({ ...worthOf(p, 'second'), on: !!p.second, ...(!p.second && next?.shut && { wait: next.shut }) }); return l;
}
const NAMES = Object.fromEntries(STATS) as Record<keyof Attributes, string>, signed = (n: number) => `${n < 0 ? '−' : '+'}${Math.abs(n)}`;

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };

/** One man at a time, over whatever screen asked for him. Left and right go through the others. */
export class Card {
  on = false; private list: Shown[] = []; private at = 0; private first!: Member; private since = 0; private held = false; private from: HTMLElement | null = null; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void }) { $('card-prev').onclick = () => this.turn(-1); $('card-next').onclick = () => this.turn(1); $('card-close').onclick = () => this.close(); }
  /** `against`: the man the others are measured with, when it is not the one shown first. */
  open(list: Shown[], at: number, against = list[at].man): void { this.list = list; this.at = at; this.first = against; this.on = true; this.since = performance.now(); this.from = document.activeElement as HTMLElement | null; this.stick.arm(); $('card').hidden = false; this.draw(); $('card-close').focus({ preventScroll: true }); }
  close(): void { if (!this.on || performance.now() - this.since < 200) return; this.on = false; this.held = true; $('card').hidden = true; this.told.press(); this.from?.focus({ preventScroll: true }); }
  private turn(step: number): void { this.at = (this.at + step + this.list.length) % this.list.length; this.told.tick(); this.draw(); }
  private draw(): void {
    const { man: p, club, season, energy, state, where, age, career, scars, stories, grown, later } = this.list[this.at], { rows, says } = read(p, this.first), box = $('card'), img = $('card-face') as HTMLImageElement, seen = pictured(p, club), home = PLAYABLE[club], put = (id: string, text = '') => { $(id).textContent = text; };
    // Never the face of the man before under this name: hidden until his own is there.
    const src = seen ? face(p.name!, club, season) : ''; box.dataset.club = String(club); box.dataset.face = String(seen); img.alt = seen ? p.name! : '';
    if (src && img.getAttribute('src') !== src) { img.style.visibility = 'hidden'; img.onload = () => { img.style.visibility = ''; }; img.src = src; }
    put('card-number', String(shirtOf(p))); put('card-name', p.name ?? `Number ${shirtOf(p)}`); put('card-role', `#${shirtOf(p)} ${p.role}`); put('card-from', [home?.club, p.from, age && `Age ${age}`, sonOf(p.name)].filter(Boolean).join(' · ')); put('card-where', where); put('card-overall', String(overall(p)));
    const bar = $('card-energy'); bar.style.setProperty('--left', `${energy}%`); bar.dataset.state = energy < 40 ? 'low' : energy < 70 ? 'tired' : 'fresh'; put('card-left', String(Math.round(energy))); put('card-state', state);
    const strong = STRONG[p.role] as (keyof Attributes)[];
    $('card-stats').replaceChildren(...[...strong.map((k) => rows.find((r) => r.key === k)!), ...rows.filter((r) => !strong.includes(r.key))].map((r) => {
      const d = el('div', '', strong.includes(r.key) ? 'strong' : ''); d.append(el('span', r.name)); if (r.gap) d.append(el('em', signed(r.gap), r.gap > 0 ? 'more' : 'less')); d.append(el('b', String(r.value)));
      if (strong.includes(r.key)) { const i = el('i'); i.style.setProperty('--now', `${Math.min(100, r.value)}%`); d.append(i); } return d;
    })); put('card-says', says);
    $('card-implant').replaceChildren(...pieces(p, later).map((v) => {
      const d = el('div', '', v.on ? 'on' : v.wait ? 'wait' : ''); d.append(el('b', v.name), el('small', v.on ? v.word : v.wait ?? 'Not fitted')); if (v.wait) return d;
      const by = v.to - v.from, worth = el('p'), does = el('p', '', 'does'); worth.append(el('strong', signed(by), by < 0 ? 'less' : 'more'), v.on ? ' Overall from it' : ` Overall ${v.from} › ${v.to}`); does.append(...v.effects.map(([k, n]) => el('span', `${signed(n)} ${NAMES[k]}`, n > 0 ? 'more' : 'less'))); d.append(worth, does);
      if (v.heirs) d.append(el('p', `From ${v.heirs.names.join(', then ')}: ${v.heirs.gives.map(([k, n]) => `${signed(n)} ${NAMES[k]}`).join(', ')}`)); return d;
    }));
    const line = LINES[p.name ?? ''] ?? RATINGS[p.name ?? '']?.[1] ?? wordOn(p.name ?? '');
    $('card-past').replaceChildren(...(line ? [el('p', line, 'line')] : []), ...[career, grown].filter((v): v is string => !!v).map((v) => el('p', v)), ...carved(scars ?? []), ...(stories ?? []).map((v) => el('p', v, 'scar tale')));
    $('card-at').textContent = `${this.at + 1} of ${this.list.length}`; document.querySelector('#card .what')!.scrollTop = 0;
  }
  act(a: Action): void { if (a === 'left' || a === 'right') this.turn(a === 'left' ? -1 : 1); else if (a === 'up' || a === 'down') turn($('card'), a); else if (a === 'ok' || a === 'back') this.close(); }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to the card. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
