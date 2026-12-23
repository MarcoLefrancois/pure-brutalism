import './style.css';
import { createMatch } from '../core/match';
import { BOILERMEN, MASS } from '../core/squads';
import { Figure, type Motion } from './figure';
import { Puppet } from './puppet';
import { KITS, Stage } from './stage';

/** Number 9, sculpted (behind) and in paper (in front), doing the same things. ?view=broadcast|close &still=seconds &set=run|act */
const q = new URLSearchParams(location.search), close = q.get('view') === 'close', still = q.get('still');
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.setQuality('high');
stage.pylons.forEach((p, i) => { stage.updatePylon(i, 0, 0); p.group.visible = !close; });
const nine = BOILERMEN.members[8], V = 8;
const run = (deg: number): [number, (t: number) => Motion] => { const a = (deg * Math.PI) / 180; return [a, () => ({ pose: 'run', vx: Math.sin(a) * V, vz: Math.cos(a) * V })]; };
const every = (n: number, m: (left: number) => Motion) => (t: number): Motion => { const k = Math.floor(t * 60) % (n + 45); return k < n ? m(n - k) : { pose: 'run', vx: 0, vz: 0 }; };
const casts: Record<string, [number, (t: number) => Motion][]> = {
  run: [run(90), run(0), run(180), run(-90), run(45)],
  act: [[0, () => ({ pose: 'proud' })], [Math.PI / 2, every(17, (left) => ({ pose: 'tackle', left, vx: V }))], [Math.PI / 2, every(80, (left) => ({ pose: 'down', left, vx: -Math.max(0, 16 - (80 - left) * 0.77) }))], [0, () => ({ pose: 'cheer', act: 'flex' })], [Math.PI / 2, () => ({ pose: 'throw' })]],
};
const cast = casts[q.get('set') ?? 'run'] ?? casts.run, men: { f: Figure; m: (t: number) => Motion; p?: Puppet }[] = [];
cast.forEach(([turn, m], i) => { for (const paper of [false, true]) {
  const f = new Figure({ role: nine.role, number: nine.number, name: nine.name, seed: 9, kit: KITS.boilermen }, 1, MASS[nine.role]); f.root.position.set((i - (cast.length - 1) / 2) * (close ? 3.4 : 5), 0, paper ? (close ? 3.4 : 3.5) : close ? -2.4 : -3.5); f.root.rotation.y = turn; stage.scene.add(f.root);
  const p = paper ? new Puppet(f, 'nine') : undefined; if (p) stage.scene.add(p.root); men.push({ f, m, p });
} });
const cam = stage.camera; if (close) { cam.position.set(0, 9.5, 16); cam.lookAt(0, 0.7, 0.6); stage.lens(32); } else { cam.position.set(0, 17.5 * 0.9, 22.5 * 0.9); cam.lookAt(0, 0.8, -0.6); stage.lens(34); } cam.updateMatrixWorld();
let t = 0; const step = (n: number) => { for (let i = 0; i < n; i++) { t += 1 / 60; for (const { f, m } of men) f.update(1 / 60, m(t)); } };
step(still ? Math.round(Number(still) * 60) : 60); stage.animate(0.01); let last = performance.now();
const frame = (now: number) => { if (!still) { step(Math.min(4, Math.max(0, Math.round((now - last) / (1000 / 60))))); last = now; } for (const { p, f } of men) if (p) { f.outlined = false; p.update(cam); } stage.render(); requestAnimationFrame(frame); }; requestAnimationFrame(frame);
