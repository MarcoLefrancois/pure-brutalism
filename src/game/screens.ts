import * as THREE from 'three';
import type { Match } from '../core/match';
import type { Attributes } from '../core/squads';
import type { Figure, Pose } from './figure';
import { monument } from './logo';
import { concrete, type Stage } from './stage';

export type Screen = 'title' | 'lineup' | 'match' | 'tale' | 'rival' | 'season';
type Spot = [id: number, x: number, z: number, turn: number, pose: Pose];
/** Mercer in front, Morozov over his shoulder. Placed from the frame, see `title()`. */
const HERO = 7, RIVAL = 16, TITLE: Spot[] = [[HERO, 0, 0, 0, 'ball'], [RIVAL, 0, 0, 0, 'folded']];
const STILL = matchMedia('(prefers-reduced-motion: reduce)');
const LINEUP: Spot[] = [[7, -3.3, 2.3, 0.4, 'proud'], [1, -5.4, -0.7, 0.45, 'folded'], [8, -7.3, 0.9, 0.55, 'fists'], [16, 3.5, 2.1, -0.4, 'folded'], [12, 6.0, -0.7, -0.45, 'proud'], [11, 7.8, 0.9, -0.55, 'fists']];
const STATS: [keyof Attributes, string][] = [['AGR', 'Aggression'], ['ATT', 'Attack'], ['DEF', 'Defence'], ['SPD', 'Speed'], ['THR', 'Throwing'], ['POW', 'Power'], ['STA', 'Stamina'], ['INT', 'Intelligence']];

/** Title and line-ups, staged in the arena itself. */
export class Screens {
  now: Screen = 'title'; /** Whose face fills the frame before the second match. */ face = -1;
  private readonly logo: THREE.Group; private t = 0; private age = 0; private jolt = 0; private landed = false; private readonly at = new THREE.Vector3();
  constructor(private readonly stage: Stage, private readonly figures: Figure[], private readonly ball: THREE.Object3D) {
    const tex = concrete(53, false); tex.repeat.set(0.16, 0.16); this.logo = monument(tex, 11.4); stage.scene.add(this.logo);
  }
  get staged(): boolean { return this.now !== 'match'; }
  go(to: Screen, match: Match): void {
    this.now = to; this.t = 0;
    // The arena is reset behind the title: no shutter left standing, no colour on the breakers.
    if (to !== 'match') { this.stage.clean(); [0, 1].forEach((i) => this.stage.updateShutter(i, 0, false, 1)); [0, 1, 2].forEach((i) => this.stage.updateBreaker(i, -1, 1)); }
    document.body.dataset.screen = to; this.logo.visible = to === 'title'; 
    // The match may have left the camera hanging over the pitch: upright again, then the haze of this screen.
    this.stage.camera.up.set(0, 1, 0); this.stage.above(0); this.stage.backdrop(to === 'title'); this.ball.scale.setScalar(this.staged ? 0.55 : 1);
    const cast = to === 'title' ? TITLE : LINEUP;
    this.figures.forEach((f, i) => { f.root.visible = !this.staged || (to === 'rival' ? i === this.face : cast.some((c) => c[0] === i)); });
    if (to === 'lineup') this.fill(match);
    // Let the springs settle out of sight, so that nobody is seen getting up from a crouch.
    if (to === 'title') for (let i = 0; i < 60; i++) for (const [id, , , turn, pose] of TITLE) { this.figures[id].root.rotation.y = turn; this.figures[id].root.position.set(0, 0, 0); this.figures[id].update(1 / 30, { pose }); }
  }
  private fill(m: Match): void {
    const mean = (t: 0 | 1, k: keyof Attributes) => { const l = m.squads[t].members; return Math.round(l.reduce((n, p) => n + p.attr[k], 0) / l.length); };
    document.getElementById('stats')!.innerHTML = STATS.map(([k, name]) => {
      const a = mean(0, k), b = mean(1, k), w = (v: number) => `${Math.max(4, (v - 40) * 2)}%`;
      return `<div class="${a > b ? 'win-a' : a < b ? 'win-b' : ''}"><b>${a}</b><i><u style="width:${w(a)}"></u></i><span>${name}</span><i><u style="width:${w(b)}"></u></i><b>${b}</b></div>`;
    }).join('');
  }
  draw(dt: number): void {
    this.t += dt; const cam = this.stage.camera, title = this.now === 'title', ease = 1 - Math.exp(-this.t * 1.6), wide = cam.aspect >= 1.2, slim = cam.aspect < 1;
    if (title) this.title(dt); else if (this.now === 'rival') this.close(dt); else {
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

  /** The name, the two men and the menu each own a part of the frame, whatever its shape: nothing is ever cut. */
  private title(dt: number): void {
    const cam = this.stage.camera, a = cam.aspect, wide = a >= 1.25, still = STILL.matches, FAR = 9, BACK = 15;
    // Height of the view at the players' distance, then where their boots land in the frame.
    const H = wide ? Math.max(4.1, 7.2 / a) : Math.max(8.1, 4.3 / a), W = H * a, eye = (wide ? 0.84 : 0.34) * (H / 2), z = 3;
    const fov = (2 * Math.atan(H / 2 / FAR) * 180) / Math.PI; if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); }
    this.age += dt; this.jolt = Math.max(0, this.jolt - dt * 2.6);
    const sway = still ? 0 : Math.sin(this.t * 0.35) * 0.16, shake = still ? 0 : Math.sin(this.age * 70) * 0.05 * this.jolt ** 2;
    cam.position.set(sway, eye + shake, z + FAR); cam.lookAt(sway * 0.3, eye + shake, 0);

    // Every so often Morozov lets the floor know he is there.
    const cx = wide ? 0.46 * (W / 2) : 0, beat = this.t % 13, slam = !still && beat > 8 && beat < 11.2, rival = this.figures[RIVAL], hero = this.figures[HERO];
    hero.root.position.set(cx - 0.78, 0, z + 0.35); hero.root.rotation.y = wide ? -0.22 : 0.18; hero.update(dt, { pose: 'ball' });
    rival.root.position.set(cx + 0.98, 0, z - 0.75); rival.root.rotation.y = -0.38; rival.update(dt, slam ? { pose: 'cheer', act: 'hammer' } : { pose: 'folded' });
    hero.root.updateMatrixWorld(true); hero.bones.handR.localToWorld(this.at.set(0.02, -0.12, 0.16)); this.ball.position.copy(this.at);

    const hh = (H / 2 / FAR) * BACK, { width, height } = this.logo.userData as { width: number; height: number };
    const span = wide ? Math.min(0.9, 1.95 / a) : Math.min(1.84, 1.65 / a), size = (span * hh * a) / width, x = wide ? (-0.91 + span / 2) * hh * a : 0, top = eye + (wide ? 0.88 : 0.93) * hh;
    // The sign drops once, is caught by its chains, and settles.
    const p = still ? 1 : Math.min(1, this.age / 0.55), fall = (1 - p * p) * hh * 1.6, late = Math.max(0, this.age - 0.55), swing = still || p < 1 ? 0 : Math.exp(-late * 1.7) * Math.sin(late * 9) * 0.035 + Math.sin(this.t * 0.6) * 0.004;
    if (p >= 1 && !this.landed) { this.landed = true; this.jolt = 1; this.stage.crowd.excite(1.4); }
    this.logo.scale.setScalar(size); this.logo.position.set(x, top - height * size + fall - (p < 1 ? 0 : Math.exp(-late * 7) * Math.cos(late * 24) * 0.16), z + FAR - BACK); this.logo.rotation.set(0, wide ? 0.06 : 0, swing);
  }
  /** A strike on the floor in the title shakes the view. */
  thump(): void { this.jolt = 1; this.stage.crowd.excite(0.8); }
}
