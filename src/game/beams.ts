import * as THREE from 'three';
import { ARENA } from '../core/match';

/** Four coloured beams from the roof, for the men who walk in and for the one who scored. None of them is a light of three.js: one that comes or goes rebuilds the shaders and freezes the picture. They look for their man, then hold him. */
export type Show = 'walkin' | 'goal';
/** Where the beams hang: the four banks of lamps over the far terrace. */
export const RACKS: readonly [x: number, y: number, z: number][] = [[-25, 19, -20.5], [-9, 19, -20.5], [9, 19, -20.5], [25, 19, -20.5]];
/** `wide`: radius on the floor, in metres. `air`: strength of the shaft. `pool`: how many times brighter the floor gets. `hunt`: seconds before they hold him. `apart`: metres from one pool to the next. */
export const BEAM: Record<Show, { wide: number; air: number; pool: number; hunt: number; apart: number }> = { walkin: { wide: 2.4, air: 0.5, pool: 2.4, hunt: 1.65, apart: 3 }, goal: { wide: 2.2, air: 0.34, pool: 1.5, hunt: 0.7, apart: 0.7 } };
/** Every other lamp stays white, or the picture would be of one colour. */
const WHITE = 0xfff0da, RISE = 0.2;
const ease = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };

/** Where beam `i` meets the floor, `t` seconds after the show began. `at`: the man it is looking for. */
export function aim(show: Show, i: number, t: number, at: { x: number; z: number }): { x: number; z: number } {
  const { hunt, apart } = BEAM[show], w = t * 1.5 + i * 1.9, k = ease((t / hunt - 0.35) / 0.65), hold = (from: number, to: number, most: number) => Math.max(-most, Math.min(most, from + (to - from) * k));
  // They meet around him, never on one single point: four pools read as four lamps.
  return { x: hold(RACKS[i][0] * 0.55 + Math.sin(w) * 11, at.x + (i - 1.5) * apart, ARENA.halfX), z: hold(1 + Math.cos(w * 0.8) * (i % 2 ? 9 : -9), at.z, ARENA.halfY) };
}
/** A round beam that comes in at a slant draws an oval: half its length, along which way, for a radius `r`. */
export function oval(from: readonly [number, number, number], to: { x: number; z: number }, r: number): { long: number; turn: number } {
  const dx = to.x - from[0], dz = to.z - from[2]; return { long: r * Math.min(3, Math.hypot(dx, dz, from[1]) / from[1]), turn: Math.atan2(dz, dx) };
}

type Piece = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
/** Two draws in all: the shafts, and their light on the floor. */
export class Beams {
  readonly group = new THREE.Group();
  private readonly shafts = new THREE.InstancedBufferGeometry(); private readonly spots: Record<'from' | 'to' | 'tone' | 'wide', THREE.InstancedBufferAttribute>;
  private readonly floor: Piece; private readonly tint = new THREE.Color(); private show: Show = 'goal'; private color = 0; private t = 0;
  constructor() {
    const n = RACKS.length, base = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true), spot = (name: string, size: number) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); a.setUsage(THREE.DynamicDrawUsage); this.shafts.setAttribute(name, a); return a; };
    this.shafts.index = base.index; this.shafts.setAttribute('position', base.getAttribute('position')); this.shafts.instanceCount = n; this.spots = { from: spot('from', 3), to: spot('to', 3), tone: spot('tone', 3), wide: spot('wide', 1) };
    const air: Piece = new THREE.Mesh(this.shafts, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 from, to, tone; attribute float wide; varying vec3 vTone, vOut, vEye; varying float vDown;
        void main() { vec3 way = normalize(to - from), a = normalize(cross(way, vec3(0.0, 0.0, 1.0))), b = cross(way, a); vDown = 0.5 - position.y;
          vec3 around = a * position.x + b * position.z, p = mix(from, to, vDown) + around * mix(0.35, wide, vDown); vOut = around; vEye = cameraPosition - p; vTone = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
      // Thin at the rim, where the eye looks along the skin of the cone: no edge is ever drawn. It thins out on its way down.
      fragmentShader: 'varying vec3 vTone, vOut, vEye; varying float vDown; void main() { float f = pow(abs(dot(normalize(vOut), normalize(vEye))), 2.2), d = 1.0 - vDown; gl_FragColor = vec4(vTone * f * (0.12 + 0.88 * d * d), 1.0); }',
    }));
    const list = <T>(of: () => T) => Array.from({ length: n }, of);
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.halfX * 2, ARENA.halfY * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
      // What is there times the light: painted lines, wear and the shadows under the men stay readable, as under a lamp. All of it in one draw: two pools drawn one over the other would multiply, and burn.
      blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.OneFactor,
      uniforms: { spot: { value: list(() => new THREE.Vector4()) }, turn: { value: list(() => new THREE.Vector2()) }, tone: { value: list(() => new THREE.Vector3()) } },
      vertexShader: 'varying vec3 vP; void main() { vP = position; vP.y = 0.02; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }',
      fragmentShader: `uniform vec4 spot[${n}]; uniform vec2 turn[${n}]; uniform vec3 tone[${n}]; varying vec3 vP;
        void main() { vec3 light = vec3(0.0);
          for (int i = 0; i < ${n}; i++) { vec2 d = vP.xz - spot[i].xy, q = vec2(d.x * turn[i].x + d.y * turn[i].y, d.y * turn[i].x - d.x * turn[i].y) / spot[i].zw; float r = length(q); light += tone[i] * smoothstep(1.0, 0.6, r) * (0.7 + 0.3 * (1.0 - r)); }
          gl_FragColor = vec4(light, 1.0); }`,
    }));
    air.frustumCulled = this.floor.frustumCulled = false; air.renderOrder = 6; this.floor.renderOrder = 2; this.group.add(air, this.floor); this.group.visible = false;
  }
  start(show: Show, color: number): void { this.show = show; this.color = color; this.t = 0; }
  stop(): void { this.group.visible = false; }
  /** `x`, `z`: the man they are after. `k`: how much of them is on, 0 to 1. */
  update(dt: number, x: number, z: number, k = 1): void {
    this.t += dt; const on = k * Math.min(1, this.t / RISE); this.group.visible = on > 0; if (!on) return;
    const { from, to, tone, wide } = this.spots, { wide: r, air, pool } = BEAM[this.show], c = this.tint, u = this.floor.material.uniforms as { spot: { value: THREE.Vector4[] }; turn: { value: THREE.Vector2[] }; tone: { value: THREE.Vector3[] } };
    RACKS.forEach((p, i) => {
      const q = aim(this.show, i, this.t, { x, z }), { long, turn } = oval(p, q, r); from.setXYZ(i, ...p); to.setXYZ(i, q.x, 0, q.z); wide.setX(i, r);
      c.setHex(i % 2 ? WHITE : this.color); tone.setXYZ(i, c.r * air * on, c.g * air * on, c.b * air * on);
      u.spot.value[i].set(q.x, q.z, long, r); u.turn.value[i].set(Math.cos(turn), Math.sin(turn)); u.tone.value[i].set(c.r, c.g, c.b).multiplyScalar(pool * on);
    });
    for (const a of Object.values(this.spots)) a.needsUpdate = true;
  }
}
