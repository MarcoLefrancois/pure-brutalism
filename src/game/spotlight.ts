import * as THREE from 'three';

const HIGH = 13, WIDE = 2.3;
/** Seconds the lamp stays on the scorer, how fast it comes and goes, and how much of the arena's light it takes away. */
export const SPOT = { lasts: 1.8, rise: 0.16, fall: 0.45, dims: 0.38, power: 62, cone: 0.12 };
const smooth = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
/** How much of the moment is on, 0 to 1, `t` seconds after it started. `lasts`: a signature is lit to its end. */
export const glare = (t: number, lasts = SPOT.lasts): number => (t < 0 || t >= lasts ? 0 : Math.min(smooth(t / SPOT.rise), smooth((lasts - t) / SPOT.fall)));

/** One lamp from the roof for the man who scored, while the rest of the arena steps back. */
export class Spotlight {
  private readonly cone: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; private t = SPOT.lasts; private lasts = SPOT.lasts; private beam = true;
  /** `lamp`: one that already hangs in the scene. A new light would rebuild every shader and freeze the frame. */
  constructor(scene: THREE.Object3D, private readonly lamp: THREE.SpotLight) {
    // Black adds nothing: the beam thins out on its way down and has no edge at the floor.
    const g = new THREE.CylinderGeometry(0.3, WIDE, HIGH, 28, 6, true), p = g.getAttribute('position'), fade = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) fade.fill((p.getY(i) / HIGH + 0.5) ** 0.8, i * 3, i * 3 + 3);
    g.setAttribute('color', new THREE.BufferAttribute(fade, 3));
    this.cone = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    // Always in the picture, with nothing of it drawn: its shader is ready before the first goal.
    this.cone.frustumCulled = false; this.show(false); scene.add(this.cone);
  }
  private show(on: boolean): void { this.cone.geometry.setDrawRange(0, on ? Infinity : 0); }
  get on(): boolean { return this.t < this.lasts; }
  start(color: number, beam = true, lasts = SPOT.lasts): void { this.t = 0; this.lasts = lasts; this.beam = beam; this.cone.material.color.setHex(color); this.lamp.color.setHex(color).lerp(WHITE, 0.25); this.lamp.angle = Math.atan(WIDE / HIGH) * 1.15; if (!beam) this.show(false); }
  /** Gives the lamp back at once: play is on again. */
  stop(): void { if (!this.on) return; this.t = this.lasts; this.lamp.intensity = 0; this.show(false); }
  /** Less of it than the moment asks for, until the next update: 0 puts it out. */
  shade(k: number): void { this.lamp.intensity *= k; this.cone.material.opacity *= k; }
  /** Returns how much of the moment is on. The caller dims the arena with it. */
  update(dt: number, x: number, z: number): number {
    if (!this.on) return 0; this.t += dt; const k = glare(this.t, this.lasts); if (!this.on) { this.t = 0; this.stop(); return 0; }
    this.lamp.intensity = SPOT.power * k; this.lamp.position.set(x, HIGH, z + 0.6); this.lamp.target.position.set(x, 0, z);
    if (this.beam) { this.show(true); this.cone.material.opacity = SPOT.cone * k; this.cone.position.set(x, HIGH / 2, z); } return k;
  }
}
const WHITE = new THREE.Color(0xffffff);
