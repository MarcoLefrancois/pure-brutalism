import type { Match } from './match';
import type { Role } from './squads';

/** What a man did with his evening, and the mark it earns him out of ten. The rules of the match never read it. */

/** What each deed weighs. Passes and lost balls speak for the men who neither score nor strike. */
export const WORTH = { goals: 4, broke: 3, saves: 1.5, won: 1, moves: 1, breakers: 1, passes: 0.4, hits: 0.2, lost: -0.5, letin: -1.5 };
export type Deed = keyof typeof WORTH;
export type Deeds = Partial<Record<Deed, number>>;
/** What a trade is worth over a whole match, and how far one evening strays from it. Measured over 12 whole careers and tried on 12 others, with the matches of 0.6.28; a change in the way they are played asks for new ones. */
export const USUAL: Record<Role, [worth: number, spread: number]> = { Goalkeeper: [2.2, 3.3], Tank: [4.5, 4], Enforcer: [10.4, 5.8], Disruptor: [7.2, 4.4], Playmaker: [6.6, 3.7], Striker: [5.3, 4.7] };
/** 6 is an ordinary evening. `least`: the part of the match, in a hundred, below which nobody is judged. */
export const SCALE = { usual: 6, step: 1.2, from: 3, to: 10, least: 10 };

/** One man's evening as the season keeps it. `share`: how much of the match he was on the floor, in a hundred. No mark for a man who was hardly there. */
export interface Mark { mark?: number; share: number; did: Deeds; /** What he learned that night, all told. Missing without a mark, and from the oldest ones: see growth.ts. */ xp?: number; /** The part of it that came from a story. */ extra?: number }
export type Marks = [Record<number, Mark>, Record<number, Mark>];
interface Line { role: Role; ticks: number; did: Deeds }
/** What is counted while the match runs, by shirt number. Never saved: it becomes marks when the match is kept. `ball`: the last man to hold it. */
export interface Book { ticks: number; men: [Record<number, Line>, Record<number, Line>]; ball?: { team: 0 | 1; number: number } }
export const book = (): Book => ({ ticks: 0, men: [{}, {}] });

const tenth = (v: number) => Math.round(v * 10) / 10;
/** His evening against an ordinary one of his trade, in the time he had. The same sum for the six clubs. */
export function rate(role: Role, did: Deeds, share: number): number | undefined {
  if (share < SCALE.least) return undefined;
  const worth = (Object.entries(did) as [Deed, number][]).reduce((n, [k, v]) => n + WORTH[k] * v, 0), [usual, spread] = USUAL[role], part = share / 100;
  return tenth(Math.max(SCALE.from, Math.min(SCALE.to, SCALE.usual + (SCALE.step * (worth - usual * part)) / (spread * Math.sqrt(part)))));
}

/** Called after every tick, played or simulated. */
export function note(b: Book, m: Match): void {
  const line = (id: number): Line => { const p = m.players[id]; return (b.men[p.team][p.number] ??= { role: p.role, ticks: 0, did: {} }); }, add = (l: Line, k: Deed) => { l.did[k] = (l.did[k] ?? 0) + 1; };
  if (m.phase === 'play') { b.ticks++; m.players.forEach((p, id) => { if (!p.out) line(id).ticks++; }); }
  for (const e of m.events) {
    if (e.type === 'goal') {
      if (m.players[e.by]?.team === e.team) add(line(e.by), 'goals');
      const beaten = m.players.findIndex((p) => p.team !== e.team && p.role === 'Goalkeeper' && !p.out); if (beaten >= 0) add(line(beaten), 'letin'); delete b.ball;
    } else if (e.type === 'save' && e.how !== 'beaten') { add(line(e.by), 'saves'); delete b.ball; }
    else if (e.type === 'tackle' || e.type === 'trip') { add(line(e.by), 'hits'); if (e.stripped) { add(line(e.by), 'won'); add(line(e.victim), 'lost'); delete b.ball; } }
    else if (e.type === 'injury' && m.players[e.by].team === e.team) add(line(e.by), 'broke');
    else if (e.type === 'link' && e.move === 'made') { add(line(e.a), 'moves'); add(line(e.b), 'moves'); }
    else if (e.type === 'breaker') add(line(e.by), 'breakers');
    // From one man to the next: a pass between friends, a lost ball otherwise. A keeper who gathers it takes it from nobody.
    else if (e.type === 'pickup') {
      const { team, number, role } = m.players[e.by], from = b.ball; line(e.by); b.ball = { team, number };
      if (from && (from.team !== team || from.number !== number)) { const held = b.men[from.team][from.number]; if (from.team === team) add(held, 'passes'); else if (role !== 'Goalkeeper') add(held, 'lost'); }
    }
  }
}
/** The book closed. Nothing at all for a match nobody played. */
export function marks(b: Book): Marks | undefined {
  if (!b.ticks) return undefined;
  return b.men.map((side) => Object.fromEntries(Object.entries(side).map(([n, l]) => { const share = Math.round((l.ticks / b.ticks) * 100), mark = rate(l.role, l.did, share); return [n, { ...(mark !== undefined && { mark }), share, did: { ...l.did } }]; }))) as Marks;
}
/** More than anybody ever learns in one night: only there to refuse a broken file. */
const MOST = 300;
/** A file from the shelf: one side's marks, for men who exist. */
export const fair = (v: unknown, known: (n: number) => boolean): boolean => !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(v).every(([n, q]) => {
  if (!known(+n) || !q || typeof q !== 'object') return false; const { mark, share, did, xp, extra } = q as Mark, whole = (x: unknown) => Number.isInteger(x) && (x as number) >= 0;
  return whole(share) && share <= 100 && (share < SCALE.least ? mark === undefined : Number.isFinite(mark) && mark! >= SCALE.from && mark! <= SCALE.to && tenth(mark!) === mark) && !!did && typeof did === 'object' && Object.entries(did).every(([k, x]) => Object.hasOwn(WORTH, k) && whole(x))
    && (xp === undefined ? extra === undefined : mark !== undefined && whole(xp) && xp <= MOST) && (extra === undefined || (whole(extra) && extra > 0 && extra <= xp! && extra % 20 === 0));
});
