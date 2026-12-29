import { STAKE } from '../core/friendly';
import { PRIZE } from '../core/goals';
import { COST } from '../core/growth';
import { PLAYABLE } from '../core/invited';
import { COIN_WORTH } from '../core/loot';
import { BREAKER, INJURY, KINDS, MULTIPLIER, OVERLOAD, injuryPoints } from '../core/match';
import { PRICE, WINDOW } from '../core/purse';
import { AID, ALL, DAYS, MISS, QUOTA, REST, RETURN } from '../core/season';
import { LEVELS } from '../core/skill';
import { DRILLS } from '../core/training';
import { defaultTuning, type Tuning } from '../core/tuning';
import { STAGES } from '../core/underworld';
import { PRIME } from '../core/years';

/** One rule. `tag`: the few signs to keep in mind, written on its picture. `drill`: what TRY IT opens, by its name in TRAINING; 'next' is the first one not done. */
export interface Rule { name: string; says: string; tag: string; drill?: string }
export interface Rules { intro: string; points: { worth: number; name: string; how: string }[]; more: Rule[] }
const secs = (ticks: number) => Math.round(ticks / 60);

/** The first part: a match. Every number comes from the match itself, so the page cannot fall behind. */
export function rules(t: Tuning = defaultTuning): Rules {
  const half = `${Math.floor(t.halfSeconds / 60)}:${String(t.halfSeconds % 60).padStart(2, '0')}`, [lock, surge, weight] = KINDS;
  return {
    intro: `Nine against nine, two halves of ${half}. No fouls: you can tackle anybody, ball or no ball. Most points wins.`,
    points: [
      { worth: t.goalPoints, name: 'Goal', how: 'The ball in their net' },
      { worth: injuryPoints(t), name: 'Injury', how: `Put a man out of the match, ${INJURY.most} a club at most` },
      { worth: t.pylonPoints, name: 'Pylon', how: 'Hit one with the ball, until it breaks' },
    ],
    more: [
      { name: 'The drop', says: 'Every kickoff is a duel. Press SHOOT when the ring closes on the ball. The closest to the moment sends it where he steers.', tag: 'Shoot', drill: 'The drop' },
      { name: 'Breakers', says: `Three on the walls. Hit them with the ball: with two lit all your points count ×${MULTIPLIER[2]}, with three ×${MULTIPLIER[3]}. They go out after ${secs(BREAKER.holds)} seconds.`, tag: `×${MULTIPLIER[2]} · ×${MULTIPLIER[3]}`, drill: 'Wall breakers' },
      { name: 'Shutters', says: 'Steel walls rise on the halfway line when their lamps flash. Go around, or hold PASS until the ball goes over.', tag: 'Wait or lob', drill: 'Free play' },
      { name: 'Overloads', says: `Step on the lit hatch at halfway for ${secs(OVERLOAD.lasts)} seconds of power. ${lock} shuts your goal. ${surge} makes the ball stun an opponent. ${weight} slows them all.`, tag: `${secs(OVERLOAD.lasts)} seconds`, drill: 'Free play' },
      { name: 'Link-Ups', says: 'When the floor lights up, two of your men can make a move together. One button.', tag: 'One button', drill: 'Link-Up' },
      { name: 'Energy', says: 'Every hit wears a man down. Tired, he is slower and gets hurt more easily. Send him to the bench.', tag: 'Use the bench' },
      { name: 'Two buttons', says: 'With the ball, they pass and shoot. Without it, the same two slide and tackle. Hold one for a lob or for power. CONTROLS has them all.', tag: 'Pass · Shoot', drill: 'Pass and shoot' },
    ],
  };
}

export interface Chapter { name: string; intro: string; more: Rules['more'] }
const num = (n: number) => n.toLocaleString('en-US'), many = (n: number) => ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] ?? String(n), list = (l: readonly string[]) => `${l.slice(0, -1).join(', ')} or ${l.at(-1)}`;
/** What each drill teaches, under the name it has in TRAINING. */
const TAUGHT: Record<string, string> = {
  'Pass and shoot': 'Find a teammate, pick a corner of the goal, then strike a pass before it lands: the one-timer.',
  'Win the ball': 'Face the man who has it and tackle him. From further out, slide.',
  'Wall breakers': 'Light two lamps with the ball, then score while they are on.',
  'Link-Up': 'The two moves for two men: one to score, one to win the ball back.',
  'The drop': 'Press at the right moment, choose who gets the ball, then beat a man who wants it too.',
  'Free play': 'Full teams, no clock, and nothing counts. Try anything.',
};
/** What each way to play adds to a match. Prices and days are those of the career itself. */
export function chapters(): Chapter[] {
  const six = ALL.length, guests = PLAYABLE.length - six, [first, last] = WINDOW.map((d) => d + 1), drills = DRILLS.length - 1;
  return [
    { name: 'KICK OFF', intro: 'One match, now. Nobody is tired, nobody is hurt, and nothing follows you to the next one.', more: [
      { name: 'Two clubs', says: `Pick yours, then theirs: the ${many(six)} of the league and ${many(guests)} guests. Eight numbers compare them.`, tag: `${PLAYABLE.length} clubs` },
      { name: 'A way to play', says: 'Each club has its own, and a strength that comes with it. Both are written under its star. Read theirs too.', tag: 'Arrowhead' },
      { name: 'The arena', says: 'You play at home, on the floor of your club. The Anvil Dome is the odd one: its four pylons stand close to the centre.', tag: 'Anvil Dome' },
      { name: 'Level', says: `${list(LEVELS.map((l) => l.name))}: how fast the other club reads the game. Start at ${LEVELS[0].name}.`, tag: `${LEVELS[0].name} first` },
      { name: 'Locker', says: `Choose your nine and your plan. You have ${num(STAKE)} credits for this match only, for implants. They spend as much as you do.`, tag: `${num(STAKE)} credits` },
      { name: 'WATCH', says: 'On the title screen: two clubs play without you. BLIND TEST hides their names, and you say who is who by the way they play.', tag: 'Watch' },
    ] },
    { name: 'CAREER', intro: `One club, year after year. A season is ${many(DAYS)} matches, then a final between the first two of the table.`, more: [
      { name: 'The table', says: 'A win is 3 points, a draw 1. Level on points, the better margin goes first. A final that ends level goes on: the next point wins.', tag: '3 · 1 · 0' },
      { name: 'Season goal', says: `Before the first match, pick one: careful, fair or bold. It pays ${list(PRIZE.map(num))} credits in the winter.`, tag: `Up to ${num(Math.max(...PRIZE))}` },
      { name: 'Match day', says: 'PLAY it yourself, SIMULATE it, or WATCH from the bench: you make the changes and send two orders, press high or fall back.', tag: 'Your call' },
      { name: 'Tired men', says: `Between two matches a man gets back ${REST.played} energy if he played, ${REST.spared} if he did not. You have twelve men for nine places: use them.`, tag: '12 for 9' },
      { name: 'Hurt men', says: `A light injury costs ${many(MISS.light)} match, and he may play all the same, at a risk. A grave one costs ${many(MISS.grave)}, and may leave a scar for good. The clinic takes one match off for ${PRICE.heal} credits.`, tag: `−${MISS.light} · −${MISS.grave}` },
      { name: 'LOCKER', says: `Your nine, your bench and their implants. Keep ${many(QUOTA.twelve)} men of your country among the twelve, and start ${many(QUOTA.nine)}.`, tag: '9 + 3' },
      { name: 'GAME PLAN', says: 'A formation, a strategy, and what to do when you are behind. Then one session a week: rest your men, or train them and they rest less.', tag: 'Your plan' },
      { name: 'Credits', says: `The crowd pays after each match, more for a win and a good show, and your men take their wages. A coin on the floor is worth ${COIN_WORTH}. Armour found there helps until its man is hit.`, tag: 'The gate' },
      { name: 'MARKET', says: `An implant costs ${num(PRICE.fit)} credits, a second one ${num(PRICE.second)}, a free agent ${num(PRICE.sign)}. On days ${first} and ${last} the clubs trade: buy for ${num(PRICE.transfer)}, or sell one of yours.`, tag: 'Implants' },
      { name: 'Points to place', says: `A good match gives experience, and experience gives points for his numbers. Under ${PRIME.from}, a man learns ${COST.grown / COST.young === 2 ? 'twice as fast' : 'faster'}.`, tag: `×${COST.grown / COST.young} under ${PRIME.from}` },
      { name: 'Rivals', says: `From day ${RETURN + 1} you meet every club again, and it remembers. The press asks for a word first: what you say moves the crowd and the heat.`, tag: `Day ${RETURN + 1}` },
      { name: 'The terminal', says: `It opens after a grave injury or a lost Rivalry Night. What it sells works, and is forbidden. At ${STAGES.league} Scrutiny, the league is at your door.`, tag: `${STAGES.league} Scrutiny` },
      { name: 'Winter', says: `Everybody is a year older. From ${PRIME.to} a man slows down, the oldest leave, and you choose the recruit who takes each place. The last ${many(AID.clubs)} clubs get ${num(AID.credits)} credits.`, tag: 'One year' },
      { name: 'Your file', says: 'A career is kept on this device after every match. CAREER FILE saves a copy, or carries it to another one.', tag: 'Saved' },
    ] },
    { name: 'TRAINING', intro: `${many(drills)[0].toUpperCase()}${many(drills).slice(1)} short drills, then the arena to yourself. No clock, and nothing to lose.`, more: [
      ...DRILLS.map((d, i) => ({ name: d.name, says: TAUGHT[d.name], tag: i < drills ? `Drill ${i + 1}` : 'No clock', drill: d.name })),
      { name: 'Your pace', says: 'It starts at the first drill you have not finished. Pause and open DRILLS to pick any of them, or do one again.', tag: 'Any drill', drill: 'next' },
    ] },
  ];
}

export interface Part { name: string; rules: (Rule & { points?: Rules['points'] })[] }
/** The whole page, part by part. What opens a part is its first rule. */
export function parts(): Part[] {
  const r = rules(), [kick, career, training] = chapters(), drills = DRILLS.length - 1;
  return [
    { name: 'Match', rules: [{ name: 'The match', says: r.intro, points: r.points, tag: r.points.map((p) => p.worth).join(' · '), drill: 'Free play' }, ...r.more] },
    { name: kick.name, rules: [{ name: 'One match', says: kick.intro, tag: 'Now' }, ...kick.more] },
    { name: career.name, rules: [{ name: 'The season', says: career.intro, tag: `${DAYS} + final` }, ...career.more] },
    { name: training.name, rules: [{ name: 'The drills', says: training.intro, tag: `${drills} drills`, drill: 'next' }, ...training.more] },
  ];
}
/** The drill TRY IT opens, by its place in TRAINING, or -1 for the first one not done. */
export const drillOf = (r: Rule): number => DRILLS.findIndex((d) => d.name === r.drill);
