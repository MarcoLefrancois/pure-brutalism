import './style.css';
import { SpotLight, Vector3 } from 'three';
import { GOAL_TICKS, createMatch } from '../core/match';
import { CLUBS, MASS, type Role } from '../core/squads';
import { acclaimed, type Celebration } from './celebrate';
import { CLUB_COLOURS } from './colours';
import { Contact } from './contact';
import { Figure } from './figure';
import { arrival, portrait } from './sculpt';
import { SPOT, Spotlight } from './spotlight';
import { Sparks } from './sparks';
import { lettered } from './lettering';
import { GUESTS, KITS, Stage } from './stage';

/** The six goal celebrations, one man of each club, side by side, on a loop. ?solo=0 to 5: one of them alone, under the spotlight, as after a goal. */
const CAST: [Celebration, string, string][] = [['hammer', 'Morozov', 'Hammer'], ['stomp', 'Vance', 'Stomp'], ['pound', 'Reid', 'Chest Pound'], ['flex', 'Mercer', 'Flex'], ['stare', 'Olmos', 'Cold Stare'], ['fist', 'Lindqvist', 'Rising Fist']];
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
const LOOP = GOAL_TICKS / 60 + 0.5, solo = new URLSearchParams(location.search).get('solo');
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const lamp = new SpotLight(0xffffff, 0, 26, 0.2, 0.6, 1); stage.scene.add(lamp, lamp.target);
const sparks = new Sparks(stage.scene), contact = new Contact(stage.scene, CAST.length), spotlight = new Spotlight(stage.scene, lamp), struck = new Vector3();
const shown = CAST.filter((_, i) => solo === null || i === Number(solo));
const cast = shown.map(([act, who, name]) => {
  const club = CLUBS.find((c) => c.members.some((m) => m.name === who))!, p = club.members.find((m) => m.name === who)!, paint = portrait(who, club.short); void arrival(paint);
  const kit = club.short in GUESTS ? GUESTS[club.short as keyof typeof GUESTS] : club.short === 'ANVIL' ? KITS.anvil : KITS.boilermen;
  const f = new Figure({ role: p.role, number: p.number, name: who, paint, crest: club.short, kit, seed: p.number }, BULK[p.role], MASS[p.role]), at = f.root.position;
  f.onStrike = (floor, by) => { if (!floor) return; stage.crack(at.x, at.z + 0.4, 3); stage.dust(at.x, at.z, 3); for (const b of by) { f.bones[b].getWorldPosition(struck); sparks.burst(struck.x, 0.1, struck.z, 36 / by.length, 9); } }; stage.scene.add(f.root);
  const tag = document.createElement('div'); tag.textContent = name; tag.style.cssText = `position:fixed;transform:translateX(-50%);font:400 clamp(14px,2vw,28px) var(--heavy);color:var(--bone)`; document.body.append(tag);
  return { f, act, tag, bulk: BULK[p.role], colour: CLUB_COLOURS[club.short as keyof typeof CLUB_COLOURS] };
});
const at = new Vector3();
/** One row on a wide window, two rows of three on a narrow one. Alone: the camera of a goal. */
function place(): void {
  const c = stage.camera, narrow = innerWidth / innerHeight < 1.6, cols = narrow ? 3 : 6; c.aspect = innerWidth / innerHeight;
  if (solo !== null) { c.position.set(4.2, 1.15, 6.1); c.lookAt(0, 1.55, 0); c.fov = 34; cast[0].f.root.rotation.y = Math.atan2(4.2, 6.1); }
  else {
    cast.forEach(({ f }, i) => f.root.position.set(((i % cols) - (cols - 1) / 2) * 3.7, 0, narrow ? (i < 3 ? -4 : 5) : 0));
    c.position.set(0, narrow ? 11 : 2.6, narrow ? 17 : 15.5); c.lookAt(0, narrow ? 1.2 : 1.3, narrow ? 1 : -1); c.fov = (2 * Math.atan((narrow ? 0.42 : 0.76) / c.aspect) * 180) / Math.PI;
  }
  c.updateProjectionMatrix(); c.updateMatrixWorld();
  for (const { f, tag } of cast) { at.copy(f.root.position); at.z += 1.1; at.project(c); tag.style.left = `${(at.x + 1) * 50}%`; tag.style.top = `${(1 - at.y) * 50}%`; }
}
let last = performance.now(), t = 0;
/** One step of the show, `dt` seconds long. */
function advance(dt: number): void {
  t += dt; if (t > LOOP) { t = 0; stage.clean(); sparks.clear(); spotlight.stop(); }
  contact.begin();
  for (const { f, act, bulk, colour } of cast) {
    const pose = t > LOOP - 0.5 ? 'run' : acclaimed(t * 60, 0, 0, f.cheering); if (pose === 'cheer' && !f.cheering && solo !== null) spotlight.start(colour);
    f.update(dt, { pose, act }); contact.add(f.root.position.x, 0, f.root.position.z, 0.95 * bulk);
  }
  contact.end(); sparks.update(dt); const on = spotlight.update(dt, 0, 0); stage.dim(SPOT.dims * on); if (solo !== null) cast[0].f.rim(1 + 1.2 * on);
  place(); stage.animate(dt);
}
let held = false;
const frame = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!held) advance(dt); stage.render(); requestAnimationFrame(frame); };
requestAnimationFrame(frame);
/** From the console: stop the loop at an instant, in seconds. */
Object.assign(window, { __show: { hold(to: number) { held = true; t = LOOP - 0.5; do advance(1 / 60); while (t > LOOP - 0.5); while (t < to) advance(1 / 60); stage.render(); }, go() { held = false; }, stage, sparks, spotlight } });
