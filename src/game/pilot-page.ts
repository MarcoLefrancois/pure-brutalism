import * as THREE from 'three';
import './style.css';
import { createMatch } from '../core/match';
import { BOILERMEN, MASS, type Role } from '../core/squads';
import { Figure, type Motion, type Pose } from './figure';
import { lettered } from './lettering';
import { arrival, SCULPTED } from './sculpt';
import { KITS, Stage } from './stage';

/** Number 9 before and after his plates and hands, side by side. ?poses=run,wall &turn=20 (degrees) &d=7 &y=2 &at=1.4 &fov=30 &only=after &team (the match camera). `was=`: the body to compare with. `soft=`: another width of light. `plain`: grey in place of the painting, to judge the light alone. `squad=Stannard,Garrick`: these Boilermen instead, one pose for all; with `old`, on their first paintings. Dev server only. */
const q = new URLSearchParams(location.search), num = (k: string, d: number) => Number(q.get(k) ?? d), poses = (q.get('poses') ?? 'fists').split(','), who = q.has('only') ? [q.get('only')!] : ['before', 'after'];
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const names: Record<string, string> = { before: 'Ramsden_BEFORE', after: 'Ramsden' }, men: Figure[] = [], squad = q.get('squad')?.split(','), gap = num('gap', 2.5), all = poses.flatMap((p) => who.map((w) => [p, w] as const));
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
SCULPTED.Ramsden_BEFORE = q.get('was') ?? 'nine';
if (squad) { who.splice(0, who.length, ...squad); all.splice(0, all.length, ...squad.map((n) => [poses[0], n] as const)); for (const n of squad) { names[n] = n; if (q.has('old')) SCULPTED[n] = SCULPTED[n].replace('calm_six', 'boiler_six').replace('calm_', '').replace('_pilot', ''); } }
await Promise.all(who.map((w) => arrival(names[w])));
for (const [i, [pose, w]] of all.entries()) {
  const p = [...BOILERMEN.members, ...BOILERMEN.bench!].find((b) => b.name === w) ?? BOILERMEN.members[8], f = new Figure({ role: p.role, number: p.number, name: p.name, paint: names[w], crest: 'BOILERMEN', kit: KITS.boilermen, seed: p.number }, BULK[p.role], MASS[p.role]); await new Promise((ok) => setTimeout(ok, 30));
  if (w === 'before') f.paint.bareRim.value = +q.has('was'); else if (q.has('soft')) f.paint.soft.value = num('soft', 0);
  f.root.position.set((i - (all.length - 1) / 2) * gap, 0, 0); f.root.rotation.y = (num('turn', 15) * Math.PI) / 180; stage.scene.add(f.root); men.push(f);
  const [name, extra] = pose.split(':'), m: Motion = { pose: name as Pose, vz: name === 'run' ? num('v', 8) : 0 };
  if (extra === 'carry') Object.assign(m, { carrying: true, tuck: -1, fend: 0.2 }); if (extra === 'set') Object.assign(m, { set: 1, vz: 0 }); if (name === 'dive') Object.assign(m, { side: num('side', 1), reach: 1.6 }); if (name === 'cock' || name === 'release') Object.assign(m, { kind: 'shot', arm: -1, wind: 1 });
  for (let t = 0; t < num('t', 128); t++) f.update(1 / 60, name === 'dive' ? { ...m, left: extra ? Math.max(58 - t, Number(extra)) : 58 - Math.min(t, num('at_t', 24)) } : name === 'release' && t < 120 ? { ...m, pose: 'cock' } : m);
}
if (q.has('plain')) for (const f of men) { const m = f.material, d = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255]), 1, 1); d.needsUpdate = true; m.map = d; }
stage.camera.position.set(0, num('y', 1.9), num('d', 8)); stage.camera.lookAt(0, num('at', 1.45), 0); stage.lens(num('fov', 34)); stage.animate(0.01);
Object.assign(window, { stage, men, ready: true }); const frame = () => { stage.render(); requestAnimationFrame(frame); }; frame();
