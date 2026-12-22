import * as THREE from 'three';
import { DEAD_WEIGHT, GOAL, LOCKDOWN, OVERLOAD, ARENA, SPOTS, attackDir, charged, type Match } from '../core/match';

/** Amber steel, violet current, green iron: never a club colour, and each has its own shape. */
export const OVERLOAD_COLORS = [0xffae00, 0xa45cff, 0x9be22b] as const;
const LINKS = 5, BOLTS = 7, KNEES = 5;

const slab = (pts: [number, number][], depth: number) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1 }).translate(0, 0, -depth / 2);

/** Hatches on the halfway line, what comes out of them, and what each overload does to the arena. */
export class Overloads {
  private readonly hatches: { lid: THREE.MeshStandardMaterial; ring: THREE.MeshStandardMaterial }[] = [];
  private readonly icons: THREE.Group[] = []; private readonly beam: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>; private readonly offer = new THREE.Group();
  private readonly gates: { slab: THREE.Mesh; lift: number; shake: number }[] = [];
  private readonly irons: THREE.InstancedMesh; private readonly links: THREE.InstancedMesh; private readonly drag: { x: number; z: number; on: boolean }[];
  private readonly arcs: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>; private readonly dummy = new THREE.Object3D();
  private clock = 0; private jolt = 0; private readonly struck = new THREE.Vector3();

  constructor(scene: THREE.Scene, steel: THREE.MeshStandardMaterial, players: number) {
    const iron = new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: 0.55, metalness: 0.6 });
    for (const q of SPOTS) {
      const lid = new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 0.6, metalness: 0.5 }), ring = new THREE.MeshStandardMaterial({ color: 0x0c0c0c, emissive: 0xe9e2d2, emissiveIntensity: 0.18 });
      const a = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 8), lid), b = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.42, 8), ring);
      a.position.set(0, 0.03, q.y); a.rotation.y = Math.PI / 8; b.position.set(0, 0.045, q.y); b.rotation.x = -Math.PI / 2; b.rotation.z = Math.PI / 8; a.receiveShadow = true; scene.add(a, b); this.hatches.push({ lid, ring });
    }
    const glow = OVERLOAD_COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9, roughness: 0.5 }));
    const icon = (...parts: [THREE.BufferGeometry, THREE.Material, number, number, number][]) => { const g = new THREE.Group(); for (const [geo, mat, x, y, z] of parts) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); } this.icons.push(g); this.offer.add(g); };
    // A closed gate, a bolt, an iron weight with its handle.
    icon([new THREE.BoxGeometry(1.3, 1.1, 0.16), iron, 0, 0, 0], ...[-0.4, 0, 0.4].map((y) => [new THREE.BoxGeometry(1.36, 0.2, 0.3), glow[0], 0, y, 0] as [THREE.BufferGeometry, THREE.Material, number, number, number]), ...[-0.72, 0.72].map((x) => [new THREE.BoxGeometry(0.2, 1.45, 0.4), iron, x, 0, 0] as [THREE.BufferGeometry, THREE.Material, number, number, number]));
    icon([slab([[0.15, 0.95], [-0.55, -0.12], [-0.08, -0.12], [-0.2, -0.95], [0.55, 0.18], [0.08, 0.18], [0.5, 0.95]], 0.22), glow[1], 0, 0, 0]);
    icon([slab([[-0.75, -0.7], [0.75, -0.7], [0.5, 0.3], [-0.5, 0.3]], 0.5), iron, 0, 0, 0], [new THREE.BoxGeometry(1.3, 0.16, 0.66), glow[2], 0, -0.4, 0], [new THREE.TorusGeometry(0.3, 0.1, 8, 20), glow[2], 0, 0.6, 0]);
    // Light that thins out as it climbs: black adds nothing, so the top has no edge.
    const shaft = new THREE.CylinderGeometry(1.25, 1.1, 4.2, 20, 1, true), py = shaft.getAttribute('position'), fade = new Float32Array(py.count * 3); for (let i = 0; i < py.count; i++) fade.fill(py.getY(i) > 0 ? 0 : 1, i * 3, i * 3 + 3); shaft.setAttribute('color', new THREE.BufferAttribute(fade, 3));
    this.beam = new THREE.Mesh(shaft, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); this.beam.position.y = 2.1;
    this.offer.add(this.beam); this.offer.visible = false; scene.add(this.offer);
    // The gate faces away from the lamps: it carries its own light, and the three bars of its icon.
    const lit = steel.clone(); lit.emissive.set(0xffffff); lit.emissiveMap = steel.map; lit.emissiveIntensity = 0.32;
    for (const end of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, GOAL.height, GOAL.half * 2 - 0.1), lit); for (const y of [-0.75, 0, 0.75]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, GOAL.half * 2 - 0.1), glow[0]); bar.position.y = y; m.add(bar); } m.position.x = end * (ARENA.halfX - 0.12); m.castShadow = m.receiveShadow = true; m.visible = false; scene.add(m); this.gates.push({ slab: m, lift: 0, shake: 0 }); }
    const ball = new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.45, metalness: 0.6, emissive: OVERLOAD_COLORS[2], emissiveIntensity: 0.22 });
    this.irons = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42, 2), ball, players); this.links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.1, 0.035, 5, 8), ball, players * LINKS);
    for (const m of [this.irons, this.links]) { m.frustumCulled = false; m.castShadow = true; m.visible = false; scene.add(m); }
    this.drag = Array.from({ length: players }, () => ({ x: 0, z: 0, on: false }));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(BOLTS * KNEES * 6), 3));
    this.arcs = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xd9c2ff, transparent: true })); this.arcs.frustumCulled = false; this.arcs.visible = false; scene.add(this.arcs);
  }
  /** A ball against the lowered gate. */
  ring(end: number, hard: number): void { this.gates[end < 0 ? 0 : 1].shake = 0.4 + 0.6 * hard; }
  strike(x: number, z: number): void { this.jolt = 0.55; this.struck.set(x, 1.1, z); }
  clear(): void { this.offer.visible = this.irons.visible = this.links.visible = this.arcs.visible = false; this.jolt = 0; for (const g of this.gates) { g.lift = 0; g.slab.visible = false; } for (const h of this.hatches) { h.ring.emissive.setHex(0xe9e2d2); h.ring.emissiveIntensity = 0.18; } }

  update(m: Match, at: (id: number) => THREE.Vector3, ball: THREE.Vector3, dt: number): void {
    this.clock += dt; const o = m.overload, up = o.age >= 0;
    this.hatches.forEach((h, i) => {
      const on = o.spot === i; h.ring.emissive.setHex(on ? OVERLOAD_COLORS[o.kind] : 0xe9e2d2);
      h.ring.emissiveIntensity = !on ? 0.18 : up ? 1.6 : Math.sin(this.clock * 26) > 0 ? 2.2 : 0.2;
    });
    // It rises while announced, and sinks over its last second.
    const rise = o.spot < 0 ? 0 : Math.min(1, (o.age + OVERLOAD.arm) / OVERLOAD.arm, (OVERLOAD.stay - o.age) / 50);
    this.offer.visible = rise > 0;
    if (rise > 0) {
      this.offer.position.set(0, 0, SPOTS[o.spot].y); this.beam.material.color.setHex(OVERLOAD_COLORS[o.kind]); this.beam.material.opacity = 0.34 * rise * (up ? 1 : 0.5); this.beam.scale.y = rise;
      this.icons.forEach((g, i) => { g.visible = i === o.kind; g.position.y = -1 + 2.7 * rise + Math.sin(this.clock * 3) * 0.1; g.rotation.set(-0.3, Math.sin(this.clock * 1.8) * 0.5, 0); });
    }
    this.gates.forEach((g, i) => {
      const end = i ? 1 : -1, team = attackDir(m, 0) === end ? 1 : 0, left = m.power[team][LOCKDOWN], want = left > 8 ? 1 : 0;
      g.lift += Math.sign(want - g.lift) * Math.min(Math.abs(want - g.lift), dt * 7); g.shake = Math.max(0, g.shake - dt * 4);
      g.slab.visible = g.lift > 0; g.slab.position.y = -GOAL.height / 2 + g.lift * GOAL.height; g.slab.position.x = end * (ARENA.halfX - 0.12) + Math.sin(this.clock * 90) * 0.08 * g.shake;
    });
    // Whoever is weighed down drags an iron ball. It has its own inertia, so it swings wide in the turns.
    let some = false;
    this.drag.forEach((d, i) => {
      const p = m.players[i], loaded = !!p && m.power[p.team ? 0 : 1][DEAD_WEIGHT] > 0, q = this.dummy;
      if (loaded) {
        some = true; const a = at(i); if (!d.on) { d.x = a.x - p.fx * 1.3; d.z = a.z - p.fy * 1.3; } d.on = true;
        const dx = d.x - a.x, dz = d.z - a.z, l = Math.hypot(dx, dz) || 1, reach = Math.max(0.95, Math.min(1.45, l)); d.x = a.x + (dx / l) * reach; d.z = a.z + (dz / l) * reach;
        q.position.set(d.x, 0.42, d.z); q.rotation.set(d.z * 2.4, 0, -d.x * 2.4); q.scale.setScalar(1); q.updateMatrix(); this.irons.setMatrixAt(i, q.matrix);
        for (let k = 0; k < LINKS; k++) { const u = (k + 0.5) / LINKS; q.position.set(a.x + (d.x - a.x) * u * 0.75, 0.16 + 0.12 * Math.abs(u - 0.5), a.z + (d.z - a.z) * u * 0.75); q.rotation.set(k % 2 ? Math.PI / 2 : 0, Math.atan2(dx, dz) + Math.PI / 2, 0); q.updateMatrix(); this.links.setMatrixAt(i * LINKS + k, q.matrix); }
      } else {
        d.on = false; q.position.set(0, -9, 0); q.scale.setScalar(0); q.updateMatrix(); this.irons.setMatrixAt(i, q.matrix); for (let k = 0; k < LINKS; k++) this.links.setMatrixAt(i * LINKS + k, q.matrix);
      }
    });
    this.irons.visible = this.links.visible = some; if (some) this.irons.instanceMatrix.needsUpdate = this.links.instanceMatrix.needsUpdate = true;
    // Arcs crawl over the charged ball, then over the man who took it.
    this.jolt = Math.max(0, this.jolt - dt); const live = charged(m) >= 0;
    this.arcs.visible = live || this.jolt > 0;
    if (this.arcs.visible && dt > 0) {
      const hit = this.jolt > 0, c = hit ? this.struck : ball, r = hit ? 1.35 : 0.85, pos = this.arcs.geometry.getAttribute('position') as THREE.BufferAttribute; let n = 0;
      for (let b = 0; b < BOLTS; b++) {
        const t = Math.random() * 6.28, f = Math.random() * 2 - 1, s = Math.sqrt(1 - f * f); let x = c.x, y = c.y, z = c.z;
        for (let k = 1; k <= KNEES; k++) { const u = (k / KNEES) * r, w = 0.16 * r, nx = c.x + Math.cos(t) * s * u + (Math.random() - 0.5) * w * 2, ny = Math.max(0.05, c.y + f * u + (Math.random() - 0.5) * w * 2), nz = c.z + Math.sin(t) * s * u + (Math.random() - 0.5) * w * 2; pos.setXYZ(n++, x, y, z); pos.setXYZ(n++, nx, ny, nz); x = nx; y = ny; z = nz; }
      }
      pos.needsUpdate = true;
    }
  }
}
