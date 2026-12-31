import './style.css';
import { createMatch } from '../core/match';
import { PLAYABLE } from '../core/invited';
import { MASS, type Role } from '../core/squads';
import { Beams, type Show } from './beams';
import { CLUB_COLOURS, type Short } from './colours';
import { Contact } from './contact';
import { Figure } from './figure';
import { HOUSES, type Club } from './houses';
import { lettered } from './lettering';
import { arrival, portrait } from './sculpt';
import { GUESTS, KITS, Stage } from './stage';
import { placeOf, shotAt, stanceOf } from './walkin';

/** The beams of a walk-in and of a goal, in any arena. ?show=walkin or goal. ?home=ANVIL. ?low: as on a phone that has given up its shadows. ?no-beams: without them, to compare. */
const asked = new URLSearchParams(location.search), CLUBS = Object.keys(HOUSES) as Club[], show: Show = asked.get('show') === 'goal' ? 'goal' : 'walkin', home = CLUBS.find((c) => c === asked.get('home')) ?? CLUBS[0], tint = CLUB_COLOURS[home as Short];
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 }, LOOP = { walkin: 5, goal: 3 }[show];
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons); stage.host(home); stage.dry(); stage.setQuality(asked.has('low') ? 'low' : 'high'); for (const p of stage.pylons) p.group.visible = false;
const beams = new Beams(); stage.scene.add(beams.group); let lit = !asked.has('no-beams'), t = 0; beams.start(show, tint);
const kit = home in GUESTS ? GUESTS[home as keyof typeof GUESTS] : home === 'ANVIL' ? KITS.anvil : KITS.boilermen;
const cast = PLAYABLE.find((c) => c.short === home)!.members.slice(show === 'goal' ? 8 : 0, 9).map((p) => {
  const paint = portrait(p.name, home as Short); void arrival(paint);
  const f = new Figure({ role: p.role, number: p.number, name: p.name, paint, crest: home as Short, kit, seed: p.number }, BULK[p.role], MASS[p.role]); stage.scene.add(f.root); return { f, role: p.role };
}), contact = new Contact(stage.scene, cast.length);
function advance(dt: number): void {
  t += dt; if (t > LOOP) { t = 0; beams.start(show, tint); } const c = stage.camera; contact.begin();
  cast.forEach(({ f, role }, i) => {
    if (show === 'walkin') { const p = placeOf(i, t); f.root.position.set(p.x, 0, p.z); f.root.rotation.y = p.vz ? 0 : p.yaw; f.update(dt, { pose: p.vz ? 'run' : stanceOf(role, i), vz: p.vz }); }
    else { f.root.rotation.y = 0.6; f.update(dt, { pose: t < 0.3 ? 'run' : 'cheer', act: 'flex' }); }
    f.rim(lit ? 2 : 1); contact.add(f.root.position.x, 0, f.root.position.z, 0.95 * BULK[role]);
  }); contact.end();
  if (show === 'walkin') { const s = shotAt(c.aspect, t); stage.lens(s.fov, s.across); c.position.set(s.x, s.y, s.z); c.lookAt(s.x * 0.78, s.lookY, -5); stage.prematch(0.76, tint); }
  else { stage.lens(34); c.position.set(4.2, 1.15, 6.1); c.lookAt(0, 1.55, 0); stage.dim(0.38); }
  c.updateMatrixWorld(); const star = cast[0].f.root.position; beams.update(dt, star.x, show === 'walkin' ? star.z - 1.3 : star.z, lit ? 1 : 0); stage.animate(dt);
}
const out = document.getElementById('fps')!; let last = performance.now(), held = false, count = 0, since = last;
const frame = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!held) { advance(dt); stage.render(); } if (++count && now - since > 1000) { out.textContent = `${Math.round((count * 1000) / (now - since))} fps`; count = 0; since = now; } requestAnimationFrame(frame); };
requestAnimationFrame(frame);

/** A switch that acts at once, then the shows and the arenas. */
const bar = document.createElement('nav'); bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;padding:8px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;z-index:5'; document.body.append(bar);
const look = (e: HTMLElement, on: boolean) => { e.style.cssText = `padding:11px 12px;border:0;text-decoration:none;cursor:pointer;font:400 14px var(--heavy);background:${on ? 'var(--text-main)' : '#15171c'};color:${on ? '#15171c' : 'var(--text-main)'}`; };
const flip = document.createElement('button'), say = () => { flip.textContent = `Beams: ${lit ? 'on' : 'off'}`; flip.setAttribute('aria-pressed', String(lit)); look(flip, lit); }; flip.onclick = () => { lit = !lit; say(); }; say(); bar.append(flip);
for (const [name, to] of [['Walk-in', 'walkin'], ['Goal', 'goal']] as const) { const a = document.createElement('a'), q = new URLSearchParams(asked); q.set('show', to); a.textContent = name; a.href = `?${q}`; look(a, show === to); bar.append(a); }
const arenas = document.createElement('select'); arenas.setAttribute('aria-label', 'Arena'); look(arenas, false); for (const c of CLUBS) arenas.add(new Option(HOUSES[c].hall, c, false, c === home)); arenas.onchange = () => { asked.set('home', arenas.value); location.search = asked.toString(); }; bar.append(arenas);
/** From the console: `hold(2)` stops the show two seconds in. */
Object.assign(window, { __lights: { stage, advance, hold(to: number) { held = true; t = 0; beams.start(show, tint); while (t < to) advance(1 / 60); stage.render(); }, go() { held = false; } } });
