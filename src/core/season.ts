import { createMatch, faceOff, type Grudge, type Match, type Mood } from './match';
import { levelIn } from './skill';
import { play } from './session';
import { OPENING, bill, crew, everybody, honest, hunted, opened, paid, payroll, raised, spend, stay, type Entry } from './purse';
import { chemistry } from './bond';
import { COIN, stock } from './loot';
import { book, fair, marks, note, type Book, type Marks } from './marks';
import { drill, ripen, schooled, teach, type Life } from './growth';
import { sane, winter, type Drift, type Past } from './years';
import { relieve, type Relief } from './relief';
import { forged, type Gear } from './gear';
import { awards, genuine, hunt, legends, type Legend, type Medal } from './awards';
import { returning, tell, written, type Tale } from './tales';
import { endOf, healed, markOn, scarring, type Scar } from './scars';
import { banned, burned, called, contract, docked, heel, numb, reply, shady, strip, summon, trap, thaw, watched, type Under } from './underworld';
import { bare, planOf, type Plan } from './rival-plan';
import { airOf, heatOf, hypeOf, moodIn } from './air';
import { aimed, aims, goalOf, levelOf, met, prize, type Aims, type Goal } from './goals';
import { followed, revisit, type Sequel } from './sequels';
import { chronicled, ended, foretell, promised, resting, unfold, type Ended, type Saga } from './sagas';
import { PLAYABLE } from './invited';
import { CLUBS, local, type Attributes, type Member, type Squad } from './squads';
import { LIGHT, TONES, blank, headline, kept, roll, second, starOf, target, witness, type Man, type Report, type Story, type Tone } from './story';
import { REST_FIELD, REST_FILM, applyTactics, canRunFieldTraining, chooseAiTraining, defaultTactics, isFieldTraining, isValidTactics, type Tactics, type TrainingSession } from './tactics';

/** Six clubs, ten match days and a final, tied by what every match leaves in the men. Rules only: no screen, no sound, no clock. */
export { CLUBS };
export type Club = 0 | 1 | 2 | 3 | 4 | 5;
export const ALL: Club[] = [0, 1, 2, 3, 4, 5], DAYS = 10;
/** Energy a man gets back before the next match, whether he set foot on the floor or not. At 40 and 70 a club that is hardly ever hit, Ironport, came fresh against tired men: 57 % of its first season, 42 % with everybody rested. */
export const REST = { played: 55, spared: 75 };
/** Matches missed, by injury. A light one may also play, worn. */
export const MISS = { light: 1, grave: 2 };
/** No club is ever short of more than this: beyond it, the least hurt play all the same. */
export const ABSENT = 3;

/** One man between two matches. `miss`: matches he should still sit out. */
export interface Shape { energy: number; miss: number; grave: boolean; /** The clinic has already had him for this injury. */ healed?: true }
export interface Scorer { team: 0 | 1; number: number; goals: number }
/** The moment the match took the side it ended on. `by` is missing when no man in particular did it. */
export interface Turn { half: 1 | 2 | 3; left: number; team: 0 | 1 | -1; by?: number; from: 0 | 1; how: 'goal' | 'injury' | 'pylon' }
/** All a season keeps of a match. `spent`: energy left to everybody who set foot on the floor. */
export interface Sheet extends Report { spent: [Record<number, number>, Record<number, number>]; scorers: Scorer[]; turn?: Turn; /** Link-Ups each side brought off. Missing from the oldest seasons. */ moves?: [number, number]; /** Coins each side picked up. */ coins?: [number, number]; /** What the marks are made of, while the match runs. */ book?: Book }
/** What I told the press before a match, and what came of it. */
export interface Said { tone: Tone; kept: boolean; promise: string; line: string; /** A lie found out, or a silence too many: the press had its own version. */ burned?: true }
export interface Result extends Omit<Sheet, 'book'> { day: number; clubs: [Club, Club]; played: boolean; said?: Said; /** Every man's evening, by shirt number. Missing from the matches played before there were marks. */ marks?: Marks; /** What each side paid its twelve. Missing from the seasons played before men were paid. */ wages?: [number, number]; /** What each side had before it was paid: a purse never goes below zero, so the sum cannot be undone afterwards. Missing from the older seasons. */ had?: [number, number]; /** What each side walked out with. Missing from the matches played before rivals changed their plan. */ plans?: [Plan, Plan] }
/** `mine`: my match of the day is over, the other one is not in yet. `tone`: my words to the press today. */
export interface Season { seed: number; /** Begun since the first men have painted faces: the recruits keep away from them (faces.ts). */ apart?: true; /** Seasons played before this one with the same club. */ year?: number; /** The seed of the first of them: what a man has in him is drawn once. */ root?: number; /** What the years have done to the men, and what they did before. */ drift?: Drift; past?: Past; /** What the men had learned when this season began, by name. */ lore?: Record<string, Life>; /** The points placed in each man, by name, for good. */ grown?: Record<string, Partial<Attributes>>; /** The boys who came up when a man grew too old, the first of them first. */ relief?: Relief[]; /** Implants handed down by the men who left, the first of them first. */ gear?: Gear[]; /** Who won what in the seasons before this one, the oldest first. */ medals?: Medal[]; /** What the worst injuries have left for good, the first of them first. */ scars?: Scar[]; /** What I was asked about my men, and what I said, the first of them first. */ tales?: Tale[]; /** The big story of each season, the first of them first. Missing until one is drawn. */ sagas?: Saga[]; /** The small stories that came back, one of each at most. Missing until one does. */ sequels?: Sequel[]; /** Seasons before this one that my club won, from 0. Missing when nobody wrote it down. */ cups?: number[]; /** What I do that the league forbids. Missing until they write to me. */ under?: Under; /** How well the others play against me: a place in LEVELS (skill.ts). Missing from the careers begun before it was asked: the one of SETTINGS. */ level?: number; /** The club I run. Missing from the seasons written before there was a choice: the Boilermen. */ club?: Club; day: number; men: Record<number, Shape>[]; results: Result[]; nine?: number[]; mine?: Result; tone?: Tone; /** Manager-selected formation, strategy, trailing plan and weekly training. */ tactics?: Tactics; /** Weekly Pack Drill sessions completed this season: each adds +1 bond between the nine starters who trained. */ drills?: { club: Club; nine: number[] }[]; /** What each club is after this season. Missing from one begun before there were goals. */ aims?: Aims; /** Credits of each club, and everything bought since the first day. */ purse: number[]; buys: Entry[] }

const fresh = (): Shape => ({ energy: 100, miss: 0, grave: false });
/** My club, and the five others. */
export const ours = (s: Pick<Season, 'club'>): Club => s.club ?? 0;
export const rivals = (s: Pick<Season, 'club'>): Club[] => ALL.filter((c) => c !== ours(s));
export const blankSeason = (seed: number, club: Club = 0): Season => ({ seed: seed | 0, club, day: 0, results: [], purse: ALL.map(() => OPENING), buys: [], men: ALL.map(morning) });
/** The twelve of a club on a first morning, by number: nobody tired, nobody hurt. */
export const morning = (c: Club): Record<number, Shape> => Object.fromEntries([...PLAYABLE[c].members, ...PLAYABLE[c].bench!].map((p) => [p.number, fresh()]));

/** Plans count for the six clubs from the first morning of a career. A single match has none until I choose one. */
const planned = (s: Season): Season => { s.tactics ??= defaultTactics(PLAYABLE[ours(s)].style); return s; };
/** The five others have opened their purse before the first match. */
export const start = (seed: number, club: Club = 0): Season => { const s = planned(blankSeason(seed, club)); s.apart = true; s.aims = aims(s, ALL.map(() => 2)); foretell(s); for (const c of rivals(s)) spend(s, c); return s; };

/** The league was founded that year: the first season of everybody. */
export const FOUNDED = 2075;
export const yearOf = (s: Pick<Season, 'year'>): number => FOUNDED + (s.year ?? 0);
/** What the league gives each winter to the last clubs of the table, the same for all: a club that falls behind can always climb back. */
export const AID = { credits: 1200, clubs: 2 };
export const aided = (s: Season): Club[] => table(s).slice(-AID.clubs).map((r) => r.club);
/** The same club, a year later and a year older: its men but those who were too old, their implants and its credits stay. Everybody is rested and healed, the table is empty, and the quarrels are forgotten. */
export function next(s: Season, seed: number): Season {
  const keptTactics = s.tactics ? { formation: s.tactics.formation, strategy: s.tactics.strategy, trailing: s.tactics.trailing } : undefined;
  const help = aided(s), n: Season = { ...blankSeason(seed, ours(s)), ...(s.apart && { apart: s.apart }), ...(s.level !== undefined && { level: s.level }), year: (s.year ?? 0) + 1, root: s.root ?? s.seed, ...winter(s), lore: ripen(s), ...(s.grown && { grown: structuredClone(s.grown) }), relief: structuredClone(raised(s)), ...(s.gear && { gear: structuredClone(s.gear) }), medals: [...(s.medals ?? []), ...awards(s)], ...(s.scars && { scars: structuredClone(s.scars) }), ...(s.tales?.some((t) => t.said) && { tales: structuredClone(s.tales.filter((t) => t.said)) }), ...(s.sagas && { sagas: structuredClone(s.sagas) }), ...(s.sequels?.some((q) => q.said) && { sequels: structuredClone(s.sequels.filter((q) => q.said)) }), cups: [...(s.cups ?? []), ...(champion(s) === ours(s) ? [s.year ?? 0] : [])], ...(keptTactics && { tactics: keptTactics }), purse: s.purse.map((v, c) => v + (help.includes(c as Club) ? AID.credits : 0) + prize(s, c as Club)), buys: stay(s) }; strip(s, n); relieve(s, n); thaw(s, n); n.men = ALL.map((c) => Object.fromEntries(crew(n, c).map((p) => [p.number, fresh()])));
  const won = table(s); n.aims = aims(n, ALL.map((c) => levelOf(won.find((r) => r.club === c)!.won)), s); foretell(n, s);
  for (const c of rivals(n)) { drill(n, c); spend(n, c); } return planned(n);
}
/** One line of the honours: what is remembered of a season once it is over. */
export interface Honour { seed: number; year: number; club: Club; /** Mine in the table, from 1. */ place: number; champion: Club; scorer?: { name: string; club: Club; goals: number }; /** The Chrome Sphere of that year. */ sphere?: { name: string; club: Club }; /** Who left that year and went into the Hall of Fame. */ hall?: Legend[]; /** What my club was after that year. */ aim?: Goal & { met: boolean }; /** The big story of that year. */ saga?: Ended }
export function honour(s: Season): Honour { const [b] = leaders(s).scorers, best = awards(s).find((m) => !m.trophy), hall = legends(s), aim = goalOf(s, ours(s)), saga = ended(s); return { seed: s.seed, year: yearOf(s), club: ours(s), place: table(s).findIndex((r) => r.club === ours(s)) + 1, champion: champion(s), ...(b && { scorer: { name: b.man.name, club: b.club, goals: b.count } }), ...(best && { sphere: { name: best.name, club: best.club } }), ...(hall.length && { hall }), ...(aim && { aim: { ...aim, met: met(s, ours(s), aim) } }), ...(saga && { saga }) }; }

/** Who plays whom, the home club first. My own match is always the first of the day: my club and the Boilermen trade places in the calendar. */
export function fixtures(day: number, me: Club = 0): [Club, Club][] {
  // The five others stand in a ring that turns by one every day: whoever is at the top meets me, the rest meet across it.
  const at = (k: number) => (1 + ((day + k + 5) % 5)) as Club, back = day >= RETURN, pair = (a: Club, b: Club): [Club, Club] => (back ? [b, a] : [a, b]);
  const l: [Club, Club][] = [day % 2 ? [at(0), 0] : [0, at(0)], pair(at(1), at(-1)), pair(at(-2), at(2))], trade = (c: Club): Club => (c === me ? 0 : c || me);
  return l.map(([a, b]) => [trade(a), trade(b)]);
}
export const foeOf = (s: Season): Club => { const [a, b] = today(s)[0]; return a === ours(s) ? b : a; };
/** The matches of the day. After the tenth, the final alone: the leader is at home. */
export const today = (s: Season): [Club, Club][] => { if (s.day < DAYS) return fixtures(s.day, ours(s)); const [a, b] = table(s); return [[a.club, b.club]]; };
export const isFinal = (s: Season) => s.day === DAYS;
export const over = (s: Season) => s.day > DAYS;
/** Am I in the first match of the day? Only a final can do without me. */
export const mine = (s: Season) => !over(s) && today(s)[0].includes(ours(s));

export interface Row { club: Club; played: number; won: number; drawn: number; lost: number; scored: number; against: number; points: number }
const rows = (l: Result[]): Row[] => {
  const t: Row[] = ALL.map((club) => ({ club, played: 0, won: 0, drawn: 0, lost: 0, scored: 0, against: 0, points: 0 }));
  for (const r of l) for (const side of [0, 1] as const) {
    const q = t[r.clubs[side]], a = r.score[side], b = r.score[1 - side]; q.played++; q.scored += a; q.against += b;
    if (a > b) { q.won++; q.points += 3; } else if (a === b) { q.drawn++; q.points++; } else q.lost++;
  }
  return t;
};
/** Points, then the margin, then points scored, then the matches between the clubs still level, then the luck of the season. */
export function table(s: Season): Row[] {
  const league = s.results.filter((r) => r.day < DAYS), t = rows(league), next = roll(s.seed ^ 0x51ed), lot = ALL.map(next); t[ours(s)].points -= docked(s);
  const same = (a: Row, b: Row) => a.points === b.points && a.scored - a.against === b.scored - b.against && a.scored === b.scored;
  const duel = (a: Row) => { const level = t.filter((b) => same(a, b)).map((b) => b.club); return rows(league.filter((r) => r.clubs.every((c) => level.includes(c))))[a.club].points; };
  return [...t].sort((a, b) => b.points - a.points || b.scored - b.against - (a.scored - a.against) || b.scored - a.scored || duel(b) - duel(a) || lot[b.club] - lot[a.club]);
}

/** Why a man is not free: he sits out, he may choose to play hurt, nobody is left to replace him, the league has suspended him, I keep him out of it, or he will never play again. */
export type State = 'fit' | 'light' | 'grave' | 'forced' | 'banned' | 'kept' | 'over';
export function states(s: Season, c: Club): Record<number, State> {
  const men = s.men[c], all = crew(s, c), over = (p: Member) => Number(!!endOf(s, p.name)), off = (p: Member) => Number(banned(s, c, p.name) || resting(s, c, p.name)), out = all.filter((p) => off(p) || (men[p.number].miss > 0 && (over(p) || !numb(s, c, p.name)))).sort((p, q) => over(q) - over(p) || off(q) - off(p) || Number(men[q.number].grave) - Number(men[p.number].grave) || men[q.number].miss - men[p.number].miss || p.number - q.number);
  return Object.fromEntries(all.map((p) => [p.number, over(p) ? 'over' : !out.includes(p) ? 'fit' : out.indexOf(p) >= ABSENT ? 'forced' : off(p) ? (banned(s, c, p.name) ? 'banned' : 'kept') : men[p.number].grave && !returning(s, c, p.name) ? 'grave' : 'light']));
}
const gap = (a: Member, b: Member) => (Object.keys(a.attr) as (keyof Attributes)[]).reduce((n, k) => n + Math.abs(a.attr[k] - b.attr[k]), a.role === b.role ? -1000 : 0);
/** A reserve of the same trade starts instead of a man this much more tired. */
export const TIRED = 25;
/** The nine a club sends out by itself, by place on the floor. The hurt rest whenever somebody can stand in. */
export function propose(s: Season, c: Club): number[] {
  const st = states(s, c), men = s.men[c], all = crew(s, c), tied = (p: Member) => hunted(s, c, p) || promised(s, c, p.name), first = all.slice(0, 9), free = all.filter((p) => st[p.number] === 'fit' || st[p.number] === 'forced'), bench = free.filter((p) => !first.includes(p));
  const best = (p: Member) => bench.reduce<Member | undefined>((b, q) => (b && gap(p, b) <= gap(p, q) ? b : q), undefined), take = (q: Member) => { bench.splice(bench.indexOf(q), 1); return q; };
  const nine = first.map((p) => (free.includes(p) ? p : take(best(p)!)));
  [...nine].sort((p, q) => men[p.number].energy - men[q.number].energy).forEach((p) => {
    const on = bench.filter((q) => q.role === p.role).sort((a, b) => men[b.number].energy - men[a.number].energy)[0];
    if (on && !tied(p) && men[on.number].energy - men[p.number].energy >= TIRED) { nine[nine.indexOf(p)] = take(on); bench.push(p); }
  });
  // I paid for a man who was to play, or gave one of mine my word: whoever came since does not take his place.
  const prey = bench.find(tied); if (prey) { const p = prey.role === 'Goalkeeper' ? nine[0] : nine.slice(1).reduce((a, b) => (gap(prey, b) < gap(prey, a) ? b : a)); nine[nine.indexOf(p)] = take(prey); bench.push(p); }
  // Two men of the country at least: the nearest thing to a local reserve goes in for somebody from abroad.
  while (nine.filter((p) => local(p, PLAYABLE[c])).length < needed(s, c)) {
    const on = bench.filter((p) => local(p, PLAYABLE[c])), l = nine.slice(1).filter((p) => !local(p, PLAYABLE[c]) && !tied(p)).flatMap((p) => on.map((q) => ({ p, q, far: gap(p, q) }))).sort((a, b) => a.far - b.far)[0]; if (!l) break;
    nine[nine.indexOf(l.p)] = take(l.q); bench.push(l.p);
  }
  return nine.map((p) => p.number);
}
/** Local men a club must keep among its twelve, and send out among its nine. */
export const QUOTA = { twelve: 4, nine: 2 };
/** The league does not ask for men who cannot stand. */
export const needed = (s: Season, c: Club): number => { const st = states(s, c); return Math.min(QUOTA.nine, crew(s, c).filter((p) => local(p, PLAYABLE[c]) && (st[p.number] === 'fit' || st[p.number] === 'forced')).length); };
export const locals = (s: Season, c: Club, l?: number[]): number => crew(s, c).filter((p) => local(p, PLAYABLE[c]) && (!l || l.includes(p.number))).length;
/** Nine different men, none who has to stay home, the one who has my word, and enough of them local. */
export const allowed = (s: Season, c: Club, nine: number[]): boolean => { const st = states(s, c), owed = crew(s, c).find((p) => promised(s, c, p.name)); return !(owed && (st[owed.number] === 'fit' || st[owed.number] === 'forced') && !nine.includes(owed.number)) && nine.length === 9 && new Set(nine).size === 9 && nine.every((n) => st[n] && st[n] !== 'grave' && st[n] !== 'banned' && st[n] !== 'kept' && st[n] !== 'over') && locals(s, c, nine) >= needed(s, c); };
/** The club as it walks out: these nine in their places, whoever is fit on the bench, everybody with what he has left. */
export function side(s: Season, c: Club, asked?: number[]): Squad {
  const nine = asked && allowed(s, c, asked) ? asked : propose(s, c), st = states(s, c), club = PLAYABLE[c], all = crew(s, c);
  const worn = (p: Member): Member => ({ ...p, energy: s.men[c][p.number].energy, hurt: st[p.number] !== 'fit' });
  const members = nine.map((n, i): Member => { const p = all.find((q) => q.number === n)!; return worn({ ...p, home: club.members[i].home, role: i ? p.role : 'Goalkeeper' }); });
  if (!members.some((p) => p.star)) { const i = members.findIndex((p) => p.role === 'Striker'); if (i >= 0) members[i] = { ...members[i], star: true }; }
  const base: Squad = { ...club, chemistry: chemistry(s, c, nine), members, bench: all.filter((p) => !nine.includes(p.number) && (st[p.number] === 'fit' || st[p.number] === 'forced')).map(worn) };
  if (!s.tactics) return base;
  if (c === ours(s)) {
    const tr: TrainingSession = s.tactics.training && (!isFieldTraining(s.tactics.training) || canRunFieldTraining(members)) ? s.tactics.training : 'rest';
    return applyTactics(base, { ...s.tactics, training: tr });
  }
  const aiTr = chooseAiTraining(members, base.chemistry!, club.style);
  return applyTactics(base, { ...planOf(s, c), training: aiTr });
}
/** Both sides of a match, mine first when I am in it. */
export function sides(s: Season, clubs: [Club, Club]): { clubs: [Club, Club]; squads: [Squad, Squad] } {
  const l: [Club, Club] = clubs[1] === ours(s) ? [clubs[1], clubs[0]] : clubs; return { clubs: l, squads: [side(s, l[0], l[0] === ours(s) ? s.nine : undefined), side(s, l[1])] };
}
/** Every match has its own chance, fixed the day the season starts: a page loaded again tells the same story. */
export const seedOf = (s: Season, n: number) => Math.floor(roll(s.seed + s.day * 977 + n * 7919)() * 1e9);

export const sheet = (): Sheet => ({ ...blank(), spent: [{}, {}], scorers: [], moves: [0, 0], coins: [0, 0], book: book() });
/** Called every tick of a match, played or simulated. */
export function follow(l: Sheet, m: Match): void {
  const was = Math.sign(l.score[0] - l.score[1]), now = Math.sign(m.score[0] - m.score[1]); witness(l, m); if (l.book) note(l.book, m);
  for (const p of m.players) if (!p.out) l.spent[p.team][p.number] = Math.round(p.energy);
  let turn: Pick<Turn, 'by' | 'how' | 'from'> | undefined;
  for (const e of m.events) {
    if (e.type === 'goal') {
      const p = m.players[e.by], own = p?.team === e.team ? p : undefined; turn = { how: 'goal', by: own?.number, from: e.team };
      if (own) { const q = l.scorers.find((v) => v.team === own.team && v.number === own.number); if (q) q.goals++; else l.scorers.push({ team: own.team, number: own.number, goals: 1 }); }
    }
    if (e.type === 'link' && e.move === 'made' && l.moves) l.moves[e.team]++;
    if (e.type === 'loot' && e.move === 'taken' && e.kind === COIN && l.coins) l.coins[e.team!]++;
    if (e.type === 'injury') turn = { how: 'injury', by: m.players[e.by].number, from: e.team };
  }
  if (now !== was) l.turn = { half: m.half, left: Math.ceil(m.clock / 60), team: now > 0 ? 0 : now < 0 ? 1 : -1, ...(turn ?? { how: 'pylon', from: now > was ? 0 : 1 }) };
}
export interface Bout { seed: number; squads: [Squad, Squad]; mood?: Mood; grudge?: Grudge; /** Paid for by my club. */ bounty?: Grudge; golden?: boolean; /** Armour on the floor, and coins when true. Nothing at all when absent. */ coins?: boolean }
/** Another seed for a match somebody plays: only a simulated one has to come out the same twice. */
export function kickOff(b: Bout, seed = b.seed): Match { const m = faceOff(createMatch(seed, b.squads)); m.mood = b.mood; m.grudge = b.grudge && { ...b.grudge }; if (b.bounty) m.bounty = { ...b.bounty }; m.golden = b.golden; if (b.coins !== undefined) m.loot = stock(b.coins); return m; }
/** A whole match nobody plays, with the engine of all the others. */
export function simulate(b: Bout): Sheet { const m = kickOff(b), l = sheet(); while (m.phase !== 'over') { play(m); follow(l, m); } return l; }
export function bout(s: Season, n: number): Bout {
  const f = n ? undefined : feud(s), { clubs, squads } = sides(s, today(s)[n]), mood = moodIn(s, clubs, s.tone), b: Omit<Bout, 'squads'> = { seed: seedOf(s, n), golden: isFinal(s), coins: !isFinal(s) }; const more: Pick<Bout, 'squads' | 'mood' | 'grudge'> = f ? second(f) : { squads }, grudge = more.grudge ?? hunt(s, more.squads), bounty = n ? undefined : contract(s, more.squads); return { ...b, ...more, mood, ...(grudge && { grudge }), ...(bounty && { bounty }) };
}

/** From the sixth day on, every club I meet remembers the last time. */
export const RETURN = 5;
/** What lies between me and the club of the day. In a final, it goes on from the last match against them, words and all. My own Crowd Hype, wherever we play. */
export function feud(s: Season): Story | undefined {
  if (s.day < RETURN || !mine(s)) return undefined;
  const { clubs, squads } = sides(s, today(s)[0]), first = s.results.filter((r) => r.clubs[0] === ours(s) && r.clubs[1] === clubs[1]).pop(); if (!first) return undefined; const mark = markOn(s, clubs[1], first.day);
  return { ...(mark && { mark }), first, squads, tone: s.tone, gauges: { hype: hypeOf(s, ours(s)), heat: heatOf(s, ours(s), clubs[1]) }, away: airOf(s, clubs).home !== ours(s), ...(!s.tone && trap(s) && { trap: trap(s) }), ...(s.under?.bounty && { prey: s.under.bounty }) };
}
/** The press waits before a return match, once. Never before a final. */
export const press = (s: Season): boolean => !isFinal(s) && !s.tone && !!feud(s);
function said(s: Season, l: Sheet): Said | undefined {
  const f = feud(s); if (!f?.tone) return undefined; f.second = l;
  return { tone: f.tone, kept: kept(f), promise: TONES[f.tone].promise(starOf(f), target(f)?.name), line: headline(f), ...(burned(s) && { burned: true as const }) };
}

/** A sheet as the season keeps it: the book is closed, and only the marks stay. */
const filed = ({ book: b, ...l }: Sheet): Omit<Sheet, 'book'> & Pick<Result, 'marks'> => { const v = b && marks(b); return { ...l, ...(v && { marks: v }) }; };
/** What two clubs walk out with today. */
const plansOf = (s: Season, clubs: [Club, Club]): Pick<Result, 'plans'> => { const t = s.tactics, one = (c: Club): Plan => (c === ours(s) ? bare(t!) : planOf(s, c)); return t ? { plans: [one(clubs[0]), one(clubs[1])] } : {}; };
const rested = (v: number, more: number) => Math.min(100, v + more);
/** My match is over. It is kept at once: nobody plays it twice. */
export const enter = (s: Season, l: Sheet, played: boolean): void => { const { clubs } = sides(s, today(s)[0]); s.mine = { ...filed(l), said: said(s, l), day: s.day, clubs, played, ...plansOf(s, clubs) }; };
/** The day is over: results, then the men. `others`: the matches I was not in, in the order of the day. */
export function close(s: Season, ...others: Sheet[]): void {
  if (called(s)) reply(s, 'yes');
  const l: Result[] = [], day = today(s), next = roll(s.seed + s.day * 31 + 5);
  if (s.mine) l.push(s.mine); others.forEach((o, i) => { const clubs = day[i + (s.mine ? 1 : 0)]; l.push({ ...filed(o), day: s.day, clubs, played: false, ...plansOf(s, clubs) }); });
  // Weekly training first, with the men as they walked out this morning: a career ended tonight would leave a nine nobody can fill.
  // Pack Drill builds bonds, field sessions trade 10 energy of recovery and Film Room 25 (zero injury risk).
  const trained = new Map<Club, TrainingSession>();
  if (s.tactics) {
    for (const c of ALL) {
      const nine = c === ours(s) && s.nine && allowed(s, c, s.nine) ? s.nine : propose(s, c);
      const st = states(s, c), all = crew(s, c);
      const starters = nine.map((n) => { const p = all.find((q) => q.number === n)!; return { energy: s.men[c][n].energy, hurt: st[n] !== 'fit', ...p }; });
      const tr: TrainingSession = c === ours(s)
        ? (s.tactics.training && (!isFieldTraining(s.tactics.training) || canRunFieldTraining(starters)) ? s.tactics.training : 'rest')
        : chooseAiTraining(starters, chemistry(s, c, nine), PLAYABLE[c].style);
      trained.set(c, tr);
      if (tr === 'pack-drill') s.drills = [...(s.drills ?? []), { club: c, nine: [...nine] }];
    }
  }
  for (const r of l) teach(s, r);
  for (const r of l) for (const h of r.hurt) h.grave = next() >= LIGHT || numb(s, r.clubs[h.team], h.man.name);
  const scars = scarring(s, l); if (scars.length) s.scars = [...(s.scars ?? []), ...scars];
  for (const c of ALL) {
    const r = l.find((q) => q.clubs.includes(c)), at = r && (r.clubs[0] === c ? 0 : 1), tr = trained.get(c), rec = isFieldTraining(tr) ? REST_FIELD : tr === 'film-room' ? REST_FILM : REST;
    for (const [n, p] of Object.entries(s.men[c])) {
      const left = r && r.spent[at as 0 | 1][+n]; p.energy = left === undefined ? rested(p.energy, rec.spared) : rested(left, rec.played);
      p.miss = Math.max(0, p.miss - 1); if (!p.miss) { p.grave = false; delete p.healed; }
      const h = r?.hurt.find((q) => q.team === at && q.man.number === +n); if (h) { delete p.healed; p.grave = h.grave || (p.grave && p.miss > 0); p.miss = Math.max(p.miss, h.grave ? MISS.grave : MISS.light); }
    }
  }
  // Whoever is finished stays among the twelve until the winter, or until somebody takes his place.
  if (s.scars?.some((q) => q.ended)) for (const c of ALL) for (const p of crew(s, c)) if (endOf(s, p.name)) { const q = s.men[c][p.number]; q.miss = MISS.grave; q.grave = true; delete q.healed; }
  for (const r of l) r.wages = [payroll(s, r.clubs[0]), payroll(s, r.clubs[1])];
  for (const r of l) r.had = [s.purse[r.clubs[0]], s.purse[r.clubs[1]]];
  for (const r of l) for (const at of [0, 1] as const) s.purse[r.clubs[at]] = Math.max(0, s.purse[r.clubs[at]] + paid(bill(r, at, airOf(s, r.clubs, r.day, r.said?.tone), r.clubs[at] === ours(s) && heel(s, r.day))));
  watched(s, l); s.results.push(...l); s.day++; delete s.mine; delete s.nine; delete s.tone; if (s.tactics) delete s.tactics.training;
  for (const c of rivals(s)) drill(s, c); if (!over(s)) for (const c of rivals(s)) spend(s, c);
  summon(s); unfold(s); revisit(s); tell(s);
}

/** Nobody scored in overtime: the leader of the table keeps the cup. */
export function champion(s: Season): Club { const f = s.results[s.results.length - 1], [a, b] = f.score; return a === b ? table(s)[0].club : f.clubs[a > b ? 0 : 1]; }
export interface Best { club: Club; man: Man; count: number }
/** The men of the league so far, the first of each list ahead of all others: goals scored, and trips on the crane. */
export function leaders(s: Season): { scorers: Best[]; broken: Best[] } {
  const tally = (l: { club: Club; number: number; count: number }[]): Best[] => {
    const t = new Map<string, Best>(); for (const q of l) { const k = `${q.club}/${q.number}`, b = t.get(k); if (b) b.count += q.count; else { const p = everybody(s, q.club).find((v) => v.number === q.number)!; t.set(k, { club: q.club, man: { name: p.name!, number: p.number, role: p.role }, count: q.count }); } }
    return [...t.values()].sort((a, b) => b.count - a.count);
  };
  return { scorers: tally(s.results.flatMap((r) => r.scorers.map((q) => ({ club: r.clubs[q.team], number: q.number, count: q.goals })))), broken: tally(s.results.flatMap((r) => r.hurt.map((h) => ({ club: r.clubs[h.team], number: h.man.number, count: 1 })))) };
}
/** My ten match days. `score`: mine first, as in every result I am in, once the day is over. */
export interface Date { day: number; foe: Club; home: boolean; score?: [number, number] }
export const calendar = (s: Season): Date[] => Array.from({ length: DAYS }, (_, day) => { const [a, b] = fixtures(day, ours(s))[0], home = a === ours(s), r = s.results.find((q) => q.day === day && q.clubs.includes(ours(s))); return { day, foe: home ? b : a, home, ...(r && { score: r.score }) }; });
/** What is left of a season: the man who scored most, the man who left most often on the crane, and the morning paper. */
export function epilogue(s: Season): { champion: Club; scorer?: Best; broken?: Best; line: string } {
  const f = s.results[s.results.length - 1], me = ours(s), won = champion(s), place = table(s).findIndex((r) => r.club === me), { scorers: goals, broken: hurt } = leaders(s);
  const best = goals.find((q) => q.club === me), up = (q?: Best) => q?.man.name.toUpperCase() ?? 'NOBODY', n = (v: number) => `${v} ${v === 1 ? 'GOAL' : 'GOALS'}`, score = `${Math.max(...f.score)}-${Math.min(...f.score)}`, cup = CLUBS[won].short, tied = f.score[0] === f.score[1];
  const line = won === me ? `${up(best)} AND ${me ? cup : 'THE BOILERMEN'} TAKE IT ALL${tied ? '' : `, ${score}`}` : f.clubs.includes(me) ? `ONE MATCH SHORT: ${cup} ${tied ? 'KEEP THE CUP' : `WIN THE FINAL ${score}`}` : best ? `${n(best.count)} FROM ${up(best)}, AND STILL ${['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'LAST'][place]}. ${cup} ARE CHAMPIONS` : `NOT ONE GOAL ALL SEASON. ${cup} ARE CHAMPIONS`;
  return { champion: won, scorer: goals[0], broken: hurt[0], line };
}

/** A saved season, or nothing at all if any part of it does not hold. */
export function revive(text: string | null): Season | undefined {
  try {
    const s = opened(JSON.parse(text ?? '') as Season), int = (v: unknown): v is number => Number.isInteger(v), pair = (v: unknown, ok: (x: unknown) => boolean) => Array.isArray(v) && v.length === 2 && v.every(ok), me = ours(s); if (!ALL.includes(me)) return undefined;
    const club = (v: unknown) => int(v) && v >= 0 && v < ALL.length, one = (v: unknown, c: Club) => { const m = v as { number: number; name: string }; return everybody(s, c, me).some((p) => p.number === m.number && p.name === m.name); };
    const sound = (r: Result) => int(r.day) && pair(r.clubs, club) && r.clubs[0] !== r.clubs[1] && pair(r.score, int) && pair(r.goals, int) && int(r.star) && [r.moves, r.coins, r.wages, r.had].every((q) => q === undefined || pair(q, (v) => int(v) && v >= 0)) && typeof r.played === 'boolean' && (r.plans === undefined || pair(r.plans, isValidTactics)) && (r.marks === undefined || (Array.isArray(r.marks) && r.marks.length === 2 && r.marks.every((q, at) => fair(q, (n) => everybody(s, r.clubs[at], me).some((p) => p.number === n)))))
      && pair(r.spent, (v) => !!v && typeof v === 'object' && Object.values(v).every((e) => int(e) && e >= 0 && e <= 100))
      && Array.isArray(r.scorers) && r.scorers.every((q) => (q.team === 0 || q.team === 1) && int(q.goals) && everybody(s, r.clubs[q.team], me).some((p) => p.number === q.number))
      && Array.isArray(r.hurt) && r.hurt.every((h) => (h.team === 0 || h.team === 1) && typeof h.grave === 'boolean' && typeof h.starter === 'boolean' && one(h.man, r.clubs[h.team]) && one(h.by, r.clubs[1 - h.team]))
      && (r.turn === undefined || ([1, 2, 3].includes(r.turn.half) && int(r.turn.left) && [0, 1].includes(r.turn.from) && [-1, 0, 1].includes(r.turn.team) && ['goal', 'injury', 'pylon'].includes(r.turn.how) && (r.turn.by === undefined || int(r.turn.by))))
      && (r.said === undefined || (Object.hasOwn(TONES, r.said.tone) && typeof r.said.kept === 'boolean' && typeof r.said.promise === 'string' && typeof r.said.line === 'string' && (r.said.burned === undefined || r.said.burned === true)));
    const whole = sane(s) && forged(s) && genuine(s) && healed(s) && written(s) && chronicled(s) && followed(s) && aimed(s) && shady(s) && honest(s) && int(s.seed) && (s.year === undefined || (int(s.year) && s.year >= 0)) && int(s.day) && s.day >= 0 && s.day <= DAYS + 1 && Array.isArray(s.results) && s.results.every(sound) && schooled(s) && s.results.length === Math.min(s.day, DAYS) * (ALL.length / 2) + (s.day > DAYS ? 1 : 0)
      && Array.isArray(s.men) && s.men.length === ALL.length && ALL.every((c) => crew(s, c).every((p) => { const q = s.men[c][p.number]; return int(q.energy) && q.energy >= 0 && q.energy <= 100 && int(q.miss) && q.miss >= 0 && q.miss <= MISS.grave && typeof q.grave === 'boolean' && (q.healed === undefined || q.healed === true); }));
    // One session a day in a club at most, for nine men it has or had.
    const validDrills = s.drills === undefined || (Array.isArray(s.drills) && s.drills.every((d) => !!d && typeof d === 'object' && club(d.club) && Array.isArray(d.nine) && d.nine.length === 9 && new Set(d.nine).size === 9 && d.nine.every((n) => everybody(s, d.club, me).some((p) => p.number === n)))
      && ALL.every((c) => s.drills!.filter((d) => d.club === c).length <= s.day));
    if (!whole || (s.tactics !== undefined && !isValidTactics(s.tactics)) || !validDrills || (s.mine && (!sound(s.mine) || s.mine.day !== s.day)) || (s.tone !== undefined && !(Object.hasOwn(TONES, s.tone) && s.day >= RETURN && s.day < DAYS)) || (s.nine && !(Array.isArray(s.nine) && s.nine.length === 9 && new Set(s.nine).size === 9 && s.nine.every(int)))) return undefined;
    // The nine I chose may have been fine until I signed somebody: the season is good, only the choice is to be made again.
    return planned({ seed: s.seed, ...(s.apart === true && { apart: s.apart }), ...(levelIn(s.level) !== undefined && { level: s.level }), ...(s.year && { year: s.year, root: s.root, drift: s.drift, past: s.past, ...(s.lore && { lore: s.lore }), relief: s.relief, ...(s.gear && { gear: s.gear }), ...(s.medals && { medals: s.medals }) }), ...(s.grown && { grown: s.grown }), ...(s.scars && { scars: s.scars }), ...(s.tales && { tales: s.tales }), ...(s.sagas && { sagas: s.sagas }), ...(s.sequels && { sequels: s.sequels }), ...(s.cups && { cups: s.cups }), ...(s.under && { under: s.under }), ...(s.aims && { aims: s.aims }), ...(s.tactics && { tactics: s.tactics }), ...(s.drills && { drills: s.drills }), club: me, day: s.day, men: s.men, results: s.results, nine: s.nine && allowed(s, me, s.nine) ? s.nine : undefined, mine: s.mine, tone: s.tone, purse: s.purse, buys: s.buys });
  } catch { return undefined; }
}
