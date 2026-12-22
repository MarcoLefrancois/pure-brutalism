import * as THREE from 'three';

/** The name of the game, poured in concrete. Each letter is a small building on a 4 x 5 grid. */
const GLYPH: Record<string, string> = {
  P: '####|#..#|####|#...|#...', U: '#..#|#..#|#..#|#..#|####', R: '####|#..#|###.|#..#|#..#', E: '####|#...|###.|#...|####',
  B: '####|#..#|###.|#..#|####', T: '###|.#.|.#.|.#.|.#.', A: '####|#..#|####|#..#|#..#', L: '#...|#...|#...|#...|####', I: '#|#|#|#|#', S: '####|#...|####|...#|####', M: '#####|#.#.#|#.#.#|#.#.#|#.#.#',
};
/** Letters that need a cut corner to be read: outer contour first, then the holes. */
const HOLE: [number, number][] = [[1.1, 2.75], [2.9, 2.75], [2.9, 4], [1.1, 4]];
const CUT: Record<string, [number, number][][]> = {
  P: [[[0, 0], [1.1, 0], [1.1, 1.7], [3.3, 1.7], [4, 2.4], [4, 4.3], [3.3, 5], [0, 5]], HOLE],
  R: [[[0, 0], [1.1, 0], [1.1, 1.7], [1.55, 1.7], [2.7, 0], [4, 0], [2.95, 1.75], [4, 2.5], [4, 4.3], [3.3, 5], [0, 5]], HOLE],
  B: [[[0, 0], [3.4, 0], [4, 0.6], [4, 2.05], [3.5, 2.55], [4, 3.05], [4, 4.4], [3.4, 5], [0, 5]], [[1.1, 0.95], [2.9, 0.95], [2.9, 2.05], [1.1, 2.05]], [[1.1, 3.05], [2.9, 3.05], [2.9, 4.05], [1.1, 4.05]]],
};
const points = (l: [number, number][]) => l.map((q) => new THREE.Vector2(...q));
function cut([outer, ...holes]: [number, number][][]): THREE.Shape[] { const s = new THREE.Shape(points(outer)); holes.forEach((h) => s.holes.push(new THREE.Path(points(h)))); return [s]; }
/** Traces the outline of a glyph, so that a letter is one block with no inner seams. */
function outline(rows: string[]): THREE.Shape[] {
  const h = rows.length, on = (x: number, y: number) => rows[h - 1 - y]?.[x] === '#', next = new Map<string, [number, number][]>();
  const edge = (a: [number, number], b: [number, number]) => { const k = a.join(); next.set(k, [...(next.get(k) ?? []), b]); };
  for (let y = 0; y < h; y++) for (let x = 0; x < rows[0].length; x++) if (on(x, y)) {
    if (!on(x, y - 1)) edge([x, y], [x + 1, y]); if (!on(x + 1, y)) edge([x + 1, y], [x + 1, y + 1]);
    if (!on(x, y + 1)) edge([x + 1, y + 1], [x, y + 1]); if (!on(x - 1, y)) edge([x, y + 1], [x, y]);
  }
  const loops: THREE.Vector2[][] = [];
  while (next.size) {
    const start = next.keys().next().value as string; let at = start; const pts: THREE.Vector2[] = [];
    do { const o = next.get(at)!, to = o.pop()!; if (!o.length) next.delete(at); pts.push(new THREE.Vector2(...(at.split(',').map(Number) as [number, number]))); at = to.join(); } while (at !== start && next.has(at));
    loops.push(pts);
  }
  const solid = loops.filter((l) => THREE.ShapeUtils.area(l) > 0).map((l) => new THREE.Shape(l));
  loops.filter((l) => THREE.ShapeUtils.area(l) < 0).forEach((l) => solid[0].holes.push(new THREE.Path(l)));
  return solid;
}
function word(text: string, depth: number, face: THREE.Material, side: THREE.Material): THREE.Group {
  const g = new THREE.Group(); let x = 0;
  for (const ch of text) {
    const rows = GLYPH[ch].split('|'), geo = new THREE.ExtrudeGeometry(CUT[ch] ? cut(CUT[ch]) : outline(rows), { depth, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.045, bevelSegments: 1 });
    const m = new THREE.Mesh(geo, [face, side]); m.position.x = x; m.castShadow = m.receiveShadow = true; g.add(m); x += rows[0].length + 0.42;
  }
  g.userData.width = x - 0.42; return g;
}
/** Two storeys: PURE on top, BRUTALISM below, both cut to the same width. */
export function monument(texture: THREE.Texture, width: number): THREE.Group {
  const face = new THREE.MeshStandardMaterial({ map: texture, color: 0xffffff, roughness: 0.92, emissive: 0xffe3bd, emissiveMap: texture, emissiveIntensity: 0.95 }), side = new THREE.MeshStandardMaterial({ map: texture, color: 0xffa31a, roughness: 0.8, emissive: 0xff8a00, emissiveMap: texture, emissiveIntensity: 0.75 });
  const g = new THREE.Group(), low = word('BRUTALISM', 2.2, face, side), top = word('PURE', 2.2, face, side);
  const a = width / low.userData.width, b = a * 1.12; low.scale.set(a, a * 1.12, a); top.scale.set(b, b, a);
  low.position.x = -width / 2; top.position.set(-width / 2, a * 1.12 * 5 + 0.3, 0); g.add(low, top);
  // It hangs from the gantry: one chain on each storey.
  const link = new THREE.TorusGeometry(0.17, 0.055, 6, 12).scale(0.72, 1.25, 1), chain = new THREE.InstancedMesh(link, new THREE.MeshStandardMaterial({ color: 0x8b8f96, roughness: 0.4, metalness: 0.7, emissive: 0x2a2622 }), 96), m = new THREE.Matrix4();
  for (let i = 0; i < 96; i++) { const right = i % 2; m.makeRotationY((i >> 1) % 2 ? Math.PI / 2 : 0.2).setPosition(right ? width * 0.4 : -width * 0.4, (right ? a * 5.6 : a * 5.6 + 0.3 + b * 5) + 0.1 + (i >> 1) * 0.33, a * 1.1); chain.setMatrixAt(i, m); }
  chain.frustumCulled = false; g.add(chain); g.userData = { width, height: a * 5.6 + 0.3 + b * 5 }; return g;
}
