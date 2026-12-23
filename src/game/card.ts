import { ARCHETYPE, IMPLANTS, type Attributes, type Member } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { perks } from '../core/gear';
import type { Scar } from '../core/scars';
import { carved } from './roster';
import { Stick, actionOf, type Action } from './menu';
import { LINES, STATS, face, pictured } from './versus';

/** A man as a screen knows him: `club` paints the card, `state` is a word on his health, `where` what he is doing here. */
export interface Shown { man: Member; club: number; energy: number; state?: string; where: string; /** Only a season has birthdays. */ age?: number; /** What he has done since the career began. */ career?: string; scars?: Scar[]; /** What he lived through with my club, a line each. */ stories?: string[] }
/** What each number does on the floor, as the rules read it and nothing more. */
export const DOES: Record<keyof Attributes, string> = {
  AGR: 'Hits harder, slides longer', ATT: 'Holds hard passes, slides longer', DEF: 'Loses less when he is hit', SPD: 'Runs faster', THR: 'Throws faster and further', POW: 'Hurts more when he hits', STA: 'Sprints for longer', INT: 'Reads the ball sooner',
};
/** The end of a bar. The best man there is, with an implant on top, stays under it. */
export const MOST = 120;
export interface Row { key: keyof Attributes; name: string; value: number; /** Against the man he is measured with. */ gap: number }
/** His eight numbers beside those of the man the card opened on. That man himself is set against his trade. */
export function read(p: Member, first: Member): { rows: Row[]; says: string } {
  const self = p.number === first.number && p.name === first.name, base = self ? ARCHETYPE[p.role] : first.attr, rows = STATS.map(([key, name]) => ({ key, name, value: p.attr[key], gap: p.attr[key] - base[key] })), even = rows.every((r) => !r.gap);
  return { rows, says: self ? (even ? `The usual numbers for his trade.` : `Against an ordinary ${p.role}.`) : even ? `Same numbers as ${first.name}.` : `Against ${first.name}, ${first.role}.` };
}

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
    const { man: p, club, energy, state, where, age, career, scars, stories } = this.list[this.at], { rows, says } = read(p, this.first), line = LINES[p.name ?? ''], box = $('card'), img = $('card-face') as HTMLImageElement, seen = pictured(p, club);
    box.dataset.club = String(club); box.dataset.face = String(seen); if (seen) img.src = face(p.name!, club); img.alt = seen ? p.name! : ''; $('card-number').textContent = String(p.number);
    $('card-name').textContent = p.name ?? `Number ${p.number}`; $('card-role').textContent = `${p.role}, number ${p.number}${p.from ? `, ${p.from}` : ''}${age ? `, age ${age}` : ''}`; $('card-career').textContent = career ?? ''; $('card-where').textContent = where; $('card-line').textContent = line ?? RATINGS[p.name ?? '']?.[1] ?? '';
    const bar = $('card-energy'); bar.style.setProperty('--left', `${energy}%`); bar.dataset.state = energy < 40 ? 'low' : energy < 70 ? 'tired' : 'fresh'; $('card-left').textContent = `Energy ${Math.round(energy)}`; $('card-state').textContent = state ?? '';
    $('card-implant').replaceChildren(...carved(scars ?? []), ...(stories ?? []).map((t) => el('p', t, 'scar tale')), ...(p.implant ? [el('b', p.proto ? `${p.implant}, overclocked` : p.implant), el('span', `${IMPLANTS[p.role].says}${p.legacy ? ` From ${p.legacy.join(', then ')}: ${Object.entries(perks(p.legacy, p.role, p.glory)).map(([k, v]) => `${STATS.find((q) => q[0] === k)![1].toLowerCase()} +${v}`).join(', ')}.` : ''}`)] : []));
    $('card-stats').replaceChildren(...rows.map((r) => {
      const d = el('div', '', r.gap > 0 ? 'more' : r.gap < 0 ? 'less' : ''), i = el('i'); i.style.setProperty('--now', `${Math.min(100, (r.value / MOST) * 100)}%`); i.style.setProperty('--was', `${((r.value - r.gap) / MOST) * 100}%`);
      d.append(el('b', r.name), el('small', p.role === 'Goalkeeper' && r.key === 'DEF' ? 'Stops more shots' : DOES[r.key]), i, el('strong', String(r.value)), el('em', r.gap ? `${r.gap > 0 ? '+' : '−'}${Math.abs(r.gap)}` : '')); return d;
    }));
    $('card-says').textContent = says; $('card-at').textContent = `${this.at + 1} of ${this.list.length}`;
  }
  act(a: Action): void { if (a === 'left' || a === 'right') this.turn(a === 'left' ? -1 : 1); else if (a === 'ok' || a === 'back') this.close(); }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to the card. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
