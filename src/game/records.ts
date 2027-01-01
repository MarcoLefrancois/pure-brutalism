import { engraved } from './sagas';
import { HALL, TROPHIES, awards, type Legend } from '../core/awards';
import { crew } from '../core/purse';
import { deeds } from '../core/years';
import { CLUBS, DAYS, isFinal, over, ours, propose, table, yearOf, type Club, type Honour, type Season } from '../core/season';
import { legendOf } from './choices';
import { emblem, painting, poster } from './poster';
import { wish } from './roster';
import { LINES, PLAYS, STRENGTHS, face, figure, pictured, mottoOf, restOf, starOf } from './versus';

/** What a career leaves behind, and what it starts from: HONOURS, CAREER FILE, and CHOOSE YOUR CLUB. The table (season.ts) keeps the buttons and what they do. */

const el = (tag: string, text = '', cls = '', ...inside: HTMLElement[]) => { const e = document.createElement(tag); e.textContent = text; e.className = cls; e.append(...inside); return e; };
const tint = <T extends HTMLElement>(e: T, c: Club): T => { e.dataset.club = String(c); return e; };
const step = (e: HTMLElement, i: number) => { e.style.setProperty('--i', String(Math.min(i, 9))); return e; };

/** The four ways into the Hall of Fame, in the order an empty niche asks for them. */
export const WAYS = [
  { key: 'goals', count: HALL.goals, text: 'goals', by: (g: Legend) => g.goals >= HALL.goals, says: (g: Legend) => `${g.goals} goals` },
  { key: 'blows', count: HALL.blows, text: 'men sent to the crane', by: (g: Legend) => g.blows >= HALL.blows, says: (g: Legend) => `${g.blows} on the crane` },
  { key: 'sphere', count: 1, text: 'Chrome Sphere, best of the season', by: (g: Legend) => g.medals.some((m) => !m.trophy), says: (g: Legend) => `Chrome Sphere ${g.medals.find((m) => !m.trophy)!.year}` },
  { key: 'others', count: HALL.others, text: 'other trophies', by: (g: Legend) => g.medals.length >= HALL.others, says: (g: Legend) => `${g.medals.length} trophies` },
] as const;
/** What opened the door to him, the rarest first. */
export const entry = (g: Legend): string => (g.stood ? 'Last-stand cup' : [WAYS[2], WAYS[3], WAYS[1], WAYS[0]].find((w) => w.by(g))?.says(g) ?? `${g.goals} goals`);
export const NICHES = 4;
/** The niches still empty: first the ways nobody has taken yet, and enough of them to fill the wall. */
export const vacant = (l: Legend[]): (typeof WAYS)[number][] => { const fresh = WAYS.filter((w) => !l.some((g) => w.by(g))), used = WAYS.filter((w) => !fresh.includes(w)); return [...fresh, ...used].slice(0, Math.max(0, NICHES - l.length)); };
const ORDER = ['st', 'nd', 'rd'], nth = (n: number) => `${n}${ORDER[n - 1] ?? 'th'}`;

/** Who of my club is on the way to each door, and how far. Nobody when nobody has begun. */
export interface Near { name: string; n: number; of: number }
export function nearest(s: Season): Partial<Record<(typeof WAYS)[number]['key'], Near>> {
  const now = deeds(s), won = [...(s.medals ?? []), ...awards(s)], men = crew(s, ours(s)).map((p) => p.name!), sum = (name: string, i: 1 | 2) => (now[name]?.[i] ?? 0) + (s.past?.[name]?.[i] ?? 0);
  const first = (of: number, count: (name: string) => number): Near | undefined => { const [q] = men.map((name) => ({ name, n: count(name), of })).sort((a, b) => b.n - a.n); return q?.n ? q : undefined; };
  return { goals: first(HALL.goals, (v) => sum(v, 1)), blows: first(HALL.blows, (v) => sum(v, 2)), others: first(HALL.others, (v) => won.filter((m) => m.name === v).length) };
}
const shot = (box: HTMLElement, name: string, c: Club, s: Season | undefined, is: boolean) => { box.append(el('i', '', 'logo')); if (!is) return; const img = document.createElement('img'); img.src = face(name, c, s); img.alt = ''; img.onload = () => box.querySelector(':scope > .logo')?.remove(); img.onerror = () => img.remove(); box.append(img); };
const paint = (src: string) => { const img = document.createElement('img'); img.src = src; img.alt = ''; return img; };

function niche(g: Legend, s: Season | undefined): HTMLElement {
  const box = tint(el('article', '', 'niche gold'), g.club); shot(box, g.name, g.club, s, !!legendOf(g)); if (g.medals.length) box.title = g.medals.map((m) => `${TROPHIES[m.trophy]} ${m.year}`).join(', ');
  box.append(el('div', '', 'plaque', el('em', entry(g)), el('b', g.name), el('span', `${CLUBS[g.club].short}, until ${g.year}`))); return box;
}
/** The three trophies that open a niche two at a time, and what each is for. */
const OTHERS = [['Golden Stretcher', 'Most men put out'], ['Vault Award', 'Best goalkeeper'], ['Spark Plug', 'Best of the young']] as const;
/** An empty niche: what opens it, and whoever of mine is closest. */
function open(w: (typeof WAYS)[number], s: Season | undefined, near: Near | undefined, held: Honour | undefined): HTMLElement {
  if (w.key === 'sphere') { const q = held?.sphere, box = el('article', '', 'niche relic'); if (q) tint(box, q.club); box.append(paint('./relics/chrome-sphere.webp'), el('div', '', 'plaque', el('small', 'The Chrome Sphere, once'), el('b', q?.name ?? 'Nobody yet'), el('span', q ? `${CLUBS[q.club].short} has it since ${held!.year}` : 'Given after the final'))); return box; }
  const what = w.key === 'others' ? `${w.count} other trophies` : `${w.count} ${w.text}`;
  if (near && s) { const me = ours(s), p = crew(s, me).find((q) => q.name === near.name)!, box = tint(el('article', '', 'niche'), me), bar = el('i', '', 'hn-bar'); bar.style.setProperty('--n', `${Math.min(100, (near.n / near.of) * 100)}%`); shot(box, near.name, me, s, pictured(p, me)); box.append(el('div', '', 'plaque', el('small', what), el('b', near.name), bar, el('span', near.n >= near.of ? `${near.n}: a niche waits` : `${near.n} of ${near.of}`))); return box; }
  const box = el('article', '', 'niche three'); box.append(w.key === 'others' ? el('ul', '', '', ...OTHERS.map(([a, b]) => el('li', '', '', el('b', a), el('span', b)))) : el('strong', String(w.count), 'much'), el('div', '', 'plaque', el('small', what), el('b', 'Nobody yet'))); return box;
}
/** The face of a recruit is only known in his own career: in another one, the crest takes its place. */
const faced = (pic: string, c: Club) => { const img = paint(pic); img.onerror = () => img.replaceWith(tint(el('i', '', 'yr-crest'), c)); return img; };
const row = (k: string, name: string, c: Club, pic?: string, more = '') => tint(el('div', '', pic ? 'yr-row more' : 'yr-row', pic ? faced(pic, c) : tint(el('i', '', 'yr-crest'), c), el('small', k), el('b', name), ...(more ? [el('span', more)] : [])), c);
const hung = (c: Club) => { const img = emblem(c); img.classList.add('yr-pic'); return img; };
function banner(h: Honour, s: Season | undefined): HTMLElement {
  const won = h.champion === h.club, rows = el('div', '', 'yr-rows'), box = tint(el('article', '', won ? 'year cup' : 'year', hung(h.champion), el('div', '', 'yr-head', el('h3', String(h.year)), el('strong', won ? 'Champions' : nth(h.place))), rows), h.club);
  if (!won) rows.append(row('Cup', CLUBS[h.champion].short, h.champion)); if (h.scorer) rows.append(row('Scorer', h.scorer.name, h.scorer.club, face(h.scorer.name, h.scorer.club, s), `${h.scorer.goals} goals`)); if (h.sphere) rows.append(row('Sphere', h.sphere.name, h.sphere.club, face(h.sphere.name, h.sphere.club, s)));
  if (h.aim) box.append(el('p', '', h.aim.met ? 'met' : 'missed', el('b', h.aim.met ? '✔ Kept' : '✘ Missed'), el('span', `: ${wish(h.aim)}`, 'wish')));
  if (h.saga) box.append(el('p', '', h.saga.end === 'won' ? 'met' : 'missed', el('span', engraved(h.saga), 'wish'))); return box;
}
/** The season being played: where my club stands, and what is left before the final. */
function current(s: Season): HTMLElement {
  const me = ours(s), l = table(s), at = l.findIndex((r) => r.club === me), r = l[at], left = DAYS - s.day, begun = s.day > 0;
  return tint(el('article', '', 'year now', hung(me), el('div', '', 'yr-head', el('h3', `${yearOf(s)}, now`), el('strong', begun ? nth(at + 1) : 'Day 1')), el('div', '', 'yr-rows', el('p', begun ? `${r.won} won, ${r.lost} lost${r.drawn ? `, ${r.drawn} drawn` : ''}` : 'Nothing is played yet'), el('p', isFinal(s) ? 'Only the final is left' : `${left} ${left === 1 ? 'match' : 'matches'} before the final`))), me);
}
/** `l`: the seasons that are over, the last one first. `s`: the one being played, if there is one. */
export function honoursPage(l: Honour[], s: Season | undefined): HTMLElement {
  const old = l.flatMap((h) => h.hall ?? []), near = s ? nearest(s) : {}, held = l.find((h) => h.sphere), wall = el('div', '', 'niches', ...old.map((g) => niche(g, s)), ...vacant(old).map((w) => open(w, s, w.key === 'sphere' ? undefined : near[w.key], held))), years = el('div', '', 'years', ...(s && !over(s) ? [current(s)] : []), ...l.map((h) => banner(h, s)));
  for (const w of [wall, years]) [...w.children].forEach((e, i) => step(e as HTMLElement, i)); years.dataset.n = String(Math.min(6, years.children.length)); years.dataset.long = String(years.children.length > 6);
  // A wheel turns up and down, and the wall goes sideways.
  for (const q of [wall, years]) q.addEventListener('wheel', (e) => { if (e.deltaY && q.scrollWidth > q.clientWidth + 1) { q.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  return el('section', '', 'honoured', el('h3', 'Hall of Fame', 'side'), wall, years);
}
/** The arrows move whatever is longer than its room. True when something had somewhere to go. */
export function slide(root: ParentNode, a: 'up' | 'down' | 'left' | 'right'): boolean {
  const flat = a === 'left' || a === 'right', by = a === 'left' || a === 'up' ? -1 : 1, l = [...root.querySelectorAll<HTMLElement>('.niches, .years')].filter((e) => (flat ? e.scrollWidth > e.clientWidth + 1 : e.scrollHeight > e.clientHeight + 1));
  for (const e of l) e.scrollBy({ [flat ? 'left' : 'top']: by * (flat ? e.clientWidth : e.clientHeight) * .5, behavior: 'smooth' }); return l.length > 0;
}

/** Where a career stands in its season. */
const dayOf = (s: Season): string => (over(s) ? 'Season over' : isFinal(s) ? 'The final' : `${s.day + 1} of ${DAYS}`);
/** Won, drawn if any, lost. */
export const recordOf = (r: { won: number; drawn: number; lost: number }): string => `${r.won}W – ${r.drawn ? `${r.drawn}D – ` : ''}${r.lost}L`;

/** The career as a cartridge, or nothing when there is none; beside it, the slot for another. `said`: what has just happened, and to which of the two. */
export function filePage(s: Season | undefined, save: HTMLElement, open: HTMLElement, record: string, said?: { of: 'save' | 'open'; text: string; done: boolean }): HTMLElement {
  const root = el('section', '', 'filed'), word = (of: 'save' | 'open', text: string) => { const here = said?.of === of, p = el('p', here ? said.text : text, here ? 'word heard' : 'word'); if (here) p.setAttribute('role', 'status'); return p; }; if (said) root.dataset.still = 'true';
  if (s) {
    const me = ours(s), c = CLUBS[me], cart = tint(el('section', '', 'cart'), me), pic = el('div', '', 'pic'), facts = el('div', '', 'facts'), dl = el('dl'), name = el('h3', c.short), man = poster(s, me, propose(s, me)); if (man) pic.append(painting(s, me, man)); else pic.append(el('i', '', 'logo'));
    name.prepend(el('small', restOf(me)));
    for (const [k, v] of [['Year', String(yearOf(s))], ['Day', dayOf(s)], ['Record', record], ['Credits', s.purse[me].toLocaleString('en-US')]]) { const d = el('div'); d.append(el('dt', k), el('dd', v)); dl.append(d); }
    facts.append(name, dl, word('save', 'Men, credits, calendar and honours, in one file.')); cart.append(pic, facts); if (said?.of === 'save' && said.done) cart.append(el('em', 'Saved', 'stamp')); cart.append(save); root.append(cart);
  }
  const slot = el('section', '', 'inlet'), text = el('div'); text.append(el('i', '', 'mouth'), el('h3', s ? 'Bring one back' : 'Bring your career back'), word('open', s ? 'The career you have now is kept as OLD CAREER, in the calendar.' : 'One you saved, here or on another device.')); slot.append(text, open); root.append(slot); return root;
}

/** The careers put aside, each on a button that goes back to it. The one being played is on none of them. */
export function asidePage(l: Season[], picks: HTMLElement[]): HTMLElement {
  return el('section', '', 'kept', ...picks.map((b, i) => {
    const s = l[i], me = ours(s), r = table(s).find((q) => q.club === me)!, fact = (k: string, v: string) => el('span', '', 'fact', el('small', k), el('em', v));
    b.append(el('i', '', 'logo'), el('b', CLUBS[me].short), fact('Year', String(yearOf(s))), fact('Day', dayOf(s)), fact('Record', recordOf(r)), fact('Credits', s.purse[me].toLocaleString('en-US'))); return step(tint(b, me), i);
  }));
}

/** Is there anything to lose with it? Not with a first season before its first match. */
export const atStake = (s: Season): boolean => !!(s.day || s.mine || s.year);
/** What goes with my club when another one starts. */
export function losing(s: Season): string {
  const me = ours(s), r = table(s).find((q) => q.club === me)!, purse = `${s.purse[me].toLocaleString('en-US')} credits`, name = CLUBS[me].short;
  return over(s) ? `${name}: your men, their implants and ${purse}.` : `${name}, ${yearOf(s)}, ${isFinal(s) ? 'before the final' : `day ${s.day + 1}`}: ${r.won} won, ${r.lost} lost${r.drawn ? `, ${r.drawn} drawn` : ''}, ${purse}.`;
}
/** What each level of LEVELS means, in a line. */
export const HARD = ['They warn you before a tackle, and keep the ball long.', 'They warn you less, and play the ball sooner.', 'No warning, no gift: they play their best.'] as const;
/** The club looked at takes the stage. `picks` are the buttons of the six, `grades` those of the levels, `leaving` the career that would end. */
export function pickPage(s: Season | undefined, picks: HTMLElement[], grades: HTMLElement[], leaving?: Season): { root: HTMLElement; look(c: Club): void; grade(i: number): void } {
  const root = el('section', '', 'pick'), stage = el('div', '', 'podium'), say = el('div', '', 'say'), six = el('div', '', 'six'); let at: Club | undefined;
  picks.forEach((b, i) => { const f = el('i'); f.style.backgroundImage = `url("${face(starOf(i).name!, i, undefined)}")`; b.append(f, el('b', CLUBS[i].short)); tint(b, i as Club); }); six.append(...picks); root.append(stage, say);
  if (leaving) { const w = el('div', '', 'lose'), t = el('p', `${losing(leaving)} `); t.append(el('span', 'Save it first in CAREER FILE. The honours stay.')); w.append(el('b', 'You lose'), t); root.append(w); }
  const hard = el('div', '', 'hard'), means = el('p'), seg = el('div', '', 'seg'); seg.append(...grades); hard.append(el('b', 'Difficulty'), seg, means); root.append(six, hard);
  return { root, grade(i) { grades.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i))); means.replaceChildren(`${HARD[i]} `, el('span', 'You can change it between two matches.')); }, look(c) {
    picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === c))); if (at === c) return; at = c; const club = CLUBS[c], p = starOf(c), name = el('h3', club.short), style = el('div', '', 'style'), t = el('div'), man = el('p', '', 'star'); tint(root, c);
    name.prepend(el('i', '', 'logo')); t.append(el('b', club.synergy), el('p', `${STRENGTHS[club.synergy!]} ${PLAYS[club.short]}`)); style.insertAdjacentHTML('beforeend', figure(c)); style.append(t); man.append(el('b', `${p.name}, ${p.role}. `), LINES[p.name!]);
    stage.replaceChildren(painting(s as Season, c, p)); say.replaceChildren(name, el('p', mottoOf(c), 'cry'), style, man);
  } };
}
