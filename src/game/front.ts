import { starOf } from './versus';
import { careerOf, type Hero } from './home';
import type { Season } from '../core/season';
import { PLAYABLE } from '../core/invited';
import { el } from './parts';

/** The four ways into the game, with their line. The first one is what the player comes back for: the career under way, or else a match. */
const $ = (id: string) => document.getElementById(id)!;
const crest = (club: number): HTMLElement => { const i = el('i', '', 'hm-crest'); i.dataset.club = String(club); return i; };

/** `done` drills out of `all`. */
export const schooled = (done: number, all: number): string => (done >= all ? 'All done. The arena is yours' : done ? `${done} of ${all} drills done` : 'Five short drills');

/** Writes the four buttons, and puts the large one first. */
export function frontPage(season: Season | undefined, done: number, all: number): void {
  const career = careerOf(season), go = $('go'), on = $('season-go'), words = (...l: [string, string][]) => { const s = el('span', '', 'hm-words'); s.append(...l.map(([tag, t]) => el(tag, t))); return s; };
  if (career) { const bill = el('span', '', 'hm-bill'); bill.append(crest(career.me), ...(career.foe === undefined ? [] : [el('i', 'VS', 'hm-vs'), crest(career.foe)])); on.replaceChildren(words(['em', 'Career'], ['b', 'Continue'], ['small', career.line]), bill); go.replaceChildren(words(['b', 'Kick off'], ['small', 'One match, now'])); }
  else { on.replaceChildren(words(['b', 'Career'], ['small', 'One club, year after year'])); go.replaceChildren(words(['b', 'Kick off'], ['em', 'One match, now'], ['small', 'Pick your club, then theirs.'])); }
  $('train').replaceChildren(words(['b', 'Training'], ['small', schooled(done, all)])); $('watch').replaceChildren(words(['b', 'Watch'], ['small', 'They play without you']));
  const lead = career ? on : go; $('modes').prepend(...(career ? [on, go] : [go, on])); for (const b of [go, on]) b.classList.toggle('lead', b === lead);
}
/** Who stands there. */
export function signed(h: Hero): void { const p = starOf(h.club); $('star').textContent = p.name!; $('star-club').textContent = PLAYABLE[h.club].club; $('star-number').textContent = String(p.number); }
