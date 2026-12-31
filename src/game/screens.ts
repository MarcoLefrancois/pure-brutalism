import type * as THREE from 'three';
import type { Figure } from './figure';
import type { Theme } from './home';
import type { Stage } from './stage';
import { Wall } from './wall';

export type Screen = 'title' | 'lineup' | 'match' | 'tale' | 'rival' | 'season' | 'log';
const STILL = matchMedia('(prefers-reduced-motion: reduce)');

/** The title is a painted wall; everything else is staged in the arena itself. */
export class Screens {
  now: Screen = 'title'; /** Whose face fills the frame before the second match. */ face = -1;
  private readonly wall = new Wall(); private t = 0;
  constructor(private readonly stage: Stage, private readonly figures: Figure[], private readonly ball: THREE.Object3D) {}
  get staged(): boolean { return this.now !== 'match'; }
  /** Sets the title backdrop theme and hero accent colour, repainting when the title is visible. */
  dress(theme: Theme, accent: number): void { this.wall.show(theme, accent); }
  go(to: Screen): void {
    this.now = to; this.t = 0;
    // The arena is reset behind the title: no shutter left standing, no colour on the breakers.
    if (to !== 'match') { this.stage.clean(); [0, 1].forEach((i) => this.stage.updateShutter(i, 0, false, 1)); [0, 1, 2].forEach((i) => this.stage.updateBreaker(i, -1, 1)); }
    document.body.dataset.screen = to; if (to === 'title') this.wall.show();
    // The match may have left the camera hanging over the pitch: upright again.
    this.stage.camera.up.set(0, 1, 0); this.stage.above(0); this.ball.scale.setScalar(this.staged ? 0.55 : 1);
    this.figures.forEach((f, i) => { f.afar(false); f.root.visible = !this.staged || (to === 'rival' && i === this.face); });
  }
  draw(dt: number): void {
    // The wall hides the arena: nothing to move, nothing to draw.
    if (this.now === 'title') return;
    this.t += dt; const cam = this.stage.camera, ease = 1 - Math.exp(-this.t * 1.6), wide = cam.aspect >= 1.2, slim = cam.aspect < 1;
    if (this.now === 'rival') this.close(dt); else {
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
