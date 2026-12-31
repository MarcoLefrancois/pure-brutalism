import * as THREE from 'three';
import { BALL_R } from '../core/match';
import { MASS, type Role } from '../core/squads';
import { IN_HAND } from './ball';
import type { Motion } from './figure';
import { lettered } from './lettering';
import { armoured, steelBall } from './retro-armour';
import { FLAT, SUITS } from './retro-clubs';

/** Draws every man of the flat games once, in every pose, seen from above. `/bake16.html?to=<address>`: tools/retro/sprites16.py receives the pictures and makes the sheets of both, 8 and 16 bits. `&only=boilermen-1`: those men, or those clubs, alone. `&plain`: only the poses of the 8-bit sheets, for sprites16.py in the same mode. `?look=1`: only shows a few men, large. */
const q = new URLSearchParams(location.search), to = q.get('to')!, CELL = 360, SPAN = 5, cv = document.getElementById('view') as HTMLCanvasElement;
await lettered();
const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }), s = new THREE.Scene(); r.setClearColor(0, 0); r.setPixelRatio(1); r.setScissorTest(true);
const sun = new THREE.DirectionalLight(0xffffff, 3.1); sun.position.set(6, 10, -5); s.add(sun, new THREE.AmbientLight(0xdfe8ff, 0.35));
const LEAN = 0.5, cam = new THREE.OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, 0.1, 60); cam.up.set(1, 0, 0); cam.position.set(-Math.sin(LEAN) * 20, 0.9 + Math.cos(LEAN) * 20, 0); cam.lookAt(0, 0.9, 0); cam.updateMatrixWorld();
/** The receiver takes one picture at a time: when it is too busy to answer, ask again. */
const post = async (name: string, body: BodyInit): Promise<void> => { for (let n = 0; ; n++) try { await fetch(`${to}/${name}`, { method: 'POST', mode: 'no-cors', body }); return; } catch (e) { if (n > 5) throw e; await new Promise((ok) => setTimeout(ok, 1000)); } };
const row = async (name: string, cols: number, show: (col: number) => void) => { r.setSize(cols * CELL, CELL, false); r.setScissor(0, 0, cols * CELL, CELL); r.clear(); for (let i = 0; i < cols; i++) { show(i); r.setViewport(i * CELL, 0, CELL, CELL); r.setScissor(i * CELL, 0, CELL, CELL); r.render(s, cam); } const png = await new Promise<Blob>((ok) => cv.toBlob((b) => ok(b!))); await post(`${name}~${cols}`, png); };

const bm = steelBall(BALL_R); s.add(bm);
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
if (q.has('look')) { bm.visible = false; const c = FLAT.at(Number(q.get('look')))!; r.setSize(1500, 500, false); r.setClearColor(0x55585a, 1); r.setScissor(0, 0, 1500, 500); c.members.slice(0, 6).forEach((p, i) => { const f = armoured(p, c.short, BULK[p.role], MASS[p.role]); for (let t = 0; t < 90 + i * 7; t++) f.update(1 / 60, q.has('up') && t > 60 ? ([{ pose: 'cheer', act: 'hammer' }, { pose: 'cock', kind: 'shot', arm: -1, wind: 1 }, { pose: 'dive', left: 30, side: 1, reach: 1.2 }, { pose: 'down', left: 60 }, { pose: 'tackle', left: 8, vz: 8 }, { pose: 'cheer', act: 'fist' }] as Motion[])[i] : { pose: 'run', vx: 0, vz: i === 0 ? 0 : 8 }); f.root.rotation.y = i < 3 ? Math.PI * 1.5 + i * 0.6 : (i * Math.PI) / 3; f.root.position.set(0, 0, (i - 2.5) * 1.9); s.add(f.root); }); const near = new THREE.OrthographicCamera(-5.7, 5.7, 1.9, -1.9, 0.1, 60); near.up.set(1, 0, 0); near.position.copy(cam.position); near.quaternion.copy(cam.quaternion); r.setViewport(0, 0, 1500, 500); r.render(s, near); document.title = 'look'; await new Promise(() => {}); }
const only = q.get('only')?.split(','), /** GRID of sprites16.py. */ few = q.has('plain') ? new Set([...Array.from({ length: 8 }, (_, i) => `run${i}`), 'stand0', 'tackle2', 'down4', 'slide1', 'left2', 'right2', 'cock2', 'throw1']) : undefined;
bm.position.set(0, 0.9, 0); if (!only || only.includes('things')) await row('things~ball', 8, (i) => { bm.rotation.set(0.4, 0.3, (-i / 8) * Math.PI * 2); }); bm.rotation.set(0.4, 0.3, 0); bm.visible = false; bm.scale.setScalar(IN_HAND.size); if (!only || only.includes('things')) await post(`things~end`, 'end');
const RUN: Motion = { pose: 'run', vx: 0, vz: 8 }, CARRY: Motion = { ...RUN, carrying: true, tuck: -1, above: 1 }, STILL: Motion = { pose: 'run', vx: 0, vz: 0 };
for (const c of FLAT) await post(`${c.short.toLowerCase()}~suit`, JSON.stringify([SUITS[c.short].main, SUITS[c.short].eyes, parseInt(SUITS[c.short].ink.slice(1), 16)]));
for (const at of FLAT.keys()) for (const p of FLAT[at].members) {
  const club = FLAT[at], id = `${club.short.toLowerCase()}-${p.number}`;
  if (only && !only.includes(id) && !only.includes(club.short.toLowerCase())) continue;
  const f = armoured(p, club.short, BULK[p.role], MASS[p.role]); s.add(f.root);
  const go = (n: number, m: Motion | ((t: number) => Motion)) => { f.root.rotation.y = 0; for (let t = 0; t < n; t++) f.update(1 / 60, typeof m === 'function' ? m(t) : m); };
  const until = (u: number, m: Motion) => { f.root.rotation.y = 0; for (let t = 0; t < 400; t++) { f.update(1 / 240, m); if (((f as unknown as { phase: number }).phase - u + 1) % 1 < 0.02) return; } };
  const shot = (pose: string, ways: number, held?: 'arm' | 'hand') => few && !few.has(pose) ? undefined : row(`${id}~${pose}`, ways, (i) => { f.root.rotation.y = (i / ways) * Math.PI * 2; bm.visible = !!held; if (held === 'arm') f.cradle(-1, bm.position, 1); else if (held) f.palm(-1, bm.position); });
  /** An action seen at several ticks, from a run or from a stand. */
  const act = async (pose: string, ticks: number[], m: (t: number) => Motion, before: Motion = RUN, held?: 'hand') => { go(100, before); let t = 0; for (const [i, stop] of ticks.entries()) { const from = t; go(stop - from, (k) => m(from + k)); t = stop; await shot(`${pose}${i}`, 8, held); } };
  go(120, RUN); for (let i = 0; i < 8; i++) { until(i / 8, RUN); await shot(`run${i}`, 16); }
  go(120, CARRY); for (let i = 0; i < 8; i++) { until(i / 8, CARRY); await shot(`carry${i}`, 16, 'arm'); }
  go(120, STILL); await shot('stand0', 16); go(55, STILL); await shot('stand1', 16); go(120, { ...STILL, carrying: true, tuck: -1, above: 1 }); await shot('hold0', 16, 'arm');
  await act('tackle', [2, 5, 9, 14], (t) => ({ ...RUN, pose: 'tackle', left: 17 - t }));
  await act('recover', [4, 12], (t) => ({ pose: 'recover', vx: 0, vz: Math.max(0, 6 - t * 0.4), left: 18 - t }));
  await act('down', [2, 5, 10, 17, 34, 58, 66, 74], (t) => ({ pose: 'down', vx: 0, vz: -Math.max(0, 16 - t * 0.77), left: 80 - t }));
  await act('slide', [3, 8, 16], (t) => ({ ...RUN, pose: 'slide', left: 22 - t }));
  for (const side of [1, -1]) await act(side > 0 ? 'left' : 'right', [3, 8, 14, 22, 40], (t) => ({ pose: 'dive', vx: 0, vz: 0, left: 58 - t, side, reach: 1.2 }), STILL);
  const wind = (kind: 'shot' | 'pass', w: number): Motion => ({ ...RUN, pose: 'cock', kind, arm: -1, wind: w }), let_ = (kind: 'shot' | 'pass'): Motion => ({ ...RUN, pose: 'release', kind, arm: -1 });
  await act('cock', [4, 12, 32], (t) => wind('shot', Math.min(1, t / 30)), CARRY, 'hand'); go(20, wind('shot', 1)); { let t = 0; for (const [i, stop] of [1, 4, 8, 15].entries()) { go(stop - t, let_('shot')); t = stop; await shot(`throw${i}`, 8); } }
  await act('under', [10], () => wind('pass', 1), CARRY, 'hand'); { let t = 0; for (const [i, stop] of [2, 6, 13].entries()) { go(stop - t, let_('pass')); t = stop; await shot(`pass${i}`, 8); } }
  go(60, STILL); for (let i = 0; i < 4; i++) { go(i ? 11 : 30, { pose: 'cheer', act: 'hammer' }); await shot(`cheer${i}`, 8); }
  bm.visible = false; s.remove(f.root); await post(`${id}~end`, 'end'); document.title = `${club.short} ${p.number}`;
}
await post(`done`, 'done'); document.title = 'done';
