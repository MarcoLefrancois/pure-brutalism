import * as THREE from 'three';
import { TV } from './device';
import { COLORS } from './stage';

const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const TOP = 12.5, FINGERS = 4;
/** Seconds after the hit: the bridge is there, the claw closes, the body leaves the floor. */
export const GRAB = 1.25;
/** How high the body hangs, `t` seconds after the hit. */
export const lifted = (t: number) => 7.5 * smooth(GRAB + 0.1, 3.5, t) ** 1.25;

/** The house crane. It rolls in over the injured, takes them by the harness and shows them to the crowd. */
export class Gantry {
  private readonly bridge = new THREE.Group(); private readonly trolley = new THREE.Group(); private readonly claw = new THREE.Group(); private readonly fingers: THREE.Group[] = [];
  private readonly cables: THREE.Mesh[] = []; private readonly lamp: THREE.MeshStandardMaterial; /** Lent to the scorer's spotlight: one goal and one injury never share the floor. */ readonly beam: THREE.SpotLight; private readonly rest = new THREE.Vector3();
  constructor(scene: THREE.Scene) {
    const iron = new THREE.MeshStandardMaterial({ color: 0x3a3e45, roughness: 0.6, metalness: 0.45, emissive: 0x3a3e45, emissiveIntensity: 0.25 }), paint = new THREE.MeshStandardMaterial({ color: 0xc98a1e, roughness: 0.7, metalness: 0.2, emissive: 0xc98a1e, emissiveIntensity: 0.22 }), rope = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6, metalness: 0.5 });
    this.lamp = new THREE.MeshStandardMaterial({ color: 0x120c00, emissive: COLORS.amber, emissiveIntensity: 1 });
    const box = (to: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; to.add(q); return q; };
    // Two girders over the whole width, braced.
    for (const x of [-1.1, 1.1]) { box(this.bridge, 0.5, 1.1, 46, x, TOP + 1.3, -4, paint); box(this.bridge, 0.8, 0.16, 46, x, TOP + 0.75, -4, iron); }
    for (let z = -26; z <= 18; z += 4) box(this.bridge, 2.4, 0.3, 0.3, 0, TOP + 1.3, z, iron);
    box(this.trolley, 3.2, 0.9, 2.2, 0, TOP + 0.3, 0, iron); for (const x of [-1.35, 1.35]) box(this.trolley, 0.35, 0.35, 0.35, x, TOP - 0.3, 1, this.lamp);
    for (const x of [-0.3, 0.3]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), rope); c.position.x = x; this.cables.push(c); this.trolley.add(c); }
    box(this.claw, 1, 0.5, 0.7, 0, 0.75, 0, paint); box(this.claw, 0.5, 0.5, 0.5, 0, 0.35, 0, iron); box(this.claw, 0.2, 0.2, 0.74, 0.3, 0.75, 0.02, this.lamp);
    for (let i = 0; i < FINGERS; i++) {
      const turn = new THREE.Group(), f = new THREE.Group(); turn.rotation.y = (i / FINGERS) * Math.PI * 2 + Math.PI / 4; f.position.set(0.2, 0.3, 0); turn.add(f);
      const a = box(f, 0.17, 0.75, 0.24, 0.2, -0.28, 0, iron); a.rotation.z = 0.5; const b = box(f, 0.14, 0.62, 0.2, 0.26, -0.8, 0, iron); b.rotation.z = -0.45;
      this.fingers.push(f); this.claw.add(turn);
    }
    this.beam = new THREE.SpotLight(0xffd9a0, 0, 26, 0.42, 0.6, 1); this.beam.visible = !TV; /* Even at zero, every dot of the picture pays for it. */ // Kept in the scene at zero: adding a light in play would rebuild every shader and freeze the frame.
    scene.add(this.beam, this.beam.target);
    this.bridge.add(this.trolley, this.claw); this.bridge.visible = false; scene.add(this.bridge);
  }
  /** `x`, `z`: where the injured lies. `hold`: the harness, once it is taken. */
  update(t: number, x: number, z: number, hold: THREE.Vector3): void {
    const from = x > 0 ? 40 : -40, come = smooth(0, 0.75, t), bx = from + (x - from) * come; this.bridge.visible = true; this.bridge.position.x = bx;
    const down = smooth(0.35, GRAB - 0.05, t), shut = smooth(GRAB - 0.08, GRAB + 0.05, t);
    if (t < GRAB) this.rest.set(x, TOP - 1.6 + (hold.y + 0.1 - TOP + 1.6) * down, z); else this.rest.set(hold.x, hold.y + 0.1, hold.z);
    this.trolley.position.z = z; this.claw.position.set(this.rest.x - x + (t < GRAB ? Math.sin(t * 9) * 0.25 * (1 - come) : 0), this.rest.y, this.rest.z);
    this.fingers.forEach((f) => { f.rotation.z = 0.75 * (1 - shut) - 0.12; });
    const len = Math.max(0.2, TOP - this.rest.y - 1); this.cables.forEach((c) => { c.scale.y = len; c.position.y = TOP - len / 2; c.position.z = this.claw.position.z - z; });
    this.lamp.emissiveIntensity = Math.sin(t * 15) > 0 ? 2.6 : 0.25; this.beam.color.setHex(0xffd9a0); this.beam.angle = 0.42; this.beam.intensity = 34 * smooth(0.5, 1, t); this.beam.position.set(bx, TOP + 0.5, z + 1.5); this.beam.target.position.set(x, 0, z);
  }
  park(): void { this.bridge.visible = false; this.beam.intensity = 0; }
}
