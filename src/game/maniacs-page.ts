import './style.css';
import { MANIACS } from '../core/invited';
import { createMatch } from '../core/match';
import { MASS } from '../core/squads';
import { Figure, type Motion, type Pose } from './figure';
import { lettered } from './lettering';
import { arrival } from './sculpt';
import { GUESTS, Stage } from './stage';

/** The Maniacs on number 9's sculpted body, under the helmet of the club, side by side.
 * ?pose=run &turn=180 (degrees) &d=11 &y=1.9 &at=1.25 &fov=30 &gap=1.3 &only=today,Quint (`today`: number 9 built by code) */
const q = new URLSearchParams(location.search), num = (k: string, d: number) => Number(q.get(k) ?? d);
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const who = q.get('only')?.split(',') ?? ['Hexley', 'Brandt', 'Marrow', 'Voss', 'Krieg', 'Corvin', 'Ravok', 'Lazar', 'Riggs', 'Quint', 'Tasker', 'Nemeth'], all = [...MANIACS.members, ...MANIACS.bench!], men: Figure[] = [];
await Promise.all(who.map((w) => arrival(w)));
for (const [i, w] of who.entries()) {
  const man = all.find((m) => m.name === w) ?? all.find((m) => m.name === 'Quint')!;
  // An empty painting is nobody's: the body made by code, as the club plays it today.
  const f = new Figure({ role: man.role, number: man.number, name: man.name, paint: w === 'today' ? '' : w, crest: 'MANIACS', kit: GUESTS.MANIACS, seed: man.number }, 0.93, MASS[man.role]);
  await new Promise((ok) => setTimeout(ok, 30));
  f.root.position.set((i - (who.length - 1) / 2) * num('gap', 1.3), 0, 0); f.root.rotation.y = (num('turn', 15) * Math.PI) / 180; stage.scene.add(f.root); men.push(f);
  const pose = (q.get('pose') ?? 'fists') as Pose, m: Motion = { pose, vz: pose === 'run' ? 8 : 0 };
  for (let t = 0; t < num('t', 128); t++) f.update(1 / 60, m);
}
stage.camera.position.set(0, num('y', 1.9), num('d', 12)); stage.camera.lookAt(0, num('at', 1.25), 0); stage.lens(num('fov', 30)); stage.animate(0.01);
Object.assign(window, { stage, men, ready: true }); const frame = () => { stage.render(); requestAnimationFrame(frame); }; frame();
