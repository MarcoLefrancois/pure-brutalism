import './style.css';
import { SpotLight } from 'three';
import { createMatch } from '../core/match';
import { PLAYABLE } from '../core/invited';
import { MASS, type Role } from '../core/squads';
import { CLUB_COLOURS, type Short } from './colours';
import { Contact } from './contact';
import { Figure, type Pose } from './figure';
import { BEAM, FloorLights, RACKS, aim, type Show } from './floor-lights';
import { HOUSES, type Club } from './houses';
import { lettered } from './lettering';
import { COLORS, GUESTS, KITS, Stage } from './stage';
import { arrival, portrait } from './sculpt';
import { placeOf, shotAt, stanceOf } from './walkin';

/** Beams and neon on the floor, in the real arenas. ?show=walkin, goal or play. ?home=ANVIL. ?low: as on a phone that has given up its shadows. ?real: four lamps of three.js instead of ours, to compare the price. */
const asked = new URLSearchParams(location.search), pick = <T extends string>(k: string, l: readonly T[]): T => l.find((v) => v === asked.get(k)) ?? l[0];
const SHOWS: readonly Show[] = ['walkin', 'goal', 'play'], CLUBS = Object.keys(HOUSES) as Club[], show = pick('show', SHOWS), home = pick('home', CLUBS), real = asked.has('real'), away: Club = home === 'ANVIL' ? 'BOILERMEN' : 'ANVIL';
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 }, LOOP = { walkin: 9, goal: 5, play: 24 }[show];
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.host(home); stage.dry(); stage.setQuality(asked.has('low') ? 'low' : 'high');
if (show !== 'play') for (const p of stage.pylons) p.group.visible = false;
const lights = new FloorLights(stage.sign); stage.scene.add(lights.group);
const lamps = real ? RACKS.map((p) => { const l = new SpotLight(0xffffff, 0, 60, Math.atan(BEAM[show].wide / 28), 0.6, 1); l.position.set(...p); stage.scene.add(l, l.target); return l; }) : [];
const men = (club: Club, from = 0) => PLAYABLE.find((c) => c.short === club)!.members.slice(from, 9).map((p) => {
  const paint = portrait(p.name, club as Short); void arrival(paint); const kit = club in GUESTS ? GUESTS[club as keyof typeof GUESTS] : club === 'ANVIL' ? KITS.anvil : KITS.boilermen;
  const f = new Figure({ role: p.role, number: p.number, name: p.name, paint, crest: club as Short, kit, seed: p.number }, BULK[p.role], MASS[p.role]); stage.scene.add(f.root); return { f, role: p.role };
});
const cast = show === 'goal' ? men(home, 8) : show === 'walkin' ? men(home) : [...men(home), ...men(away)], contact = new Contact(stage.scene, cast.length);
const tint = CLUB_COLOURS[home as Short], sides: [number, number] = [tint, CLUB_COLOURS[away as Short]]; stage.goals.forEach((g, i) => g.emissive.setHex(sides[i]));
const tones = show === 'play' ? [sides[0], sides[1]] : [tint, 0xfff0da], at = { x: 0, z: show === 'walkin' ? 2 : 0 };
let t = 0;
function advance(dt: number): void {
  t += dt; if (t > LOOP) t = 0; const c = stage.camera; contact.begin();
  cast.forEach(({ f, role }, i) => {
    if (show === 'walkin') { const p = placeOf(i, t - 0.6); f.root.position.set(p.x, 0, p.z); f.root.rotation.y = p.yaw; f.update(dt, { pose: p.vz ? 'run' : stanceOf(role, i), vz: p.vz }); }
    else if (show === 'goal') { f.root.rotation.y = 0.6; f.update(dt, { pose: (t < 0.3 ? 'run' : 'cheer') as Pose, act: 'flex' }); }
    else { const a = t * 0.4 * (i % 2 ? 1 : -1) + i * 1.7, rx = 5 + (i % 6) * 4, rz = 4 + (i % 5) * 2.2, x = Math.cos(a) * rx, z = Math.sin(a) * rz, way = Math.atan2(x - f.root.position.x, z - f.root.position.z); f.root.rotation.y = way; f.root.position.set(x, 0, z); f.update(dt, { pose: 'run', vx: Math.sin(way) * 7, vz: Math.cos(way) * 7 }); }
    contact.add(f.root.position.x, 0, f.root.position.z, 0.95 * BULK[role]);
  }); contact.end();
  if (show === 'walkin') { const s = shotAt(c.aspect, Math.min(3, t)); stage.lens(s.fov, s.across); c.position.set(s.x, s.y, s.z); c.lookAt(s.x * 0.78, s.lookY, -5); stage.prematch(lights.beams || lamps.length ? 1 : 0.6, tint); }
  else if (show === 'goal') { stage.lens(34); c.position.set(4.2, 1.15, 6.1); c.lookAt(0, 1.55, 0); stage.dim(lights.beams ? 0.38 : 0); }
  else { stage.lens(34); c.position.set(0, 14.7, 18.9); c.lookAt(0, 0.8, -0.6); }
  c.updateMatrixWorld(); const { air } = HOUSES[home];
  lights.update(show, t, at, tones, sides, COLORS.amber, air.gloss);
  lamps.forEach((l, i) => { const q = aim(show, i, t, at); l.target.position.set(q.x, 0, q.z); l.color.setHex(tones[i % tones.length]); l.intensity = 180; });
  // The men are not lit by a painted beam: only the rim of the ones who stand in it answers.
  for (const { f } of cast) f.rim(1 + (lights.beams && show !== 'play' ? 1.1 * Math.min(1, t / 2) : 0));
  stage.pylons.forEach((_, i) => stage.updatePylon(i, 0, dt)); stage.animate(dt);
}
const out = document.getElementById('fps')!; let last = performance.now(), held = false, count = 0, since = last;
const frame = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!held) { advance(dt); stage.render(); } if (++count && now - since > 1000) { out.textContent = `${Math.round((count * 1000) / (now - since))} fps`; count = 0; since = now; } requestAnimationFrame(frame); };
requestAnimationFrame(frame);

/** Two switches that act at once, then the shows and the arenas. */
const bar = document.createElement('nav'); bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;padding:8px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;z-index:5'; document.body.append(bar);
const look = (e: HTMLElement, on: boolean) => { e.style.cssText = `padding:11px 12px;border:0;text-decoration:none;cursor:pointer;font:400 14px var(--heavy);background:${on ? 'var(--text-main)' : '#15171c'};color:${on ? '#15171c' : 'var(--text-main)'}`; };
for (const [name, key] of [['Beams', 'beams'], ['Neon on the floor', 'neon']] as const) { const b = document.createElement('button'); if (asked.has(`no-${key}`)) lights[key] = false; const say = () => { b.textContent = `${name}: ${lights[key] ? 'on' : 'off'}`; b.setAttribute('aria-pressed', String(lights[key])); look(b, lights[key]); }; b.onclick = () => { lights[key] = !lights[key]; say(); }; say(); bar.append(b); }
const link = (text: string, change: Record<string, string>, on: boolean) => { const a = document.createElement('a'), q = new URLSearchParams(asked); for (const [k, v] of Object.entries(change)) q.set(k, v); a.textContent = text; a.href = `?${q}`; look(a, on); bar.append(a); };
link('Walk-in', { show: 'walkin' }, show === 'walkin'); link('Goal', { show: 'goal' }, show === 'goal'); link('Match', { show: 'play' }, show === 'play');
const arenas = document.createElement('select'); arenas.setAttribute('aria-label', 'Arena'); look(arenas, false); for (const c of CLUBS) arenas.add(new Option(HOUSES[c].hall, c, false, c === home)); arenas.onchange = () => { asked.set('home', arenas.value); location.search = asked.toString(); }; bar.append(arenas);
/** From the console: `hold(2)` stops the show two seconds in. */
Object.assign(window, { __lights: { stage, lights, lamps, advance, stop() { held = true; }, hold(to: number) { held = true; t = 0; for (const { f } of cast) f.update(1 / 60, { pose: 'run' }); while (t < to) advance(1 / 60); stage.render(); }, go() { held = false; } } });
