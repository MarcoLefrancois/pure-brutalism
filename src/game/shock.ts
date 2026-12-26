import * as THREE from 'three';
import { LOOK } from './look-config';

/** Rings alive at once, blows that crackle at once, wisps of smoke. The oldest gives up its place. */
const RINGS = 24, BLOWS = 4, WISPS = 72;
/** Bolts of one blow, and the straight pieces of each. */
const BOLTS = 7, KNEES = 4, PIECES = BLOWS * BOLTS * KNEES;
/** How much thicker the bolts are from right above the pitch, where they would be a pixel wide. */
const BOLD = 2.2;
/** Metres between the blow and the crescent. */
const BEHIND = 1.6;
const DUST = 0xc9bda8, SMOKE = 0xd6cfc4, FLOOR = 0.05;
const FLAT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2), ONE = new THREE.Vector3(1, 1, 1);

/** A flat square whose shape is cut in the fragment shader: `cut` gives how much of it is there, 0 or 1, one pixel soft. Two numbers come with each piece. */
function stamp(n: number, key: string, cut: string, facing: boolean): { mesh: THREE.InstancedMesh; say: THREE.InstancedBufferAttribute } {
  const g = new THREE.PlaneGeometry(2, 2), say = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('say', say);
  const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 say; varying vec2 vSay; varying vec2 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSay = say; vAt = position.xy;');
    // Turned to the lens by the chip: a wisp only has a place and a size.
    if (facing) s.vertexShader = s.vertexShader.replace('#include <project_vertex>', 'vec4 mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); mvPosition.xy += position.xy * instanceMatrix[0].x; gl_Position = projectionMatrix * mvPosition;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vSay; varying vec2 vAt;').replace('#include <color_fragment>', `#include <color_fragment>\n${cut}\nif (diffuseColor.a < 0.01) discard;`);
  };
  m.customProgramCacheKey = () => key;
  const mesh = new THREE.InstancedMesh(g, m, n); mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false; mesh.renderOrder = 3;
  const c = new THREE.Color(0xffffff); for (let i = 0; i < n; i++) mesh.setColorAt(i, c); (mesh.instanceMatrix.array as Float32Array).fill(0); mesh.count = 0; return { mesh, say };
}
/** `say`: how wide the hole is, then how solid the ring is. Below zero, the hole slides to one edge: a crescent, open on the other side. */
const RING = `float far = length(vAt), hole = length(vAt + (vSay.y < 0.0 ? vec2(0.7, 0.7) * (1.0 - vSay.x) : vec2(0.0))), thin = max(fwidth(far), 0.002);
  diffuseColor.a *= abs(vSay.y) * smoothstep(vSay.x - thin, vSay.x + thin, hole) * (1.0 - smoothstep(1.0 - 2.0 * thin, 1.0, far));`;
/** `say`: how much of the wisp is left, then its own turn. Three round lobes in two flat tones, eaten away from the edge. */
const WISP = `float co = cos(vSay.y), si = sin(vSay.y); vec2 at = mat2(co, si, -si, co) * vAt;
  float lobe = min(min(length(at - vec2(-0.3, -0.12)) - 0.5, length(at - vec2(0.36, -0.2)) - 0.4), length(at - vec2(0.05, 0.34)) - 0.46) + (1.0 - vSay.x) * 0.55, thin = max(fwidth(lobe), 0.004);
  diffuseColor.a *= 1.0 - smoothstep(-thin, thin, lobe); diffuseColor.rgb *= vAt.y - vAt.x * 0.4 + lobe * 0.5 > -0.25 ? 1.0 : 0.62;`;

/** The hard-edged effects of the arena: rings that thin out instead of fading, bolts redrawn a few times a second, smoke in flat shapes. Three draws at most, and none when nothing happens. */
export class Shock {
  /** 0: a camera down on the floor. 1: right above the pitch. */
  above = 0;
  private readonly rings = stamp(RINGS, 'ring', RING, false); private readonly wisps = stamp(WISPS, 'wisp', WISP, true);
  private readonly bolts: THREE.InstancedMesh;
  private readonly ring = Array.from({ length: RINGS }, () => ({ x: 0, y: 0, z: 0, r: 0, t: 9, up: false, solid: 0 })); private nextRing = 0;
  private readonly blow = Array.from({ length: BLOWS }, () => ({ x: 0, y: 0, z: 0, r: 0, t: 9, drawn: -1 })); private nextBlow = 0;
  private readonly wisp = Array.from({ length: WISPS }, () => ({ x: 0, y: 0, z: 0, t: 9, turn: 0 })); private nextWisp = 0;
  private readonly tint = new THREE.Color(); private readonly m = new THREE.Matrix4(); private readonly at = new THREE.Vector3(); private readonly size = new THREE.Vector3(); private readonly back = new THREE.Vector3();
  constructor(scene: THREE.Object3D) {
    this.bolts = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ fog: false }), PIECES); this.bolts.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.bolts.frustumCulled = false; this.bolts.count = 0;
    for (let i = 0; i < PIECES; i++) this.bolts.setColorAt(i, this.tint); (this.bolts.instanceMatrix.array as Float32Array).fill(0);
    this.wisps.mesh.material = Object.assign(this.wisps.mesh.material as THREE.MeshBasicMaterial, { opacity: LOOK.vfx.smoke.opacity });
    this.tint.setHex(SMOKE); for (let i = 0; i < WISPS; i++) this.wisps.mesh.setColorAt(i, this.tint);
    scene.add(this.rings.mesh, this.bolts, this.wisps.mesh);
  }
  /** What is still going on, for the tests. */
  get alive(): { rings: number; blows: number; wisps: number } { const { ring, bolt, smoke } = LOOK.vfx, n = (l: { t: number }[], of: number) => l.filter((q) => q.t < of).length; return { rings: n(this.ring, ring.lasts), blows: n(this.blow, bolt.lasts), wisps: n(this.wisp, smoke.lasts) }; }
  private spread(x: number, y: number, z: number, r: number, colour: number, solid: number, up: boolean): void {
    const i = this.nextRing; this.nextRing = (i + 1) % RINGS; Object.assign(this.ring[i], { x, y, z, r: r * LOOK.vfx.scale, t: 0, up, solid });
    this.rings.mesh.setColorAt(i, this.tint.setHex(colour)); this.rings.mesh.instanceColor!.needsUpdate = true;
  }
  /** Concrete dust, along the floor. */
  dust(x: number, z: number, r: number): void { this.spread(x, 0.04, z, r, DUST, LOOK.vfx.ring.dust, false); }
  /** A blow: a ring on the floor, a crescent behind the men when the camera is low, and bolts out of the point where it landed. `power`: 1 for a heavy tackle. */
  strike(x: number, y: number, z: number, colour: number, power = 1, upright = true): void {
    const { ring, bolt, scale } = LOOK.vfx; this.spread(x, FLOOR, z, ring.reach * power, colour, ring.solid, false); if (upright) this.spread(x, y, z, ring.reach * power, new THREE.Color(colour).lerp(new THREE.Color(0xffffff), 0.5).getHex(), -ring.crescent, true);
    const i = this.nextBlow; this.nextBlow = (i + 1) % BLOWS; Object.assign(this.blow[i], { x, y, z, r: bolt.reach * power * scale, t: 0, drawn: -1 });
    this.tint.setHex(colour); const pale = new THREE.Color(0xffffff).lerp(this.tint, 0.35); this.tint.multiplyScalar(bolt.glow);
    for (let k = 0; k < BOLTS * KNEES; k++) this.bolts.setColorAt(i * BOLTS * KNEES + k, k % KNEES ? this.tint : pale); this.bolts.instanceColor!.needsUpdate = true;
  }
  /** A wisp from cracked armour. */
  smoke(x: number, y: number, z: number): void { const i = this.nextWisp; this.nextWisp = (i + 1) % WISPS; Object.assign(this.wisp[i], { x, y, z, t: 0, turn: Math.random() * 6.283 }); }
  clear(): void { for (const l of [this.ring, this.blow, this.wisp]) for (const q of l) q.t = 9; for (const m of [this.rings.mesh, this.bolts, this.wisps.mesh]) { (m.instanceMatrix.array as Float32Array).fill(0); m.instanceMatrix.needsUpdate = true; m.count = 0; } }
  /** `eye`: how the camera is turned. With `dt` at 0 the whole picture holds, as it must on a hitstop. */
  update(dt: number, eye: THREE.Quaternion): void { if (dt <= 0) return; this.spreading(dt, eye); this.crackling(dt); this.smoking(dt); }
  private place(mesh: THREE.InstancedMesh, i: number, q: { x: number; y: number; z: number }, turn: THREE.Quaternion, size: number): void { mesh.setMatrixAt(i, this.m.compose(this.at.set(q.x, q.y, q.z), turn, this.size.copy(ONE).multiplyScalar(size))); }
  private spreading(dt: number, eye: THREE.Quaternion): void {
    const { mesh, say } = this.rings; if (!mesh.count && this.ring.every((q) => q.t >= 9)) return; let on = false;
    // Behind the men, as the lens sees them: it must never cover a number.
    this.back.set(0, 0, -BEHIND).applyQuaternion(eye);
    this.ring.forEach((q, i) => {
      if (q.t < 9) q.t += dt; const a = q.t / LOOK.vfx.ring.lasts, size = a < 1 ? q.r * (0.25 + 0.75 * (1 - (1 - a) ** 3)) * (q.up ? 1 - this.above : 1) : 0; if (a >= 1) q.t = 9; else on = true;
      this.place(mesh, i, q.up ? this.back.clone().add(q as unknown as THREE.Vector3) : q, q.up ? eye : FLAT, size); say.setXY(i, 0.74 + 0.26 * a, q.solid);
    });
    mesh.count = on ? RINGS : 0; mesh.instanceMatrix.needsUpdate = say.needsUpdate = true;
  }
  private crackling(dt: number): void {
    const { lasts, step, width } = LOOK.vfx.bolt; let on = false, moved = false; const m = this.bolts.instanceMatrix.array as Float32Array;
    this.blow.forEach((q, i) => {
      if (q.t >= 9) return; q.t += dt; const from = i * BOLTS * KNEES * 16; moved = true;
      if (q.t >= lasts) { q.t = 9; m.fill(0, from, from + BOLTS * KNEES * 16); return; }
      on = true; const now = Math.floor(q.t / step); if (now === q.drawn) return; q.drawn = now;
      // Redrawn in steps, longer and thinner each time: electricity does not glide. More of them go up than down, out of the armour.
      const k = q.t / lasts, reach = q.r * (0.6 + 0.4 * k), w = width * LOOK.vfx.scale * (1 - 0.6 * k) * (1 + (BOLD - 1) * this.above);
      for (let b = 0; b < BOLTS; b++) {
        const t = ((b + Math.random() * 0.8) / BOLTS) * 6.283, f = Math.random() * 1.15 - 0.2, s = Math.sqrt(1 - Math.min(1, f * f)), l = reach * (0.55 + Math.random() * 0.45); let x = q.x, y = q.y, z = q.z;
        for (let n = 1; n <= KNEES; n++) {
          const u = (n / KNEES) * l, j = () => (Math.random() - 0.5) * 0.36 * l, nx = q.x + Math.cos(t) * s * u + j(), ny = Math.max(FLOOR, q.y + f * u + j()), nz = q.z + Math.sin(t) * s * u + j();
          bar(m, from + (b * KNEES + n - 1) * 16, x, y, z, nx, ny, nz, w * (1.15 - 0.8 * (n - 1) / KNEES)); x = nx; y = ny; z = nz;
        }
      }
    });
    this.bolts.count = on ? PIECES : 0; if (moved) this.bolts.instanceMatrix.needsUpdate = true;
  }
  private smoking(dt: number): void {
    const { mesh, say } = this.wisps, { lasts, size } = LOOK.vfx.smoke; if (!mesh.count && this.wisp.every((q) => q.t >= 9)) return; let on = false;
    this.wisp.forEach((q, i) => {
      if (q.t < 9) { q.t += dt; q.y += dt * 2.1; } const a = q.t / lasts; if (a >= 1) q.t = 9; else on = true;
      this.place(mesh, i, q, FLAT, 0); (mesh.instanceMatrix.array as Float32Array)[i * 16] = a < 1 ? size * (0.55 + 0.45 * a) : 0; say.setXY(i, Math.min(1, a * 6) * (1 - a * a), q.turn);
    });
    mesh.count = on ? WISPS : 0; mesh.instanceMatrix.needsUpdate = say.needsUpdate = true;
  }
}
/** A straight bar between two points, written as a matrix. */
function bar(m: Float32Array, q: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, w: number): void {
  const vx = bx - ax, vy = by - ay, vz = bz - az, l = Math.hypot(vx, vy, vz) || 1e-3, fx = vx / l, fy = vy / l, fz = vz / l, h = Math.hypot(fx, fz), sx = h > 1e-3 ? fz / h : 1, sz = h > 1e-3 ? -fx / h : 0;
  m[q] = sx * w; m[q + 1] = 0; m[q + 2] = sz * w; m[q + 3] = 0; m[q + 4] = fy * sz * w; m[q + 5] = (fz * sx - fx * sz) * w; m[q + 6] = -fy * sx * w; m[q + 7] = 0;
  m[q + 8] = vx; m[q + 9] = vy; m[q + 10] = vz; m[q + 11] = 0; m[q + 12] = (ax + bx) / 2; m[q + 13] = (ay + by) / 2; m[q + 14] = (az + bz) / 2; m[q + 15] = 1;
}
