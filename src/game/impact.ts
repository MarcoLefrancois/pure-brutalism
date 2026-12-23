import * as THREE from 'three';
import type { Match } from '../core/match';

const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
export type Shot = 'ko' | 'injury' | 'goal';
/** Seconds on screen: the frozen frame, the slow part, the way back. The design sheet asks for 120 ms of hold. */
const HOLD = 0.12, CUT = 0.09, BACK = 0.32, LASTS: Record<Shot, number> = { ko: 1.25, injury: 1.5, goal: 1.35 }, CRAWL = 0.3;
/** Seconds between two knock-outs that earn it in open play: rare, or it stops being an event. */
const REST = 20;
/** And on a Rivalry Night: everybody is watching for it. */
const HOT = 10;

/**
 * Low angle, slow motion. It only slows down how fast the match is fed: the rules see the same ticks as ever,
 * so a replay is identical and the shot costs well under half a second of play.
 */
export class ImpactCam {
  enabled = true;
  private t = 99; private shot: Shot = 'ko'; private rest = 0; private readonly at = new THREE.Vector3(); private readonly eye = new THREE.Vector3(); private readonly look = new THREE.Vector3();
  constructor(private readonly flash: HTMLElement, private readonly hush: (on: boolean) => void) {}
  get on(): boolean { return this.t < LASTS[this.shot]; }

  /** `dx`, `dy`: the way the blow went. The camera stands beside it, on the side where nothing is in the way. */
  start(shot: Shot, m: Match, x: number, y: number, dx: number, dy: number, ids: number[]): void {
    if (!this.enabled || (shot === 'ko' && (this.rest > 0 || this.on))) return;
    this.shot = shot; this.t = 0; this.rest = m.mood?.risk ? HOT : REST; this.at.set(x, 0, y); this.hush(true);
    const away = Math.atan2(dy, dx), far = shot === 'goal' ? 7.5 : 6.7;
    const spots = [1.2, -1.2, 0.75, -0.75, 1.7, -1.7, 2.3, -2.3, 0.3, 2.9].map((a) => ({ x: x + Math.cos(away + a) * far, z: y + Math.sin(away + a) * far }));
    const blocks = [...m.pylons.map((p) => ({ x: p.x, z: p.y, r: 2.5 })), ...m.players.filter((p) => !p.out && !ids.includes(p.id)).map((p) => ({ x: p.x, z: p.y, r: 1.3 })), ...[-8.3, -6.8, -5.3, 5.3, 6.8, 8.3].map((z) => ({ x: 0, z, r: 0.9 }))];
    const open = (q: { x: number; z: number }) => {
      const room = Math.min(29 - Math.abs(q.x), 16 - Math.abs(q.z)); if (room < 0) return room - 5;
      return Math.min(3, ...blocks.map((p) => { const vx = q.x - x, vz = q.z - y, u = Math.max(0.15, Math.min(1.1, ((p.x - x) * vx + (p.z - y) * vz) / (vx * vx + vz * vz))); return Math.hypot(x + vx * u - p.x, y + vz * u - p.z) - p.r; }));
    };
    const best = spots.reduce((a, b) => (Math.min(0.2, open(b)) > Math.min(0.2, open(a)) ? b : a)); this.eye.set(Math.max(-29, Math.min(29, best.x)), 0.42, Math.max(-16, Math.min(16, best.z)));
    this.flash.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => this.flash.classList.remove('on')));
  }
  stop(): void { if (this.t < 99) this.hush(false); this.t = 99; this.rest = 0; }

  /** Advances the shot and returns how fast the match may run, 0 to 1. */
  pace(dt: number, frozen: boolean): number {
    this.rest = Math.max(0, this.rest - dt); if (this.t >= 99) return 1;
    this.t += dt; const end = LASTS[this.shot]; if (this.t >= end) { this.t = 99; this.hush(false); return 1; }
    // The hitstop of the blow runs at full speed: slowed down too, it would hold the picture for a whole second.
    return frozen ? 1 : this.t < HOLD ? 0 : CRAWL + (1 - CRAWL) * smooth((this.t - end + BACK) / BACK);
  }
  /** Lays the low angle over the match camera. Returns its share of the picture. */
  frame(eye: THREE.Vector3, look: THREE.Vector3, target: THREE.Vector3 | undefined): number {
    if (!this.on) return 0;
    const end = LASTS[this.shot], k = Math.min(smooth(this.t / CUT), 1 - smooth((this.t - end + BACK) / BACK));
    if (target) this.at.lerp(target, 0.12);
    this.look.set(this.at.x, this.shot === 'goal' ? 1.5 : 1.45, this.at.z); eye.lerp(this.eye, k); look.lerp(this.look, k); return k;
  }
}
