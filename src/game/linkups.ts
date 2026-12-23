import { SIDES } from './colours';
import * as THREE from 'three';
import { LINK, RELAY, SHOWSTOPPER, SLINGSHOT, TRAP, linkFor, type Link } from '../core/links';
import { attackDir, type Match } from '../core/match';
import { COLORS } from './stage';

const DASHES = 150, STEP = 0.62;

/** Paint on the floor: amber when a move is on offer to the person playing, the team's colour once it is called. */
export class LinkUps {
  private readonly dashes: THREE.InstancedMesh; private readonly rings: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>[] = [];
  private readonly dummy = new THREE.Object3D(); private readonly tint = new THREE.Color(); private clock = 0; private used = 0; private ringed = 0;
  constructor(scene: THREE.Scene) {
    this.dashes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.36, 0.17).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff }), DASHES);
    this.dashes.frustumCulled = false; for (let i = 0; i < DASHES; i++) this.dashes.setColorAt(i, this.tint.setHex(COLORS.amber)); scene.add(this.dashes);
    for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.22, 6), new THREE.MeshBasicMaterial({ color: COLORS.amber })); r.rotation.x = -Math.PI / 2; r.visible = false; scene.add(r); this.rings.push(r); }
  }
  private line(ax: number, ay: number, bx: number, by: number, c: number): void {
    const d = Math.hypot(bx - ax, by - ay); if (d < 1.6) return; this.dummy.rotation.y = -Math.atan2(by - ay, bx - ax);
    for (let s = 1 + ((this.clock * 5) % STEP); s < d - 0.8 && this.used < DASHES; s += STEP) {
      this.dummy.position.set(ax + ((bx - ax) * s) / d, 0.05, ay + ((by - ay) * s) / d); this.dummy.updateMatrix();
      this.dashes.setMatrixAt(this.used, this.dummy.matrix); this.dashes.setColorAt(this.used++, this.tint.setHex(c));
    }
  }
  private ring(x: number, y: number, c: number, size = 1): void {
    const r = this.rings[this.ringed++]; if (!r) return; r.visible = true; r.position.set(x, 0.055, y); r.rotation.z = this.clock * 1.6; r.scale.setScalar(size * (1 + Math.sin(this.clock * 9) * 0.06)); r.material.color.setHex(c);
  }
  private draw(l: Link, at: (id: number) => THREE.Vector3, c: number, on: boolean, dir = 1): void {
    const a = at(l.a), b = at(l.b);
    if (l.kind === SHOWSTOPPER) {
      // Out and back; then the ring closes on the man who has to strike.
      if (on && l.step === 2) { this.ring(a.x, a.z, COLORS.amber, 1.7); return; }
      this.ring(b.x, b.z, c); if (l.step) this.line(b.x, b.z, a.x, a.z, c); else this.line(a.x, a.z, b.x, b.z, c); return;
    }
    this.ring(b.x, b.z, c);
    if (l.kind === SLINGSHOT) { const t = at(l.at); this.line(t.x, t.z, l.x, l.y, c); this.ring(l.x, l.y, c, 1.5); return; }
    if (l.kind === TRAP) {
      const o = at(l.at), gx = -dir * 30 - o.x, g = Math.hypot(gx, o.z) || 1, x = o.x + (gx / g) * 1.3, z = o.z - (o.z / g) * 1.3;
      this.line(a.x, a.z, x, z, c); this.line(b.x, b.z, x, z, c); this.ring(o.x, o.z, c, 1.25); if (on) this.ring(a.x, a.z, c); return;
    }
    if (l.kind === RELAY) { if (!on) this.line(a.x, a.z, l.x, l.y, c); this.line(l.x, l.y, b.x, b.z, c); }
    else {
      // The jaws: both lines run to the victim, whose ring tightens until the blow.
      const o = at(l.at); this.line(a.x, a.z, o.x, o.z, c); this.line(b.x, b.z, o.x, o.z, c); if (on) this.ring(a.x, a.z, c);
      this.ring(o.x, o.z, c, on ? Math.max(1, 1.9 - (l.age / (LINK.wind + LINK.late)) * 0.9) : 1.25);
    }
  }
  /** Returns the move on offer, for the tag above the player. */
  update(m: Match, at: (id: number) => THREE.Vector3, dt: number): Link | undefined {
    this.clock += dt; this.used = this.ringed = 0;
    const me = m.players[m.active], offer = me && linkFor(m, me); if (offer) this.draw(offer, at, COLORS.amber, false, attackDir(m, me.team));
    m.links.forEach((l, team) => { if (l) this.draw(l, at, SIDES[team], true, attackDir(m, team as 0 | 1)); });
    this.dashes.count = this.used; this.dashes.instanceMatrix.needsUpdate = true; if (this.dashes.instanceColor) this.dashes.instanceColor.needsUpdate = true;
    this.rings.forEach((r, i) => { if (i >= this.ringed) r.visible = false; });
    return offer;
  }
}
