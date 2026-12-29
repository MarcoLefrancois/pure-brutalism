import { ALL, CLUBS, DAYS, fixtures, foeOf, mine, ours, propose, table, yearOf, type Club, type Season } from '../core/season';
import { heatOf } from '../core/air';
import { chemistry } from '../core/bond';
import { crew } from '../core/purse';
import { LAW, STAGES, fine, type Case } from '../core/underworld';
import type { Member } from '../core/squads';
import { el } from './parts';
import { painting, pose } from './poster';
import { charge } from './stories';
import type { Word } from './word';

/* The league at my door (summons.css): The Subpoena is their file on me, The Raid is who and what they took, The Scandal is the front page. */
const NTH = ['1st', '2nd', '3rd', '4th', '5th', '6th'], num = (n: number): string => `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-US')}`;
/** The same morning, had the league not come: what the figures are counted from. */
const without = (s: Season, c: Case): Season => ({ ...s, under: { ...s.under!, cases: s.under!.cases!.filter((q) => q !== c) } });
/** The men whose photograph is in the file, and why. */
export const inFile = (s: Season): { man: Member; why: string }[] => { const l = crew(s, ours(s)); return [...l.filter((p) => p.proto).map((man) => ({ man, why: 'Overclocked' })), ...l.filter((p) => p.papers && !p.proto).map((man) => ({ man, why: 'False papers' }))].slice(0, 3); };
/** What The Raid took off the table, and the matches he is not there for. `foe` is missing when nobody knows yet who it is. */
export function raided(s: Season, c: Case): { points: [number, number]; rank: [number, number]; missed: { foe?: Club; when: string }[] } {
  const me = ours(s), at = (q: Season) => { const t = table(q), i = t.findIndex((r) => r.club === me); return [t[i].points, i] as const; }, [was, from] = at(without(s, c)), [now, to] = at(s), missed: { foe?: Club; when: string }[] = [];
  for (let d = c.day; d < c.day + LAW.out && d < DAYS; d++) missed.push({ foe: fixtures(d, me).find((f) => f.includes(me))!.find((q) => q !== me)!, when: `Day ${d + 1}` });
  if (c.day + LAW.out > DAYS) { if (s.day < DAYS) missed.push({ when: 'The final, if you are in it' }); else missed.push(mine(s) ? { foe: foeOf(s), when: 'The final' } : { when: 'No match left' }); }
  return { points: [was, now], rank: [from, to], missed };
}
/** What The Scandal does until the winter. `chem`: before it, now, and if I hold him. */
export function fallout(s: Season, c: Case): { heat: { club: Club; heat: number }[]; chem: [number, number, number] } {
  const me = ours(s), nine = propose(s, me), held: Season = { ...s, under: { ...s.under!, cases: s.under!.cases!.map((q) => (q === c ? { ...c, said: 'yes' as const } : q)) } };
  return { heat: ALL.filter((q) => q !== me).map((club) => ({ club, heat: heatOf(s, me, club) })), chem: [chemistry(without(s, c), me, nine), chemistry(s, me, nine), chemistry(held, me, nine)] };
}

const crest = (c: Club): HTMLElement => { const i = el('i', '', 'lw-crest'); i.dataset.club = String(c); return i; };
const change = (a: number, z: number, kind: 'good' | 'bad'): HTMLElement => { const d = el('span', '', 'lw-change'); d.append(el('i', num(a)), el('u', '›'), el('strong', num(z), kind)); return d; };
const figure = (name: string, more: HTMLElement): HTMLElement => { const d = el('span'); d.append(el('small', name), more); return d; };
/** `make` makes the button of an answer. `light` lights one. No answer on The Raid: it is done already. */
export function summonsPage(s: Season, c: Case, make: (w: Word) => HTMLButtonElement): { root: HTMLElement; says: ReturnType<typeof charge>; broke: boolean; light(w: Word): void } {
  const me = ours(s), have = s.purse[me], cost = fine(s), broke = c.kind === 'subpoena' && have < cost, man = crew(s, me).find((p) => p.name === c.name), says = charge(c, { cost, have });
  const root = el('section', '', 'law'), scene = el('div', '', 'lw-scene'), talk = el('div', '', 'lw-talk'), mid = el('div', '', 'lw-mid'), date = `${yearOf(s)}, day ${c.day + 1}`; root.dataset.club = String(me); root.dataset.kind = c.kind;
  talk.append(el('em', says.over), el('h3', says.big)); if (says.more) talk.append(el('p', says.more));
  const tile = (name: string, ...more: HTMLElement[]) => { const d = el('div', '', 'lw-tile'); d.append(el('b', name), ...more); mid.append(d); }, does: Partial<Record<Word, HTMLElement[]>> = {};
  if (c.kind === 'subpoena') {
    const file = el('div', '', 'lw-file'), shots = el('div', '', 'lw-shots'), l = inFile(s), photo = (pic: HTMLElement, name: string, why: string) => { const f = el('figure'); f.append(pic, el('b', name), el('small', why)); shots.append(f); };
    for (const { man: p, why } of l) photo(pose(el('i'), p.name!, me, s), p.name!, why); if (!l.length) photo(crest(me), 'Your deals', 'No name in it yet');
    file.append(el('em', `File ${date}`), el('h4', CLUBS[me].club), shots, el('span', 'Confidential', 'lw-stamp')); scene.append(file);
    const g = el('div', '', 'lw-gauge'), head = el('div'), bar = el('div', '', 'lw-bar'); bar.style.setProperty('--v', String(c.odds)); for (const v of Object.values(STAGES)) { const m = el('span', String(v)); m.style.setProperty('--at', String(v)); bar.append(m); }
    head.append(el('b', 'League Scrutiny'), el('small', `The Raid at ${STAGES.raid}, The Scandal at ${STAGES.scandal}.`)); g.append(head, el('strong', String(c.odds)), bar); mid.append(g);
    const two = el('span', '', 'lw-two'), odds = el('span', '', 'lw-odds'), fate = el('span', '', 'lw-fate'); two.append(figure('Credits', change(have, have - cost, 'bad')), figure('Scrutiny', change(c.odds, LAW.calm, 'good')));
    odds.style.setProperty('--p', String(c.odds)); odds.append(el('span', String(100 - c.odds)), el('span', `${c.odds} in 100`)); fate.append(el('span', says.no!.text, 'lw-say'), el('span', `The Raid, now: −${LAW.points} points, a man out for ${LAW.out} matches${l.some((q) => q.man.proto) ? ', an implant seized' : ''}.`, 'lw-say'));
    does.yes = broke ? [el('span', says.yes!.text, 'lw-say lw-short')] : [two]; does.no = [odds, fate];
  } else if (c.kind === 'raid') {
    if (man) scene.append(painting(s, me, man)); scene.append(el('span', `Suspended ${LAW.out} matches`, 'lw-stamp'));
    const { points, rank, missed } = raided(s, c), row = el('span', '', 'lw-miss'); for (const m of missed) { const q = el('span'); if (m.foe !== undefined) q.append(crest(m.foe)); q.append(el('small', m.when)); row.append(q); }
    tile('Points', change(...points, 'bad'), el('small', rank[0] === rank[1] ? `Still ${NTH[rank[1]]} in the table` : `From ${NTH[rank[0]]} to ${NTH[rank[1]]}`)); tile(`${c.name} misses`, row); tile('Scrutiny', change(c.odds, LAW.after, 'good'), el('small', `Another raid comes at ${STAGES.raid}`));
  } else {
    const paper = el('div', '', 'lw-paper'), photo = el('div', '', 'lw-photo'), { heat, chem } = fallout(s, c), foes = el('span', '', 'lw-foes'); if (man) photo.append(painting(s, me, man)); paper.append(el('em', date), el('h4', 'Everybody knows'), photo, el('p', `${CLUBS[me].club} bought what the league forbids.`)); scene.append(paper);
    for (const f of heat) { const q = el('span'); q.append(crest(f.club), el('b', String(f.heat))); foes.append(q); }
    tile('Heat, until the winter', foes); tile('Team Chemistry', change(chem[0], chem[1], 'bad')); tile('A Rivalry Night brings', el('strong', `+${num(LAW.night)}`, 'good'));
    does.yes = [figure('Team Chemistry', change(chem[1], chem[2], 'bad')), el('span', says.yes!.text, 'lw-say')]; does.no = [figure('Credits', change(have, have + LAW.fee, 'good')), el('span', says.no!.text, 'lw-say')];
  }
  root.append(scene, talk, mid);
  if (c.took) { const bag = el('div', '', 'lw-bag'), i = document.createElement('img'); i.src = `./relics/${c.took.toLowerCase().replace(/ /g, '-')}.webp`; i.alt = c.took; bag.append(i, el('span', 'Sealed evidence')); root.dataset.bag = 'true'; root.append(bag); }
  const cards = says.yes && says.no ? (['yes', 'no'] as const).map((w) => { const b = make(w), body = el('span', '', 'lw-does'), calm = c.kind === 'subpoena' && !(w === 'yes' && broke); body.append(...does[w]!); b.disabled = w === 'yes' && broke; b.append(el('b', says[w]!.head, 'lw-head'), body, el('span', says[w]!.cost, `lw-cost${calm ? ' calm' : ''}`)); return b; }) : [];
  if (cards.length) { const ways = el('div', '', 'lw-ways'); ways.append(...cards); root.append(ways); }
  return { root, says, broke, light: (w) => cards.forEach((b, i) => b.setAttribute('aria-pressed', String((i ? 'no' : 'yes') === w))) };
}
