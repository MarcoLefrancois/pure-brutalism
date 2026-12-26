import * as THREE from 'three';
import { LOOK } from './look-config';

const FLAT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
/** A dark core with a short, clean edge: ink on the floor, not a smudge. */
function blot(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.62, 'rgba(255,255,255,.9)'); r.addColorStop(0.8, 'rgba(255,255,255,.2)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

/** What ties a man to the floor, with or without the shadow of the lamps: one soft disc each, all in a single draw. */
export class Contact {
  private readonly mesh: THREE.InstancedMesh; private readonly m = new THREE.Matrix4(); private readonly at = new THREE.Vector3(); private readonly size = new THREE.Vector3(); private n = 0;
  constructor(scene: THREE.Object3D, most: number, opacity = LOOK.contact.opacity) {
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: 0x020203, map: blot(), transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), most);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.count = 0; scene.add(this.mesh);
  }
  /** Once a frame: `begin`, `add` for each man in the picture, `end`. */
  begin(): void { this.n = 0; }
  /** `y`: how far his feet are off the floor. The disc shrinks as he rises. */
  add(x: number, y: number, z: number, radius: number): void {
    if (this.n >= this.mesh.instanceMatrix.count) return; const k = radius * Math.max(0, 1 - y * 0.3); if (k <= 0) return;
    this.mesh.setMatrixAt(this.n++, this.m.compose(this.at.set(x, 0.018, z), FLAT, this.size.set(k, k * 0.86, 1)));
  }
  end(): void { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = true; }
}
