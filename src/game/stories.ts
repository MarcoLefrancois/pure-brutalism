import { BACK, CROWN, HEIR, STAND, type Tale } from '../core/tales';
import { LEGACY } from '../core/gear';
import { FOUNDED } from '../core/season';
import { LAW, type Case } from '../core/underworld';
import { about, isWoman } from '../core/women';

/** The words of the four stories. What they do is decided in core/tales.ts. */
export interface Way { head: string; text: string; /** What it costs, or brings. */ cost: string; /** The one figure to read first. */ big?: string }
export interface Page { title: string; line: string; text: string; yes: Way; no: Way; /** What he says to each answer. Without it, the page tells the story in `text`. */ voice?: Record<'yes' | 'no', string>; /** Said under his words. */ why?: string }
const pct = (v: number) => `${Math.round(Math.abs(v - 1) * 100)}%`, sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`;
export const PLOT: Record<Tale['plot'], string> = { stand: 'THE LAST STAND', back: 'THE RETURN', heir: 'MENTOR VS. PROTEGE', crown: 'THE WEIGHT OF THE CROWN' };
/** `old`: he is old enough for a blow to be the last. `steel`: he wears an implant. */
export function page(t: Tale, q: { role: string; age: number; old: boolean; steel: boolean; final: boolean }): Page {
  const n = t.name, o = t.other ?? '', up = (v: string) => v.toUpperCase(), of = (text: string) => about(n, text), his = of('his');
  if (t.plot === 'stand') return { title: `${up(n)} IS NOT DONE`, line: `${q.role}, ${q.age}. This was to be ${his} last season.`, text: `“I never lifted that cup with you. One more year.” ${n} is ${q.age}, and ${his} legs know it.`, voice: { yes: '“I never lifted that cup with you. One more year.”', no: '“Then somebody else lifts it. Look after them.”' },
    yes: { head: 'ONE MORE YEAR', text: of(`He plays next season, then he leaves. With the cup, he walks into the Hall of Fame${q.steel ? ` and leaves +${STAND.perk} in his implant instead of +${LEGACY.perk}` : ''}.`), cost: of('This winter takes twice as much out of him.') }, no: { head: of('LET HIM GO'), text: of('He leaves this winter. A recruit takes his place.'), cost: of('He leaves without his cup.') } };
  if (t.plot === 'back') return { title: `${up(n)} WANTS TO PLAY`, line: q.final ? 'The final. The doctor says no.' : 'A match that may decide the season. The doctor says no.', text: `“I can play.” ${n} should sit this one out, and the clinic has no time to heal ${of('him')} before it.`, voice: { yes: '“I can play.”', no: '“I can play.”' }, why: `The clinic has no time to heal ${of('him')} before it.`,
    yes: { head: of('HE PLAYS'), text: of(`He starts, hurt. Crowd Hype ${sign(BACK.hype)} if he walks out with the nine.`), big: sign(BACK.hype), cost: `Twice the risk of a scar${q.old ? ', and of a last match' : ''}.` }, no: { head: of('HE RESTS'), text: of('He sits out this match and comes back healed.'), cost: of('You play it without him.') } };
  if (t.plot === 'heir') return { title: 'ONE PLACE FOR TWO', line: `${n}, ${q.age}, and ${o}. Same trade: ${q.role}.`, text: `${o} is now as good as ${n}, who taught ${about(o, 'him')} everything. The locker room wants to know whose place it is. You still pick the nine: this is about who you believe in.`,
    yes: { head: `${up(o)}, THE ${isWoman(o) ? 'YOUNG ONE' : 'BOY'}`, text: `${o} learns ${pct(HEIR.learn)} faster this season.`, big: `+${pct(HEIR.learn)}`, cost: `${n} sulks: Team Chemistry −${HEIR.sulk} until the season ends.` }, no: { head: `${up(n)}, THE ${isWoman(n) ? 'VETERAN' : 'OLD MAN'}`, text: `${n} plays with ${his} head: intelligence +${HEIR.head} this season.`, big: sign(HEIR.head), cost: `${o} learns half as much this season.` } };
  return { title: `THEY BOO ${up(n)}`, line: `${q.role}, ${q.age}, in the steel of a man they loved.`, text: `Not one goal, not one man on the crane. The crowd says the implant is too big for ${n}.`,
    yes: { head: of('STAND BY HIM'), text: `${of('He')} has ${CROWN.tries} matches to score, or send a man to the crane. If ${of('he')} does: Crowd Hype ${sign(CROWN.won)}, and ${sign(CROWN.gain)} for good in both numbers of ${his} trade.`, big: String(CROWN.tries), cost: `Crowd Hype ${sign(CROWN.boo)} now, and ${sign(CROWN.lost)} more if ${of('he')} fails.` }, no: { head: `GIVE IT TO ${up(o)}`, text: `${o} wears the implant from now on. Nobody boos.`, cost: `${n} loses it for good.` } };
}
/** What the league has to say, on the morning it comes. `cost`: what The Subpoena asks for. `have`: my credits. */
export function charge(c: Case, q: { cost: number; have: number; points: number }): { title: string; head: string; line: string; text: string; yes?: Way; no?: Way } {
  const n = c.name ?? '', num = (v: number) => v.toLocaleString('en-US');
  if (c.kind === 'subpoena') return { title: 'THE SUBPOENA', head: 'THE LEAGUE OFFICE', line: `They have a file on you. Scrutiny ${c.odds}.`, text: '“You, a chair, and your books open on the table. Or you settle this now, and nobody has to read anything.”',
    yes: { head: `PAY ${num(q.cost)}`, text: `The file goes back in the drawer. Scrutiny falls to ${LAW.calm}.`, cost: q.have < q.cost ? `You have ${num(q.have)}. They do not take less.` : `It leaves you ${num(q.have - q.cost)}.` },
    no: { head: 'DENY EVERYTHING', text: `If they believe you, it costs nothing and Scrutiny falls to ${LAW.calm}.`, cost: `${c.odds} times in 100 they do not, and The Raid comes this morning.` } };
  if (c.kind === 'raid') return { title: 'THE RAID', head: 'BEFORE BREAKFAST', line: `Scrutiny ${c.odds}. They did not knock.`, text: `${c.took ? `They left with ${n}’s ${c.took} in a sealed bag, and no clinic will ever fit ${about(n, 'him')} again.` : `They found nothing to put in a bag, so ${n} answers for it.`} ${about(n, 'He')} is suspended for ${LAW.out} matches. The league takes ${LAW.points} points: you have ${q.points < 0 ? `−${-q.points}` : q.points}. Scrutiny is down to ${LAW.after}.` };
  return { title: 'THE SCANDAL', head: 'ON EVERY FRONT PAGE', line: `Scrutiny ${c.odds}. Everybody knows, in six cities.`, text: `Until the winter you are everybody’s enemy: Heat starts at ${LAW.heat} against every club, and a Rivalry Night brings you ${num(LAW.night)} more. Team Chemistry −${LAW.bond}. And ${n} is at your door: “I never signed for this. Let me go.”`,
    yes: { head: `HOLD ${n.toUpperCase()}`, text: about(n, 'He stays, for this season and the next ones.'), cost: `The others hear ${about(n, 'him')} every day: Team Chemistry −${LAW.hold} more until the winter.` },
    no: { head: 'LET THEM BUY', text: `${num(LAW.fee)} credits now. ${about(n, 'He')} plays for you until the winter.`, cost: about(n, 'Then he is gone, and a recruit takes his place.') } };
}
/** How a story ended, on the evening it did. */
export function ending(t: Tale): { title: string; text: string } {
  const n = t.name, o = t.other ?? '', won = t.end === 'won', pick = t.said === 'yes' ? o : n, rest = t.said === 'yes' ? n : o;
  const text = t.plot === 'stand' ? (won ? `${about(n, 'He')} stayed for this. ${n} leaves with the cup, and goes into the Hall of Fame.` : `One more year, and no cup. ${n} leaves this winter all the same.`)
    : t.plot === 'back' ? (won ? about(n, 'He should not have been on that floor. He was, and you won.') : about(n, 'He gave what he had left. It was not enough.'))
    : t.plot === 'heir' ? (won ? `You believed in ${pick}, and ${pick} did more than ${rest} since.` : `You believed in ${pick}. ${rest} did more since.`)
    : won ? `${about(n, 'He')} answered them. Crowd Hype ${sign(CROWN.won)}, and ${sign(CROWN.gain)} for good in both numbers of ${about(n, 'his')} trade.` : `${about(n, 'He')} never answered them. Crowd Hype ${sign(CROWN.lost)}.`;
  return { title: PLOT[t.plot], text };
}
/** One line on his card. */
export function memory(t: Tale, name: string): string {
  const won = t.end === 'won', chosen = (t.said === 'yes') === (t.other === name), what = t.plot === 'stand' ? (won ? 'won the cup' : 'no cup') : t.plot === 'back' ? (won ? 'played hurt, and won' : 'played hurt, and lost') : t.plot === 'heir' ? (chosen ? `chosen over ${t.other === name ? t.name : t.other}` : `passed over for ${t.other === name ? t.name : t.other}`) : won ? 'answered the crowd' : 'never answered the crowd';
  return `${{ stand: 'Last Stand', back: 'The Return', heir: 'Mentor vs. Protege', crown: 'Weight of the Crown' }[t.plot]}, ${FOUNDED + t.year + (t.plot === 'stand' ? 1 : 0)}: ${what}`;
}
