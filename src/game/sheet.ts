import { KIN, boys } from '../core/relief';
import './style.css';
import { createMatch } from '../core/match';
import * as THREE from 'three';
import { PLAYABLE } from '../core/invited';
import { FREE, MASS, WANTED, type Role } from '../core/squads';
import { arrival, portrait } from './sculpt';
import { Ball, IN_HAND } from './ball';
import { Figure, type Motion, type Pose } from './figure';
import type { Throw } from './gestures';
import type { Celebration } from './celebrate';
import type { Club } from './houses';
import { lettered } from './lettering';
import { GUESTS, KITS, Stage } from './stage';

/** Contact sheet: one action seen at several instants, side by side. ?a=run&role=Tank&v=9 */
const q = new URLSearchParams(location.search), a = (q.get('a') ?? 'run') as Pose | 'stop', role = (q.get('role') ?? 'Tank') as Role, v = Number(q.get('v') ?? 9), view = q.get('view') ?? 'side';
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; }); if (q.has('hall')) { stage.host(q.get('hall') as Club); stage.dry(); }
// ?a=team&club=1: the nine of a club and their reserves, front and back.
if (q.get('a') === 'team') { const l = PLAYABLE[Number(q.get('club') ?? 0)], from = Number(q.get('from') ?? 0), many = Number(q.get('n') ?? 5), poses: Pose[] = ['fists', 'proud', 'ball', 'folded'];
  [...l.members, ...l.bench!].slice(from, from + many).forEach((p, i, all) => { const f = new Figure({ role: p.role, number: p.number, name: p.name, crest: PLAYABLE[Number(q.get('club') ?? 0)].short, seed: p.number - 1 + 9 * Number(q.get('club') ?? 0), kit: [KITS.boilermen, KITS.anvil, ...Object.values(GUESTS)][Number(q.get('club') ?? 0)] }, 1, MASS[p.role]); f.root.position.set((i - (all.length - 1) / 2) * 2.5, 0, 0); f.root.rotation.y = q.has('turn') ? Number(q.get('turn')) * Math.PI / 180 : q.has('back') ? Math.PI : -0.15; for (let t = 0; t < 150; t++) f.update(1 / 60, { pose: (q.get('pose') as Pose) ?? poses[i % 4] }); if (q.has('dark')) { f.material.color.set(0); f.material.map = null; } stage.scene.add(f.root); }); }
const total = { down: 80, dive: 58, tackle: 17, recover: 18 } as Record<string, number>, len = total[a] ?? 0, N = ['team', 'busts'].includes(q.get('a') ?? '') ? 0 : 7;
for (let i = 0; i < N; i++) {
  const f = new Figure({ role, number: i + 1, kit: i % 2 && a === 'proud' ? KITS.anvil : KITS.boilermen, seed: 1, name: q.get('name') ?? undefined }, 1, MASS[role]), front = view === 'front' || a === 'dive';
  f.root.position.set((i - 3) * (front ? 3.1 : 3.4), 0, 0); f.root.rotation.y = front ? 0 : Math.PI / 2;
  const go = (n: number, m: (t: number) => Motion) => { for (let t = 0; t < n; t++) f.update(1 / 60, m(t)); }, run = (s: number) => ({ vx: front ? 0 : s, vz: front ? s : 0 });
  if (a === 'run') go(120 + i * 4, () => ({ pose: 'run', ...run(v), carrying: q.has('ball'), tuck: Number(q.get('ball')), above: Number(q.get('above')), fend: q.has('fend') ? Number(q.get('fend')) : undefined }));
  else if (a === 'stop') { go(120, () => ({ pose: 'run', ...run(v) })); go(i * 5, (t) => ({ pose: 'run', ...run(Math.max(0, v - t * 0.55)) })); }
  else if (len) { go(120, () => ({ pose: 'run', ...run(a === 'dive' ? 0 : v), gaze: a === 'dive' ? 0 : undefined })); go(Math.round((i / (N - 1)) * (len - 2)) + 1, (t) => ({ pose: a as Pose, left: len - t, side: 1, reach: Number(q.get('z') ?? 1.2), ...run(a === 'down' ? -Math.max(0, 16 - t * 0.77) : a === 'dive' ? 0 : v) })); }
  // ?a=release&kind=shot, pass or lob&arm=-1&wind=1: wound up in the first two, then it leaves. wind=0: a quick one, from under the arm.
  else if (a === 'release') { const kind = (q.get('kind') ?? 'shot') as Throw, arm = Number(q.get('arm') ?? -1), wind = Number(q.get('wind') ?? 1), b = new Ball(stage.scene); go(120, () => ({ pose: 'run', ...run(v), carrying: true, tuck: arm })); if (wind) go([8, 34][i] ?? 34, () => ({ pose: 'cock', ...run(v), kind, arm, wind })); if (i > 1) go([1, 3, 6, 10, 20][i - 2], () => ({ pose: 'release', ...run(v), kind, arm })); b.mesh.scale.setScalar(Number(q.get('size') ?? IN_HAND.size)); if (i < 4) f.palm(arm, b.mesh.position); else b.mesh.visible = false; }
  else if (a === 'cheer') { go(60, () => ({ pose: 'run' })); go(Math.round(8 + i * Number(q.get('dt') ?? 24)), () => ({ pose: 'cheer', act: (q.get('act') ?? 'hammer') as Celebration })); }
  else go(150, () => ({ pose: a as Pose }));
  stage.scene.add(f.root);
  // ?ball=1 or -1: under the left or the right arm. &size=1,0.8: one size after the other.
  if (Number(q.get('ball'))) { const b = new Ball(stage.scene); f.cradle(Number(q.get('ball')), b.mesh.position, Number(q.get('above'))); const sizes = (q.get('size') ?? '1').split(',').map(Number); b.mesh.scale.setScalar(sizes[i % sizes.length]); }
}
stage.camera.position.set(0, Number(q.get('y') ?? 2.6), Number(q.get('d') ?? 14.5)); stage.camera.lookAt(0, Number(q.get('at') ?? 1.5), 0); stage.lens(Number(q.get('fov') ?? 32)); stage.animate(0.01);
// ?a=busts&club=1&to=<address>[&boys=1, only those who come up when a man grows too old]: every man who has paint of his own in this club, head and shoulders, on black then on white. tools/portraits/busts.py receives them and cuts them out.
if (q.get('a') === 'busts') void (async () => {
  const cv = stage.renderer.domElement, s = stage.scene, at = Number(q.get('club') ?? 0), club = PLAYABLE[at], kit = [KITS.boilermen, KITS.anvil, ...Object.values(GUESTS)][at], all = q.has('boys') ? boys(at as 0).filter((p) => p.number < KIN) : [...club.members, ...club.bench!, ...FREE, ...WANTED.map((w, i) => (i + 1 === at ? w.boy : w.man))], men = all.filter((p, i) => all.findIndex((o) => o.name === p.name) === i && portrait(p.name, club.short)); stage.quality = 'low'; s.fog = null; s.children.forEach((o) => { if (!(o instanceof THREE.Light)) o.visible = false; });
  for (const p of men) {
    const name = portrait(p.name, club.short); await arrival(name); const f = new Figure({ role: p.role, number: p.number, name, seed: p.number, kit }, 1, MASS[p.role]); await new Promise((ok) => setTimeout(ok, 400));
    f.root.rotation.y = -0.22; for (let t = 0; t < 150; t++) f.update(1 / 60, { pose: 'proud' }); s.add(f.root); stage.camera.position.set(0, 2.1, 4.6); stage.camera.lookAt(0, 1.98, 0); stage.camera.fov = 32; stage.camera.updateProjectionMatrix();
    for (const back of ['000000', 'ffffff']) { s.background = new THREE.Color(`#${back}`); stage.render(); const png = await new Promise<Blob>((ok) => cv.toBlob((b) => ok(b!))); await fetch(`${q.get('to')}/${club.short.toLowerCase()}-${p.name!.toLowerCase()}-${back}`, { method: 'POST', mode: 'no-cors', body: png }); }
    s.remove(f.root);
  }
  await fetch(`${q.get('to')}/done`, { method: 'POST', mode: 'no-cors', body: 'done' }); document.title = `done ${men.length}`;
})();
Object.assign(window, { stage }); const frame = () => { if (q.has('hall')) stage.animate(1 / 60); stage.render(); requestAnimationFrame(frame); }; if (q.get('a') !== 'busts') frame();
