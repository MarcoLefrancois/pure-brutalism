import { CLUBS, DAYS, calendar, ours, yearOf, type Club, type Season } from '../core/season';
import { crew, everybody, known, numbered } from '../core/purse';
import { HYPE } from '../core/air';
import { PRIZE, SAD, YOUNG, type Goal, type Risk } from '../core/goals';
import { overall } from '../core/overall';
import { boyOf, hint, type Relief } from '../core/relief';
import { PLACES, SCAR, endOf, type Scar } from '../core/scars';
import type { Attributes, Member } from '../core/squads';
import { CROWN, type Tale } from '../core/tales';
import { PLACE, PROVE, RISEN, STEEL, heroOf, type Part, type Sequel } from '../core/sequels';
import { about } from '../core/women';
import { ageOf, deeds, greenAge } from '../core/years';
import { painting, pose, poster } from './poster';
import { sonOf, wish, worn } from './roster';
import { PLOT, ending } from './stories';
import { sequelEnd } from './sequels';
import { pictured } from './versus';

/* Three pages between two seasons (offseason.css): what an evening changes for good, who takes the place of a man who leaves, and what the club plays for. Rules are in core; these pages only show them, large. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const nil = <T extends HTMLElement>(e: T): T => { e.setAttribute('aria-hidden', 'true'); return e; };
const root = (c: Club, cls: string) => { const e = el('section', '', `offs ${cls}`); e.dataset.club = String(c); return e; };
/** Him in large, or the crest of the club for a man nobody has painted. */
const large = (s: Season, c: Club, p: Member): HTMLElement => (pictured(p, c) ? painting(s, c, p) : nil(el('i', '', 'of-logo')));
const whole = (s: Season, name: string): [number, number, number] => { const now = deeds(s)[name] ?? [0, 0, 0], was = s.past?.[name] ?? [0, 0, 0]; return now.map((v, i) => v + was[i]) as [number, number, number]; };
const matches = (n: number) => (n === 1 ? 'match' : 'matches'), goals = (n: number) => (n === 1 ? 'goal' : 'goals');
/** His life with me, in a line. */
export function service(s: Season, name: string): string { const [m, g, b] = whole(s, name); return m ? `${[`${m} ${matches(m)}`, g ? `${g} ${goals(g)}` : '', b ? `${b} to the crane` : ''].filter(Boolean).join(', ')}.` : about(name, 'He never set foot on the floor for you.'); }

/* What stays */
export type Mark = { name: string; head: string; label: string } & ({ kind: 'scar' | 'ended'; scar: Scar } | { kind: Tale['plot']; tale: Tale } | { kind: Part; sequel: Sequel });
/** What the last evening changed for good in my club: the scars, the ends of careers, then the ends of stories. */
export function marksOf(s: Season): Mark[] {
  const me = ours(s), d = s.day - 1, year = s.year ?? 0;
  return [
    ...(s.scars ?? []).filter((q) => q.club === me && q.day === d && q.year === year).map((q): Mark => (q.ended ? { kind: 'ended', scar: q, name: q.name, head: about(q.name, 'He will not play again.'), label: 'Career over' } : { kind: 'scar', scar: q, name: q.name, head: `Bad ${q.place}. For good.`, label: `Bad ${q.place}` })),
    ...(s.tales ?? []).filter((t) => t.end && t.closed === d && t.year === year - (t.plot === 'stand' ? 1 : 0)).map((t): Mark => {
      const won = t.end === 'won', name = t.plot === 'heir' && t.said === 'yes' ? t.other! : t.name, right = won ? 'You were right.' : 'You were wrong.';
      const head = t.plot === 'stand' ? about(name, won ? 'He got his cup.' : 'One more year. No cup.') : t.plot === 'crown' ? about(name, won ? 'He answered them.' : 'He never answered them.') : t.plot === 'back' ? (won ? right : 'It was not enough.') : right; return { kind: t.plot, tale: t, name, head, label: head.replace(/\.$/, '') };
    }),
    ...(s.sequels ?? []).filter((t) => (t.end === 'won' || t.end === 'lost') && t.closed === d && t.year === year).map((t): Mark => { const { head } = sequelEnd(t); return { kind: t.plot, sequel: t, name: heroOf(t), head, label: head.replace(/\.$/, '') }; }),
  ];
}
const NAMES: Partial<Record<keyof Attributes, string>> = { SPD: 'Speed', THR: 'Throwing', STA: 'Stamina' }, sign = (n: number) => `${n < 0 ? '−' : '+'}${Math.abs(n)}`;
/** What a scar takes and gives, before and after. */
export function tolls(s: Season, q: Scar): { name: string; by: number; was: number; now: number }[] {
  const at = (v: Season) => crew(v, q.club).find((p) => p.name === q.name)?.attr ?? everybody(v, q.club).find((p) => p.name === q.name)!.attr, now = at(s), was = at({ ...s, scars: s.scars!.filter((v) => v !== q) }), k = PLACES[q.place];
  return [{ name: NAMES[k]!, by: -SCAR.loss, was: was[k], now: now[k] }, { name: 'Aggression', by: SCAR.gain, was: was.AGR, now: now.AGR }];
}
/** `make`: a button of the page, with what it does. There are some only when the evening left more than one mark. */
export function staysPage(s: Season, make: (key: string, go: () => void) => HTMLElement): HTMLElement {
  const me = ours(s), l = marksOf(s), box = root(me, 'stays'), men = el('div', '', 'st-man'), say = el('div', '', 'st-say'), end = el('div', '', 'st-end'), man = (name: string) => numbered(s, me, everybody(s, me).find((p) => p.name === name) ?? known(me).find((p) => p.name === name)!);
  const card = (n: string, name: string, small: string, cls: string) => { const e = el('div', '', `st-toll ${cls}`); e.append(el('strong', n), el('b', name)); if (small) e.append(el('small', small)); return e; }, row = (...c: HTMLElement[]) => { const e = el('div', '', c.length > 2 ? 'st-tolls three' : 'st-tolls'); e.append(...c); return e; };
  const count = (name: string, day?: number) => { const [m, g, b] = day === undefined ? whole(s, name) : (deeds({ ...s, results: s.results.filter((r) => r.day >= day) })[name] ?? [0, 0, 0]); return row(card(String(m), matches(m), '', 'plain'), card(String(g), goals(g), '', 'plain'), card(String(b), 'to the crane', '', 'plain')); };
  const speak = (q: Mark, over: string, text = '') => { say.replaceChildren(el('em', over), el('h3', q.head)); if (text) say.append(el('p', text)); };
  const show = (i: number) => {
    const q = l[i], p = man(q.name); box.dataset.kind = q.kind; tabs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); men.className = 'st-man';
    if ('scar' in q) {
      const c = q.scar, who = el('div', '', 'st-who'), t = el('div'), ended = q.kind === 'ended'; who.dataset.club = String(c.foe); men.replaceChildren(large(s, me, p));
      t.append(el('b', `${c.by}, ${CLUBS[c.foe].short}`), el('p', ended ? `did it${c.stims ? ', and the Stims hid it' : `: the ${c.place}`}.` : `did it. The crowd rises when ${c.name} comes back: Crowd Hype +${HYPE.back}.`)); who.append(nil(pose(el('i', '', 'of-face'), c.by, c.foe, s)), t);
      const n = ended ? worn(p).length : 0; speak(q, `${c.name}, ${p.role}, ${ageOf(s, c.name)}`, ended ? about(c.name, `He sits with the others until the winter, then a recruit takes his place${['', ' and his implant goes to a team-mate', ' and one of his two implants goes to a team-mate'][n]}.`) : '');
      end.replaceChildren(ended ? count(c.name) : row(...tolls(s, c).map((v) => card(sign(v.by), v.name, `${v.was} › ${v.now}`, v.by > 0 ? 'gain' : ''))), who);
    } else if ('sequel' in q) {
      const t = q.sequel, e = sequelEnd(t), bad = { prove: ['Crowd Hype', PROVE.lost], place: ['Team Chemistry', -PLACE.bond], steel: ['Crowd Hype', STEEL.lost], wound: undefined }[t.plot] as [string, number] | undefined; speak(q, e.title, e.text); men.replaceChildren(large(s, me, p));
      end.replaceChildren(t.end === 'won' ? row(card(sign(RISEN), about(q.name, 'Both numbers of his trade'), 'for good', 'gain')) : bad ? row(card(sign(bad[1]), bad[0], '', '')) : count(q.name, t.day));
    } else {
      // What is already said in large is not said again.
      const t = q.tale, won = t.end === 'won', says = ending(t).text.replace(q.head, '').trim(); speak(q, PLOT[t.plot], says);
      if (t.plot === 'heir') {
        // The one who did more stands in the light, whoever I believed in.
        const rest = t.said === 'yes' ? t.name : t.other!, two = won ? [q.name, rest] : [rest, q.name], [a, b] = two.map((n) => deeds({ ...s, results: s.results.filter((r) => r.day >= t.day) })[n] ?? [0, 0, 0]), v = el('div', '', 'st-vs'); men.classList.add('two'); men.replaceChildren(...two.map((n) => large(s, me, man(n))));
        v.append(el('b', two[0], 'who'), el('small', `Since day ${t.day + 1}`), el('b', two[1], 'who less')); ['matches', 'goals', 'to the crane'].forEach((w, k) => v.append(el('b', String(a[k])), el('small', w), el('b', String(b[k]), 'less'))); end.replaceChildren(v);
      } else { men.replaceChildren(large(s, me, p)); end.replaceChildren(t.plot === 'crown' ? row(card(sign(won ? CROWN.won : CROWN.lost), 'Crowd Hype', '', won ? 'gain' : ''), ...(won ? [card(sign(CROWN.gain), about(t.name, 'Both numbers of his trade'), 'for good', 'gain')] : [])) : count(t.name, t.plot === 'back' ? t.day : undefined)); }
    }
  };
  const tabs = l.length > 1 ? l.map((q, i) => { const b = make(`m${i}`, () => show(i)), t = el('span'); t.append(el('b', q.name), el('small', q.label)); b.className = 'st-tab'; b.append(nil(pose(el('i', '', 'of-face'), q.name, me, s)), t); return b; }) : [];
  box.append(men, say, end); if (tabs.length) { const e = el('div', '', 'st-more'); e.append(...tabs); box.append(e); } if (l.length) show(0); return box;
}
export const evening = (s: Season): string => (s.day - 1 === DAYS ? 'The final is over. This is not.' : `Day ${s.day} is over. This is not.`);

/* Who takes his place */
const SCOUT = ['A pair of hands, no more.', 'He will hold his place.', 'There is a player in there.', 'They already talk about him.'];
/** The two who want his place, by their number. */
export const rivals = (s: Season, r: Relief): Member[] => [r.number, r.other].sort((a, b) => a - b).map((n) => numbered(s, ours(s), boyOf(ours(s), n)!));
export function succeedPage(s: Season, r: Relief, make: (p: Member) => HTMLElement): { root: HTMLElement; light(n: number): void } {
  const me = ours(s), old = numbered(s, me, known(me).find((p) => p.name === r.out)!), box = root(me, 'succeed'), gone = el('div', '', 'hr-old'), t = el('div'), hurt = endOf(s, r.out), left = s.gear?.filter((g) => g.open && g.from[g.from.length - 1].name === r.out).length ?? 0;
  t.append(el('b', hurt ? 'Career over' : `${r.out} leaves`), el('p', hurt ? `${hurt.by}, ${CLUBS[hurt.foe].short}, day ${hurt.day + 1}. ${service(s, r.out)}` : `${ageOf(s, r.out)! - 1} years old. ${service(s, r.out)}`)); if (left) t.append(el('p', about(r.out, left > 1 ? 'One of his two implants stays with you.' : 'His implant stays with you.'), 'kept')); gone.append(large(s, me, old), t);
  const two = rivals(s, r), l = two.map((p) => {
    const b = make(p), w = el('span', '', 'hr-words'), n = el('span', '', 'hr-all'); n.append(el('strong', String(overall(p))), el('small', 'overall'));
    w.append(el('b', p.name), n, el('p', [`${greenAge(p.name!)} years old`, p.from, sonOf(p.name)].filter(Boolean).join(', ')), el('em', `“${about(p.name, SCOUT[hint(s, r, p.number)])}”`)); b.append(large(s, me, p), w); return b;
  });
  box.append(gone, ...l); return { root: box, light: (n) => l.forEach((b, i) => b.setAttribute('aria-pressed', String(two[i].number === n))) };
}
export const replaced = (s: Season, r: Relief): [title: string, line: string] => [`WHO TAKES ${r.out.toUpperCase()}’S PLACE?`, `${known(ours(s)).find((p) => p.name === r.out)!.role}. One of these two, for good.`];

/* What the club plays for */
const NTH = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
/** A goal in one large figure, or two words, and what it counts. Nothing large for a club to beat: its crest stands there. */
export function short(g: Goal): [big: string, what: string] {
  const n = String(g.need), one = g.need === 1;
  switch (g.kind) {
    case 'wins': return [n, one ? 'win' : 'wins'];
    case 'place': return [NTH[g.need - 1], 'or better'];
    case 'final': return ['The final', 'Play in it'];
    case 'title': return ['The cup', 'Win it'];
    case 'row': return [n, 'wins in a row'];
    case 'home': return [n, one ? 'win at home' : 'wins at home'];
    case 'beat': return ['', `Beat ${CLUBS[g.foe!].short}${one ? '' : ' twice'}`];
    case 'margin': return [`+${n}`, 'points in one win'];
    case 'crane': return [n, 'men to the crane'];
    case 'young': return [n, `goals from a player under ${YOUNG + 1}`];
    case 'trophy': return [n, 'of the four trophies'];
    case 'crowd': return [n, 'Crowd Hype at the end'];
  }
}
/** The days a goal is played on: the ten of the calendar, then the final. */
export function lit(s: Season, g: Goal): boolean[] { const all = calendar(s), cup = g.kind === 'final' || g.kind === 'title'; return [...all.map((d) => (g.kind === 'home' ? d.home : g.kind === 'beat' ? d.foe === g.foe : !cup)), cup || g.kind === 'trophy' || g.kind === 'crowd']; }
export function questPage(s: Season, make: (g: Goal) => HTMLElement): { root: HTMLElement; light(r: Risk): void } {
  const me = ours(s), { offers, missed } = s.aims!, box = root(me, 'quest'), man = el('div', '', 'qu-man'), three = el('div', '', 'qu-three'), road = el('div', '', 'qu-road'), days = nil(el('div', '', 'qu-days')), crowd = el('div', '', 'qu-crowd'), lamps = nil(el('div')), n = missed[me];
  const star = poster(s, me, crew(s, me).map((p) => p.number)); man.append(star ? painting(s, me, star) : nil(el('i', '', 'of-logo')));
  const cells = calendar(s).map((d) => { const e = el('div'); e.dataset.club = String(d.foe); e.append(el('i'), el('small', d.home ? 'Home' : 'Away')); return e; }), cup = el('div', '', 'last'); cup.append(el('b', 'The final')); days.append(...cells, cup);
  const l = offers.map((g) => {
    const b = make(g), [big, what] = short(g), w = el('span', '', 'qu-what'), pay = el('span', '', 'qu-pay'); if (big) w.append(el('strong', big, big.length > 4 ? 'word' : '')); else { const i = nil(el('i')); i.dataset.club = String(g.foe); w.append(i); }
    w.append(el('b', what)); pay.append(el('b', PRIZE[g.risk].toLocaleString('en-US')), el('small', 'credits')); b.append(el('b', ['Careful', 'Fair', 'Bold'][g.risk], 'qu-risk'), w, pay); b.setAttribute('aria-label', `${['Careful', 'Fair', 'Bold'][g.risk]}: ${wish(g)}. ${PRIZE[g.risk].toLocaleString('en-US')} credits`); return b;
  });
  for (let i = 0; i < SAD.after; i++) lamps.append(el('i', '', i < n ? 'lit' : ''));
  crowd.append(el('b', n ? `Goals missed in a row: ${n}` : 'No goal missed'), lamps, el('p', n >= SAD.after ? `The crowd has had enough: Crowd Hype starts at ${SAD.hype}.` : `At ${SAD.after}, Crowd Hype starts at ${SAD.hype}.`));
  three.append(...l); road.append(crowd, days); box.append(man, three, road);
  return { root: box, light: (r) => { l.forEach((b, i) => b.setAttribute('aria-pressed', String(offers[i].risk === r))); const on = lit(s, offers[r]); [...cells, cup].forEach((e, i) => e.classList.toggle('lit', on[i])); } };
}
export const asking = (s: Season): [title: string, line: string] => [`WHAT DO YOU PLAY FOR IN ${yearOf(s)}?`, 'One goal for the whole season. A miss costs no credits.'];
