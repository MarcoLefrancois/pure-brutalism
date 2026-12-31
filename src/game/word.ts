import { isFinal, next, ours, type Season } from '../core/season';
import { crew, numbered } from '../core/purse';
import { LEGACY } from '../core/gear';
import { overall } from '../core/overall';
import { boyOf } from '../core/relief';
import { IMPLANTS, type Attributes, type Member } from '../core/squads';
import { STAND, answer, type Tale } from '../core/tales';
import type { Sequel } from '../core/sequels';
import { LEGS, ageOf, deeds, greenAge } from '../core/years';
import { painting, pose } from './poster';
import { worn } from './roster';
import { PLOT, page, type Page } from './stories';
import { PART, sequelPage } from './sequels';
import { pictured } from './versus';

/* One of my men wants my word (word.css): him in large under the lamp of the locker room, what he says, and the two answers with what each of them does. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const LEG: Partial<Record<keyof Attributes, string>> = { SPD: 'Speed', STA: 'Stamina', POW: 'Power' };
export type Word = 'yes' | 'no';
/** A small story, or one that came back. */
type Told = Tale | Sequel;
const first = (t: Told): t is Tale => t.plot in PLOT;
/** Whose light goes out with each answer, by the story that already does the same (word.css). */
const LAMP: Partial<Record<Told['plot'], Tale['plot']>> = { prove: 'back', wound: 'back', place: 'crown', steel: 'heir' };

/** What he and I would say of it. */
export function sayOf(s: Season, t: Told): Page { const p = crew(s, ours(s)).find((q) => q.name === t.name)!, age = ageOf(s, t.name)!; if (!first(t)) return sequelPage(t, { role: p.role, age, final: isFinal(s) }); return page(t, { role: p.role, age, old: age >= 30, steel: worn(p).length > 0, final: isFinal(s) }); }
export interface Futures { /** The man after the winter, if I keep him. */ stays: Member; legs: { key: keyof Attributes; name: string; was: number; now: number }[]; overall: [was: number, now: number]; /** The two who may take his place if I do not. None when the club has nobody left to call up. */ boys: { man: Member; age: number; overall: number }[]; /** Each of them bare: the first one stands in until I choose, and wears whatever the man left. The season they would come up in: their faces are known there. */ then: Season }
/** Both winters, played by the very rules that will play the one I choose. Nothing in them is drawn: neither what the years take, nor who comes up. The season itself is left alone. */
export function futures(s: Season, t: Tale): Futures {
  const me = ours(s), play = (w: Word) => { const c = structuredClone(s); answer(c, w); return next(c, s.seed); }, kept = play('yes'), then = play('no'), find = (q: Season) => crew(q, me).find((p) => p.name === t.name)!, was = find(s), stays = find(kept), r = then.relief?.find((q) => q.year === then.year && q.club === me && q.out === t.name);
  return { stays, legs: (['SPD', 'POW', 'STA'] as const).filter((k) => LEGS.includes(k)).map((key) => ({ key, name: LEG[key]!, was: was.attr[key], now: stays.attr[key] })), overall: [overall(was), overall(stays)],
    boys: r ? [r.number, r.other].map((n) => { const man = numbered(then, me, boyOf(me, n)!); return { man, age: greenAge(man.name!), overall: overall(man) }; }) : [], then };
}
/** What the winter takes, when it takes the same everywhere: it nearly always does. */
export const toll = (f: Futures): string => { const l = new Set(f.legs.map((q) => q.was - q.now)), [n] = l; return l.size === 1 && n > 0 ? `−${n}\u00a0each` : ''; };
/** What he has done in his life, and the cup he never had. */
export function life(s: Season, t: Told): { n: number; what: string; none?: true }[] {
  const past = s.past?.[t.name] ?? [0, 0, 0], [m, g, b] = (deeds(s)[t.name] ?? [0, 0, 0]).map((v, i) => v + past[i]);
  return [{ n: m, what: m === 1 ? 'match' : 'matches' }, ...(g ? [{ n: g, what: g === 1 ? 'goal' : 'goals' }] : []), ...(b ? [{ n: b, what: 'to the crane' }] : []), ...(t.plot === 'stand' ? [{ n: 0, what: 'cups', none: true as const }] : [])];
}

/** `make`: the button of an answer, which the page of the season knows how to press. `light` shows the other answer: the lamp and his words change, never his place. */
export function wordPage(s: Season, t: Told, make: (w: Word) => HTMLElement): { root: HTMLElement; says: Page; light(w: Word): void } {
  const me = ours(s), all = crew(s, me), man = all.find((p) => p.name === t.name)!, other = all.find((p) => p.name === t.other), says = sayOf(s, t), root = el('section', '', 'asked'), lamp = el('div', '', 'wd-man'), talk = el('div', '', 'wd-talk'), ways = el('div', '', 'wd-ways'), nil = (e: HTMLElement) => { e.setAttribute('aria-hidden', 'true'); return e; };
  const face = (p: Member, at = s) => nil(pose(el('i', '', 'wd-face'), p.name!, me, at));
  root.dataset.club = String(me); root.dataset.plot = LAMP[t.plot] ?? t.plot;
  const two = ['heir', 'crown', 'place', 'steel'].includes(t.plot) ? other : undefined; if (two) lamp.classList.add('two');
  for (const p of two ? [man, two] : [man]) lamp.append(pictured(p, me) ? painting(s, me, p) : nil(el('i', '', 'wd-logo')));
  const did = el('div', '', 'wd-life'); for (const q of life(s, t)) { const e = el('span', '', q.none ? 'none' : ''); e.append(el('b', String(q.n)), ` ${q.what}`); did.append(e); } lamp.append(did);

  const will = t.plot === 'stand' ? futures(s, t) : undefined, figure = (w: Word) => { const e = el('div', '', 'wd-big'), q = says[w]; if (q.big) e.append(el('strong', q.big, /^[+]/.test(q.big) ? 'up' : '')); return e; };
  const does: Record<Word, () => HTMLElement[]> = {
    yes: () => {
      if (!will) { const e = figure('yes'); e.append(el('p', says.yes.text)); return [e]; }
      const l = el('div', '', 'wd-legs'), hall = el('div', '', 'wd-hall'), h = el('span'); for (const q of will.legs) { const bar = nil(el('i')), n = el('b'); bar.style.setProperty('--now', `${q.now}%`); bar.style.setProperty('--lost', `${Math.max(0, q.was - q.now)}%`); n.append(el('small', `${q.was} ›`), ` ${q.now}`); l.append(el('span', q.name), bar, n); }
      h.append(el('b', 'Hall of Fame'), `if you lift the cup next season${worn(man).length ? `, and +${STAND.perk} in the implant instead of +${LEGACY.perk}` : ''}`); hall.append(face(man), h); return [l, hall];
    },
    no: () => {
      if (will?.boys.length) { const l = el('div', '', 'wd-boys'); for (const q of will.boys) { const d = el('div'); d.append(face(q.man, will.then), el('b', q.man.name), el('small', `${q.age}, overall ${q.overall}`)); l.append(d); } return [l, el('p', 'You pick one of these two.')]; }
      const e = figure('no'); if (t.plot === 'back') e.append(face(man)); if (t.plot === 'crown') { const i = el('img') as HTMLImageElement; i.src = `./relics/${IMPLANTS[man.role].name.toLowerCase().replace(/ /g, '-')}.webp`; i.alt = ''; e.append(i); } e.append(el('p', says.no.text)); return [e];
    },
  };
  const cards = (['yes', 'no'] as const).map((w) => {
    const b = make(w), head = el('span', '', 'wd-head'), body = el('span', '', 'wd-does'), cost = will && w === 'yes' && toll(will); head.append(el('b', says[w].head));
    if (will && w === 'yes') { const [a, z] = will.overall, o = el('small', a === z ? 'Overall stays ' : `Overall ${a} › `); o.append(el('b', String(z))); head.append(o); }
    body.append(...does[w]()); b.append(head, body, el('span', cost ? `${says[w].cost.replace(/\.$/, '')}:\u00a0${cost}.` : says[w].cost, 'wd-cost')); return b;
  });
  ways.append(...cards); root.append(lamp, talk, ways);
  const light = (w: Word) => {
    root.dataset.word = w; cards.forEach((b, i) => b.setAttribute('aria-pressed', String((i ? 'no' : 'yes') === w))); const voice = says.voice?.[w], was = talk.querySelector('h3');
    if (was && (!voice || was.dataset.says === voice)) return;
    const h = el('h3', '', voice ? '' : 'long'); h.dataset.says = voice ?? ''; if (voice) voice.split(' ').forEach((v, i) => { const e = el('span', v); e.style.setProperty('--n', String(i)); h.append(e, ' '); }); else h.textContent = says.text;
    talk.replaceChildren(el('em', first(t) ? PLOT[t.plot] : PART[t.plot]), h, ...(says.why ? [el('p', says.why)] : []));
  };
  return { root, says, light };
}
