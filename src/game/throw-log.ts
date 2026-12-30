/** What the right stick asked for, and where the ball went: on this device only, shown and exported by MATCH LOG. */
export const THROWS = 'pure-brutalism-throw-log', MOST = 500;
export type Kind = 'shot' | 'pass' | 'lob';
/** `stick` and `ball`: degrees from straight at their goal, minus to one side and plus to the other. `x`, `y`: where he stood, their goal at +30. `corners`: the setting of ADVANCED. `to`: the mate it was meant for. `goal`: where it would cross their goal line, in metres from the middle. */
export interface Throw { at: string; build: string; view: string; kind: Kind; stick: number; ball: number; x: number; y: number; speed: number; corners?: true; once?: true; to?: number; goal?: number }

const tenth = (v: number): number => Math.round(v * 10) / 10, whole = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
/** From the way he attacks. */
export const angle = (x: number, y: number, dir: number): number => Math.round((Math.atan2(y * dir, x * dir) * 180) / Math.PI) || 0;
/** `line`: how far their goal line is from the middle of the floor. */
export function thrown(o: { kind: Kind; aim: { x: number; y: number; corners?: boolean }; ball: { vx: number; vy: number }; from: { x: number; y: number }; dir: number; line: number; speed: number; to?: number; once?: boolean }, at: string, build: string, view: string): Throw {
  const { aim, ball, from, dir } = o, far = o.line * dir - from.x, cross = ball.vx * dir > 0 ? (from.y + (ball.vy / ball.vx) * far) * dir : undefined;
  return { at, build, view, kind: o.kind, stick: angle(aim.x, aim.y, dir), ball: angle(ball.vx, ball.vy, dir), x: tenth(from.x * dir), y: tenth(from.y * dir), speed: tenth(o.speed), ...(aim.corners && { corners: true as const }), ...(o.once && { once: true as const }), ...(o.to !== undefined && { to: o.to }), ...(o.kind === 'shot' && cross !== undefined && Math.abs(cross) < 20 && { goal: tenth(cross) }) };
}
const sound = (t: Throw): boolean => !!t && typeof t.at === 'string' && ['shot', 'pass', 'lob'].includes(t.kind) && whole(t.stick) && whole(t.ball);
export function readThrows(): Throw[] { try { const l: unknown = JSON.parse(localStorage.getItem(THROWS) ?? '[]'); return Array.isArray(l) ? l.filter(sound) : []; } catch { return []; } }

/** Kept in hand while he plays, written when play stops: nothing touches the disk in the middle of a shot. */
export class Throws {
  private fresh: Throw[] = [];
  add(t: Throw): void { this.fresh.push(t); }
  save(): void { if (!this.fresh.length) return; try { localStorage.setItem(THROWS, JSON.stringify([...readThrows(), ...this.fresh].slice(-MOST))); } catch { /* private window, or no room left */ } this.fresh = []; }
}
const side = (deg: number): string => `${deg > 0 ? '+' : ''}${deg}°`;
/** One line of the page. */
export const lineOf = (t: Throw): [string, string] => [{ shot: 'Shot', pass: 'Pass', lob: 'Lob' }[t.kind], `Stick ${side(t.stick)}, ball ${side(t.ball)}${t.goal !== undefined ? `, ${Math.abs(t.goal)} m from the middle of the goal` : t.to !== undefined ? ', to a mate' : ''}`];
