import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { Finish, Glow } from '../src/game/glow';

/** A renderer that draws nothing, and notes where each pass wanted to draw. */
function pretend() {
  const drawn: (THREE.WebGLRenderTarget | null)[] = []; let at: THREE.WebGLRenderTarget | null = null;
  const r = {
    autoClear: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15, outputColorSpace: THREE.SRGBColorSpace,
    getClearColor: (c: THREE.Color) => c, getClearAlpha: () => 1, setClearColor() {}, clear() {},
    setRenderTarget(t: THREE.WebGLRenderTarget | null) { at = t; }, render() { drawn.push(at); },
  };
  return { r: r as unknown as THREE.WebGLRenderer, drawn };
}
const picture = () => new THREE.WebGLRenderTarget(4, 4, { samples: 4 });

describe('The glow', () => {
  it('never paints back into the picture: the chip would merge its four samples twice', () => {
    const { r, drawn } = pretend(), glow = new Glow(0.34, 0.5, 0.95), read = picture(); glow.render(r, picture(), read, 0, false);
    expect(drawn).not.toContain(read);
  });
  it('still makes its own picture: the bright parts, five blurs both ways, and their sum', () => {
    const { r, drawn } = pretend(), glow = new Glow(0.34, 0.5, 0.95); glow.render(r, picture(), picture(), 0, false);
    expect(drawn).toHaveLength(12); expect(drawn.at(-1)!.texture).toBe(glow.picture);
  });
});
describe('The last pass', () => {
  it('adds the glow before the tone mapping', () => {
    const code = new Finish(new Glow(0.34, 0.5, 0.95)).material.fragmentShader, add = code.indexOf('texture2D( tGlow, vUv )');
    expect(add).toBeGreaterThan(-1); expect(add).toBeLessThan(code.indexOf('ACESFilmicToneMapping'));
  });
  it('reads the glow of this image', () => {
    const { r } = pretend(), glow = new Glow(0.34, 0.5, 0.95), last = new Finish(glow); last.render(r, picture(), picture(), 0, false);
    expect(last.uniforms.tGlow.value).toBe(glow.picture);
  });
  it('shows no old glow once it is off, and finds it again', () => {
    const { r } = pretend(), glow = new Glow(0.34, 0.5, 0.95), last = new Finish(glow), show = () => { last.render(r, picture(), picture(), 0, false); return last.uniforms.tGlow.value; };
    show(); glow.enabled = false; const off = show() as THREE.DataTexture; expect(off).not.toBe(glow.picture); expect([...off.image.data!].slice(0, 3)).toEqual([0, 0, 0]);
    glow.enabled = true; expect(show()).toBe(glow.picture);
  });
});
