import type * as THREE from 'three';
import { DIALS } from './look-config';

/** Moves each piece of an instanced mesh by whole cells of a coarse grid, as an arcade board would. Only its place is rounded: its shape stays whole, and the rest of the picture stays fine. */
export function snapped<M extends THREE.Material>(m: M): M {
  m.onBeforeCompile = (s) => {
    s.uniforms.grid = DIALS.grid;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 grid;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 middle = projectionMatrix * modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); vec2 cell = middle.xy / middle.w * grid * 0.5;
        gl_Position.xy += (floor(cell) + 0.5 - cell) / (grid * 0.5) * gl_Position.w;`);
  };
  m.customProgramCacheKey = () => 'snapped';
  return m;
}
