import * as THREE from 'three';
import { ARENA } from '../core/match';

/** On trial (`lights.html`): coloured beams, and what neon leaves on the floor. None of it is a light of three.js: one that comes or goes rebuilds the shaders and freezes the picture. On the Intel chip of 2026-12-30 four real ones cost about the same, light the men too, and draw no shaft. */
export type Show = 'walkin' | 'goal' | 'play';
/** Where the beams hang: the four banks of lamps over the far terrace. */
export const RACKS: readonly [x: number, y: number, z: number][] = [[-25, 19, -20.5], [-9, 19, -20.5], [9, 19, -20.5], [25, 19, -20.5]];
/** `wide`: radius on the floor, in metres. `air`: strength of the shaft. `pool`: how many times brighter the floor gets. */
export const BEAM: Record<Show, { wide: number; air: number; pool: number }> = { walkin: { wide: 2.4, air: 0.5, pool: 2.4 }, goal: { wide: 2.2, air: 0.34, pool: 1.5 }, play: { wide: 3, air: 0.1, pool: 1.2 } };
/** `strip`: under the lamps of the walls. `goal`: in front of each goal. `sign`: the name of the hall, seen in the steel. */
export const NEON = { strip: 1.6, goal: 3, sign: 0.55 };
/** Seconds the beams look for their man before they hold him. In play they only wander. */
export const HUNT: Record<Exclude<Show, 'play'>, number> = { walkin: 2.6, goal: 0.7 };
const ease = (v: number) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };

/** Where beam `i` meets the floor, `t` seconds after the show began. `at`: the man it is looking for. */
export function aim(show: Show, i: number, t: number, at: { x: number; z: number }): { x: number; z: number } {
  const slow = show === 'play' ? 0.35 : 1.5, side = i % 2 ? 1 : -1, w = t * slow + i * 1.9;
  const x = RACKS[i][0] * 0.55 + Math.sin(w) * 11, z = 1 + Math.cos(w * 0.8) * 9 * side, k = show === 'play' ? 0 : ease((t - HUNT[show] * 0.35) / (HUNT[show] * 0.65));
  // They meet around him, never on one single point: four pools read as four lamps.
  const spread = show === 'walkin' ? (i - 1.5) * 3 : (i - 1.5) * 0.7; const tx = at.x + spread, hold = (a: number, b: number) => a + (b - a) * k;
  return { x: Math.max(-ARENA.halfX, Math.min(ARENA.halfX, hold(x, tx))), z: Math.max(-ARENA.halfY, Math.min(ARENA.halfY, hold(z, at.z))) };
}
/** A round beam that comes in at a slant draws an oval: half its length, along which way, for a radius `r`. */
export function oval(from: readonly [number, number, number], to: { x: number; z: number }, r: number): { long: number; turn: number } {
  const dx = to.x - from[0], dz = to.z - from[2], flat = Math.hypot(dx, dz); return { long: r * Math.min(3, Math.hypot(flat, from[1]) / from[1]), turn: Math.atan2(dz, dx) };
}

const instanced = (n: number, sizes: Record<string, number>, base: THREE.BufferGeometry) => {
  const g = new THREE.InstancedBufferGeometry(), a: Record<string, THREE.InstancedBufferAttribute> = {}; g.index = base.index; g.setAttribute('position', base.getAttribute('position')); g.instanceCount = n;
  for (const [name, size] of Object.entries(sizes)) { a[name] = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); a[name].setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a[name]); } return { g, a };
};
const ON_FLOOR = 'varying vec3 vP; void main() { vP = position; vP.y = 0.02; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }';
const piece = <M extends THREE.Material>(g: THREE.BufferGeometry, m: M, order: number) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = order; return o; };

type Floor = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
/** Three draws in all: the shafts, the light on the floor, the sign in the steel. */
export class FloorLights {
  readonly group = new THREE.Group();
  private readonly shafts = instanced(RACKS.length, { from: 3, to: 3, tone: 3, wide: 1 }, new THREE.CylinderGeometry(1, 1, 1, 28, 1, true));
  private readonly air: THREE.Mesh; private readonly ground: Floor; private readonly mirror: Floor;
  private readonly tint = new THREE.Color(); beams = true; neon = true;
  /** `sign`: the lit name of the hall, a flat rectangle that faces the pitch. */
  constructor(private readonly sign: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>) {
    this.air = piece(this.shafts.g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 from, to, tone; attribute float wide; varying vec3 vTone, vOut, vEye; varying float vDown;
        void main() { vec3 way = normalize(to - from), a = normalize(cross(way, vec3(0.0, 0.0, 1.0))), b = cross(way, a); vDown = 0.5 - position.y;
          vec3 around = a * position.x + b * position.z, p = mix(from, to, vDown) + around * mix(0.35, wide, vDown); vOut = around; vEye = cameraPosition - p; vTone = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
      // Thin at the rim, where the eye looks along the skin of the cone: no edge is ever drawn. It thins out on its way down.
      fragmentShader: 'varying vec3 vTone, vOut, vEye; varying float vDown; void main() { float f = pow(abs(dot(normalize(vOut), normalize(vEye))), 2.2), d = 1.0 - vDown; gl_FragColor = vec4(vTone * f * (0.12 + 0.88 * d * d), 1.0); }',
    }), 6);
    const n = RACKS.length, list = <T>(of: () => T) => Array.from({ length: n }, of), flat = new THREE.PlaneGeometry(ARENA.halfX * 2, ARENA.halfY * 2).rotateX(-Math.PI / 2);
    this.ground = piece(flat, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
      // What is there times the light: painted lines, wear and the shadows under the men stay readable, as under a lamp. All of it in one draw: two pools drawn one over the other would multiply, and burn.
      blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.OneFactor,
      uniforms: { spot: { value: list(() => new THREE.Vector4()) }, turn: { value: list(() => new THREE.Vector2()) }, tone: { value: list(() => new THREE.Vector3()) }, strip: { value: new THREE.Vector3() }, left: { value: new THREE.Vector3() }, right: { value: new THREE.Vector3() } },
      vertexShader: ON_FLOOR,
      fragmentShader: `uniform vec4 spot[${n}]; uniform vec2 turn[${n}]; uniform vec3 tone[${n}], strip, left, right; varying vec3 vP;
        float near_(float d, float reach) { float k = max(0.0, 1.0 - d / reach); return k * k * k; }
        void main() { vec3 light = strip * near_(${ARENA.halfY.toFixed(1)} - abs(vP.z), 5.0) + (vP.x < 0.0 ? left : right) * near_(length(vec2(${ARENA.halfX.toFixed(1)} - abs(vP.x), max(0.0, abs(vP.z) - 3.6))), 8.0);
          for (int i = 0; i < ${n}; i++) { vec2 d = vP.xz - spot[i].xy, q = vec2(d.x * turn[i].x + d.y * turn[i].y, d.y * turn[i].x - d.x * turn[i].y) / spot[i].zw; float r = length(q); light += tone[i] * smoothstep(1.0, 0.6, r) * (0.7 + 0.3 * (1.0 - r)); }
          gl_FragColor = vec4(light, 1.0); }`,
    }), 2);
    const { width, height } = sign.geometry.parameters;
    this.mirror = piece(flat, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, blending: THREE.AdditiveBlending,
      uniforms: { art: { value: sign.material.map }, at: { value: sign.position }, size: { value: new THREE.Vector2(width, height) }, power: { value: 0 }, rough: { value: 0.6 } },
      vertexShader: ON_FLOOR,
      // The floor is one flat mirror and the sign one flat rectangle: where the bounced look meets it is a division, not a second drawing of the arena.
      fragmentShader: `uniform sampler2D art; uniform vec3 at; uniform vec2 size; uniform float power, rough; varying vec3 vP;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float cloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        void main() { vec3 look = normalize(vP - cameraPosition); look.y = -look.y; if (look.z > -0.01) discard;
          float far = (at.z - vP.z) / look.z; vec2 uv = ((vP + look * far).xy - at.xy) / size + 0.5; float soft = rough * 1.5;
          if (uv.x < -0.1 || uv.x > 1.1 || uv.y < -soft - 0.4 || uv.y > soft + 1.4) discard;
          // Steel that is not polished smears a lamp up and down, hardly sideways.
          vec3 sum = vec3(0.0); float all = 0.0; for (int i = -5; i <= 5; i++) { float k = float(i) / 5.0, w = 1.0 - 0.75 * k * k; vec2 q = uv + vec2(0.0, k * soft); float in_ = smoothstep(-0.12, 0.08, q.y) * smoothstep(1.12, 0.92, q.y); sum += w * in_ * textureLod(art, vec2(q.x, clamp(q.y, 0.0, 1.0)), 2.0 + rough * 5.5).rgb; all += w; }
          float side = smoothstep(-0.02, 0.06, uv.x) * smoothstep(1.02, 0.94, uv.x), wet = 0.35 + 0.65 * smoothstep(0.3, 0.7, 0.65 * cloud(vP.xz * 0.45) + 0.35 * cloud(vP.xz * 1.7));
          gl_FragColor = vec4(sum / all * side * wet * power, 1.0); }`,
    }), 3);
    this.group.add(this.air, this.ground, this.mirror);
  }
  /** One image. `tones`: the colours of the beams, in turn. `sides`: left goal, right goal. `gloss`: how rough the floor is. `k`: how much of the show is on, 0 to 1. */
  update(show: Show, t: number, at: { x: number; z: number }, tones: readonly number[], sides: readonly [number, number], amber: number, gloss: number, k = 1): void {
    const { from, to, tone, wide } = this.shafts.a, g = this.ground.material.uniforms, { wide: r, air, pool: bright } = BEAM[show], c = this.tint, on = this.beams ? k : 0;
    RACKS.forEach((p, i) => {
      const q = aim(show, i, t, at), { long, turn } = oval(p, q, r); from.setXYZ(i, ...p); to.setXYZ(i, q.x, 0, q.z); wide.setX(i, r);
      c.setHex(tones[i % tones.length]); tone.setXYZ(i, c.r * air * on, c.g * air * on, c.b * air * on);
      (g.spot.value as THREE.Vector4[])[i].set(q.x, q.z, long, r); (g.turn.value as THREE.Vector2[])[i].set(Math.cos(turn), Math.sin(turn)); (g.tone.value as THREE.Vector3[])[i].set(c.r, c.g, c.b).multiplyScalar(bright * on);
    });
    for (const [to3, hex, power] of [[g.strip, amber, NEON.strip], [g.left, sides[0], NEON.goal], [g.right, sides[1], NEON.goal]] as const) { c.setHex(hex); (to3.value as THREE.Vector3).set(c.r, c.g, c.b).multiplyScalar(this.neon ? power : 0); }
    for (const a of Object.values(this.shafts.a)) a.needsUpdate = true;
    this.air.visible = on > 0; this.ground.visible = on > 0 || this.neon; const u = this.mirror.material.uniforms; this.mirror.visible = this.neon && this.sign.visible; u.art.value = this.sign.material.map; u.rough.value = gloss; u.power.value = NEON.sign;
  }
}
