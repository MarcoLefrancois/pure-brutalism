import * as THREE from 'three';
import { snapped } from './snap';

const MAX = 260;
/** Debris and sparks in a single draw call. */
export class Debris {
  readonly mesh: THREE.InstancedMesh;
  private readonly p = Array.from({ length: MAX }, () => ({ x: 0, y: -9, z: 0, vx: 0, vy: 0, vz: 0, life: 0, size: 0, spin: 0 }));
  private next = 0;
  private readonly o = new THREE.Object3D();
  constructor(scene: THREE.Scene) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), snapped(new THREE.MeshBasicMaterial()), MAX);
    this.mesh.frustumCulled = false; const c = new THREE.Color(0);
    for (let i = 0; i < MAX; i++) this.mesh.setColorAt(i, c);
    scene.add(this.mesh);
  }
  burst(x: number, y: number, z: number, n: number, speed: number, color: number, size = 0.12, dx = 0, dz = 0): void {
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) {
      const q = this.p[this.next], a = Math.random() * 6.283, s = speed * (0.3 + Math.random() * 0.7);
      Object.assign(q, { x, y, z, vx: Math.cos(a) * s + dx, vy: 2 + Math.random() * speed * 0.7, vz: Math.sin(a) * s + dz, life: 0.5 + Math.random() * 0.5, size: size * (0.5 + Math.random()), spin: Math.random() * 9 });
      this.mesh.setColorAt(this.next, c); this.next = (this.next + 1) % MAX;
    }
    this.mesh.instanceColor!.needsUpdate = true;
  }
  update(dt: number): void {
    this.p.forEach((q, i) => {
      if (q.life > 0) {
        q.life -= dt; q.vy -= 26 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
        if (q.y < 0.06) { q.y = 0.06; q.vy *= -0.35; q.vx *= 0.7; q.vz *= 0.7; }
      }
      this.o.position.set(q.x, q.y, q.z); this.o.rotation.set(q.spin + q.x, q.spin, q.z);
      this.o.scale.setScalar(q.life > 0 ? q.size * Math.min(1, q.life * 4) : 0);
      this.o.updateMatrix(); this.mesh.setMatrixAt(i, this.o.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
