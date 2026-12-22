import './style.css';
import { createMatch } from '../core/match';
import { MASS, type Role } from '../core/squads';
import { Figure, type Motion, type Pose } from './figure';
import type { Celebration } from './celebrate';
import { KITS, Stage } from './stage';

/** Contact sheet: one action seen at several instants, side by side. ?a=run&role=Tank&v=9 */
const q = new URLSearchParams(location.search), a = (q.get('a') ?? 'run') as Pose | 'stop', role = (q.get('role') ?? 'Tank') as Role, v = Number(q.get('v') ?? 9), view = q.get('view') ?? 'side';
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const total = { down: 80, dive: 58, tackle: 17, recover: 18 } as Record<string, number>, len = total[a] ?? 0, N = 7;
for (let i = 0; i < N; i++) {
  const f = new Figure({ role, number: i + 1, kit: i % 2 && a === 'proud' ? KITS.anvil : KITS.boilermen, seed: 1, name: q.get('name') ?? undefined }, 1, MASS[role]), front = view === 'front' || a === 'dive';
  f.root.position.set((i - 3) * (front ? 3.1 : 3.4), 0, 0); f.root.rotation.y = front ? 0 : Math.PI / 2;
  const go = (n: number, m: (t: number) => Motion) => { for (let t = 0; t < n; t++) f.update(1 / 60, m(t)); }, run = (s: number) => ({ vx: front ? 0 : s, vz: front ? s : 0 });
  if (a === 'run') go(120 + i * 4, () => ({ pose: 'run', ...run(v), carrying: q.has('ball') }));
  else if (a === 'stop') { go(120, () => ({ pose: 'run', ...run(v) })); go(i * 5, (t) => ({ pose: 'run', ...run(Math.max(0, v - t * 0.55)) })); }
  else if (len) { go(120, () => ({ pose: 'run', ...run(a === 'dive' ? 0 : v), gaze: a === 'dive' ? 0 : undefined })); go(Math.round((i / (N - 1)) * (len - 2)) + 1, (t) => ({ pose: a as Pose, left: len - t, side: 1, reach: Number(q.get('z') ?? 1.2), ...run(a === 'down' ? -Math.max(0, 16 - t * 0.77) : a === 'dive' ? 0 : v) })); }
  else if (a === 'cheer') { go(60, () => ({ pose: 'run' })); go(Math.round(8 + i * Number(q.get('dt') ?? 24)), () => ({ pose: 'cheer', act: (q.get('act') ?? 'hammer') as Celebration })); }
  else go(150, () => ({ pose: a as Pose }));
  stage.scene.add(f.root);
}
stage.camera.position.set(0, 2.6, 14.5); stage.camera.lookAt(0, 1.5, 0); stage.lens(Number(q.get('fov') ?? 32)); stage.animate(0.01);
const frame = () => { stage.render(); requestAnimationFrame(frame); }; frame();
