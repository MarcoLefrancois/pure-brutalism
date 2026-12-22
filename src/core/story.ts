import type { Grudge, Match } from './match';
import type { Member, Role, Squad } from './squads';

/** Two matches against the same club, tied by what happened in the first. Rules only: no screen, no sound, no clock. */
export interface Man { name: string; number: number; role: Role }
export interface Hurt { team: 0 | 1; man: Man; by: Man; starter: boolean }
/** What a match leaves behind. `star`: goals of the club's name on the poster. */
export interface Report { score: [number, number]; goals: [number, number]; star: number; hurt: Hurt[] }
export type Tone = 'Respectful' | 'Cocky' | 'Aggressive';
export interface Story { first?: Report; tone?: Tone; second?: Report }

export const TONES: Record<Tone, { quote: string; promise: string }> = {
  Respectful: { quote: 'They play hard. So do we. Everybody walks off.', promise: 'None of your starting nine is carried off' },
  Cocky: { quote: 'Watch Mercer. Bring a second camera.', promise: 'Mercer scores twice' },
  Aggressive: { quote: 'One of them is leaving on the crane.', promise: 'You put one of theirs out of the match' },
};

const man = (p: { name?: string; number: number; role: Role }): Man => ({ name: p.name ?? `Number ${p.number}`, number: p.number, role: p.role });
export const blank = (): Report => ({ score: [0, 0], goals: [0, 0], star: 0, hurt: [] });
/** Called every tick. Names are taken at the moment of the blow: a minute later another man stands in that place. */
export function witness(r: Report, m: Match): void {
  for (const e of m.events) {
    if (e.type === 'goal') { const p = m.players[e.by]; if (e.team === 0 && p?.team === 0 && p.star) r.star++; }
    if (e.type === 'injury') {
      const p = m.players[e.victim];
      r.hurt.push({ team: p.team, man: man(p), by: man(m.players[e.by]), starter: m.squads[p.team].members.some((q) => q.number === p.number) });
    }
  }
  r.score = [...m.score]; r.goals = [...m.goals];
}

/** Why he is coming: he did it, he avenges the man you hurt, or you asked for it. */
export interface Rival { man: Man; why: 'guilty' | 'avenger' | 'called'; over?: Man }
const AVENGER = 4;
export function rival(first: Report, foes: Squad, tone?: Tone): Rival | undefined {
  const mine = first.hurt.filter((h) => h.team === 0), worst = mine.filter((h) => h.starter).pop() ?? mine.pop();
  if (worst) return { man: worst.by, why: 'guilty', over: worst.man };
  const theirs = first.hurt.filter((h) => h.team === 1).pop(), of = (test: (q: Member) => boolean | undefined) => man(foes.members.find(test)!);
  const fit = !first.hurt.some((h) => h.team === 1 && h.man.number === AVENGER);
  if (theirs) return { man: of((q) => (fit ? q.number === AVENGER : q.star)), why: 'avenger', over: theirs.man };
  return tone === 'Aggressive' ? { man: of((q) => q.star), why: 'called' } : undefined;
}
/** Play between two charges: ten seconds, twenty-five for a Tank. Measured on a simulated person at Pro, who wins 40 to 43 %
 * without a grudge: an Enforcer costs him 5 points, a Tank as eager as that would cost him 15 to 19, at this pace 4. */
export const EVERY = 600, SLOW = 1500;
export const grudgeOf = (r: Rival): Grudge => ({ team: 1, number: r.man.number, every: r.man.role === 'Tank' ? SLOW : EVERY, wait: 300, chase: 0 });

export function kept(tone: Tone, second: Report): boolean {
  if (tone === 'Respectful') return !second.hurt.some((h) => h.team === 0 && h.starter);
  return tone === 'Cocky' ? second.star >= 2 : second.hurt.some((h) => h.team === 1);
}

const up = (m: Man) => m.name.toUpperCase();
/** The morning after: real names, real score. */
export function headline(s: Required<Story>, foe: Rival | undefined): string {
  const [a, b] = s.second.score, won = a > b, ok = kept(s.tone, s.second), out = s.second.hurt.filter((h) => h.team === 1).pop(), mine = s.second.hurt.filter((h) => h.team === 0 && h.starter).pop();
  const end = a === b ? `NOBODY WINS, ${a} ALL` : `${won ? 'BOILERMEN' : 'ANVIL'} TAKE IT ${Math.max(a, b)}-${Math.min(a, b)}`;
  if (foe && out?.man.number === foe.man.number) return `${up(foe.man)} CAME LOOKING, LEFT ON THE CRANE. ${end}`;
  if (s.tone === 'Respectful') return ok ? `NINE WALKED IN, NINE WALKED OUT. ${end}` : `SO MUCH FOR RESPECT: ${mine ? up(mine.man) : 'ONE MAN'} CARRIED OFF. ${end}`;
  if (s.tone === 'Cocky') return ok ? `MERCER SAID IT, MERCER DID IT. ${end}` : `ALL TALK: MERCER SCORES ${s.second.star ? 'ONCE' : 'NOTHING'}. ${end}`;
  return ok ? `PROMISE PAID: ${out ? up(out.man) : 'ONE OF THEIRS'} IS OUT. ${end}` : `BIG WORDS, NO BODIES. ${end}`;
}
