import type { Member, Squad, Style } from './squads';

/** Manager-selected formation: shapes positioning and Zone reading (driven by each player's INT). */
export type Formation = 'compact-zone' | 'man-to-man' | 'trap-counter';
/** Manager-selected base strategy: sets tempo and pressing effort (driven by Team Chemistry and INT). */
export type BaseStrategy = 'balanced' | 'tempo' | 'pack-press';
/** Automatic adjustment whenever the team is behind on the scoreboard. */
export type TrailingPlan = 'hold-shape' | 'unleash-pack' | 'direct-play';
/** Free weekly session between matches, competing with Rest. */
export type TrainingSession = 'rest' | 'film-room' | 'pack-drill' | 'conditioning';

export interface Tactics {
  formation: Formation;
  strategy: BaseStrategy;
  trailing: TrailingPlan;
  training?: TrainingSession;
}

/** Calibrated constants (8,400 simulated matches, 2026-12-27). Pressing costs stamina only, never energy. */
export const TACTICS = {
  alphaPress: 0.7,
  /** The part of that price paid by a club that presses by nature, and by one that presses only because it is behind. Measured on 36,000 matches, 2026-12-27. */
  pressByNature: 0.15,
  pressBehind: 0.5,
  chemPressSlope: 0.4,
  conditioningCardio: 0.85,
  filmRoomInt: 2,
  tempoOnce: 0.55,
  /** Tempo is played in a hurry: how much wider the passes fly at a Chemistry of 67. Nothing at 100, half as much again at 50. */
  tempoRush: 0.6,
  /** What the legs spend, and how slowly breath comes back, while a club that chose to hold its shape is behind. One that always does gains nothing: measured on 2026-12-28, Anvil went from 53 to 66 wins in a hundred with it. */
  holdBreath: 0.8,
  /** The chase: how much more breath a side that presses spends against Tempo. The ball has left when the second man gets there. Measured on 2026-12-28 over 4,200 pairs: Tempo wins 6.6 points more than Balanced against a press. */
  chase: 1.5,
  /** Tempo against a side that does not press: the part of its one-timers that is left, how much wider its passes fly, and how much more breath it spends. The breath is what counts: 10% more costs about two wins in a hundred, 25% nearly seven. */
  calmOnce: 0.5,
  calmSpread: 3,
  calmBreath: 1.1,
  trapLong: 0.2,
  directLong: 0.15,
  directLine: 2,
  zonePullSlope: 0.45,
  zonePullMin: 0.7,
  zonePullMax: 1.25,
  zoneInterceptInt: 0.008,
  baseInterceptInt: 0.004,
  onceIntSlope: 0.5,
  onceChemSlope: 0.35,
  onceMin: 0.4,
  onceMax: 1.6,
  longIntSlope: 0.5,
  longMin: 0.6,
  longMax: 1.3,
  neutralInt: 70,
  neutralChem: 67,
} as const;

/** Low defensive block with three high forwards for Trap & Counter. */
export const TRAP_POSTS: [number, number][] = [
  [-18, -5], [-18, 5], [-14, -11], [-13, 0], [-14, 11], [10, -8], [13, 0], [10, 8],
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Normalised game sense for one player, centred on 70. */
export const senseOf = (int: number): number => (int - TACTICS.neutralInt) / 30;
/** Normalised Team Chemistry, centred on 67 (opening day). */
export const cohesionOf = (chemistry?: number): number => ((chemistry ?? TACTICS.neutralChem) - TACTICS.neutralChem) / 33;

/** How much of the price of pressing a squad pays: `own` is the club's own style, `style` the one its plan gives it. */
export const pressShareOf = (own: Style | undefined, style: Style | undefined): number => (own?.press ? TACTICS.pressByNature : style?.press ? 1 : TACTICS.pressBehind);
/** Stamina multiplier while pressing, for a squad that pays `share` of the price: higher Chemistry and Conditioning lighten the load; Pack Mentality amortises it in match.ts. */
export function pressLoadOf(chemistry?: number, training?: TrainingSession, share = 1): number {
  const cardio = training === 'conditioning' ? TACTICS.conditioningCardio : 1;
  return Math.max(1, 1 + TACTICS.alphaPress * (1 - TACTICS.chemPressSlope * cohesionOf(chemistry)) * cardio * share);
}

/** Whether a side sends two men on the carrier right now. `behind`: on the scoreboard. */
export const pressesNow = (style: Style | undefined, behind: boolean): boolean => (behind ? style?.trailing?.press : undefined) ?? !!style?.press;
/** What a side that presses pays on top when the other one plays Tempo. A club that presses by nature pays the same small part of it as of the press itself. */
export const chaseOf = (own: Style | undefined, foe: Tactics | undefined): number => (foe?.strategy === 'tempo' ? 1 + (TACTICS.chase - 1) * (own?.press ? TACTICS.pressByNature : 1) : 1);
/** What holding the shape saves, for a club whose habit is something else. */
export const holdOf = (own: Style | undefined, t: Tactics): number => (t.trailing === 'hold-shape' && defaultTactics(own).trailing !== 'hold-shape' ? TACTICS.holdBreath : 1);
/** How cleanly one player slides with the ball in a Zone formation. */
export const zonePullFactor = (int: number): number => clamp(1 + TACTICS.zonePullSlope * senseOf(int), TACTICS.zonePullMin, TACTICS.zonePullMax);
/** How often one player strikes a one-timer, scaled by his INT and the club's Chemistry. */
export const onceFactor = (int: number, chemistry?: number): number => clamp(1 + TACTICS.onceIntSlope * senseOf(int) + TACTICS.onceChemSlope * cohesionOf(chemistry), TACTICS.onceMin, TACTICS.onceMax);
/** How much wider the passes of a club in Tempo fly: men who know each other find each other without looking. */
export const rushOf = (chemistry?: number): number => 1 + TACTICS.tempoRush * Math.max(0, 1 - cohesionOf(chemistry));
/** How strongly one player favours long forward balls, scaled by his INT. */
export const longFactor = (int: number): number => clamp(1 + TACTICS.longIntSlope * senseOf(int), TACTICS.longMin, TACTICS.longMax);

/** Field sessions (Pack Drill, Conditioning) require all nine dressed starters to be healthy. Film Room and Rest are always open. */
export const canRunFieldTraining = (startingNine: readonly Pick<Member, 'hurt'>[]): boolean => startingNine.every((m) => !m.hurt);
export const availableTraining = (startingNine: readonly Pick<Member, 'hurt'>[]): TrainingSession[] =>
  canRunFieldTraining(startingNine) ? ['rest', 'film-room', 'pack-drill', 'conditioning'] : ['rest', 'film-room'];
export const isFieldTraining = (t?: TrainingSession): boolean => t === 'pack-drill' || t === 'conditioning';

/** Energy recovered between matches after a field training session (zero injury risk, slightly less rest). */
export const REST_FIELD = { played: 45, spared: 75 } as const;
/** After Film Room: they study all night, and pay for it at the next match. Measured over 1,260 seasons on 2026-12-28: at 50 a club won 11 matches in a hundred more by never resting; at 30, every week is worth no more than Rest, and the right night still is. */
export const REST_FILM = { played: 30, spared: 50 } as const;

const FORMATIONS: readonly Formation[] = ['compact-zone', 'man-to-man', 'trap-counter'];
const STRATEGIES: readonly BaseStrategy[] = ['balanced', 'tempo', 'pack-press'];
const TRAILINGS: readonly TrailingPlan[] = ['hold-shape', 'unleash-pack', 'direct-play'];
const TRAININGS: readonly TrainingSession[] = ['rest', 'film-room', 'pack-drill', 'conditioning'];

export function isValidTactics(v: unknown): v is Tactics {
  if (!v || typeof v !== 'object') return false;
  const t = v as Record<string, unknown>;
  return FORMATIONS.includes(t.formation as Formation)
    && STRATEGIES.includes(t.strategy as BaseStrategy)
    && TRAILINGS.includes(t.trailing as TrailingPlan)
    && (t.training === undefined || TRAININGS.includes(t.training as TrainingSession));
}

/** The plan that comes closest to how a club plays by itself. Kept whole, it leaves that style untouched: see styleFromTactics. */
export function defaultTactics(style?: Style): Tactics {
  return {
    formation: !style || style.zone ? 'compact-zone' : 'man-to-man',
    strategy: style?.press ? 'pack-press' : 'balanced',
    trailing: style?.trailing?.press ? 'unleash-pack' : style?.trailing?.line ? 'direct-play' : 'hold-shape',
  };
}

/** Deterministic weekly Training choice for an AI club, respecting the same selective health rule. */
export function chooseAiTraining(startingNine: readonly Pick<Member, 'hurt' | 'energy'>[], chemistry: number, style?: Style): TrainingSession {
  const tired = startingNine.some((m) => (m.energy ?? 100) < 70);
  if (tired) return 'rest';
  if (!canRunFieldTraining(startingNine)) return 'film-room';
  if (chemistry < 72) return 'pack-drill';
  if (style?.press || style?.trailing?.press) return 'conditioning';
  return 'film-room';
}

/** Another Formation / Strategy / Trailing Plan for a squad already dressed: from the club's own style, never from the last plan, and without a second Film Room. In a live match, `replan` in match.ts also moves the men. */
export function retuneSquad(squad: Squad, tactics: Tactics): Squad {
  const keepTraining = squad.tactics?.training;
  const next: Tactics = { ...tactics, ...(keepTraining && { training: keepTraining }) };
  const own = squad.own ?? squad.style;
  return { ...squad, tactics: next, own, style: styleFromTactics(own, next) };
}

/** Builds the concrete AI Style from a club's base shape and the manager's tactical choices. A choice changes what it names and nothing else: whatever the club keeps of its usual plan, it keeps as it plays it. */
export function styleFromTactics(base: Style | undefined, tactics: Tactics): Style {
  // The club's usual plan is the club itself, to the last number: no preset stands in for it.
  const usual = defaultTactics(base);
  if (base && usual.formation === tactics.formation && usual.strategy === tactics.strategy && usual.trailing === tactics.trailing) return base;
  const posts = tactics.formation === 'trap-counter' ? TRAP_POSTS : base?.posts;
  const pull: [number, number] = tactics.formation === 'trap-counter' ? [0.4, 0.15] : (base?.pull ?? [0.5, 0.1]);
  const zone = tactics.formation !== 'man-to-man';
  const press = tactics.strategy === 'pack-press', chosen = press && usual.strategy !== 'pack-press';
  // How high it stands is its own habit, unless that belonged to a press it gives up or to places it leaves.
  const habit = (usual.strategy === 'pack-press' && !press) || tactics.formation === 'trap-counter' ? 0 : (base?.line ?? 0);
  const baseLine = chosen ? Math.max(2, habit) : habit;
  const once = tactics.strategy === 'tempo' ? TACTICS.tempoOnce : base?.once;
  const long = (tactics.formation === 'trap-counter' ? TACTICS.trapLong : 0) + (base?.long ?? 0);

  let trailing: Style['trailing'];
  if (base?.trailing && usual.trailing === tactics.trailing) {
    trailing = { ...base.trailing };
    if (chosen && trailing.press) trailing.line = Math.max(trailing.line ?? 0, baseLine + 1);
    if (press && !trailing.press) trailing.press = false;
  } else if (tactics.trailing === 'unleash-pack') {
    trailing = { line: baseLine + (press ? 1 : 2), press: true };
  } else if (tactics.trailing === 'direct-play') {
    trailing = { line: Math.max(baseLine, TACTICS.directLine), press: false, long: long + TACTICS.directLong };
  }

  const style: Style = { ...base, posts, pull, zone, line: baseLine, press, trailing };
  if (once !== undefined) style.once = once;
  if (long > 0) style.long = long;
  else delete style.long;
  return style;
}

const boostInt = (list: Member[], delta: number): Member[] =>
  list.map((m) => ({ ...m, attr: { ...m.attr, INT: Math.min(99, m.attr.INT + delta) } }));

/** Returns a match-ready Squad with the manager's tactics and any match-day Training effect (Film Room). */
export function applyTactics(squad: Squad, tactics: Tactics): Squad {
  const own = squad.own ?? squad.style, style = styleFromTactics(own, tactics);
  const delta = tactics.training === 'film-room' ? TACTICS.filmRoomInt : 0;
  return {
    ...squad,
    tactics,
    own,
    style,
    members: delta ? boostInt(squad.members, delta) : squad.members,
    bench: delta && squad.bench ? boostInt(squad.bench, delta) : squad.bench,
  };
}
