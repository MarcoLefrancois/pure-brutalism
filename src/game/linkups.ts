import { SIDES } from './colours';
import * as THREE from 'three';
import type { Link } from '../core/links';
import type { Match } from '../core/match';
import { drawLinks, type Paint, type Pen } from './link-marks';
import { COLORS } from './stage';

const DASHES = 150, STEP = 0.62, hex = (c: Paint): number => (c === 'offer' ? COLORS.amber : SIDES[c]);

/** Paint on the floor: amber when a move is on offer to the person playing, the team's colour once it is called. */
export class LinkUps implements Pen {
  private readonly dashes: THREE.InstancedMesh; private readonly rings: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>[] = [];
  private readonly dummy = new THREE.Object3D(); private readonly tint = new THREE.Color(); private clock = 0; private used = 0; private ringed = 0;
  constructor(scene: THREE.Scene) {
    this.dashes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.36, 0.17).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff }), DASHES);
    this.dashes.frustumCulled = false; for (let i = 0; i < DASHES; i++) this.dashes.setColorAt(i, this.tint.setHex(COLORS.amber)); scene.add(this.dashes);
    for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.22, 6), new THREE.MeshBasicMaterial({ color: COLORS.amber })); r.rotation.x = -Math.PI / 2; r.visible = false; scene.add(r); this.rings.push(r); }
  }
  line(ax: number, ay: number, bx: number, by: number, c: Paint): void {
    const d = Math.hypot(bx - ax, by - ay); if (d < 1.6) return; this.dummy.rotation.y = -Math.atan2(by - ay, bx - ax);
    for (let s = 1 + ((this.clock * 5) % STEP); s < d - 0.8 && this.used < DASHES; s += STEP) {
      this.dummy.position.set(ax + ((bx - ax) * s) / d, 0.05, ay + ((by - ay) * s) / d); this.dummy.updateMatrix();
      this.dashes.setMatrixAt(this.used, this.dummy.matrix); this.dashes.setColorAt(this.used++, this.tint.setHex(hex(c)));
    }
  }
  ring(x: number, y: number, c: Paint, size = 1): void {
    const r = this.rings[this.ringed++]; if (!r) return; r.visible = true; r.position.set(x, 0.055, y); r.rotation.z = this.clock * 1.6; r.scale.setScalar(size * (1 + Math.sin(this.clock * 9) * 0.06)); r.material.color.setHex(hex(c));
  }
  /** Returns the move on offer, for the tag above the player. */
  update(m: Match, at: (id: number) => THREE.Vector3, dt: number): Link | undefined {
    this.clock += dt; this.used = this.ringed = 0;
    const offer = drawLinks(this, m, at);
    this.dashes.count = this.used; this.dashes.instanceMatrix.needsUpdate = true; if (this.dashes.instanceColor) this.dashes.instanceColor.needsUpdate = true;
    this.rings.forEach((r, i) => { if (i >= this.ringed) r.visible = false; });
    return offer;
  }
}
