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
  chemPressSlope: 0.4,
  conditioningCardio: 0.85,
  filmRoomInt: 3,
  tempoOnce: 0.55,
  trapLong: 0.2,
  directLong: 0.15,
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

/** Stamina multiplier while pressing: higher Chemistry and Conditioning lighten the load; Pack Mentality amortises it in match.ts. */
export function pressLoadOf(chemistry?: number, training?: TrainingSession): number {
  const cardio = training === 'conditioning' ? TACTICS.conditioningCardio : 1;
  return Math.max(1, 1 + TACTICS.alphaPress * (1 - TACTICS.chemPressSlope * cohesionOf(chemistry)) * cardio);
}

/** How cleanly one player slides with the ball in a Zone formation. */
export const zonePullFactor = (int: number): number => clamp(1 + TACTICS.zonePullSlope * senseOf(int), TACTICS.zonePullMin, TACTICS.zonePullMax);
/** How often one player strikes a one-timer, scaled by his INT and the club's Chemistry. */
export const onceFactor = (int: number, chemistry?: number): number => clamp(1 + TACTICS.onceIntSlope * senseOf(int) + TACTICS.onceChemSlope * cohesionOf(chemistry), TACTICS.onceMin, TACTICS.onceMax);
/** How strongly one player favours long forward balls, scaled by his INT. */
export const longFactor = (int: number): number => clamp(1 + TACTICS.longIntSlope * senseOf(int), TACTICS.longMin, TACTICS.longMax);

/** Field sessions (Pack Drill, Conditioning) require all nine dressed starters to be healthy. Film Room and Rest are always open. */
export const canRunFieldTraining = (startingNine: readonly Pick<Member, 'hurt'>[]): boolean => startingNine.every((m) => !m.hurt);
export const availableTraining = (startingNine: readonly Pick<Member, 'hurt'>[]): TrainingSession[] =>
  canRunFieldTraining(startingNine) ? ['rest', 'film-room', 'pack-drill', 'conditioning'] : ['rest', 'film-room'];
export const isFieldTraining = (t?: TrainingSession): boolean => t === 'pack-drill' || t === 'conditioning';

/** Energy recovered between matches after a field training session (zero injury risk, slightly less rest). */
export const REST_FIELD = { played: 45, spared: 75 } as const;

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

/** Derives a club's natural starting tactics from its default Style. */
export function defaultTactics(style?: Style): Tactics {
  return {
    formation: style?.zone === false ? 'man-to-man' : 'compact-zone',
    strategy: style?.press ? 'pack-press' : 'balanced',
    trailing: style?.trailing?.press ? 'unleash-pack' : 'hold-shape',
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

/** Updates a live match squad's Formation / Strategy / Trailing Plan at half time without re-applying Film Room. */
export function retuneSquad(squad: Squad, tactics: Tactics): Squad {
  const keepTraining = squad.tactics?.training;
  const next: Tactics = { ...tactics, ...(keepTraining && { training: keepTraining }) };
  return { ...squad, tactics: next, style: styleFromTactics(squad.style, next) };
}

/** Builds the concrete AI Style from a club's base shape and the manager's tactical choices. */
export function styleFromTactics(base: Style | undefined, tactics: Tactics): Style {
  const posts = tactics.formation === 'trap-counter' ? TRAP_POSTS : base?.posts;
  const pull: [number, number] = tactics.formation === 'trap-counter' ? [0.4, 0.15] : (base?.pull ?? [0.5, 0.1]);
  const zone = tactics.formation !== 'man-to-man';
  const baseLine = tactics.strategy === 'pack-press' ? 2 : 0;
  const press = tactics.strategy === 'pack-press';
  const once = tactics.strategy === 'tempo' ? TACTICS.tempoOnce : base?.once;
  const long = (tactics.formation === 'trap-counter' ? TACTICS.trapLong : 0) + (base?.long ?? 0);

  let trailing: Style['trailing'];
  if (tactics.trailing === 'unleash-pack') {
    trailing = { line: baseLine + (press ? 1 : 2), press: true };
  } else if (tactics.trailing === 'direct-play') {
    trailing = { line: Math.max(baseLine, 3), press: false, long: long + TACTICS.directLong };
  }

  const style: Style = { ...base, posts, pull, zone, line: baseLine, press, trailing };
  if (once !== undefined) style.once = once;
  if (long > 0) style.long = long;
  else delete style.long;
  return style;
}

const boostInt = (list: Member[], delta: number): Member[] =>
  list.map((m) => ({ ...m, attr: { ...m.attr, INT: Math.min(99, m.attr.INT + delta) } }));

/** Returns a match-ready Squad with the manager's tactics and any match-day Training effect (Film Room +3 INT). */
export function applyTactics(squad: Squad, tactics: Tactics): Squad {
  const style = styleFromTactics(squad.style, tactics);
  const delta = tactics.training === 'film-room' ? TACTICS.filmRoomInt : 0;
  return {
    ...squad,
    tactics,
    style,
    members: delta ? boostInt(squad.members, delta) : squad.members,
    bench: delta && squad.bench ? boostInt(squad.bench, delta) : squad.bench,
  };
}
