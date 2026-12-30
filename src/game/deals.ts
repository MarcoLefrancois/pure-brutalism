import { crew } from '../core/purse';
import { foeOf, locals, mine, ours, propose, side, states, type Club, type Season } from '../core/season';
import type { Attributes, Member } from '../core/squads';
import { BOUNTY, LEAK, PAPERS, PROTO, SCRUTINY, STAGES, STIM, barred, clean, hire, hunter, inject, leak, numb, overclock, overclocked, quiet, safe, settled, smuggle, type No } from '../core/underworld';
import { PLAYABLE } from '../core/invited';
import { overall } from '../core/overall';
import { STATS } from './versus';
import { about } from '../core/women';

/** What those who write without signing can do, to whom, and what it costs. Nothing is drawn here, and every refusal is the one the game gives. */
export type Kind = 'stim' | 'clock' | 'papers' | 'bounty' | 'leak';
export interface Pact { kind: Kind; name: string; does: string; ask: string; rule: string; price: number; /** What it adds to the gauge. */ rise: number; /** It is done to the club I meet next. */ theirs: boolean }
export const PACTS: Pact[] = [
  { kind: 'stim', name: 'Stims', does: 'He plays, hurt or tired', ask: 'Who takes them?', rule: 'Hurt or tired men only', price: STIM.price, rise: SCRUTINY.stim, theirs: false },
  { kind: 'clock', name: 'Overclock', does: 'His implant works twice', ask: 'Whose implant?', rule: 'He must wear one', price: PROTO.price, rise: SCRUTINY.deal, theirs: false },
  { kind: 'papers', name: 'False papers', does: 'He counts as a local man', ask: 'Who gets them?', rule: 'Men born abroad. One set a season', price: PAPERS.price, rise: SCRUTINY.papers, theirs: false },
  { kind: 'bounty', name: 'Bounty', does: 'Your man hunts one of theirs', ask: 'Who is in your way?', rule: 'Never the keeper', price: BOUNTY.price, rise: SCRUTINY.bounty, theirs: true },
  { kind: 'leak', name: 'Leak', does: 'They turn on each other', ask: 'The whole team', rule: 'For one match', price: LEAK.price, rise: SCRUTINY.leak, theirs: true },
];
const asked = (s: Season, k: Kind, n: number): No | undefined => (k === 'stim' ? clean(s, n) : k === 'clock' ? barred(s, n) : k === 'papers' ? settled(s, n) : k === 'bounty' ? safe(s, n) : quiet(s));
/** The two that are aimed at a club need a match to play against it. */
export const foe = (s: Season): Club | undefined => (mine(s) ? foeOf(s) : undefined);
/** It has been done to him already, and still holds. */
export function held(s: Season, k: Kind, p?: Member): boolean { const u = s.under; return k === 'leak' ? u?.leak !== undefined && u.leak === foe(s) : !!p?.name && (k === 'stim' ? numb(s, ours(s), p.name) : k === 'clock' ? !!p.proto : k === 'papers' ? !!p.papers : u?.bounty === p.name); }

const HIM: Partial<Record<No, string>> = { fresh: 'Fresh', local: 'Local man', keeper: 'Keeper', banned: 'Suspended', over: 'Career over', done: 'One a season' };
const HELD: Record<Kind, string> = { stim: 'On Stims', clock: 'Overclocked', papers: 'False papers', bounty: 'A price on him', leak: '' };
export interface Mark { man: Member; energy: number; /** What counts about him for this deal. */ word: string; hurt: boolean; /** It is done: he can be looked at, not bought for again. */ held: boolean; /** Why it cannot be him. */ no?: string }
/** Everybody the deal could be about, those it cannot be included. */
export function marks(s: Season, k: Kind): Mark[] {
  const me = ours(s), them = foe(s), theirs = PACTS.find((q) => q.kind === k)!.theirs; if (theirs && them === undefined) return [];
  // The game says "one a day" and "not enough credits" before some of its other reasons: asked without them, it says what is about the man.
  const free: Season = { ...s, under: { ...s.under!, dealt: undefined }, purse: s.purse.map(() => 1e6) as Season['purse'] }, st = states(s, me), nine = s.nine ?? propose(s, me), all = crew(s, me), l = theirs ? side(s, them!).members : [...nine.map((n) => all.find((p) => p.number === n)!), ...all.filter((p) => !nine.includes(p.number))];
  return l.map((man) => {
    const n = man.number, m = s.men[theirs ? them! : me][n], on = held(s, k, man), why = k === 'leak' || on ? undefined : asked(free, k, n), out = !theirs && m.miss > 0, no = why === undefined || why === 'nobody' ? undefined : why === 'bare' ? (k === 'clock' ? 'No implant' : 'No match to play') : HIM[why] ?? about(man.name, 'Not him');
    const word = on && k !== 'leak' ? about(man.name, HELD[k]) : k === 'stim' ? (st[n] === 'grave' ? `Out ${m.miss}` : out ? 'Hurt' : `Energy ${m.energy}`) : k === 'papers' ? man.from ?? '' : k === 'clock' ? man.implant ?? '' : man.role; return { man, energy: m.energy, word, hurt: k === 'stim' && out && !on, held: on, no };
  });
}
/** Who comes to mind first: the one it was just done to, or else the one who needs it, or is worth it, the most. */
export function first(s: Season, k: Kind, l: Mark[]): Mark | undefined {
  const nine = s.nine ?? propose(s, ours(s)), starts = (q: Mark) => Number(nine.includes(q.man.number)), can = l.filter((q) => !q.no && !q.held), on = l.find((q) => q.held); if (k === 'leak' || (on && (s.under?.dealt || !can.length))) return k === 'leak' ? undefined : on;
  return [...can].sort((a, b) => (k === 'stim' ? Number(b.hurt) - Number(a.hurt) || a.energy - b.energy : (k === 'papers' ? starts(b) - starts(a) : 0) || overall(b.man) - overall(a.man)))[0];
}
/** Why the button does nothing, or nothing when it does. */
export function closed(s: Season, k: Kind, n: number): string | undefined {
  const no = asked(s, k, n), them = foe(s), who = (PACTS.find((q) => q.kind === k)!.theirs ? (them === undefined ? [] : side(s, them).members) : crew(s, ours(s))).find((p) => p.number === n); return no === undefined ? undefined : s.under?.dealt ? 'One deal before each match' : no === 'money' ? 'Not enough credits' : no === 'nobody' ? 'No Enforcer or Tank to send' : no === 'bare' && k !== 'clock' ? 'No match to play' : about(who?.name, 'Not him');
}
export const strike = (s: Season, k: Kind, n: number): boolean => (k === 'stim' ? inject(s, n) : k === 'clock' ? overclock(s, n) : k === 'papers' ? smuggle(s, n) : k === 'bounty' ? hire(s, n) : leak(s));

/** One thing that would not be what it is. `good`: for me. */
export interface Shift { name: string; from: string; to: string; good: boolean }
export interface Outcome { shifts: Shift[]; risk: string }
/** How often the man leaves the floor, left alone and hunted: measured on 480 matches, with BOUNTY in the core. */
const CARRIED = ['15%', '45%'];
/** Who would do it, among the nine I send out. */
export const sent = (s: Season): Member | undefined => hunter(side(s, ours(s), s.nine).members);
/** What it changes. Once it is done the numbers are those of today, with nothing more to come. */
export function outcome(s: Season, k: Kind, q?: Mark): Outcome { const o = change(s, k, q); return held(s, k, q?.man) ? { ...o, shifts: o.shifts.map((v) => (LASTS.has(v.name) ? v : { ...v, to: v.from })) } : o; }
const LASTS = new Set(['Pain', 'Passport', 'Carried off']);
function change(s: Season, k: Kind, q?: Mark): Outcome {
  const me = ours(s), them = foe(s), shift = (name: string, from: string | number, to: string | number, good = true): Shift => ({ name, from: String(from), to: String(to), good });
  if (k === 'leak') { const now = them === undefined ? 0 : side(s, them).chemistry ?? 0, after = them === undefined ? 0 : side({ ...s, under: { ...s.under!, leak: them } }, them).chemistry ?? 0; return { shifts: [shift('Their chemistry', now, after)], risk: 'It lasts one match only.' }; }
  if (!q) return { shifts: [], risk: '' }; const p = q.man;
  if (k === 'stim') return { shifts: [shift('Energy', q.energy, STIM.energy), q.hurt ? shift('Next match', states(s, me)[p.number] === 'grave' ? 'Out' : 'Hurt', 'Plays') : shift('Pain', 'Yes', 'None')], risk: about(p.name, `If he gets hurt, it is grave. 1 time in ${Math.round(1 / STIM.end)}, it ends his career.`) };
  if (k === 'clock') { const on = overclocked(p), a = overall(p), b = overall(on); return { shifts: [shift('Overall', a, b, b >= a), ...STATS.filter(([v]) => on.attr[v] !== p.attr[v]).map(([v, name]: [keyof Attributes, string]) => shift(name, p.attr[v], on.attr[v], on.attr[v] > p.attr[v]))], risk: about(p.name, `Grave injuries mark him twice as often, and he ages faster. Scrutiny +${SCRUTINY.match} every match he plays.`) }; }
  if (k === 'papers') { const n = locals(s, me); return { shifts: [shift('Local men, min 4', n, n + 1), shift('Passport', p.from ?? '', PLAYABLE[me].land ?? '')], risk: about(p.name, 'It lasts until the winter. If the league raids you, it may take him.') }; }
  const by = sent(s); return { shifts: [shift('Carried off', CARRIED[0], CARRIED[1])], risk: by ? `${by.name} hunts ${about(p.name, 'him')} all match, ball or no ball. You play one short meanwhile.` : 'It takes an Enforcer or a Tank in your nine, and not a hurt one.' };
}
/** The gauge now, and once this is paid. */
export function looked(s: Season, p: Pact, done: boolean): { now: number; to: number; next: string } {
  const now = s.under!.scrutiny, to = done || s.under!.dealt ? now : Math.min(SCRUTINY.most, now + p.rise);
  return { now, to, next: to >= STAGES.league ? 'The league comes the morning after.' : to >= STAGES.press ? `The press asks about it. At ${STAGES.league}, the league comes.` : `Nobody looks yet. At ${STAGES.press}, the press asks.` };
}
