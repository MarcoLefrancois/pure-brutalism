import type { Season } from '../core/season';
import { shirtOf, ARCHETYPE, type Attributes, type Member } from '../core/squads';
import { RATINGS } from '../core/ratings';
import { PLAYABLE, wordOn } from '../core/invited';
import { bare } from '../core/gear';
import type { Scar } from '../core/scars';
import { sonOf, carved, socket, type Later } from './roster';
import { Stick, actionOf, type Action } from './menu';
import { turn } from './reader';
import { LINES, STATS, face, figure, mottoOf, pictured, restOf } from './versus';
import { about } from '../core/women';

/** A man as a screen knows him: `club` paints the card, `state` is a word on his health, `where` what he is doing here. */
export interface Shown { man: Member; club: number; /** The season he is seen in: it knows the face of a recruit. */ season: Season | undefined; energy: number; state?: string; where: string; /** The same in a word, for the plate beside his name. */ post: string; /** Only a season has birthdays. */ age?: number; /** What he has done since the career began. */ career?: string; scars?: Scar[]; /** What he lived through with my club, a line each. */ stories?: string[]; /** What he has learned, and the points that wait. */ grown?: string; /** What stands between him and a second implant. Only for my men, in a season. */ later?: Later }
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
  return { rows, says: self ? (even ? about(p.name, 'The usual numbers for his trade.') : `Against an ordinary ${p.role}.`) : even ? `Same numbers as ${first.name}.` : `Against ${first.name}, ${first.role}.` };
}

/** The man without what he wears, in the numbers it changes. */
export function bareOf(p: Member): string { const own = bare(p), l = STATS.filter(([k]) => own[k] !== p.attr[k]); return l.length ? `${about(p.name, ' Without his')} ${p.implant && p.second ? 'implants' : 'implant'}: ${l.map(([k]) => `${k} ${own[k]}`).join(', ')}.` : ''; }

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
    const { man: p, club, season, energy, state, where, post, age, career, scars, stories, grown, later } = this.list[this.at], { rows, says } = read(p, this.first), box = $('card'), img = $('card-face') as HTMLImageElement, seen = pictured(p, club), home = PLAYABLE[club], put = (id: string, text = '') => { $(id).textContent = text; };
    box.dataset.club = String(club); box.dataset.face = String(seen); if (seen) img.src = face(p.name!, club, season); img.alt = seen ? p.name! : '';
    put('card-club', home && `${home.short}\n${restOf(club)}`); put('card-team', home?.short); put('card-motto', home && `${restOf(club)} • ${mottoOf(club)}`); $('card-play').innerHTML = home ? figure(club) : ''; if (home?.synergy) $('card-play').append(el('small', home.synergy));
    put('card-number', String(shirtOf(p))); put('card-name', p.name ?? `Number ${shirtOf(p)}`); put('card-role', `#${shirtOf(p)} • ${p.role}`); put('card-from', [p.from, age && `Age ${age}`, sonOf(p.name)].filter(Boolean).join(' • ')); put('card-line', LINES[p.name ?? ''] ?? RATINGS[p.name ?? '']?.[1] ?? wordOn(p.name ?? '')); put('card-where', where && `${where}.`); put('card-career', career); put('card-grown', grown);
    put('card-post', `${post} • ${state || 'Ready'}`); $('card-post').dataset.well = String(!state);
    const bar = $('card-energy'); bar.style.setProperty('--left', `${energy}%`); bar.dataset.state = energy < 40 ? 'low' : energy < 70 ? 'tired' : 'fresh'; $('card-left').replaceChildren('Energy ', el('span', `${Math.round(energy)} / 100`)); put('card-state', state && `[ ${state} ]`);
    $('card-implant').replaceChildren(...socket(p, undefined, later), ...carved(scars ?? []), ...(stories ?? []).map((t) => el('p', t, 'scar tale')));
    $('card-stats').replaceChildren(...rows.map((r) => {
      const d = el('div', '', r.gap > 0 ? 'more' : r.gap < 0 ? 'less' : ''), i = el('i'), at = (v: number) => `${Math.min(100, (v / MOST) * 100)}%`; d.style.setProperty('--now', at(r.value)); d.style.setProperty('--was', at(r.value - r.gap));
      const well = el('span'); well.append(i, el('small', p.role === 'Goalkeeper' && r.key === 'DEF' ? 'Stops more shots' : about(p.name, DOES[r.key]))); d.append(el('b', r.name), well, el('strong', String(r.value)), el('em', r.gap ? `${r.gap > 0 ? '+' : '−'}${Math.abs(r.gap)}` : '')); return d;
    }));
    $('card-says').textContent = `${says}${bareOf(p)}`; $('card-at').textContent = `${this.at + 1} of ${this.list.length}`;
  }
  act(a: Action): void { if (a === 'left' || a === 'right') this.turn(a === 'left' ? -1 : 1); else if (a === 'up' || a === 'down') turn($('card'), a); else if (a === 'ok' || a === 'back') this.close(); }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  /** True while the pad belongs to the card. The button that closed it is not a second order for the screen below. */
  pad(g: Gamepad | undefined, now: number): boolean {
    if (this.on) { const a = this.stick.read(g, now); if (a) this.act(a); return true; }
    if (this.held) this.held = !!g && (g.buttons[0]?.pressed || g.buttons[1]?.pressed); return this.held;
  }
}
