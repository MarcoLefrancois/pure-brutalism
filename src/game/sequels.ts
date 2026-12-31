import { FOUNDED } from '../core/season';
import { LEGACY } from '../core/gear';
import { PLACE, PROVE, RISEN, STEEL, WOUND, heroOf, type Part, type Sequel } from '../core/sequels';
import { about } from '../core/women';
import type { Page } from './stories';

/** The words of the four stories that come back. What they do is decided in core/sequels.ts. */
export const PART: Record<Part, string> = { prove: 'THE LAST STAND, PART TWO', wound: 'THE RETURN, PART TWO', place: 'MENTOR VS. PROTEGE, PART TWO', steel: 'THE WEIGHT OF THE CROWN, PART TWO' };
const CARD: Record<Part, string> = { prove: 'Last Stand, part two', wound: 'The Return, part two', place: 'Mentor vs. Protege, part two', steel: 'Weight of the Crown, part two' };
const sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`, up = (v: string) => v.toUpperCase();
/** What a good end is worth. */
const prize = (name: string) => about(name, `${sign(RISEN)} for good in both numbers of his trade`);
export function sequelPage(t: Sequel, q: { role: string; age: number; final: boolean }): Page {
  const n = t.name, o = t.other ?? '', line = `${q.role}, ${q.age}.`;
  if (t.plot === 'prove') return { title: `${up(n)} WAITED A YEAR`, line: `${line} ${o} kept ${about(n, 'his')} place one more year.`, text: '', voice: { yes: '“I waited a year behind that name. Say mine.”', no: '“Another year of waiting. Fine.”' }, why: `You asked ${o} to stay. ${n} was next.`,
    yes: { head: about(n, 'SAY HIS NAME'), text: about(n, `Crowd Hype ${sign(PROVE.cheer)}. He has ${PROVE.tries} matches to score, or send a man to the crane. If he does: ${prize(n)}.`), big: sign(PROVE.cheer), cost: `If nothing comes, Crowd Hype ${sign(PROVE.lost)}.` },
    no: { head: about(n, 'GIVE HIM TIME'), text: about(n, `He learns ${Math.round((PROVE.learn - 1) * 100)}% faster this season.`), big: `+${Math.round((PROVE.learn - 1) * 100)}%`, cost: about(n, `He resents it: Team Chemistry ${sign(-PROVE.bond)} until the season ends.`) } };
  if (t.plot === 'wound') return { title: `${up(n)} FEELS IT AGAIN`, line: `${line} ${q.final ? 'The final' : 'A match that may decide the season'}, like last year.`, text: '', voice: { yes: '“Same pain. Same match. I play.”', no: '“Not this time.”' }, why: about(n, 'He played hurt for you last year. The old wound woke up this morning.'),
    yes: { head: about(n, 'HE PLAYS AGAIN'), text: about(n, `He starts. Win, and he gets ${prize(n)}.`), big: sign(-WOUND.energy), cost: about(n, `He starts with ${WOUND.energy} less energy.`) },
    no: { head: about(n, 'SPARE HIM'), text: `The others see it: Team Chemistry ${sign(WOUND.bond)} until the season ends.`, big: sign(WOUND.bond), cost: about(n, 'You play this one without him.') } };
  if (t.plot === 'place') return { title: `${up(n)} HAS NOT FORGOTTEN`, line: `${line} Last year, you believed in ${o}.`, text: '', voice: { yes: '“My place, or the door.”', no: '“Then I am gone this winter.”' }, why: `You chose ${o}. ${n} wants to know if you still do.`,
    yes: { head: about(n, 'GIVE HIM HIS PLACE'), text: about(n, `He starts ${PLACE.games} matches. If he does more than ${o} in them: ${prize(n)}.`), big: String(PLACE.games), cost: `If not, Team Chemistry ${sign(-PLACE.bond)} until the season ends.` },
    no: { head: about(n, 'LET HIM GO'), text: `The matter is closed: Team Chemistry ${sign(PLACE.bond)} until the season ends.`, big: sign(PLACE.bond), cost: about(n, 'He leaves this winter. A recruit takes his place.') } };
  return { title: `${up(n)} TAKES IT OFF`, line: `${line} They booed ${about(n, 'him')} in that steel once.`, text: '', voice: { yes: `“It was too big for me once. Now ${o} can have it.”`, no: '“You are right. I am not done with it.”' }, why: `${n} wants to hand the implant to ${o}.`,
    yes: { head: `GIVE IT TO ${up(o)}`, text: `Crowd Hype ${sign(STEEL.cheer)}. ${o} wears it, and learns ${Math.round((LEGACY.learn - 1) * 100)}% faster. A goal or a man on the crane in ${STEEL.tries} matches: ${prize(o)}.`, big: sign(STEEL.cheer), cost: `${n} plays without it. Crowd Hype ${sign(STEEL.lost)} if ${o} does nothing.` },
    no: { head: `${up(n)} KEEPS IT`, text: `${n} stays as strong as today.`, cost: `The crowd wanted to see it: Crowd Hype ${sign(STEEL.keep)} now.` } };
}
/** How it ended, on the evening it did. */
export function sequelEnd(t: Sequel): { title: string; head: string; text: string } {
  const n = heroOf(t), o = t.other ?? '', won = t.end === 'won', good = `${prize(n)}.`;
  const [head, text] = won
    ? { prove: ['Now they know the name.', `${n} answered.`], wound: [about(n, 'He beat it.'), `The old wound did not stop ${n}.`], place: [about(n, 'He took his place back.'), `${n} did more than ${o}.`], steel: ['It fits.', `${n} answered in the steel ${t.name} gave away.`] }[t.plot]
    : { prove: ['Nothing came.', `${n} never answered. Crowd Hype ${sign(PROVE.lost)}.`], wound: ['It was not enough.', `${n} gave what was left, and you lost.`], place: ['You were right last year.', `${n} did not do more than ${o}. Team Chemistry ${sign(-PLACE.bond)} until the season ends.`], steel: ['Too big, again.', `${n} did nothing in it. Crowd Hype ${sign(STEEL.lost)}.`] }[t.plot];
  return { title: PART[t.plot], head, text: won ? `${text} ${good}` : text };
}
/** One line on the card of a man it was about. */
export function relive(t: Sequel, name: string): string {
  const won = t.end === 'won', hero = heroOf(t) === name;
  return `${CARD[t.plot]}, ${FOUNDED + t.year}: ${t.plot === 'prove' ? (won ? 'made a name' : 'never answered') : t.plot === 'wound' ? (won ? 'won on the old wound' : 'lost on the old wound') : t.plot === 'place' ? (hero === won ? 'kept the place' : 'lost the place') : hero ? (won ? 'answered in the steel' : 'never answered in the steel') : `gave the implant to ${t.other}`}`;
}
