import * as THREE from 'three';
import { ARENA } from '../core/match';
import { PLATES } from './ground';

/** The floor of the Pendulum Hall answers a swing: the brass in the joints of its keys lights up one joint after the other, from the goal of Rheinwerk to the other one. The giant is out of sight as soon as the camera hangs over the pitch; this is not.
 *  Light only: nothing moves, nothing in the match knows about it. */
export const WAVE = { /** How long the light takes to cross, in seconds. */ cross: 0.6, /** How long a joint stays lit. */ lit: 0.3, /** Never so bright that the ball is lost in it. */ power: 0.36 };
/** How bright a joint is, 0 to 1. `along`: how far it is from where the wave starts, 0 to 1. `t`: seconds since then. */
export function glowAt(along: number, t: number): number { const s = t - along * WAVE.cross; return s <= 0 || s >= WAVE.lit ? 0 : Math.min(1, s / 0.04) * (1 - s / WAVE.lit); }

export class Wave {
  readonly joints: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[] = []; private t = Infinity; private way = 1;
  /** `soft`: a line of light that fades on both sides. The material is that of the light under the men who walk out, so that the first swing of a match asks for no new program. */
  constructor(scene: THREE.Scene, soft: THREE.Texture) {
    const bar = new THREE.PlaneGeometry(1.5, ARENA.halfY * 2).rotateX(-Math.PI / 2);
    for (let i = 1; i < PLATES; i++) { const o = new THREE.Mesh(bar, new THREE.MeshBasicMaterial({ map: soft, color: 0xffc45a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); o.position.set(-ARENA.halfX + (i * ARENA.halfX * 2) / PLATES, 0.022, 0); o.visible = false; this.joints.push(o); scene.add(o); }
  }
  /** `way`: 1 when it runs towards positive x. */
  run(way: number): void { this.t = 0; this.way = Math.sign(way) || 1; }
  stop(): void { this.t = Infinity; for (const o of this.joints) o.visible = false; }
  update(dt: number): void {
    if (this.t === Infinity) return; this.t += dt; if (this.t > WAVE.cross + WAVE.lit) { this.stop(); return; }
    for (const o of this.joints) { const k = glowAt(0.5 + (this.way * o.position.x) / (ARENA.halfX * 2), this.t); o.visible = k > 0; o.material.opacity = k * WAVE.power; }
  }
}
