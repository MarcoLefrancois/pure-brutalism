import * as THREE from 'three';
import { ARENA } from '../core/match';

/** The floor remembers the match: a coarse map of where boots went and bodies fell, 0 untouched, 1 ruined. */
export class Wear {
  static readonly W = 64; static readonly H = 36;
  readonly map = new Float32Array(Wear.W * Wear.H);
  private readonly bytes = new Uint8Array(Wear.W * Wear.H); private stale = 0;
  readonly texture = new THREE.DataTexture(this.bytes, Wear.W, Wear.H, THREE.RedFormat);
  constructor() { this.texture.magFilter = this.texture.minFilter = THREE.LinearFilter; this.texture.unpackAlignment = 1; }
  /** Something heavy at this place: `r` metres around it suffer, less towards the edge. */
  hit(x: number, z: number, much: number, r: number): void {
    const sx = (ARENA.halfX * 2) / Wear.W, sz = (ARENA.halfY * 2) / Wear.H;
    const i0 = Math.max(0, Math.floor((x - r + ARENA.halfX) / sx)), i1 = Math.min(Wear.W - 1, Math.floor((x + r + ARENA.halfX) / sx)), j0 = Math.max(0, Math.floor((ARENA.halfY - z - r) / sz)), j1 = Math.min(Wear.H - 1, Math.floor((ARENA.halfY - z + r) / sz));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot((i + 0.5) * sx - ARENA.halfX - x, ARENA.halfY - (j + 0.5) * sz - z) / r; if (d < 1) { const k = j * Wear.W + i; this.map[k] = Math.min(1, this.map[k] + much * (1 - d * d)); }
    }
  }
  /** One tick of play: the whole floor ages a little, more under the men who move. */
  tread(men: readonly { x: number; y: number; vx: number; vy: number; out?: unknown }[]): void {
    for (let k = 0; k < this.map.length; k++) this.map[k] = Math.min(1, this.map[k] + AGE);
    for (const p of men) if (!p.out) this.hit(p.x, p.y, STEP * Math.min(1, Math.hypot(p.vx, p.vy) / 8), 1.6);
    if (++this.stale >= 15) this.show();
  }
  /** Every match starts on a floor just repainted; the title keeps an old one. */
  reset(level = 0): void { this.map.fill(level); this.show(); }
  private show(): void { this.stale = 0; for (let k = 0; k < this.map.length; k++) this.bytes[k] = Math.round(this.map[k] * 255); this.texture.needsUpdate = true; }
}
/** Two halves of 90 seconds: age alone brings the floor to about a third. */
const AGE = 0.32 / (180 * 60), STEP = 0.0015;

/** Shows the worn paint through the fresh one, in patches that grow, and polishes the steel where the paint has gone. */
export function weather(m: THREE.MeshStandardMaterial, wear: Wear, worn: { value: THREE.Texture }): void {
  m.onBeforeCompile = (s) => {
    s.uniforms.wornMap = worn; s.uniforms.wearMap = { value: wear.texture };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D wornMap, wearMap; float worn = 0.0;
      float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float wCloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(wHash(i), wHash(i + vec2(1, 0)), f.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 at = vMapUv * vec2(60.0, 34.0); float grain = 0.55 * wCloud(at * 0.55) + 0.3 * wCloud(at * 1.9) + 0.15 * wCloud(at * 7.0);
        worn = smoothstep(grain - 0.02, grain + 0.16, texture2D(wearMap, vMapUv).r * 1.12 - 0.08);
        diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(wornMap, vMapUv).rgb, worn); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n      roughnessFactor -= 0.14 * worn;')
      // A tube goes out in patches, where its line has worn away.
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n      totalEmissiveRadiance *= 1.0 - 0.55 * worn;');
  };
}
