import './style.css';
import { SpotLight, Vector3 } from 'three';
import { GOAL_TICKS, createMatch } from '../core/match';
import { PLAYABLE } from '../core/invited';
import { MASS, type Role } from '../core/squads';
import { STRIKES, WHEEL, acclaimed, dark, type Celebration, type Signature } from './celebrate';
import { CLUB_COLOURS } from './colours';
import { Contact } from './contact';
import { Figure } from './figure';
import { isSigned, litFor } from './acclaim';
import { Wardrobe, vent } from './props';
import { arrival, portrait } from './sculpt';
import { SPOT, Spotlight } from './spotlight';
import { Sparks } from './sparks';
import { lettered } from './lettering';
import { GUESTS, KITS, Stage } from './stage';

/** The six celebrations of everybody, side by side, on a loop, by men who are no star. ?solo=0 to 15: one alone, under the spotlight, as after a goal; from 6 on, the signature of a star. ?slow: four times slower. */
const CAST: [Celebration, string, string][] = [['hammer', 'Gromov', 'Hammer'], ['stomp', 'Rourke', 'Stomp'], ['pound', 'Kinnaird', 'Chest Pound'], ['flex', 'Ramsden', 'Flex'], ['stare', 'Olmos', 'Cold Stare'], ['fist', 'Thorsen', 'Rising Fist'], ['valve', 'Mercer', 'Blow the Valve'], ['blows', 'Morozov', 'Three Blows'], ['anchor', 'Reid', 'Drop Anchor'], ['lights', 'Vance', 'Lights Out'], ['ice', 'Lindqvist', 'Break the Ice'], ['gate', 'Cruz', 'Close the Gate'], ['shutter', 'Sato', 'Shutter'], ['angle', 'Takahashi', 'The Angle'], ['stoke', 'Kowalski', 'Stoke'], ['dust', 'Miller', 'Dust Off']];
/** The dust that flies off each shoulder, in the frame of the chest. */
const DUSTED: [number, number, number][][] = [1, -1].map((s) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => [s * (0.3 + n * 0.06), 0.4 + (n % 3) * 0.1, -0.1 + (n % 4) * 0.1]));
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
const LOOP = GOAL_TICKS / 60 + 0.5, asked = new URLSearchParams(location.search), solo = CAST[Number(asked.get('solo') ?? -1)] ? asked.get('solo') : null, pace = asked.has('slow') ? 0.25 : 1;
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.pylons.forEach((p) => { p.group.visible = false; });
const lamp = new SpotLight(0xffffff, 0, 26, 0.2, 0.6, 1); stage.scene.add(lamp, lamp.target);
const sparks = new Sparks(stage.scene), contact = new Contact(stage.scene, CAST.length), spotlight = new Spotlight(stage.scene, lamp), struck = new Vector3(), wardrobe = new Wardrobe();
const shown = CAST.filter((_, i) => (solo === null ? i < 6 : i === Number(solo)));
const cast = shown.map(([act, who, name]) => {
  const club = PLAYABLE.find((c) => c.members.some((m) => m.name === who))!, p = club.members.find((m) => m.name === who)!, paint = portrait(who, club.short); void arrival(paint);
  const kit = club.short in GUESTS ? GUESTS[club.short as keyof typeof GUESTS] : club.short === 'ANVIL' ? KITS.anvil : KITS.boilermen;
  const f = new Figure({ role: p.role, number: p.number, name: who, paint, crest: club.short, kit, seed: p.number }, BULK[p.role], MASS[p.role]), at = f.root.position;
  f.onStrike = (floor, by, power) => {
    if (!floor) { if (act === 'valve' && power === 1) { f.bones.chest.localToWorld(struck.set(0, WHEEL.y, WHEEL.z)); sparks.burst(struck.x, struck.y, struck.z, 30, 7); } if (act === 'gate') for (const b of by) { f.bones[b].getWorldPosition(struck); sparks.burst(struck.x, struck.y, struck.z, Math.round(22 * power), 8 * power); } if (act === 'angle') { f.bones.handL.getWorldPosition(struck); sparks.burst(struck.x, struck.y, struck.z, 26, 7); } if (act === 'dust') for (const n of DUSTED[by[0] === 'handR' ? 0 : 1]) { f.bones.chest.localToWorld(struck.set(...n)); stage.smoke(struck.x, struck.y, struck.z); } return; }
    if (act === 'stoke') { if (power === 1) stage.dust(at.x, at.z, 1.6); return; }
    const spot = STRIKES[act].spot; if (spot) { if (power < 1) return; f.root.localToWorld(struck.set(spot[0], 0, spot[1])); stage.crack(struck.x, struck.z, 3 * power); stage.dust(struck.x, struck.z, 2.6 * power); sparks.burst(struck.x, 0.1, struck.z, 60, 12); return; }
    stage.crack(at.x + (act === 'blows' ? 0.1 : 0), at.z + 0.4, 3 * power); stage.dust(at.x, at.z, 3 * power); if (act !== 'ice') for (const b of by) { f.bones[b].getWorldPosition(struck); sparks.burst(struck.x, 0.1, struck.z, (36 * power) / by.length, 9 * Math.sqrt(power)); }
  }; stage.scene.add(f.root);
  if (isSigned(act)) wardrobe.dress([[f, act satisfies Signature]]);
  const tag = document.createElement('div'); tag.textContent = name; tag.style.cssText = `position:fixed;transform:translateX(-50%);font:400 clamp(14px,2vw,28px) var(--heavy);color:var(--bone)`; document.body.append(tag);
  return { f, act, tag, bulk: BULK[p.role], colour: CLUB_COLOURS[club.short as keyof typeof CLUB_COLOURS] };
});
const at = new Vector3();
/** One row on a wide window, two rows of three on a narrow one. Alone: the camera of a goal. */
function place(): void {
  const c = stage.camera, narrow = innerWidth / innerHeight < 1.6, cols = narrow ? 3 : 6; c.aspect = innerWidth / innerHeight;
  if (solo !== null) { c.position.set(4.2, 1.15, 6.1); c.lookAt(0, 1.55, 0); /* As wide as in a match on a phone held upright. */ c.fov = Math.max(34, (2 * Math.atan(0.32 / c.aspect) * 180) / Math.PI); cast[0].f.root.rotation.y = Math.atan2(4.2, 6.1); }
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
    const pose = t > LOOP - 0.5 ? 'run' : acclaimed(t * 60, 0, 0, f.cheering); if (pose === 'cheer' && !f.cheering && solo !== null) spotlight.start(colour, true, litFor(act));
    f.update(dt, { pose, act }); wardrobe.update(dt, f, act); vent(f, act, dt, (x, y, z) => stage.smoke(x, y, z)); contact.add(f.root.position.x, 0, f.root.position.z, 0.95 * bulk);
  }
  contact.end(); sparks.update(dt); const on = spotlight.update(dt, 0, 0); const night = solo === null ? 0 : dark(cast[0].act, cast[0].f.cheered); if (night) spotlight.shade(1 - night); stage.dim(Math.max(SPOT.dims * on, 0.985 * night)); if (solo !== null) cast[0].f.rim(1 + 1.2 * on + 4 * night);
  place(); stage.animate(dt);
}
let held = false;
const frame = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000) * pace; last = now; if (!held) advance(dt); stage.render(); requestAnimationFrame(frame); };
requestAnimationFrame(frame);
/** What there is to look at, one press away. */
const menu = document.createElement('nav'); menu.style.cssText = 'position:fixed;left:0;right:0;bottom:0;padding:10px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;font:400 15px var(--heavy);z-index:5';
const link = (text: string, q: string, on: boolean) => { const a = document.createElement('a'); a.textContent = text; a.href = `${location.pathname}${q}`; a.style.cssText = `padding:10px 12px;text-decoration:none;background:${on ? 'var(--bone)' : '#15171c'};color:${on ? '#15171c' : 'var(--bone)'}`; menu.append(a); };
link('The Six', '', solo === null); CAST.forEach(([, , name], i) => link(name, `?solo=${i}${pace < 1 ? '&slow' : ''}`, String(i) === solo)); if (solo !== null) link(pace < 1 ? 'Full Speed' : 'Slow', `?solo=${solo}${pace < 1 ? '' : '&slow'}`, false); document.body.append(menu);
/** From the console: stop the loop at an instant, in seconds. */
Object.assign(window, { __show: { hold(to: number) { held = true; t = LOOP - 0.5; do advance(1 / 60); while (t > LOOP - 0.5); while (t < to) advance(1 / 60); stage.render(); }, go() { held = false; }, stage, sparks, spotlight } });
