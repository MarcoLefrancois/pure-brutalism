import * as THREE from 'three';
import type { Air } from './houses';

/** What comes down from the roof, or goes up to it: drizzle through the girders, frost, sparks, dust. Two draws at most, moved by the graphics card.
 *  This is also what tells the arenas apart from right above the pitch, where no wall is in the picture. */
type Kind = NonNullable<Air['falls']>;
interface Way { tint: number; much: number; /** Metres a second, down. */ speed: number; drift: number; size: number; sway: number }
const WAYS: Record<Kind, Way> = {
  rain: { tint: 0xa8d8d4, much: 0.3, speed: 21, drift: 2.4, size: 0, sway: 0 }, frost: { tint: 0xe4f6ff, much: 0.55, speed: 0.9, drift: 0.7, size: 0.13, sway: 1 },
  embers: { tint: 0xff8c2a, much: 0.95, speed: -2.3, drift: 0.5, size: 0.12, sway: 0.8 }, dust: { tint: 0xcfd2d4, much: 0.2, speed: 0.7, drift: 0.2, size: 0.15, sway: 0.5 },
};
const MOTES = 260, DROPS = 340, ROOM = new THREE.Vector3(70, 20, 44);
/** Where everything is: a place drawn once, carried by the clock, and back to the top. */
const CARRY = `uniform float clock, speed, drift, sway; uniform vec3 room; attribute vec3 seed;
  vec3 carried(float ago) { float t = clock - ago, y = mod(seed.y * room.y - t * speed * (0.75 + 0.5 * seed.x), room.y); vec3 p = vec3((seed.x - 0.5) * room.x, y, (seed.z - 0.5) * room.z);
    p.x += (room.y - y) * drift / max(abs(speed), 1.0) + sway * sin(t * 0.7 + seed.z * 40.0); p.z += sway * cos(t * 0.5 + seed.x * 40.0); return p; }`;
export class Falls {
  readonly group = new THREE.Group();
  private readonly shared = { clock: { value: 0 }, speed: { value: 1 }, drift: { value: 0 }, sway: { value: 0 }, room: { value: ROOM }, tint: { value: new THREE.Color() }, much: { value: 0 }, size: { value: 0.1 }, scale: { value: 800 }, rings: { value: 0 } };
  private readonly motes: THREE.Points; private readonly drops: THREE.LineSegments;
  constructor() {
    const plain = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.shared };
    const seeds = (n: number, twice: boolean) => { const g = new THREE.BufferGeometry(), k = twice ? 2 : 1, seed = new Float32Array(n * k * 3), end = new Float32Array(n * k); let r = 907; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const s = [rnd(), rnd(), rnd()]; for (let q = 0; q < k; q++) { seed.set(s, (i * k + q) * 3); end[i * k + q] = q; } } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * k * 3), 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 3)); g.setAttribute('end', new THREE.BufferAttribute(end, 1)); return g; };
    // A mote is a soft dot. Under rain, the same dots are rings opening on the floor.
    this.motes = new THREE.Points(seeds(MOTES, false), new THREE.ShaderMaterial({ ...plain,
      vertexShader: `${CARRY} uniform float size, scale, rings; varying float fade; void main() { vec3 p = carried(0.0); float s = size; fade = 0.55 + 0.45 * seed.z;
        if (rings > 0.5) { float age = fract(clock * 1.7 + seed.y * 9.0), turn = floor(clock * 1.7 + seed.y * 9.0); p = vec3((fract(seed.x + turn * 0.37) - 0.5) * 60.0, 0.04, (fract(seed.z + turn * 0.61) - 0.5) * 34.0); s = 0.12 + 0.5 * age; fade = (1.0 - age) * 0.8; }
        vec4 v = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = clamp(s * scale / -v.z, 1.5, 40.0); }`,
      fragmentShader: 'uniform vec3 tint; uniform float much, rings; varying float fade; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, a = rings > 0.5 ? smoothstep(0.62, 0.8, d) * smoothstep(1.0, 0.86, d) : smoothstep(1.0, 0.2, d); gl_FragColor = vec4(tint * a * fade * much, 1.0); }' }));
    this.drops = new THREE.LineSegments(seeds(DROPS, true), new THREE.ShaderMaterial({ ...plain,
      vertexShader: `${CARRY} attribute float end; varying float fade; void main() { vec3 p = carried(0.0); p.x += end * 0.09; p.y += end * 0.8; fade = 1.0 - end * 0.8; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: 'uniform vec3 tint; uniform float much; varying float fade; void main() { gl_FragColor = vec4(tint * fade * much, 1.0); }' }));
    this.motes.frustumCulled = this.drops.frustumCulled = false; this.group.add(this.motes, this.drops); this.set(undefined);
  }
  set(kind: Kind | undefined): void {
    this.group.visible = !!kind; if (!kind) return; const w = WAYS[kind], u = this.shared, wet = kind === 'rain';
    u.speed.value = w.speed; u.drift.value = w.drift; u.sway.value = w.sway; u.size.value = w.size; u.much.value = w.much; u.tint.value.setHex(w.tint); u.rings.value = +wet; this.drops.visible = wet;
  }
  /** `tall`: height of the picture in pixels, `fov` of the lens: a mote keeps its size in metres. */
  update(dt: number, tall: number, fov: number): void { this.shared.clock.value = (this.shared.clock.value + dt) % 3600; this.shared.scale.value = tall / (2 * Math.tan((fov * Math.PI) / 360)); }
}
