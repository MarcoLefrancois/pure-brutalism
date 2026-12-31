import './style.css';
import { createMatch } from '../core/match';
import { PLAYABLE } from '../core/invited';
import { MASS, type Role } from '../core/squads';
import { Contact } from './contact';
import { Figure, type Pose } from './figure';
import type { Club } from './houses';
import { lettered } from './lettering';
import { DIALS, LOOK, tune } from './look-config';
import { arrival, portrait } from './sculpt';
import { GUESTS, KITS, Stage } from './stage';

/**
 * The look of the players under the conditions that count. ?at=neutral, boiler, classic or impact · &clubs=0,1 (order of PLAYABLE) · &hit=1 the flash · HIT a blow with its effects · &bare no panel.
 * The sliders change LOOK live; COPY gives what goes into look-config.ts. It runs from the dev server only.
 */
const q = new URLSearchParams(location.search), BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
const VIEWS = { neutral: { eye: [0, 2.2, 13.5], look: [0, 1.4, 0], fov: 30 }, boiler: { eye: [0, 14.7, 18.9], look: [0, 0.8, 0], fov: 34 }, classic: { eye: [-4, 46, 0], look: [0, 0, 0], fov: 32 }, impact: { eye: [1.6, 0.42, 6.7], look: [0.2, 1.45, 0], fov: 48 } } as const;
let at = (q.get('at') ?? 'boiler') as keyof typeof VIEWS;
await lettered();
const stage = new Stage(document.getElementById('view') as HTMLCanvasElement, createMatch().pylons), contact = new Contact(stage.scene, 18);
if (q.has('hall')) stage.host(q.get('hall') as Club); stage.dry(); stage.pylons.forEach((p) => { p.group.visible = false; });
const KIT = [KITS.boilermen, KITS.anvil, ...Object.values(GUESTS)], POSES: Pose[] = ['run', 'fists', 'proud', 'ball', 'wall', 'folded'];
const men = (q.get('clubs') ?? '0,1').split(',').flatMap((c, row, all) => { const club = PLAYABLE[+c] ?? PLAYABLE[0], bare = !PLAYABLE[+c]; return club.members.slice(0, 6).map((p, i) => {
  const paint = bare ? undefined : portrait(p.name, club.short), f = new Figure({ role: p.role, number: p.number, name: bare ? undefined : p.name, paint, crest: bare ? undefined : club.short, kit: KIT[+c], seed: p.number }, BULK[p.role], MASS[p.role]);
  f.root.position.set((i - 2.5) * 2.6 + (row % 2) * 0.9, 0, (row - (all.length - 1) / 2) * -3.4); f.root.rotation.y = [0.3, -0.5, 0, 2.9, -0.2, 0.6][i]; stage.scene.add(f.root); return { f, paint, pose: POSES[i], bulk: BULK[p.role] };
}); });
await Promise.all(men.map((m) => arrival(m.paint))); await new Promise((ok) => setTimeout(ok, 50));
for (const { f, pose } of men) for (let t = 0; t < 130; t++) f.update(1 / 60, { pose, vz: pose === 'run' ? 8 : 0 });
/** Even, colourless light, as a painter would ask for. The arena keeps its own. */
const full = stage.scene.children.filter((o) => 'isLight' in o).map((o) => ({ l: o as unknown as { intensity: number; color: { getHex(): number; setHex(n: number): void } }, was: (o as unknown as { intensity: number }).intensity })), hues = full.map(({ l }) => l.color.getHex());
let flash = Number(q.get('hit') ?? 0);
/** A heavy tackle on the third man, as the match would show it. */
const blow = (): void => { const { x, z } = men[2].f.root.position; stage.shock.strike(x, 1.2, z, KIT[+(q.get('clubs') ?? '0,1').split(',')[0]].rim); stage.shock.smoke(x + 1.2, 1.6, z); };
function pose(): void {
  const v = VIEWS[at], neutral = at === 'neutral', c = stage.camera; full.forEach(({ l, was }, i) => { l.intensity = was; l.color.setHex(neutral ? 0xffffff : hues[i]); });
  stage.above(at === 'classic' ? 1 : 0); c.up.set(at === 'classic' ? 1 : 0, at === 'classic' ? 0 : 1, 0); c.position.set(...(v.eye as unknown as [number, number, number])); stage.lens(v.fov, at === 'classic' ? 0 : 1.5); c.lookAt(...(v.look as unknown as [number, number, number])); c.updateMatrixWorld();
}
if (!q.has('bare')) {
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;top:0;right:0;width:270px;max-height:100vh;overflow:auto;padding:10px;background:#0b0c0fe6;color:#d9d2c3;font:14px/1.4 var(--plain);z-index:9'; document.body.append(box);
  const button = (name: string, go: () => void) => { const b = document.createElement('button'); b.textContent = name; b.style.cssText = 'margin:0 6px 8px 0;padding:4px 8px;cursor:pointer'; b.onclick = go; box.append(b); };
  for (const k of Object.keys(VIEWS) as (keyof typeof VIEWS)[]) button(k, () => { at = k; pose(); });
  button('HIT', () => { flash = 1; blow(); }); button('COPY', () => void navigator.clipboard.writeText(JSON.stringify(LOOK, null, 2)));
  const dial = (name: string, from: Record<string, unknown> | number[], key: string | number) => {
    const o = from as Record<string | number, number>, was = o[key], l = document.createElement('label'), i = document.createElement('input'); l.style.cssText = 'display:block'; i.type = 'range'; i.style.width = '100%'; const top = Math.max(1, was * 2);
    i.min = String(name.includes('edges') ? -1 : 0); i.max = String(was < 0.1 && !name.includes('edges') ? was * 3 : top); i.step = 'any'; i.value = String(was); const show = () => { l.firstChild!.textContent = `${name} ${o[key].toPrecision(3)}`; };
    l.append(' ', i); show(); i.oninput = () => { o[key] = +i.value; tune(); for (const { f } of men) f.retouch(); show(); }; box.append(l);
  };
  for (const [group, v] of Object.entries(LOOK)) { if (['contact', 'bloom', 'vfx'].includes(group)) continue; if (typeof v === 'number') dial(group, LOOK as unknown as Record<string, unknown>, group); else for (const [k, x] of Object.entries(v)) if (Array.isArray(x)) x.forEach((_, i) => dial(`${group}.${k}[${i}]`, x, i)); else dial(`${group}.${k}`, v as Record<string, unknown>, k); }
}
pose(); addEventListener('resize', pose); let last = performance.now();
const frame = (now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!q.has('hit')) flash = Math.max(0, flash - dt * 7);
  contact.begin(); for (const { f, bulk } of men) { f.hit(flash); contact.add(f.root.position.x, 0, f.root.position.z, 0.95 * bulk); } contact.end(); if (!q.has('bare')) stage.animate(dt); stage.render(); requestAnimationFrame(frame);
};
requestAnimationFrame(frame); Object.assign(window, { __look: { stage, blow, men, LOOK, DIALS, tune, ready: true } });
