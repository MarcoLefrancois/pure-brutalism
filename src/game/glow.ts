import * as THREE from 'three';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/** The glow, left in a picture of its own. Three.js paints it back into the scene, which holds four samples per pixel: the chip then merges them all a second time. */
export class Glow extends UnrealBloomPass {
  constructor(strength: number, radius: number, threshold: number) {
    super(new THREE.Vector2(4, 4), strength, radius, threshold);
    // Its last step is the only one drawn with `blendMaterial`.
    const quad = (this as unknown as { _fsQuad: FullScreenQuad })._fsQuad, draw = quad.render.bind(quad);
    quad.render = (r) => { if (quad.material !== this.blendMaterial) draw(r); };
  }
  get picture(): THREE.Texture { return this.renderTargetsHorizontal[0].texture; }
}

const READ = 'gl_FragColor = texture2D( tDiffuse, vUv );';
/** The last pass, tone mapping and colours, which adds the glow on its way. */
export class Finish extends OutputPass {
  /** Once the glow is off, its last picture is still there: black is read instead. */
  private readonly none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  constructor(private readonly glow: Glow) {
    super(); this.none.needsUpdate = true; this.uniforms.tGlow = { value: this.none };
    const code = this.material.fragmentShader; if (!code.includes(READ)) throw new Error('Three.js has changed its last pass: the glow has nowhere to go.');
    this.material.fragmentShader = code.replace('uniform sampler2D tDiffuse;', 'uniform sampler2D tDiffuse; uniform sampler2D tGlow;').replace(READ, `${READ} gl_FragColor.rgb += texture2D( tGlow, vUv ).rgb;`);
  }
  override render(...a: Parameters<OutputPass['render']>): void { this.uniforms.tGlow.value = this.glow.enabled ? this.glow.picture : this.none; super.render(...a); }
}
