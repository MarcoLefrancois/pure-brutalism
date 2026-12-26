import * as THREE from 'three';
import { BONES } from './body';
import { DIALS, LOOK } from './look-config';

/** One light for each bone of the skeleton (BONES, body.ts), then the stripe over the helmet (from above, the shoulders hide everything else) and the band round it. */
const LIT = BONES.length + 2;
/** The logo on the left shoulder, seen from above: its middle on the body at rest, and half its width. Every body has its shoulder plate there. */
const BADGE = { x: 0.42, z: -0.02, r: 0.14 };
/** Worn by whoever has no logo. */
const BARE = new THREE.DataTexture(new Uint8Array(4), 1, 1); BARE.needsUpdate = true;
/** Where a sculpted man may wear bare steel, and where his plates are painted. Arms are skin and bandages, grey ones included: neither. */
const STEEL: Record<string, number> = { head: 1, neck: 1, chest: 1, spine: 1, hips: 0.6, hand: 0.5, shin: 0.7, foot: 0.4, clav: 0.8 }, PAINT: Record<string, number> = { clav: 1, head: 0.7, leg: 0.6, shin: 0.6 };
/** Small parts, where a full contour would close the gaps between the fingers. */
const SMALL = ['fore', 'hand'];
const perBone = (of: (part: string) => number): string => `float[${BONES.length}](${BONES.map((b) => of(b.replace(/[LR]$/, '')).toFixed(2)).join(', ')})`;

export interface PaintOptions { /** How far longer legs raise the trunk: the logo and the lights are placed on the first skeleton. */ lift?: number; /** The logo on his shoulder. */ badge?: THREE.Texture; rim: number; rimPower?: number }
/** What a figure turns while he plays. One set for each man: the body itself may be shared. */
export interface Paint { rim: { value: THREE.Color }; /** How much each bone is lit by an implant. */ lit: { value: Float32Array }; uHitFlash: { value: number }; pulse: { value: THREE.Color }; /** 1 on a man sculpted from a painting, 0 on a body made in code. */ painted: { value: number }; self: { value: number } }
/** The players: banded light, hard highlights on steel, a neon edge in the colour of the club, and the flash of a blow. */
export function playerPaint({ lift = 0, rim, rimPower = 1, badge }: PaintOptions): { material: THREE.MeshToonMaterial; paint: Paint } {
  const m = new THREE.MeshToonMaterial({ vertexColors: true });
  const paint: Paint = { rim: { value: new THREE.Color(rim).multiplyScalar(rimPower) }, lit: { value: new Float32Array(LIT) }, uHitFlash: { value: 0 }, pulse: { value: new THREE.Color(0) }, painted: { value: 0 }, self: { value: 0 } };
  m.onBeforeCompile = (s) => {
    const { bands, edges, rimFrom, steelLook, gloss, flashColour } = DIALS;
    Object.assign(s.uniforms, { rimColor: paint.rim, lit: paint.lit, uHitFlash: paint.uHitFlash, pulse: paint.pulse, painted: paint.painted, self: paint.self, bands, edges, rimFrom, steelLook, gloss, flashColour, lift: { value: lift }, badge: { value: badge ?? BARE } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute float glow; varying float vGlow; varying vec3 vRest; varying float vLit; varying float vTop; varying vec2 vPlate; uniform float lift; uniform float lit[${LIT}];
        const float STEEL[${BONES.length}] = ${perBone((b) => STEEL[b] ?? 0)}; const float PAINT[${BONES.length}] = ${perBone((b) => PAINT[b] ?? 0)};`)
      .replace('#include <color_vertex>', `#include <color_vertex>
        vGlow = glow; vRest = position - vec3(0.0, lift, 0.0); vTop = normal.y; vLit = 0.0; vPlate = vec2(0.0);
        #ifdef USE_SKINNING
        for (int i = 0; i < 4; i++) { int b = int(skinIndex[i]); vLit += skinWeight[i] * lit[b]; vPlate += skinWeight[i] * vec2(STEEL[b], PAINT[b]); }
        #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform vec3 rimColor, pulse, flashColour; uniform float uHitFlash, painted, self, rimFrom, gloss; uniform vec4 steelLook; uniform sampler2D badge; uniform float lit[${LIT}];
        varying float vGlow; varying vec3 vRest; varying float vLit; varying float vTop; varying vec2 vPlate;
        float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float cloud(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`)
      // Three bands instead of a ramp in a texture: their edges can be moved, and stay one pixel soft at any distance.
      .replace('#include <gradientmap_pars_fragment>', `uniform vec3 bands; uniform vec2 edges;
        vec3 getGradientIrradiance(vec3 normal, vec3 lightDirection) {
          float turned = dot(normal, lightDirection), soft = max(fwidth(turned), 0.004);
          return vec3(mix(mix(bands.x, bands.y, smoothstep(edges.x - soft, edges.x + soft, turned)), bands.z, smoothstep(edges.y - soft, edges.y + soft, turned)));
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (vGlow < -0.1) {
          // Seven years of matches: grime in broad stains, chips where the paint went, long scratches.
          float grime = cloud(vRest * 13.0), chip = cloud(vRest * vec3(80.0, 48.0, 80.0) + 9.0), cut = cloud(vec3(vRest.x * 60.0 + vRest.y * 46.0, vRest.y * 7.0 - vRest.x * 5.0, vRest.z * 9.0));
          diffuseColor.rgb *= 0.72 + 0.46 * grime;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.075, 0.04), 0.6 * smoothstep(0.76, 0.82, chip) * smoothstep(0.45, 0.6, grime));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.05, 0.05), 0.75 * smoothstep(0.82, 0.86, cut));
        }
        // On a painting, steel is what is grey and not black, where a man wears plates.
        float most = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), least = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
        float steel = painted * vPlate.x * smoothstep(steelLook.z + 0.1, steelLook.z - 0.1, (most - least) / max(most, 0.001)) * smoothstep(steelLook.w * 0.5, steelLook.w * 1.5, most);
        // Read from above: ahead of him is the top of the logo. Always sampled, so that its mipmaps hold.
        vec2 spot = (vRest.xz - vec2(${BADGE.x}, ${BADGE.z})) / ${BADGE.r}; vec4 logo = texture2D(badge, vec2(0.5 - spot.x * 0.5, 0.5 + spot.y * 0.5));
        float worn = vRest.y > 1.5 && vTop > 0.1 && dot(spot, spot) < 1.0 ? logo.a : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, logo.rgb, worn); steel *= 1.0 - worn;`)
      .replace('#include <emissivemap_fragment>', `vec3 eye = normalize(vViewPosition); float facing = max(dot(normal, eye), 0.0), edge = 1.0 - facing;
        // What a polished plate shows of a dark hall: a black band where it reflects the horizon.
        float level = 2.0 * facing * normal.y - eye.y, wide = max(fwidth(level), 0.01);
        diffuseColor.rgb *= 1.0 - steel * steelLook.y * smoothstep(-0.32 - wide, -0.32 + wide, level) * smoothstep(-0.02 + wide, -0.02 - wide, level);
        totalEmissiveRadiance += diffuseColor.rgb * self * (1.0 - 0.6 * smoothstep(0.25, 0.55, most)) + pulse * mix(vec3(1.0), diffuseColor.rgb * 1.6, painted);
        // A painting lights itself: not through the logo.
        totalEmissiveRadiance = mix(totalEmissiveRadiance, logo.rgb * 0.45, worn);
        // One hard step, one pixel soft: a line of neon inside the black one, never a haze.
        float side = smoothstep(-0.25, 0.5, normal.y * 0.8 + abs(normal.x) * 0.55), soft = max(fwidth(edge), 0.004), cutout = smoothstep(rimFrom - soft, rimFrom + soft, edge);
        totalEmissiveRadiance += rimColor * cutout * side;
        totalEmissiveRadiance += diffuseColor.rgb * max(vGlow, 0.0) * 2.6;
        float crest = max(lit[${LIT - 2}] * step(1.8, vRest.y) * smoothstep(0.075, 0.062, abs(vRest.x)), lit[${LIT - 1}] * smoothstep(0.045, 0.036, abs(vRest.y - 1.95))); diffuseColor.rgb *= 1.0 - 0.9 * max(crest, min(1.0, vLit) * 0.6);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.36, 0.0) * 1.15, crest);
        if (vLit > 0.01) { float band = smoothstep(0.30, 0.40, abs(fract(vRest.y * 9.0) - 0.5)); totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.34, 0.0) * (0.22 + 0.85 * band), min(1.0, vLit) * (0.35 + 0.6 * band)); }
        // One hard highlight, as a brush would leave it: wide on bare steel with its thinner echo, thin on paint.
        float hit = dot(normal, normalize(vec3(-0.38, 0.6, 0.7))), coat = painted * vPlate.y * (1.0 - steel) * (1.0 - worn);
        totalEmissiveRadiance += (vGlow < -0.75 ? vec3(0.3, 0.31, 0.32) * smoothstep(0.86, 0.9, hit) : vGlow < -0.1 ? diffuseColor.rgb * 0.5 * smoothstep(0.93, 0.95, hit) : vec3(0.0));
        // White paint is as bright as it gets: a highlight on top of it would only make a halo.
        totalEmissiveRadiance += (diffuseColor.rgb + 0.05) * (1.0 - smoothstep(0.25, 0.55, most)) * (steel * steelLook.x * (smoothstep(0.86, 0.88, hit) + 0.5 * smoothstep(0.7, 0.72, hit) * smoothstep(0.8, 0.78, hit)) + coat * gloss * smoothstep(0.93, 0.95, hit));`)
      // Last, over everything he wears: multiplied by his paint, a flash would stay dark on dark armour.
      .replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, flashColour, uHitFlash);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'player';
  return { material: m, paint };
}
/** A painting takes the place of the plain colours. */
export function wearPainting(m: THREE.MeshToonMaterial, paint: Paint): void { m.color.setScalar(LOOK.painted.tint); paint.painted.value = 1; paint.self.value = LOOK.painted.self; }

/** The black contour of a player: the same body pushed out and drawn inside out, as thick on the picture from afar as up close. */
export const outline = new THREE.MeshBasicMaterial({ color: 0x050608, side: THREE.BackSide });
outline.onBeforeCompile = (s) => {
  s.uniforms.outline = DIALS.outline; s.uniforms.view = DIALS.view;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 hull; uniform vec4 outline; uniform float view; const float SMALL[${BONES.length}] = ${perBone((b) => +SMALL.includes(b))};`)
    // Sizes are in metres on the pitch: the body is scaled, so its own units are divided by that scale. A fourth number thins small parts; without one, WebGL reads 1.
    .replace('#include <begin_vertex>', `float away = -(modelViewMatrix * vec4(position, 1.0)).z, thick = clamp(away * view * outline.x, outline.y, outline.z) / length(modelMatrix[1].xyz);
        #ifdef USE_SKINNING
        thick *= mix(1.0, outline.w, SMALL[int(skinIndex.x)]);
        #endif
        vec3 transformed = position + hull.xyz * hull.w * thick;`);
};
outline.customProgramCacheKey = () => 'outline';
