import { BACK, CROWN, HEIR, STAND, type Tale } from '../core/tales';
import { LEGACY } from '../core/gear';
import { FOUNDED } from '../core/season';

/** The words of the four stories. What they do is decided in core/tales.ts. */
export interface Way { head: string; text: string; /** What it costs, or brings. */ cost: string }
export interface Page { title: string; line: string; text: string; yes: Way; no: Way }
const pct = (v: number) => `${Math.round(Math.abs(v - 1) * 100)}%`, sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`;
export const PLOT: Record<Tale['plot'], string> = { stand: 'THE LAST STAND', back: 'THE RETURN', heir: 'MENTOR VS. PROTEGE', crown: 'THE WEIGHT OF THE CROWN' };
/** `old`: he is old enough for a blow to be the last. `steel`: he wears an implant. */
export function page(t: Tale, q: { role: string; age: number; old: boolean; steel: boolean; final: boolean }): Page {
  const n = t.name, o = t.other ?? '', up = (v: string) => v.toUpperCase();
  if (t.plot === 'stand') return { title: `${up(n)} IS NOT DONE`, line: `${q.role}, ${q.age}. This was to be his last season.`, text: `“I never lifted that cup with you. One more year.” ${n} is ${q.age}, and his legs know it.`,
    yes: { head: 'ONE MORE YEAR', text: `He plays next season, then he leaves. With the cup, he walks into the Hall of Fame${q.steel ? ` and leaves +${STAND.perk} in his implant instead of +${LEGACY.perk}` : ''}.`, cost: 'This winter takes twice as much out of him.' }, no: { head: 'LET HIM GO', text: 'He leaves this winter. A boy takes his place.', cost: 'He leaves without his cup.' } };
  if (t.plot === 'back') return { title: `${up(n)} WANTS TO PLAY`, line: q.final ? 'The final. The doctor says no.' : 'A match that may decide the season. The doctor says no.', text: `“I can play.” ${n} should sit this one out, and the clinic has no time to heal him before it.`,
    yes: { head: 'HE PLAYS', text: `He starts, hurt. Crowd Hype ${sign(BACK.hype)} if he walks out with the nine.`, cost: `Twice the risk of a scar${q.old ? ', and of a last match' : ''}.` }, no: { head: 'HE RESTS', text: 'He sits out this match and comes back healed.', cost: 'You play it without him.' } };
  if (t.plot === 'heir') return { title: 'ONE PLACE FOR TWO', line: `${n}, ${q.age}, and ${o}. Same trade: ${q.role}.`, text: `${o} is now as good as ${n}, who taught him everything. The locker room wants to know whose place it is. You still pick the nine: this is about who you believe in.`,
    yes: { head: `${up(o)}, THE BOY`, text: `${o} learns ${pct(HEIR.learn)} faster this season.`, cost: `${n} sulks: Team Chemistry −${HEIR.sulk} until the season ends.` }, no: { head: `${up(n)}, THE OLD MAN`, text: `${n} plays with his head: intelligence +${HEIR.head} this season.`, cost: `${o} learns half as much this season.` } };
  return { title: `THEY BOO ${up(n)}`, line: `${q.role}, ${q.age}, in the steel of a man they loved.`, text: `Not one goal, not one man on the crane. The crowd says the implant is too big for ${n}.`,
    yes: { head: 'STAND BY HIM', text: `He has ${CROWN.tries} matches to score, or send a man to the crane. If he does: Crowd Hype ${sign(CROWN.won)}, and ${sign(CROWN.gain)} for good in both numbers of his trade.`, cost: `Crowd Hype ${sign(CROWN.boo)} now, and ${sign(CROWN.lost)} more if he fails.` }, no: { head: `GIVE IT TO ${up(o)}`, text: `${o} wears the implant from now on. Nobody boos.`, cost: `${n} loses it for good.` } };
}
/** How a story ended, on the evening it did. */
export function ending(t: Tale): { title: string; text: string } {
  const n = t.name, o = t.other ?? '', won = t.end === 'won', pick = t.said === 'yes' ? o : n, rest = t.said === 'yes' ? n : o;
  const text = t.plot === 'stand' ? (won ? `He stayed for this. ${n} leaves with the cup, and goes into the Hall of Fame.` : `One more year, and no cup. ${n} leaves this winter all the same.`)
    : t.plot === 'back' ? (won ? `He should not have been on that floor. He was, and you won.` : `He gave what he had left. It was not enough.`)
    : t.plot === 'heir' ? (won ? `You believed in ${pick}, and ${pick} did more than ${rest} since.` : `You believed in ${pick}. ${rest} did more since.`)
    : won ? `He answered them. Crowd Hype ${sign(CROWN.won)}, and ${sign(CROWN.gain)} for good in both numbers of his trade.` : `He never answered them. Crowd Hype ${sign(CROWN.lost)}.`;
  return { title: PLOT[t.plot], text };
}
/** One line on his card. */
export function memory(t: Tale, name: string): string {
  const won = t.end === 'won', chosen = (t.said === 'yes') === (t.other === name), what = t.plot === 'stand' ? (won ? 'won the cup' : 'no cup') : t.plot === 'back' ? (won ? 'played hurt, and won' : 'played hurt, and lost') : t.plot === 'heir' ? (chosen ? `chosen over ${t.other === name ? t.name : t.other}` : `passed over for ${t.other === name ? t.name : t.other}`) : won ? 'answered the crowd' : 'never answered the crowd';
  return `${{ stand: 'Last Stand', back: 'The Return', heir: 'Mentor vs. Protege', crown: 'Weight of the Crown' }[t.plot]}, ${FOUNDED + t.year + (t.plot === 'stand' ? 1 : 0)}: ${what}`;
}
