import * as THREE from 'three';
import { COIN, LOOT, PLACES } from '../core/loot';
import type { Match } from '../core/match';

/** Pale gold for credits, bare steel for armour: neither is a club colour, nor the colour of an overload. */
export const LOOT_COLORS = { coin: 0xffe08a, steel: 0xe4ebf2 } as const;
const slab = (pts: [number, number][], depth = 0.2) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 1 }).translate(0, 0, -depth / 2);
const mirror = (l: [number, number][]): [number, number][] => l.map(([x, y]) => [-x, y] as [number, number]).reverse();

/** Credits and armour lying on the floor, and the mark under the men who wear a piece. They lie almost flat: the match is seen from above. */
export class LootView {
  private readonly items: { root: THREE.Group; pad: THREE.MeshBasicMaterial; shapes: THREE.Group[] }[] = [];
  private readonly marks: THREE.Mesh[] = []; private clock = 0;

  constructor(scene: THREE.Scene, players: number) {
    const gold = new THREE.MeshStandardMaterial({ color: LOOT_COLORS.coin, emissive: LOOT_COLORS.coin, emissiveIntensity: 0.12, roughness: 0.4, metalness: 0.3 }), steel = new THREE.MeshStandardMaterial({ color: 0xaab4bf, emissive: LOOT_COLORS.steel, emissiveIntensity: 0.08, roughness: 0.45, metalness: 0.3 }), dark = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.6, metalness: 0.5 });
    const shape = (...parts: [THREE.BufferGeometry, THREE.Material][]) => { const g = new THREE.Group(); for (const [geo, mat] of parts) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; g.add(m); } return g; };
    // A nut-shaped coin; a shield with its ridge; two arrows for the legs; a studded fist.
    const coin = () => shape([new THREE.CylinderGeometry(0.72, 0.72, 0.16, 6).rotateX(Math.PI / 2), gold], [new THREE.CylinderGeometry(0.34, 0.34, 0.24, 6).rotateX(Math.PI / 2), dark]);
    const plate = shape([slab([[-0.8, 0.75], [0, 0.95], [0.8, 0.75], [0.7, -0.35], [0, -0.95], [-0.7, -0.35]]), steel], [new THREE.BoxGeometry(0.14, 1.35, 0.36), dark]);
    const arrow = (y: number): [number, number][] => [[-0.75, y - 0.45], [0, y + 0.3], [0.75, y - 0.45], [0.75, y - 0.05], [0, y + 0.7], [-0.75, y - 0.05]];
    const greaves = shape([slab(arrow(0.25)), steel], [slab(arrow(-0.55)), steel]);
    const half: [number, number][] = [[0.12, -0.85], [0.75, -0.85], [0.75, 0.2], [0.95, 0.75], [0.55, 0.45], [0.35, 0.9], [0.12, 0.45]], gauntlets = shape([slab(half), steel], [slab(mirror(half)), steel]);
    for (const l of [[coin()], [plate, greaves, gauntlets]]) {
      const root = new THREE.Group(), pad = new THREE.MeshBasicMaterial({ color: l.length > 1 ? LOOT_COLORS.steel : LOOT_COLORS.coin, transparent: true }), ring = new THREE.Mesh(new THREE.RingGeometry(1.28, 1.42, 6), pad); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04;
      root.add(ring, ...l); root.visible = false; scene.add(root); this.items.push({ root, pad, shapes: l });
    }
    const worn = new THREE.MeshBasicMaterial({ color: LOOT_COLORS.steel });
    for (let i = 0; i < players; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.48, 6), worn); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); this.marks.push(m); }
  }
  clear(): void { for (const q of this.items) q.root.visible = false; for (const m of this.marks) m.visible = false; }
  /** `turned`: seen from straight above, where the top of the screen is one end of the arena and not its far side. */
  update(m: Match, at: (id: number) => THREE.Vector3, dt: number, turned: boolean): void {
    this.clock += dt;
    this.items.forEach((q, i) => {
      const o = m.loot?.items[i]; q.root.visible = !!o && o.place >= 0; if (!o || o.place < 0) return;
      const { x, y } = PLACES[o.place], rise = Math.min(1, (o.age + LOOT.arm) / LOOT.arm), last = LOOT.stay - o.age; q.root.position.set(x, 0, y); q.root.rotation.y = turned ? -Math.PI / 2 : 0;
      // It blinks before it goes.
      const blink = last < 120 && Math.sin(this.clock * 22) < 0; q.pad.opacity = blink ? 0.2 : 0.9 * rise;
      q.shapes.forEach((g, k) => { g.visible = !blink && (o.kind === COIN || k === o.kind); g.scale.setScalar(rise); g.position.y = 0.55 * rise + Math.sin(this.clock * 3) * 0.06; if (o.kind === COIN) g.rotation.set(-Math.PI / 2 + 0.5 * Math.sin(this.clock * 2.4), 0.5 * Math.cos(this.clock * 2.4), 0); else g.rotation.set(-Math.PI / 2 + 0.35, 0, 0); });
    });
    this.marks.forEach((k, i) => { const p = m.players[i]; k.visible = !!p && p.piece !== undefined && !p.out; if (k.visible) { const a = at(i); k.position.set(a.x, 0.03, a.z); k.rotation.z = this.clock * 0.8; } });
  }
}
