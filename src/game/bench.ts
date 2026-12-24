import './style.css';
import { createMatch } from '../core/match';
import { Figure } from './figure';
import { Meter } from './meter';
import { lettered } from './lettering';
import { KITS, Stage } from './stage';

/** 18 skinned players with shadows: does the platform hold 60 frames per second? */
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons);
const ROLES = ['Goalkeeper', 'Tank', 'Enforcer', 'Disruptor', 'Playmaker', 'Striker'] as const;
const low = new URLSearchParams(location.search).has('low');
stage.setQuality(low ? 'low' : 'high');
const squad = Array.from({ length: 18 }, (_, i) => { const f = new Figure({ role: ROLES[i % 6], number: (i % 9) + 1, kit: i < 9 ? KITS.boilermen : KITS.anvil, seed: i }); stage.scene.add(f.root); return f; });
const meter = new Meter(), samples: number[] = [], out = document.getElementById('fps')!;
const gl = stage.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : 'unknown';
stage.camera.position.set(0, 44, 24); stage.camera.lookAt(0, 0, 1);
let last = 0;
function frame(t: number): void {
  requestAnimationFrame(frame);
  const ms = last ? t - last : 16.7, dt = Math.min(ms / 1000, 0.1); last = t;
  if (t > 2000) samples.push(ms);
  squad.forEach((f, i) => {
    const a = t * 0.00045 * (i % 2 ? 1 : -1) + i * 1.7, rx = 6 + (i % 6) * 4, rz = 4 + (i % 5) * 2.6;
    const x = Math.cos(a) * rx, z = Math.sin(a) * rz; f.root.rotation.y = Math.atan2(x - f.root.position.x, z - f.root.position.z); f.root.position.set(x, 0, z);
    f.update(dt, { pose: Math.floor(t / 900 + i) % 7 === 0 ? 'tackle' : 'run', vx: Math.sin(f.root.rotation.y) * 9, vz: Math.cos(f.root.rotation.y) * 9 });
  });
  stage.pylons.forEach((_, i) => stage.updatePylon(i, i, dt)); stage.render();
  if (meter.frame(t, ms)) out.textContent = `18 players · ${meter.fps} fps · worst ${meter.worstMs} ms · ${stage.renderer.info.render.triangles.toLocaleString()} triangles · ${gpu}`;
}
requestAnimationFrame(frame);
Object.assign(window, { __bench: { samples, gpu, stage, low } });
