import * as THREE from 'three';
import type { Match } from '../core/match';
import type { Attributes } from '../core/squads';
import type { Figure, Pose } from './figure';
import { monument } from './logo';
import { concrete, type Stage } from './stage';

export type Screen = 'title' | 'lineup' | 'match';
type Spot = [id: number, x: number, z: number, turn: number, pose: Pose];
const TITLE: Spot[] = [[7, 3.8, 3.4, -0.35, 'ball']];
const LINEUP: Spot[] = [[7, -3.3, 2.3, 0.4, 'proud'], [1, -5.4, -0.7, 0.45, 'folded'], [3, -7.3, 0.9, 0.55, 'fists'], [16, 3.5, 2.1, -0.4, 'folded'], [12, 6.0, -0.7, -0.45, 'proud'], [11, 7.8, 0.9, -0.55, 'fists']];
const STATS: [keyof Attributes, string][] = [['AGR', 'Aggression'], ['ATT', 'Attack'], ['DEF', 'Defence'], ['SPD', 'Speed'], ['THR', 'Throwing'], ['POW', 'Power'], ['STA', 'Stamina'], ['INT', 'Intelligence']];

/** Title and line-ups, staged in the arena itself. */
export class Screens {
  now: Screen = 'title';
  private readonly logo: THREE.Group; private t = 0; private readonly at = new THREE.Vector3();
  constructor(private readonly stage: Stage, private readonly figures: Figure[], private readonly ball: THREE.Object3D) {
    const tex = concrete(53, false); tex.repeat.set(0.16, 0.16); this.logo = monument(tex, 11.4); this.logo.position.set(-2.1, 1.5, -5.2); const base = new THREE.Mesh(new THREE.BoxGeometry(12.6, 1.5, 3.4), new THREE.MeshStandardMaterial({ map: tex, color: 0x7d766d, roughness: 0.95 })); base.position.set(0, -0.75, 0.2); this.logo.add(base); stage.scene.add(this.logo);
  }
  get staged(): boolean { return this.now !== 'match'; }
  go(to: Screen, match: Match): void {
    this.now = to; this.t = 0; document.body.dataset.screen = to; this.logo.visible = to === 'title'; this.stage.backdrop(to === 'title'); this.ball.scale.setScalar(this.staged ? 0.55 : 1);
    const cast = to === 'title' ? TITLE : LINEUP;
    this.figures.forEach((f, i) => { f.root.visible = !this.staged || cast.some((c) => c[0] === i); });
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
    this.t += dt; const cam = this.stage.camera, title = this.now === 'title', ease = 1 - Math.exp(-this.t * 1.6), wide = cam.aspect >= 1.2;
    for (const [id, x, z, turn, pose] of title ? TITLE : LINEUP) {
      const f = this.figures[id];
      f.root.position.set(x + (title ? 0 : Math.sign(x) * Math.exp(-this.t * 5) * 7), 0, z); f.root.rotation.y = turn; f.update(dt, { pose });
    }
    if (title) {
      // The ball rests in the raised hand.
      const f = this.figures[7]; f.root.updateMatrixWorld(true); f.bones.handR.localToWorld(this.at.set(0.02, -0.12, 0.16)); this.ball.position.copy(this.at); 
      this.stage.lens(34); cam.position.set(0.5 + Math.sin(this.t * 0.22) * 0.35, 1.75, 15 - ease * 1.4); cam.lookAt(0.5, wide ? 2.75 : 3.1, -4);
    } else {
      this.ball.position.set(0, 0.3, 5);
      this.stage.lens(34); cam.position.set(Math.sin(this.t * 0.25) * 0.4, 2.5, (cam.aspect < 1.65 ? 20.5 : 18) - ease * 1.6); cam.lookAt(0, wide ? 2.75 : 2.2, 0);
    }
    this.stage.animate(dt); this.stage.render();
  }
}
