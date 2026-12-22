import './style.css';
import { Vector3 } from 'three';
import { createMatch } from '../core/match';
import { MASS, type Role } from '../core/squads';
import type { Celebration } from './celebrate';
import { Figure } from './figure';
import { KITS, Stage } from './stage';

/** The six goal celebrations, side by side, on a loop. */
const CAST: [Celebration, Role, string][] = [['hammer', 'Tank', 'Hammer'], ['stomp', 'Enforcer', 'Stomp'], ['pound', 'Goalkeeper', 'Chest Pound'], ['flex', 'Striker', 'Flex'], ['stare', 'Disruptor', 'Cold Stare'], ['fist', 'Playmaker', 'Rising Fist']];
const LOOP = 4.2, REST = 0.9;
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const cast = CAST.map(([act, role, name], i) => {
  const f = new Figure({ role, number: i + 1, kit: i % 2 ? KITS.anvil : KITS.boilermen, seed: i }, 1, MASS[role]), at = f.root.position;
  f.onStrike = (floor) => { if (floor) { stage.crack(at.x, at.z + 0.4, 3); stage.dust(at.x, at.z, 3); } }; stage.scene.add(f.root);
  const tag = document.createElement('div'); tag.textContent = name; tag.style.cssText = `position:fixed;transform:translateX(-50%);font:400 clamp(14px,2vw,28px) var(--heavy);color:var(--bone)`; document.body.append(tag);
  return { f, act, tag };
});
const at = new Vector3();
/** One row on a wide window, two rows of three on a narrow one. */
function place(): void {
  const narrow = innerWidth / innerHeight < 1.6, cols = narrow ? 3 : 6, c = stage.camera;
  cast.forEach(({ f }, i) => f.root.position.set(((i % cols) - (cols - 1) / 2) * 3.7, 0, narrow ? (i < 3 ? -4 : 5) : 0));
  c.position.set(0, narrow ? 11 : 2.6, narrow ? 17 : 15.5); c.lookAt(0, narrow ? 1.2 : 1.3, narrow ? 1 : -1); c.aspect = innerWidth / innerHeight;
  c.fov = (2 * Math.atan((narrow ? 0.42 : 0.76) / c.aspect) * 180) / Math.PI; c.updateProjectionMatrix(); c.updateMatrixWorld();
  for (const { f, tag } of cast) { at.copy(f.root.position); at.z += 1.1; at.project(c); tag.style.left = `${(at.x + 1) * 50}%`; tag.style.top = `${(1 - at.y) * 50}%`; }
}
let last = performance.now(), t = 0;
const frame = (now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt; if (t > LOOP) { t = 0; stage.clean(); }
  for (const c of cast) c.f.update(dt, t < REST ? { pose: 'run' } : { pose: 'cheer', act: c.act });
  place(); stage.animate(dt); stage.render(); requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
