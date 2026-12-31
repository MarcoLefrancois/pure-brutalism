import { DAYS, FOUNDED, ours, yearOf, type Season } from '../core/season';
import { SON, sagaOf, stakes, tally, type Ended, type Plot, type Saga } from '../core/sagas';
import { crew } from '../core/purse';
import { ageOf } from '../core/years';
import { about } from '../core/women';
import { everybody } from '../core/purse';
import { painting } from './poster';
import { STATS, pictured } from './versus';

/** The words and the figures of the big stories. What they do is decided in core/sagas.ts. */
export const NAME: Record<Plot, string> = { son: 'THE CHOSEN SON' };
export const TITLE: Record<Plot, string> = { son: 'The Chosen Son' };
const sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`, STAT = Object.fromEntries(STATS) as Record<string, string>;
/** One figure of a card: what it is, or what it was and what it becomes. */
export interface Num { name: string; from?: number | string; to: number | string }
/** `word`: the answer it stands for. `off`: the end that did not come. */
export interface Card { head: string; text: string; nums: Num[]; cost?: string; is?: 'well' | 'badly'; word?: 'yes' | 'no'; off?: boolean }
/** One page for the three moments: it begins, it turns, it ends. `steps`: a few words under each. `text`: beside the portrait. `lead`: the one sentence that matters. */
export interface Frame { moment: 0 | 1 | 2; title: string; line: string; pill: string; text: string; steps: [string, string, string]; lead: string; is?: 'won' | 'lost' | 'void'; cards: [Card, Card] }

const who = (s: Season) => { const g = sagaOf(s)!, n = g.name ?? ''; return { g, n, of: (text: string) => about(n, text) }; };
/** What each end leaves, in the figures of today. */
function fates(s: Season): [Card, Card] {
  const { of } = who(s); return [{ head: 'IF IT ENDS WELL', text: of('He grows into it, for good.'), is: 'well', nums: stakes(s).map((q) => ({ name: STAT[q.stat], from: q.from, to: q.to })) }, { head: 'IF IT ENDS BADLY', text: of('He doubts, all next season.'), is: 'badly', nums: [{ name: 'Learns', from: '×1', to: '×½' }] }];
}
/** How it begins. It warns of a turn, and says neither when nor what. */
export function begins(s: Season): Frame {
  const { n, of } = who(s);
  return { moment: 0, title: `THE CITY HAS CHOSEN ${n.toUpperCase()}`, line: 'The story of your season.', pill: `SEASON ${yearOf(s)}`, text: of(`They paint his name on the bridges. Children wear his number. ${n} was born six streets from the arena, and this year the whole city plays through him.`),
    steps: ['Today', 'One morning', 'On the floor'], lead: 'One morning this story will turn, and it will want an answer from you.', cards: fates(s) };
}
/** The morning it turns. */
export function turns(s: Season): Frame {
  const { n, of } = who(s), p = crew(s, ours(s)).find((q) => q.name === n)!, left = DAYS - s.day, need = (count: number, matches: number): Num[] => [{ name: 'Goals or men on the crane', to: count }, { name: of('Matches left to him'), to: matches }];
  return { moment: 1, title: `${n.toUpperCase()} CANNOT SLEEP`, line: `${p.role}, ${ageOf(s, n)}. The whole city is on ${of('his')} back.`, pill: 'DECISION REQUIRED', text: of('He has not eaten since yesterday. “They shout my name in the street, and I look behind me.” The papers want him on the floor tonight. He will do what you say.'),
    steps: ['Day 1', 'Today', `${left} matches left`], lead: of('Before your season ends, he must answer the city: goals, or men on the crane. A final counts.'),
    cards: [{ head: of('PROTECT HIM'), text: 'Fewer nights, a lower bar.', word: 'yes', nums: need(SON.need.yes, left - SON.rest), cost: of(`He misses ${SON.rest} matches, whoever you play.`) }, { head: of('LET HIM FACE THEM'), text: 'Every night, a higher bar.', word: 'no', nums: need(SON.need.no, left), cost: `Crowd Hype ${sign(SON.boo)} today.` }] };
}
/** How it ended. The end that came is lit, the other one is not. */
export function ends(s: Season): Frame {
  const { g, n, of } = who(s), is = g.end!, count = tally(s), [well, badly] = fates(s), won = is === 'won', done = count && `${count[0]} of ${count[1]}`;
  return { moment: 2, is, title: won ? `${n.toUpperCase()} ANSWERED THE CITY` : is === 'lost' ? `${n.toUpperCase()} NEVER ANSWERED` : 'THE STORY STOPS HERE', line: 'The story of your season is over.', pill: `SEASON ${yearOf(s)}`,
    text: won ? of('He could not sleep, and he played. His name stays on the bridges.') : is === 'lost' ? of('They have painted over his name. Nobody shouts it in the street any more.') : of(`The city waited for ${n}. It will find somebody else to wait for.`),
    steps: ['Day 1', g.said ? `Day ${g.day! + 1}: you ${g.said === 'yes' ? 'protected' : 'let'} ${of('him')}${g.said === 'yes' ? '' : ' face them'}` : 'It never did', `Day ${g.closed! + 1}${done ? `: ${done}` : ''}`],
    lead: won ? of('He did it on the floor, in front of everybody.') : is === 'lost' ? `${count![0] ? `Only ${done}` : 'Not one goal, not one man on the crane'}, and the season is over.` : 'There is nobody left to finish it. It leaves nothing behind.',
    cards: [{ ...well, off: !won, ...(won ? { head: 'IT ENDS WELL', text: of('He grew into it, for good.') } : { head: 'IF IT HAD ENDED WELL', text: of('He would have grown into it, for good.') }) },
      { ...badly, off: is !== 'lost', ...(is === 'lost' ? { head: 'IT ENDS BADLY' } : { head: 'IF IT HAD ENDED BADLY', text: of('He would have doubted, all next season.') }) }] };
}
/** Where it stands, in a few words under the table. */
export function soFar(g: Saga, t?: [done: number, need: number]): string {
  if (g.end) return g.end === 'won' ? 'Answered the city' : g.end === 'lost' ? 'Never answered' : 'Cut short'; return t ? `${Math.min(...t)} of ${t[1]} goals or men on the crane` : 'Waiting for its turn';
}
/** One line on his card. */
export const recall = (g: Saga): string => `${TITLE[g.plot]}, ${FOUNDED + g.year}: ${g.end === 'won' ? 'answered the city' : 'never answered the city'}`;
/** One line of the honours. */
export const engraved = (e: Ended): string => `${TITLE[e.plot]}${e.name ? `, ${e.name}` : ''}: ${e.end === 'won' ? 'won' : 'lost'}`;

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
/** The page (sagas.css): him under the lamp, the three moments, the sentence that matters, and two cards of figures. `make`: the button of an answer, on the morning it turns. */
export function sagaPage(s: Season, f: Frame, make: (w: 'yes' | 'no') => HTMLElement): { root: HTMLElement; light(w: 'yes' | 'no'): void } {
  const me = ours(s), { n } = who(s), man = crew(s, me).find((p) => p.name === n) ?? everybody(s, me).find((p) => p.name === n), root = el('section', '', 'big-story'), lamp = el('div', '', 'saga-man'), talk = el('div', '', 'saga-talk'), steps = el('ol', '', 'saga-steps'), pair = el('div', '', 'saga-pair'), lead = el('p', f.lead, 'saga-lead');
  root.dataset.club = String(me); if (f.is) root.dataset.is = f.is; const logo = el('i', '', 'saga-logo'); logo.setAttribute('aria-hidden', 'true'); lamp.append(man && pictured(man, me) ? painting(s, me, man) : logo);
  if (man) { const id = el('div', '', 'saga-id'); id.append(el('b', n), el('span', `${man.role}, ${ageOf(s, n)}`)); lamp.append(id); }
  ['It begins', 'It turns', 'It ends'].forEach((t, i) => { const li = el('li', t, i < f.moment ? 'past' : i === f.moment ? 'now' : ''); if (i === f.moment) li.setAttribute('aria-current', 'step'); li.append(el('small', f.steps[i])); steps.append(li); });
  const cards = f.cards.map((c) => {
    const b = c.word ? make(c.word) : el('section', '', `saga-card fate${c.off ? ' off' : ''}`), nums = el('span', '', 'saga-nums'); if (c.is) b.dataset.is = c.is;
    for (const q of c.nums) { const l = el('span', q.name), v = el('b', q.from === undefined ? '' : `${q.from} › `); v.append(el('i', String(q.to))); l.append(v); nums.append(l); }
    b.append(el('b', c.head, 'saga-head'), el('span', c.text, 'saga-says'), nums, ...(c.cost ? [el('span', c.cost, 'saga-cost')] : [])); return b;
  });
  talk.append(el('em', NAME[sagaOf(s)!.plot]), el('p', f.text), lead); pair.append(...cards); root.append(lamp, steps, talk, pair);
  return { root, light: (w) => cards.forEach((b, i) => b.setAttribute('aria-pressed', String(f.cards[i].word === w))) };
}
