import * as THREE from 'three';
import type { Bone } from './body';
import type { Figure } from './figure';

/**
 * On trial: a player made of his own painting, cut at the joints (tools/paper/cut.py) and hung on the skeleton of a Figure.
 * Every pose of the game therefore works. Three paintings: from the front, from the back, and from the side, turned over for the other side.
 */
type P = [number, number];
interface Part { at: [number, number, number, number]; box: [number, number, number, number]; a: P; b: P }
type View = 'front' | 'back' | 'side';
type Sheet = Record<View, { joints: Record<string, P>; parts: Record<string, Part> }> & { size: P };
/** A piece: its name in the painting, the bones it runs between, the piece it hangs from and where. */
type Link = [part: string, from: Bone, to: Bone | V3, on?: string, joint?: string, dark?: number];
type V3 = [number, number, number];
const TIP: V3 = [0, -0.17, 0.02], TOE: V3 = [0, -0.06, 0.2], SOLE: V3 = [0, -0.12, 0], CROWN: V3 = [0, 0.26, 0];
const trunk: Link[] = [['pelvis', 'hips', 'spine'], ['chest', 'spine', 'neck'], ['head', 'neck', CROWN, 'chest', 'b']];
const limbs = (view: View, s: 'L' | 'R', dark = 1): Record<'arm' | 'leg', Link[]> => {
  const k = view === 'side' ? '' : s, id = (n: string) => `${n}${k}`;
  return {
    arm: [[id('arm'), `arm${s}`, `fore${s}`, 'chest', id('shoulder'), dark], [id('fore'), `fore${s}`, `hand${s}`, 'arm' + s, 'b', dark], [id('hand'), `hand${s}`, TIP, 'fore' + s, 'b', dark]],
    leg: [[id('foot'), `foot${s}`, view === 'side' ? TOE : SOLE, 'shin' + s, 'b', dark], [id('shin'), `shin${s}`, `foot${s}`, 'leg' + s, 'b', dark], [id(view === 'side' ? 'thigh' : 'leg'), `leg${s}`, `shin${s}`, 'pelvis', id('hip'), dark]],
  };
};
/** Farthest first. */
const stack = (view: View, near: 'L' | 'R'): Link[] => {
  const far = near === 'L' ? 'R' : 'L', n = limbs(view, near), f = limbs(view, far, view === 'side' ? 0.62 : 1);
  if (view === 'side') return [...f.arm, ...f.leg, trunk[0], ...n.leg, trunk[1], trunk[2], ...n.arm, ['pad', 'spine', 'neck']];
  return view === 'front' ? [...f.leg, ...n.leg, ...trunk, ...f.arm, ...n.arm] : [...f.arm.slice(1), ...n.arm.slice(1), ...f.leg, ...n.leg, ...trunk, f.arm[0], n.arm[0]];
};
/** Metres for one pixel of the painting, on a man of ordinary build. */
const S = 0.00145;
interface Placed { ax: number; ay: number; sx: number; turn: number; long: number; part: Part }

export class Puppet {
  readonly root = new THREE.Group();
  private readonly pool: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
  private sheet?: Sheet; private view: View = 'front'; private flip = false;
  constructor(private readonly figure: Figure, name: string) {
    // The skeleton and its shadow stay; the sculpted skin leaves.
    figure.outlined = false; figure.material.colorWrite = false; figure.material.depthWrite = false;
    void Promise.all([fetch(`${import.meta.env.BASE_URL}paper/${name}.json`).then((r) => r.json() as Promise<Sheet>), new THREE.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}paper/${name}.webp`)]).then(([sheet, map]) => {
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      for (let i = 0; i < 17; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.03, depthWrite: false, side: THREE.DoubleSide })); m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 10 + i; this.pool.push(m); this.root.add(m); }
      this.sheet = sheet;
    });
  }
  get ready(): boolean { return !!this.sheet; }
  private readonly u = new THREE.Vector3(); private readonly v = new THREE.Vector3(); private readonly eye = new THREE.Vector3(); private readonly right = new THREE.Vector3();
  update(camera: THREE.Camera): void {
    const sheet = this.sheet; if (!sheet) return;
    const { u, v, eye, right } = this, f = this.figure; f.root.updateMatrixWorld(true);
    eye.setFromMatrixPosition(camera.matrixWorld).sub(f.root.position).normalize(); right.setFromMatrixColumn(camera.matrixWorld, 0); right.y = 0; right.normalize();
    // Which painting: the pelvis says where he faces. A little inertia, or it would flicker on the diagonals.
    v.set(0, 0, 1).transformDirection(f.bones.hips.matrixWorld); const toward = v.x * -right.z + v.z * right.x, across = v.dot(right), keep = this.view === 'side' ? 0.08 : -0.08;
    this.view = Math.abs(across) + keep > Math.abs(toward) ? 'side' : toward > 0 ? 'front' : 'back'; this.flip = this.view === 'side' && across < 0;
    const { joints, parts } = sheet[this.view], sign = this.flip ? -1 : 1, done = new Map<string, Placed>();
    // Joints are read on an upright board that turns toward the camera; the pieces are then laid on it, whole.
    const flat = (at: THREE.Vector3): [number, number] => [at.dot(right), at.y];
    const lay = ([name, from, to]: Link, ax: number, ay: number): Placed => {
      const part = parts[name]; u.setFromMatrixPosition(f.bones[from].matrixWorld);
      if (typeof to === 'string') v.setFromMatrixPosition(f.bones[to].matrixWorld); else v.set(...to).applyMatrix4(f.bones[from].matrixWorld);
      const [x0, y0] = flat(u), [x1, y1] = flat(v), whole = u.distanceTo(v), seen = Math.hypot(x1 - x0, y1 - y0);
      const drawn = Math.atan2(-(part.b[1] - part.a[1]), (part.b[0] - part.a[0]) * sign);
      return { ax, ay, sx: sign, turn: seen < whole * 0.12 ? 0 : Math.atan2(y1 - y0, x1 - x0) - drawn, long: THREE.MathUtils.clamp(seen / whole, 0.45, 1), part };
    };
    /** Where a point of the painting has gone. The piece shortens along its own bone only. */
    const where = (p: Placed, q: P): [number, number] => {
      const dx = (q[0] - p.part.a[0]) * p.sx * S, dy = -(q[1] - p.part.a[1]) * S, k = Math.atan2(-(p.part.b[1] - p.part.a[1]), (p.part.b[0] - p.part.a[0]) * p.sx), c = Math.cos(k), s = Math.sin(k);
      const along = (dx * c + dy * s) * p.long, side = -dx * s + dy * c, x = along * c - side * s, y = along * s + side * c, ct = Math.cos(p.turn), st = Math.sin(p.turn);
      return [p.ax + x * ct - y * st, p.ay + x * st + y * ct];
    };
    const links = stack(this.view, this.flip ? 'L' : 'R'), key = (l: Link) => /^(pelvis|chest|head|pad)/.test(l[0]) ? l[0] : l[1];
    u.setFromMatrixPosition(f.bones.hips.matrixWorld); const [hx, hy] = flat(u), waiting = [...links];
    for (let guard = 0; waiting.length && guard < 60; guard++) {
      const l = waiting.shift()!, [name, , , on, joint] = l; let at: [number, number];
      if (name === 'pelvis') at = [hx, hy]; else if (name === 'chest' || name === 'pad') { const p = done.get('pelvis'); if (!p) { waiting.push(l); continue; } at = where(p, p.part.b); }
      else { const p = done.get(on!); if (!p) { waiting.push(l); continue; } at = where(p, joint === 'b' ? p.part.b : joints[joint!]); }
      done.set(key(l), lay(l, ...at));
    }
    this.root.quaternion.copy(camera.quaternion);
    // The board leans back with the camera: it steps forward, so that the floor does not swallow the feet.
    this.root.position.copy(f.root.position).addScaledVector(eye, 1.1); const cx = f.root.position.dot(right), cy = f.root.position.y, [W, H] = sheet.size;
    this.pool.forEach((m, i) => {
      const l = links[i]; m.visible = !!l; if (!l) return; const p = done.get(key(l))!, [x0, y0, x1, y1] = p.part.box, a = where(p, [x0, y1]), b = where(p, [x1, y1]), c = where(p, [x0, y0]);
      const ex = [b[0] - a[0], b[1] - a[1]], ey = [c[0] - a[0], c[1] - a[1]]; m.matrix.set(ex[0], ey[0], 0, a[0] + (ex[0] + ey[0]) / 2 - cx, ex[1], ey[1], 0, a[1] + (ex[1] + ey[1]) / 2 - cy, 0, 0, 1, 0, 0, 0, 0, 1); m.matrixWorldNeedsUpdate = true;
      const [tx, ty, tw, th] = p.part.at, uv = m.geometry.attributes.uv as THREE.BufferAttribute; uv.setXY(0, tx / W, 1 - ty / H); uv.setXY(1, (tx + tw) / W, 1 - ty / H); uv.setXY(2, tx / W, 1 - (ty + th) / H); uv.setXY(3, (tx + tw) / W, 1 - (ty + th) / H); uv.needsUpdate = true;
      m.material.color.setScalar(l[5] ?? 1);
    });
  }
}
