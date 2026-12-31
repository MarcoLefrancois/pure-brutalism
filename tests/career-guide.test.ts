import { describe, expect, it } from 'vitest';
import guide from '../docs/career-guide.md?raw';
import readme from '../README.md?raw';
import { LAST, PRIME } from '../src/core/years';
import { COST, SCHOOL } from '../src/core/growth';
import { PRIZE, SAD } from '../src/core/goals';
import { GATE, OPENING, PRICE, WAGE, WINDOW, WORTH } from '../src/core/purse';
import { AID, DAYS, MISS, QUOTA, REST, RETURN } from '../src/core/season';
import { SCAR, END } from '../src/core/scars';
import { CLUBS, IMPLANTS, SECOND, STRONG, type Attributes, type Implant, type Role } from '../src/core/squads';
import { BOUNTY, LAW, LEAK, PAPERS, PROTO, SCRUTINY, STAGES, STIM } from '../src/core/underworld';
import { REST_FIELD, REST_FILM } from '../src/core/tactics';
import { BETRAYAL, ECHO, FIX, SNUB, SON, UNDERDOG } from '../src/core/sagas';
import { PLACE, PROVE, RISEN, STEEL, WOUND } from '../src/core/sequels';
import { TONES } from '../src/core/story';
import { INJURY, MULTIPLIER, injuryPoints } from '../src/core/match';
import { defaultTuning as T } from '../src/core/tuning';
import { PLAYS, STATS, STRENGTHS } from '../src/game/versus';

const num = (n: number) => n.toLocaleString('en-US'), sign = (n: number) => `${n < 0 ? '−' : '+'}${Math.abs(n)}`, name = (k: string) => STATS.find(([q]) => q === k)![1];
const has = (...l: string[]) => { for (const t of l) expect(guide).toContain(t); };

/** The guide is written by hand: a price or a rule that changes in the game stops here until the page says the same. */
describe('the career guide', () => {
  it('names the six clubs, their star, their way and their strength', () => {
    for (const c of CLUBS) { const star = c.members.find((p) => p.star)!; has(`| **${c.club}** | ${star.name}, ${star.role} | ${PLAYS[c.short].replace(/\.$/, '')} | *${c.synergy}*: ${STRENGTHS[c.synergy!].replace(/\.$/, '').replace(/^./, (l) => l.toLowerCase())} |`); }
  });
  it('has the prices, the purse and the days', () => {
    expect(DAYS).toBe(10); has(`start on day ${RETURN + 1}`, `You start with ${OPENING}`, `| The clinic | ${PRICE.heal} |`, `| A first implant | ${PRICE.fit} |`, `| A free agent | ${PRICE.sign} |`, `| A second implant | ${num(PRICE.second)} |`, `| A man from another club | ${num(PRICE.transfer)} | Days ${WINDOW[0] + 1} and ${WINDOW[1] + 1} |`, `brings about ${WORTH.usual}`);
    has(`| Careful | ${PRIZE[0]} |`, `| Fair | ${PRIZE[1]} |`, `| Bold | ${num(PRIZE[2])} |`, `Crowd Hype ${SAD.hype} instead of 50`, `| The doors | ${GATE.door}, and ${GATE.seat} more or less`, `| Each goal, whoever scores | ${GATE.goal} |`, `| Each man carried off, whoever he is | ${GATE.hurt} |`, `| You win | ${GATE.win} |`, `the last ${GATE.last} seconds | ${GATE.late} |`, `| A promise to the press, kept | ${GATE.promise} |`, `| A Rivalry Night | ${GATE.rivalry} |`, `get ${num(AID.credits)} credits`);
    expect(WAGE.rate[1] / WAGE.rate[0]).toBe(2); expect(WAGE.rate[2] / WAGE.rate[0]).toBeGreaterThan(3);
  });
  it('has what a week gives back, and what a blow costs', () => {
    has(`| ${REST.played} / ${REST.spared} |`, `| ${REST_FILM.played} / ${REST_FILM.spared} |`, `| ${REST_FIELD.played} / ${REST_FIELD.spared} |`, `| Light | ${MISS.light} match |`, `| Grave | ${MISS.grave} matches |`, `${SCAR.loss} points less`, `and ${SCAR.gain} more in Aggression`, `From ${END.age} years old`);
    expect([SCAR.chance, SCAR.hurt, SCAR.life, END.chance, QUOTA.twelve, QUOTA.nine]).toEqual([0.2, 2, 2, 0.1, 4, 2]);
  });
  it('has every implant', () => {
    const line = (i: Implant) => `*${i.name}*: ${[i.gain, i.loss].flatMap((d) => Object.entries(d).map(([k, v]) => `${sign(v)} ${name(k)}`)).join(', ')}`;
    for (const r of Object.keys(IMPLANTS) as Role[]) has(`| ${r} | ${line(IMPLANTS[r])} | ${line(SECOND[r])} |`, `| ${r} | ${STRONG[r].map((k: keyof Attributes) => name(k)).join(', ')} |`);
  });
  it('has what a man learns, and when he leaves', () => {
    has(`${SCHOOL.mark} for each point of it`, `| Under ${PRIME.from} | ${COST.young} |`, `| ${PRIME.from} and over | ${COST.grown} |`, `From ${PRIME.to}, a man loses`, `Tank or an Enforcer is at ${LAST.Tank}, of a Disruptor or a Striker at ${LAST.Disruptor}, of a Playmaker at ${LAST.Playmaker}, of a Goalkeeper at ${LAST.Goalkeeper}`);
    expect([LAST.Enforcer, LAST.Striker]).toEqual([LAST.Tank, LAST.Disruptor]);
  });
  it('has what the stories ask, cost and leave', () => {
    const row = (name: string, ...l: string[]) => { const line = guide.split('\n').find((q) => q.startsWith(`| **${name}**: `) && l.every((t) => q.includes(t))); expect(line, `${name}: ${l.join(' / ')}`).toBeTruthy(); };
    row('The Chosen Son', `${SON.young} or younger`, `misses ${SON.rest} matches`, `Hype ${sign(SON.boo)}`, `${SON.need.yes} if protected, ${SON.need.no} if not`, `${sign(SON.gain)} for good`); expect(SON.slow).toBe(0.5);
    row('The Betrayal', `Team Chemistry −${BETRAYAL.bond}`, `Hype ${sign(ECHO)} next season`, `Hype ${sign(-ECHO)} next season`); row('The Snub', `Team Chemistry −${SNUB.bond}`);
    row('Underdog Run', `${UNDERDOG.won} wins or fewer`, `back to ${UNDERDOG.energy} energy, Hype ${sign(-UNDERDOG.crowd)}`, `Hype ${sign(UNDERDOG.crowd)}, still tired`, `Finish ${UNDERDOG.place}th`);
    row('Commissioner Interference', `${FIX.energy} less energy`, `Hype ${sign(FIX.crowd)} for you and ${sign(-FIX.crowd)} for them`, `Scrutiny ${sign(FIX.watch)}`);
    const days = [SON, BETRAYAL, UNDERDOG, SNUB, FIX].flatMap((q) => [...q.days]); has(`between day ${Math.min(...days) + 1} and day ${Math.max(...days) + 1}`, `A good end gives ${sign(RISEN)} for good`);
    row('The Last Stand', `Hype ${sign(PROVE.cheer)}, and ${PROVE.tries} matches`, `Hype ${sign(PROVE.lost)}`, `${Math.round((PROVE.learn - 1) * 100)}% faster`, `Team Chemistry −${PROVE.bond}`); row('The Return', `${WOUND.energy} less energy`, `Team Chemistry +${WOUND.bond}`);
    row('Mentor vs. Protege', `starts ${PLACE.games} matches`, `Team Chemistry −${PLACE.bond}`, `Team Chemistry +${PLACE.bond}`); row('The Weight of the Crown', `${STEEL.after} seasons later`, `${STEEL.young} or younger`, `Hype ${sign(STEEL.cheer)}, and ${STEEL.tries} matches`, `Hype ${sign(STEEL.lost)}`, `Hype ${sign(STEEL.keep)}`);
  });
  it('has what the press and the terminal cost', () => {
    has(`| Heat ${sign(TONES.Respectful.now[1])} |`, `| Hype ${sign(TONES.Cocky.now[0])} |`, `| Heat ${sign(TONES.Aggressive.now[1])} |`, `| Hype ${sign(TONES.Respectful.kept[0])} | Hype ${sign(TONES.Respectful.broken[0])} |`, `| Hype ${sign(TONES.Cocky.kept[0])}, Heat ${sign(TONES.Cocky.kept[1])} | Hype ${sign(TONES.Cocky.broken[0])} |`, `| Heat ${sign(TONES.Aggressive.kept[1])} | Hype ${sign(TONES.Aggressive.broken[0])} |`);
    for (const [deal, price, more] of [['Stims', STIM.price, SCRUTINY.stim], ['Overclock', PROTO.price, SCRUTINY.deal], ['False papers', PAPERS.price, SCRUTINY.papers], ['Bounty', BOUNTY.price, SCRUTINY.bounty], ['Leak', LEAK.price, SCRUTINY.leak]] as const) expect(guide.split('\n').some((l) => l.startsWith(`| **${deal}** | ${price} |`) && l.includes(`| +${more}`))).toBe(true);
    has(`| ${STAGES.press} | The press`, `| ${STAGES.league} | **The Subpoena**: pay half your credits, and ${num(LAW.pay)} at least`, `| ${STAGES.raid} | **The Raid**: ${LAW.points} points off the table, a man suspended for ${LAW.out} matches`, `| ${STAGES.scandal} | **The Scandal**`, `Team Chemistry −${LAW.bond}`);
  });
});

it('the README counts the points of a match as the game does', () => {
  for (const t of [`| **Goal** | ${T.goalPoints} |`, `| **Injury** | ${injuryPoints(T)} |`, `| **Pylon** | ${T.pylonPoints} |`, `two lit your points count ×${MULTIPLIER[2]}, with three ×${MULTIPLIER[3]}`, `two halves of ${T.halfSeconds} seconds`]) expect(readme).toContain(t);
  expect(INJURY.most).toBe(2);
});
