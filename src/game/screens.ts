import type * as THREE from 'three';
import type { Match } from '../core/match';
import type { Attributes } from '../core/squads';
import type { Figure, Pose } from './figure';
import type { Stage } from './stage';
import { Wall } from './wall';

export type Screen = 'title' | 'lineup' | 'match' | 'tale' | 'rival' | 'season';
type Spot = [id: number, x: number, z: number, turn: number, pose: Pose];
const STILL = matchMedia('(prefers-reduced-motion: reduce)');
const LINEUP: Spot[] = [[7, -3.3, 2.3, 0.4, 'proud'], [1, -5.4, -0.7, 0.45, 'folded'], [8, -7.3, 0.9, 0.55, 'fists'], [16, 3.5, 2.1, -0.4, 'folded'], [12, 6.0, -0.7, -0.45, 'proud'], [11, 7.8, 0.9, -0.55, 'fists']];
const STATS: [keyof Attributes, string][] = [['AGR', 'Aggression'], ['ATT', 'Attack'], ['DEF', 'Defence'], ['SPD', 'Speed'], ['THR', 'Throwing'], ['POW', 'Power'], ['STA', 'Stamina'], ['INT', 'Intelligence']];

/** The title is a painted wall; the line-ups are staged in the arena itself. */
export class Screens {
  now: Screen = 'title'; /** Whose face fills the frame before the second match. */ face = -1;
  private readonly wall = new Wall(); private t = 0;
  constructor(private readonly stage: Stage, private readonly figures: Figure[], private readonly ball: THREE.Object3D) {}
  get staged(): boolean { return this.now !== 'match'; }
  go(to: Screen, match: Match): void {
    this.now = to; this.t = 0;
    // The arena is reset behind the title: no shutter left standing, no colour on the breakers.
    if (to !== 'match') { this.stage.clean(); [0, 1].forEach((i) => this.stage.updateShutter(i, 0, false, 1)); [0, 1, 2].forEach((i) => this.stage.updateBreaker(i, -1, 1)); }
    document.body.dataset.screen = to; if (to === 'title') this.wall.show();
    // The match may have left the camera hanging over the pitch: upright again.
    this.stage.camera.up.set(0, 1, 0); this.stage.above(0); this.ball.scale.setScalar(this.staged ? 0.55 : 1);
    this.figures.forEach((f, i) => { f.root.visible = !this.staged || (to === 'rival' ? i === this.face : LINEUP.some((c) => c[0] === i)); });
    if (to === 'lineup') this.fill(match);
  }
  private fill(m: Match): void {
    const mean = (t: 0 | 1, k: keyof Attributes) => { const l = m.squads[t].members; return Math.round(l.reduce((n, p) => n + p.attr[k], 0) / l.length); };
    document.getElementById('stats')!.innerHTML = STATS.map(([k, name]) => {
      const a = mean(0, k), b = mean(1, k), w = (v: number) => `${Math.max(4, (v - 40) * 2)}%`;
      return `<div class="${a > b ? 'win-a' : a < b ? 'win-b' : ''}"><b>${a}</b><i><u style="width:${w(a)}"></u></i><span>${name}</span><i><u style="width:${w(b)}"></u></i><b>${b}</b></div>`;
    }).join('');
  }
  draw(dt: number): void {
    // The wall hides the arena: nothing to move, nothing to draw.
    if (this.now === 'title') return;
    this.t += dt; const cam = this.stage.camera, ease = 1 - Math.exp(-this.t * 1.6), wide = cam.aspect >= 1.2, slim = cam.aspect < 1;
    if (this.now === 'rival') this.close(dt); else {
      for (const [id, x, z, turn, pose] of LINEUP) {
        const f = this.figures[id], at = slim ? x * 0.44 : x;
        f.root.position.set(at + Math.sign(x) * Math.exp(-this.t * 5) * 7, 0, z); f.root.rotation.y = turn; f.update(dt, { pose });
      }
      this.ball.position.set(0, 0.3, 5);
      // A narrow window takes a wider lens, not a step back: a breaker stands on the near wall.
      // It starts inside the near wall: from behind it, a slow phone would show the wall and nobody.
      this.stage.lens(cam.aspect < 1.65 ? 39 : 34, slim ? 0.72 : 1.5); cam.position.set(Math.sin(this.t * 0.25) * (slim ? 0.15 : 0.4), 2.5, 16.6 - ease * (slim ? 1.6 : 0.4)); cam.lookAt(0, wide ? 2.75 : slim ? 0.1 : 2.2, 0);
    }
    this.stage.animate(dt); this.stage.render();
  }

  /** One man, from below, and the camera walking in on him. */
  private close(dt: number): void {
    const cam = this.stage.camera, f = this.figures[this.face], walk = STILL.matches ? 1 : 1 - Math.exp(-this.t * 0.9); if (!f) return;
    const slim = cam.aspect < 1; f.root.position.set(slim ? 0.15 : 1.1, 0, 0); f.root.rotation.y = -0.3; f.update(dt, { pose: this.t > 1.1 ? 'fists' : 'folded' });
    this.ball.position.set(0, -5, 0); this.stage.lens(slim ? 21 : 34); cam.position.set(-0.3, 1.25, 7.4 - walk * 1.9); cam.lookAt(0.1, slim ? 0.95 : 1.62, 0);
  }
}
