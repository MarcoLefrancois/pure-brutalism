import { AID, CLUBS, aided, epilogue, ours, over, table, yearOf, type Club, type Season } from '../core/season';
import { awards, legends, type Medal } from '../core/awards';
import { goalOf, met, prize } from '../core/goals';
import { ended, snubbed } from '../core/sagas';
import { parting } from '../core/sequels';
import { TITLE } from './sagas';
import { crew, numbered, payroll } from '../core/purse';
import { leaving } from '../core/relief';
import { endOf } from '../core/scars';
import type { Member } from '../core/squads';
import { docked, sold } from '../core/underworld';
import { painting, pose, poster } from './poster';
import { wish } from './roster';

/* The end of a season (ending.css): who has the cup, in large; where the six finished; then our season, and the winter ahead. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const NTH = ['1st', '2nd', '3rd', '4th', '5th', '6th'], money = (n: number) => n.toLocaleString('en-US'), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
/** A club as it is said, without shouting. */
const said = (c: Club) => { const w = CLUBS[c].short; return w[0] + w.slice(1).toLowerCase(); };

export interface Star { name: string; club: Club; /** What this man is remembered for: the title, then the figure. */ for: [why: string, what: string][] }
/** Those the season is remembered by. Nobody is there twice: two titles are two lines on the same card. */
export function remembered(s: Season): Star[] {
  const l: Star[] = [], e = epilogue(s), best: Medal | undefined = awards(s).find((m) => !m.trophy);
  const put = (name: string, club: Club, why: string, what: string) => { const q = l.find((v) => v.name === name && v.club === club); if (q) q.for.push([why, what]); else l.push({ name, club, for: [[why, what]] }); };
  if (e.scorer) put(e.scorer.man.name, e.scorer.club, 'Top scorer', many(e.scorer.count, 'goal', 'goals'));
  if (best) put(best.name, best.club, 'Best player', 'The Chrome Sphere');
  if (e.broken) put(e.broken.man.name, e.broken.club, 'Most on the crane', many(e.broken.count, 'time', 'times'));
  return l;
}

export interface Leaver { man: Member; why: string }
/** Who goes this winter, and how. */
export function leavers(s: Season): Leaver[] {
  const me = ours(s), hall = over(s) ? legends(s) : [];
  return crew(s, me).filter((p) => leaving(s, p)).map((man) => ({ man, why: hall.some((g) => g.club === me && g.name === man.name) ? 'Hall of Fame' : endOf(s, man.name!) ? 'Career over' : sold(s, man.name) ? 'Sold' : parting(s, man.name) ? 'You let go' : snubbed(s, man.name) ? 'Lost the duel' : man.implant ? 'Leaves an implant' : 'Leaves us' }));
}

/** The line under the title: our season, in one breath. */
export function summed(s: Season): string {
  const me = ours(s), f = s.results[s.results.length - 1], raid = docked(s);
  const how = epilogue(s).champion === me ? 'The cup is ours.' : f.clubs.includes(me) ? 'One match short.' : `${said(me)} finish ${NTH[table(s).findIndex((r) => r.club === me)]}.`;
  return raid ? `${how} The Raid took ${many(raid, 'point', 'points')}.` : how;
}

/** What the club opens the winter with: its purse, the goal it reached, and the help of the league. */
export const opening = (s: Season): number => { const me = ours(s); return s.purse[me] + prize(s, me) + (aided(s).includes(me) ? AID.credits : 0); };

/** How many leavers have a face before the others are only counted. */
export const SHOWN = 3;

export function endingPage(s: Season): HTMLElement {
  const me = ours(s), rows = table(s), f = s.results[s.results.length - 1], cup = epilogue(s).champion, at = f.clubs[0] === cup ? 0 : 1, other = f.clubs[1 - at];
  const root = el('section', '', 'ending'), club = (e: HTMLElement, c: Club) => { e.dataset.club = String(c); return e; }, pic = (e: HTMLElement, c: Club, name: string) => pose(e, name, c, s);
  const stage = club(el('article', '', 'nd-stage'), cup), star = poster(s, cup, crew(s, cup).map((p) => p.number)), words = el('div', '', 'nd-words'), score = el('div', String(f.score[at]), 'nd-score');
  stage.dataset.ours = String(cup === me); score.append(el('span', '–'), String(f.score[1 - at])); score.setAttribute('aria-label', `${f.score[at]} to ${f.score[1 - at]}`);
  words.append(el('em', `Champions ${yearOf(s)}`), el('h3', CLUBS[cup].short), score, el('p', f.score[0] === f.score[1] ? `The final, against ${said(other)}. Nobody scored in overtime: first in the table takes it.` : `The final, against ${said(other)}.`));
  stage.append(el('i', '', 'nd-crest'), ...(star ? [painting(s, cup, numbered(s, cup, star))] : []), words);

  const places = el('ol', '', 'nd-places');
  rows.forEach((r, i) => { const li = club(el('li', '', r.club === me ? 'mine' : ''), r.club), pts = el('span'); pts.append(el('strong', String(r.points).replace('-', '−')), ' ', el('small', 'pts')); li.append(el('b', String(i + 1)), el('i', '', 'nd-crest'), pts); li.setAttribute('aria-label', `${NTH[i]}, ${said(r.club)}, ${many(r.points, 'point', 'points')}`); places.append(li); });

  const side = el('div', '', 'nd-side'), g = goalOf(s, me);
  if (g) { const box = el('div', '', 'nd-goal'), what = el('span'), done = met(s, me, g), stamp = el('em', done ? 'Reached' : 'Missed'); box.dataset.is = done ? 'reached' : 'missed'; if (done) stamp.append(' ', el('small', `+${money(prize(s, me))}`)); what.append(el('small', 'Our goal'), ' ', el('b', wish(g))); box.append(what, stamp); side.append(box); }
  const plot = ended(s); if (plot) { const box = el('div', '', 'nd-goal'), what = el('span'); box.dataset.is = plot.end === 'won' ? 'reached' : 'missed'; what.append(el('small', TITLE[plot.plot]), ' ', el('b', plot.name)); box.append(what, el('em', plot.end === 'won' ? 'Won' : 'Lost')); side.append(box); }
  const stars = remembered(s), men = el('div', '', 'nd-men'); men.dataset.n = String(stars.length);
  for (const [i, q] of stars.entries()) { const card = pic(club(el('div', '', 'nd-man'), q.club), q.club, q.name), t = el('div'); card.style.setProperty('--i', String(i)); t.append(el('b', q.name)); for (const [why, what] of q.for) { t.append(el('small', why, 'why')); if (q.for.length === 1 || why !== 'Best player') t.append(el('small', what)); } card.append(t); men.append(card); }
  if (stars.length) side.append(men);

  const winter = el('div', '', 'nd-winter'), gone = leavers(s), out = el('div', '', 'nd-out'), now = payroll(s, me), then = payroll(s, me, 1), purse = el('div', '', 'nd-money');
  for (const { man, why } of gone.slice(0, SHOWN)) { const r = el('div'), t = el('span'); t.append(el('b', man.name), el('small', why)); r.append(pic(el('i'), me, man.name!), t); out.append(r); }
  if (gone.length > SHOWN) out.append(el('small', `And ${gone.slice(SHOWN).map((q) => q.man.name).join(', ')}.`, 'more')); if (!gone.length) out.append(el('p', 'All twelve stay.'));
  const cash = (what: string, ...l: (string | HTMLElement)[]) => { const e = el('span'), b = el('b'); b.append(...l); e.append(el('small', what), b); return e; };
  purse.append(cash(aided(s).includes(me) ? 'Credits, with help' : 'Credits', money(opening(s))), cash('Wages a match', ...(then === now ? [money(now)] : [el('s', `${money(now)} › `), money(then)]))); if (then > now) purse.lastElementChild!.classList.add('up');
  winter.append(el('h3', `Winter ${yearOf(s) + 1}`), out, purse); side.append(winter);
  root.dataset.gone = String(gone.length); root.append(stage, places, side); return root;
}
