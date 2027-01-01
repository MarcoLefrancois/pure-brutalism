import type { Match } from '../core/match';

/** How the matches a person played ran, and what broke in them: on this device only, shown and exported by MATCH LOG. */
export const PLAYED = 'pure-brutalism-played-log', MOST = 100;
/** Different errors kept for one match; the same one again only counts. Past `stop` ms an image is no longer slow: the game stood still. */
export const KEPT = { errors: 10, stop: 250 };
export interface Broke { text: string; times: number; half: number; left: number }
/** `mid`, `slow`, `worst`: the median image, the one in a hundred, and the longest, in ms. `stops`: how many times it stood still. `low`, `last`: the size of the picture, at its smallest and at the end. */
export interface Ran { at: string; build: string; clubs: [string, string]; score: [number, number]; over: boolean; images: number; mid: number; slow: number; worst: number; stops: number; low: number; last: number; chip: string; errors: Broke[] }

const whole = (r: Ran): boolean => !!r && typeof r.at === 'string' && Array.isArray(r.clubs) && r.clubs.length === 2 && Array.isArray(r.score) && r.score.length === 2 && [r.images, r.mid, r.slow, r.worst, r.stops, r.low, r.last].every((n) => typeof n === 'number' && Number.isFinite(n)) && typeof r.chip === 'string' && Array.isArray(r.errors) && r.errors.every((e) => !!e && typeof e.text === 'string');
export function readPlayed(): Ran[] { try { const l: unknown = JSON.parse(localStorage.getItem(PLAYED) ?? '[]'); return Array.isArray(l) ? l.filter(whole) : []; } catch { return []; } }

/** Follows one match somebody plays. In hand until he leaves it: nothing touches the disk in the middle of a shot. */
export class Played {
  /** How many images took that long, by half a millisecond: a whole match in a few hundred numbers. */
  private readonly took = new Uint32Array(KEPT.stop * 2); private readonly errors: Broke[] = [];
  private images = 0; private worst = 0; private stops = 0; private low = 1; private last = 1; private done = false; private skip = false;
  /** The page was hidden: the long wait that follows is nobody's fault. */
  away(): void { this.skip = true; }
  /** Once per image of play, with the size it was drawn at. */
  image(ms: number, scale: number): void {
    if (this.skip) { this.skip = false; return; }
    this.images++; this.worst = Math.max(this.worst, ms); this.last = scale; this.low = Math.min(this.low, scale);
    if (ms >= KEPT.stop) this.stops++; else this.took[Math.max(0, Math.floor(ms * 2))]++;
  }
  error(text: string, m: Match): void {
    const t = text.slice(0, 300), had = this.errors.find((e) => e.text === t); if (had) { had.times++; return; }
    if (this.errors.length < KEPT.errors) this.errors.push({ text: t, times: 1, half: m.half, left: Math.max(0, Math.ceil(m.clock / 60)) });
  }
  private at(share: number): number { let n = (this.images - this.stops) * share; for (let i = 0; i < this.took.length; i++) if ((n -= this.took[i]) <= 0 && this.took[i]) return i / 2; return 0; }
  entry(m: Match, at: string, build: string, chip: string): Ran {
    return { at, build, clubs: [m.squads[0].short, m.squads[1].short], score: [m.score[0], m.score[1]], over: m.phase === 'over', images: this.images, mid: this.at(0.5), slow: this.at(0.99), worst: Math.round(this.worst), stops: this.stops, low: this.low, last: this.last, chip, errors: this.errors.map((e) => ({ ...e })) };
  }
  /** Written once, on the way out. A match that showed no image of play and broke nothing says nothing. */
  save(m: Match, at: string, build: string, chip: () => string): void {
    if (this.done || (!this.images && !this.errors.length)) return; this.done = true;
    try { localStorage.setItem(PLAYED, JSON.stringify([...readPlayed(), this.entry(m, at, build, chip())].slice(-MOST))); } catch { /* private window, or no room left */ }
  }
}
const pct = (v: number): string => `${Math.round(v * 100)}%`;
/** One line of the page. */
export const ranAs = (r: Ran): string => `${r.mid ? `${Math.round(1000 / r.mid)} images a second, 1 in 100 takes ${Math.round(r.slow)} ms, the longest ${r.worst} ms. ` : ''}${r.stops ? `Stood still ${r.stops} ${r.stops > 1 ? 'times' : 'time'}. ` : ''}Picture at ${pct(r.last)}${r.low < r.last ? `, ${pct(r.low)} at its smallest` : ''}.${r.chip ? ` ${r.chip}` : ''}`;
export const brokeAs = (e: Broke): string => `Error in the game${e.times > 1 ? `, ${e.times} times` : ''}, ${e.half === 3 ? 'overtime' : e.half === 2 ? '2nd half' : '1st half'} ${Math.floor(e.left / 60)}:${String(e.left % 60).padStart(2, '0')}. ${e.text}`;
