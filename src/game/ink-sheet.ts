import './style.css';
import { createMatch } from '../core/match';
import { ANVIL, BOILERMEN, MASS } from '../core/squads';
import { Figure } from './figure';
import { OVERHEAD } from './overhead';
import { KITS, Stage } from './stage';

/** The same instant with and without ink, through the real cameras. ?ink &view=classic|broadcast|close|hall &at=middle|pylon|goal */
const q = new URLSearchParams(location.search), view = q.get('view') ?? 'classic', x = ({ goal: 21, pylon: 13 } as Record<string, number>)[q.get('at') ?? ''] ?? 0;
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.setQuality(q.has('low') ? 'low' : 'high');
const spots = [[-3, -4], [3, 5], [5, -2], [-6, 3], [20, 3], [24, -3]];
spots.forEach(([a, b], i) => {
  const home = i % 2 === 0, l = home ? BOILERMEN : ANVIL, p = l.members[[1, 4, 8][i >> 1]], f = new Figure({ role: p.role, number: p.number, name: p.name, seed: p.number, kit: home ? KITS.boilermen : KITS.anvil }, 1, MASS[p.role]);
  f.root.position.set(a, 0, b); f.root.rotation.y = i * 1.3; for (let t = 0; t < 90 + i * 7; t++) f.update(1 / 60, { pose: 'run', vx: Math.sin(i * 1.3) * 8, vz: Math.cos(i * 1.3) * 8 }); stage.scene.add(f.root);
});
stage.pylons.forEach((_, i) => stage.updatePylon(i, i === 3 ? 3 : i % 2, 0)); [0, 1].forEach((i) => stage.updateShutter(i, 1, false, 0));
const cam = stage.camera;
if (view === 'classic') {
  const high = OVERHEAD.rows / 2 / Math.tan((OVERHEAD.fov * Math.PI) / 360), lean = (OVERHEAD.lean * Math.PI) / 180;
  cam.up.set(1, 0, 0); cam.position.set(x - Math.sin(lean) * high, Math.cos(lean) * high, 0); cam.lookAt(x, 0, 0); stage.above(1); stage.lens(OVERHEAD.fov);
} else if (view === 'close') { cam.position.set(x + 7, 4.2, 13); cam.lookAt(x + 3, 1, 2); stage.lens(40); }
else if (view === 'hall') { cam.position.set(0, 2.5, 16.6); cam.lookAt(0, 7, -20); stage.lens(48); }
else { const at = Math.min(18, x); cam.position.set(at, 17.5 * 1.1, 22.5 * 1.1); cam.lookAt(at, 0.8, -0.6); stage.lens(34); }
stage.animate(0.01);
const frame = () => { stage.render(); requestAnimationFrame(frame); }; frame();
/** Milliseconds for one picture, waiting for the graphics card each time. */
const cost = (n = 200) => { const gl = stage.renderer.getContext(), px = new Uint8Array(4), ms: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); stage.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ms.push(performance.now() - t); } return ms.sort((a, b) => a - b)[n >> 1]; };
const load = () => { stage.renderer.info.autoReset = false; stage.renderer.info.reset(); stage.renderer.render(stage.scene, cam); const { calls, triangles } = stage.renderer.info.render; stage.renderer.info.autoReset = true; return { calls, triangles }; };
Object.assign(window, { __ink: { cost, load } });
