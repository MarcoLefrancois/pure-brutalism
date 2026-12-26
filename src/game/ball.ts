import * as THREE from 'three';
import { BALL_R } from '../core/match';
import { COLORS } from './stage';

/** Two halves of steel bolted on a belt: without a mark on it, nobody can see a ball roll. */
function shell(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#e6ebf2'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#23262c'; g.fillRect(0, 108, 512, 40); g.fillStyle = `#${new THREE.Color(COLORS.amber).getHexString()}`; g.fillRect(0, 122, 512, 12);
  g.fillStyle = '#23262c'; for (let i = 0; i < 4; i++) g.fillRect(i * 128 + 58, 0, 12, 256);
  for (let i = 0; i < 16; i++) for (const y of [92, 164]) { g.beginPath(); g.arc(i * 32 + 16, y, 6, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/** Drawn smaller in somebody's hands, so that the hand and the helmet show: for the eye only. In flight it has the size it has in the rules, which a phone needs. `rate`: how fast it goes from one to the other. */
export const IN_HAND = { size: 0.75, rate: 18 };
const axis = new THREE.Vector3(), turn = new THREE.Quaternion(), was = new THREE.Vector3();
/** The ball as it is seen: it rolls as far as it travels, keeps its spin in the air, and shows on the floor where it will come down. */
export class Ball {
  readonly mat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: shell(), metalness: 0.6, roughness: 0.32, emissive: 0x4a3200 });
  readonly mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 28, 18), this.mat);
  private readonly spot = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 28), new THREE.MeshBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0, depthWrite: false }));
  constructor(scene: THREE.Scene) { this.mesh.castShadow = true; this.spot.rotation.x = -Math.PI / 2; scene.add(this.mesh, this.spot); }
  /** `z` is its height in the rules; a ball in somebody's hands does not turn. */
  update(held: boolean, z: number, dt: number): void {
    const p = this.mesh.position, x = p.x - was.x, y = p.z - was.z, d = Math.hypot(x, y); was.copy(p);
    if (!held && d > 0.0005 && d < 3 && dt > 0) { axis.set(y / d, 0, -x / d); this.mesh.quaternion.premultiply(turn.setFromAxisAngle(axis, d / BALL_R)); }
    const s = this.mesh.scale.x, to = held ? IN_HAND.size : 1; this.mesh.scale.setScalar(s + (to - s) * (1 - Math.exp(-dt * IN_HAND.rate)));
    const up = held ? 0 : THREE.MathUtils.clamp((z - 0.9) / 1.6, 0, 1); (this.spot.material as THREE.MeshBasicMaterial).opacity = up * 0.75;
    this.spot.visible = up > 0; this.spot.position.set(p.x, 0.03, p.z); this.spot.scale.setScalar(1 + z * 0.22);
  }
}
