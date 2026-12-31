import * as THREE from 'three';
import { implantOn, scrap } from './implants';
import { ANKLE, AT, BONES, HIP_X, HIP_Y, PARENT, SHIN, THIGH, buildBody, lengthen, type Bone, type Kit, type Look, drawIn } from './body';
import { STRIKES, celebrate, type Celebration } from './celebrate';
import { badgeOf } from './crest';
import { HEAVY, PLAIN } from './lettering';
import { detail, UNSEEN } from './look';
import { LOOK } from './look-config';
import { THROW, cocked, released, type Throw } from './gestures';
import { outline, playerPaint, wearPainting, type Paint } from './player-paint';
import { TV } from './device';
import { bend, closed as fist, FINGERS, REACH } from './fingers';
import { arrival, forget, isCalm, isSculpted, legsOf } from './sculpt';
import { closed } from './suit';
import { given, taken, type Move } from './wrestle';

/** The cuirass, painted: dented steel, a stencilled number in front, the name over it on the back. The left strip stays white for plain paint. */
function plate(number: number, kit: Kit, name = '', shut = false): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 768; c.height = 384; const g = c.getContext('2d')!, css = (n: number) => `#${n.toString(16).padStart(6, '0')}`;
  // Sealed armour (suit.ts) carries a number and never a name. Left, the number on paint; right, the same on bare steel, but for the keeper, who is painted all over.
  if (kit.sealed) name = ''; const ink = kit.sealed && !shut ? 0xd9d4c6 : kit.trim, grounds = kit.sealed ? [kit.main, shut ? kit.main : kit.steel] : [kit.steel, kit.steel]; let r = number * 977 + name.length * 131 + 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  grounds.forEach((c, i) => { g.fillStyle = css(c); g.fillRect(i * 434, 0, 434, 384); }); g.fillStyle = '#fff'; g.fillRect(0, 0, 80, 384);
  g.save(); g.beginPath(); g.rect(80, 0, 688, 384); g.clip();
  // Pectorals: one keel down the middle, a hard shadow under each.
  if (!kit.sealed) { g.strokeStyle = 'rgba(12, 13, 16, .8)'; g.lineWidth = 5; for (const x of [261, 607]) { g.beginPath(); g.moveTo(x - 130, 236); g.quadraticCurveTo(x - 60, 300, x, 262); g.quadraticCurveTo(x + 60, 300, x + 130, 236); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(x, 262); g.lineTo(x, 330); g.stroke(); g.lineWidth = 5; } }
  g.fillStyle = css(ink); g.textAlign = 'center'; g.textBaseline = 'middle';
  const digits = (x: number, y: number, size: number) => { g.font = `900 ${size}px ${PLAIN}`; const t = String(number); g.save(); g.translate(x, y); g.scale(t.length > 1 ? 0.8 : 1.05, 1.12); g.fillText(t, 0, 0); g.restore(); g.fillStyle = css(grounds[+(x > 434)]); g.fillRect(x - 3, y - size * 0.55, 6, size * 1.1); g.fillStyle = css(ink); };
  digits(261, 188, 196); digits(607, name ? 206 : 200, name ? 112 : 170); if (name) { g.font = `400 42px ${HEAVY}`; g.fillText(name.toUpperCase(), 607, 128, 180); }
  // Wear goes over the paint: flakes, scratches, a few dents.
  for (let i = 0; i < 150; i++) { g.globalAlpha = 0.35 + 0.4 * rnd(); g.fillStyle = css(kit.steel); g.fillRect(80 + rnd() * 688, rnd() * 384, 1 + rnd() * 5, 1 + rnd() * 3); }
  for (let i = 0; i < 26; i++) { const x = 90 + rnd() * 670, y = 60 + rnd() * 280, l = 8 + rnd() * 34, up = rnd() < 0.75 ? -1 : 1; g.globalAlpha = 0.85; g.strokeStyle = i % 6 ? '#1a1a1d' : '#6b211b'; g.lineWidth = 1 + rnd() * (i % 6 ? 1.6 : 3); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + l * 0.7 * up); g.stroke(); g.globalAlpha = 0.4; g.strokeStyle = '#fff'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 1, y + 3); g.lineTo(x + l + 1, y + l * 0.7 * up + 3); g.stroke(); }
  g.restore(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

interface Made { geometry: THREE.BufferGeometry; shade: THREE.BufferGeometry; map: THREE.Texture }
/** Bodies made in code, for those who have no sculpture. One that only stands in for a sculpture is not kept here (`own`, below). */
const cache = new Map<string, Made>();
/** Top of the helmet on the first skeleton. */
const TALL = 2.12;
/** Around a man in any pose, in the frame of his mesh, contour and implant included (tests/reach.test.ts). Three.js would measure it once, standing still, and lose him in a dive. */
export const REACH_OF = new THREE.Sphere(new THREE.Vector3(0, 1.1, 0), 2.3);
/** Outside the picture he is not drawn. His shadow is, always: it may fall inside. */
const bounded = (m: THREE.SkinnedMesh): void => { m.boundingSphere = REACH_OF; };
/** Drawn only into the shadow map. */
const light = (look: Look) => { detail.value = 0.45; const g = buildBody(look); detail.value = 1; return g; };
export type Pose = 'run' | 'tackle' | 'down' | 'windup' | 'recover' | 'dive' | 'proud' | 'fists' | 'folded' | 'ball' | 'cheer' | 'hung' | 'air' | 'grip' | 'hurl' | 'wall' | 'slide' | 'throw' | 'punch' | 'cock' | 'release' | 'finish';
export interface Motion {
  pose: Pose;
  /** World velocity, metres per second. */
  vx?: number; vz?: number;
  carrying?: boolean;
  /** The ball is under one arm: 1 the left, -1 the right. Without it, both hands hold it in front. */
  tuck?: number;
  /** 1 when he is seen from above: the ball is held further out. */
  above?: number;
  /** An opponent is close: the free arm comes up toward him, this many radians out from straight ahead. */
  fend?: number;
  /** A keeper: he hugs the ball, and sets himself (0 to 1) as danger comes near. */
  hug?: boolean; set?: number;
  /** Ticks left in the current action; for a dive, its side in the player's own frame and the height of the hands. */
  left?: number; side?: number; reach?: number;
  /** A throw, for the 'cock' and 'release' poses: which one, the arm, 1 the left, -1 the right, and how far it is wound up, 0 to 1. */
  kind?: Throw; arm?: number; wind?: number;
  /** A wrestling move (wrestle.ts). For 'down': the move that put him there, and how long ago he met a wall (below zero: not yet). For 'finish': the move he gives, and the seconds since it landed, below zero before that. */
  move?: Move; walled?: number; struck?: number;
  /** Which celebration, for the 'cheer' pose. */
  act?: Celebration;
  /** Where the eyes go, in the player's own frame (radians). */
  gaze?: number;
  /** 0 fresh, 1 finished: bent over, one leg giving way, an arm on the ribs. */
  tired?: number;
}
type Turn = [x: number, z: number, y?: number];
interface Held { drop: number; feet: [number, number, number, number]; turns: Partial<Record<Bone, Turn>> }
const HELD: Partial<Record<Pose, Held>> = {
  // The long outlet, over the shoulder like a stone. And both fists through the ball.
  throw: { drop: 0.1, feet: [0.24, 0.5, -0.22, -0.4], turns: { hips: [0.24, 0, 0.3], spine: [0.12, 0, 0.2], chest: [0.2, 0, 0.42], head: [-0.24, 0, -0.5], armL: [0.5, 0.5], foreL: [-1.1, 0], armR: [-1.75, -0.25], foreR: [-0.12, 0], handR: [0.4, 0] } },
  punch: { drop: 0.02, feet: [0.26, 0.26, -0.26, -0.26], turns: { hips: [0.1, 0], spine: [-0.06, 0], chest: [-0.06, 0], head: [-0.2, 0], clavL: [0, 0, -0.3], clavR: [0, 0, 0.3], armL: [-1.85, 0.05], armR: [-1.85, -0.05], foreL: [-0.2, -0.15], foreR: [-0.2, 0.15] } },
  // The Tank waits for his man, hands low; then the whole back goes into the throw.
  grip: { drop: 0.26, feet: [0.36, 0.16, -0.36, -0.2], turns: { hips: [0.42, 0], spine: [0.16, 0], chest: [0.1, 0], head: [-0.4, 0], armL: [-0.7, 0.5], armR: [-0.7, -0.5], foreL: [-0.7, -0.2], foreR: [-0.7, 0.2], handL: [-0.4, 0], handR: [-0.4, 0] } },
  hurl: { drop: 0.02, feet: [0.3, 0.42, -0.3, -0.4], turns: { hips: [0.12, 0], spine: [-0.16, 0], chest: [-0.22, 0], head: [-0.2, 0], clavL: [0, 0.2], clavR: [0, -0.2], armL: [-2.5, 0.25], armR: [-2.5, -0.25], foreL: [-0.2, 0], foreR: [-0.2, 0] } },
  // Shoulders square, arms spread: a door, not a tackle.
  wall: { drop: 0.3, feet: [0.42, 0.1, -0.42, -0.06], turns: { hips: [0.34, 0], spine: [0.12, 0], chest: [0.08, 0], neck: [-0.2, 0], head: [-0.3, 0], armL: [-0.5, 1.15], armR: [-0.5, -1.15], foreL: [-0.75, 0.1], foreR: [-0.75, -0.1], handL: [-0.4, 0], handR: [-0.4, 0] } },
  proud: { drop: 0.05, feet: [0.3, 0.05, -0.3, -0.06], turns: { chest: [-0.06, 0], head: [0.05, 0, 0.12], clavL: [0, 0.1], clavR: [0, -0.1], armL: [0.12, 0.28], armR: [0.12, -0.28], foreL: [-0.4, -0.15], foreR: [-0.4, 0.15] } },
  fists: { drop: 0.13, feet: [0.26, 0.24, -0.26, -0.26], turns: { hips: [0.08, 0, -0.3], chest: [0.12, 0], head: [-0.08, 0, 0.25], armL: [-0.75, 0.3], armR: [-0.55, -0.35], foreL: [-1.65, -0.45], foreR: [-1.75, 0.5] } },
  folded: { drop: 0.04, feet: [0.28, 0.02, -0.28, 0.02], turns: { chest: [-0.08, 0], head: [0.12, 0], armL: [-0.55, 0.12], armR: [-0.62, -0.12], foreL: [-1.15, -1.25], foreR: [-1.05, 1.3] } },
  ball: { drop: 0.07, feet: [0.3, 0.12, -0.2, -0.1], turns: { hips: [0, -0.05, -0.2], spine: [0, 0.06], chest: [-0.03, 0.04], head: [0.04, 0, 0.22], armL: [0.1, 0.4], foreL: [-0.4, -0.25], armR: [-0.5, -0.24], foreR: [-1.25, 0.1], handR: [-0.2, 0] } },
};
/** The ends of a boot and of a hand, from the ankle and from the wrist. */
const SOLE = new THREE.Vector3(0, -0.06, 0.18), TIPS = new THREE.Vector3(0, -0.26, 0);
const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A ball under the arm, from the chest. */
export const CRADLE = { x: 0.38, y: -0.06, z: 0.2, /** Seen from above, the shoulder would hide it: it rides further out, on the forearm. */ above: { x: 0.45, z: 0.5 } };

/** How high the hand is above the shoulder, from -1 hanging to 1 straight up: the shoulder plate starts to turn in one piece, and does so entirely. No stride lifts a hand that high, not even the arm that holds a man off. */
const RAISED = [0.06, 0.3], /** Under a raised arm the plate comes in toward the neck, in metres. */ SHRUG = 0.05, AHEAD = new THREE.Vector3(0, 0, 1);

/**
 * A body with mass. The legs are solved from where the feet stand, so a planted foot does not slide; the pelvis sinks at
 * each step; every joint is a spring, slower and deeper for the heavy ones.
 */
export class Figure {
  readonly root = new THREE.Group();
  readonly material: THREE.MeshToonMaterial; readonly paint: Paint;
  readonly bones = {} as Record<Bone, THREE.Bone>;
  /** Called when a foot takes the weight, and when the body hits the floor. */
  onStep?: (speed: number) => void; onLand?: () => void; onStrike?: (floor: boolean, by: Bone[], power: number) => void; /** His painting has come. */ onPaint?: (map: THREE.Texture) => void;
  private readonly line: THREE.SkinnedMesh; private readonly skin = new THREE.Group();
  private readonly spring = {} as Record<Bone, Float64Array>;
  private readonly scale: number;
  /** How much longer his legs are than those of the first skeleton. The gait, the crouches and the falls are written for that one: what hangs from the hip is stretched by this much, and every angle stays. */
  private readonly legs: number;
  private phase: number; private clock: number; private since = 0; private was: Pose = 'run'; /** Seconds the arm has been drawn back. */ private drawn = 0; /** The side of the hand the ball is on. */ private grasp = THROW.palm.z.shot; private landed = false; private foot = -1;
  private y = 0; private yv = 0; private lx = 0; private lz = 0; private ax = 0; private az = 0; private planted = 1;
  private readonly feet = [HIP_X, ANKLE, 0, 0, -HIP_X, ANKLE, 0, 0];

  constructor(private readonly look: Look, bulk = 1, private readonly mass = 1) {
    this.clock = look.seed * 1.7; this.phase = (look.seed * 0.37) % 1;
    const legs = (this.legs = legsOf(look.paint ?? look.name)), lift = HIP_Y * (legs - 1), rest = (n: Bone) => { const [x, y, z] = AT[n]; return [x, /^(leg|shin|foot)/.test(n) ? y * legs : y + lift, z]; };
    const list = BONES.map((name) => {
      const b = new THREE.Bone(), p = PARENT[name], at = rest(name), from = p ? rest(p) : [0, 0, 0];
      b.position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]);
      if (name.startsWith('leg')) b.rotation.order = 'ZXY';
      if (p) this.bones[p].add(b);
      this.bones[name] = b; this.spring[name] = new Float64Array(6); return b;
    });
    this.neon = new THREE.Color(look.kit.rim); this.edge = isSculpted(look.paint ?? look.name) ? LOOK.rim.painted : LOOK.rim.made; const { material, paint } = playerPaint({ lift, rim: look.kit.rim, rimPower: this.edge, badge: look.crest ? badgeOf(look.crest) : undefined }); this.material = material; this.paint = paint;
    const mesh = new THREE.SkinnedMesh(new THREE.BufferGeometry(), this.material);
    bounded(mesh); mesh.add(this.bones.hips); mesh.updateMatrixWorld(true);
    // Nothing but the shoulder plates hangs on a collarbone: its place in the skin goes to a bone of their own (shoulder(), below).
    for (const k of ['L', 'R'] as const) { const b = (this.rides[k] = new THREE.Bone()); b.matrixAutoUpdate = false; this.bones[`clav${k}`].add(b); }
    for (const name of FINGERS) { const b = (this.fingers[name] = new THREE.Bone()), k = name.slice(-1) as 'L' | 'R', tip = name.startsWith('tip'); b.position.y = tip ? REACH.tip : REACH.grip; (tip ? this.fingers[`grip${k}`] : this.bones[`hand${k}`]).add(b); }
    mesh.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton([...list.map((b) => (b === this.bones.clavL ? this.rides.L : b === this.bones.clavR ? this.rides.R : b)), ...FINGERS.map((n) => this.fingers[n])]); mesh.bind(skeleton);
    this.line = new THREE.SkinnedMesh(mesh.geometry, outline); bounded(this.line); this.line.bind(skeleton, mesh.bindMatrix);
    const shade = new THREE.SkinnedMesh(mesh.geometry, UNSEEN); shade.castShadow = true; shade.frustumCulled = false; shade.bind(skeleton, mesh.bindMatrix);
    mesh.visible = this.line.visible = shade.visible = false; this.mesh = mesh; mesh.onAfterRender = () => { this.seen = true; };
    // A television draws the body made for the shadow: a fifth of the triangles, seen from the couch.
    const put = (full: THREE.BufferGeometry, rough: THREE.BufferGeometry, map: THREE.Texture) => { const g = TV ? rough : full; this.bare = false; mesh.visible = this.line.visible = shade.visible = true; mesh.geometry = this.line.geometry = this.full = g; this.light = rough; this.seen = false; this.draw = drawIn(g, lift); this.shoulder('L'); this.shoulder('R'); shade.geometry = rough; this.material.map = map; this.material.needsUpdate = true; this.bolt(); };
    this.make = () => {
      const key = `${look.role}|${look.number}|${look.kit.main}|${look.name ?? ''}|${legs}`; let c = cache.get(key);
      if (!c) { c = { geometry: lengthen(buildBody(look), legs), shade: lengthen(light(look), legs), map: plate(look.number, look.kit, look.name, closed(look.role)) }; if (isSculpted(look.paint ?? look.name)) this.own = c; else cache.set(key, c); } put(c.geometry, c.shade, c.map);
    };
    // The painting already holds its shadows: the lamps only tint it.
    if (!isSculpted(look.paint ?? look.name)) this.make(); else void arrival(look.paint ?? look.name).then((s) => { if (this.gone) return; if (!s) { this.cover(); return; } put(s.geometry, s.shade, s.map); this.shed(); this.onPaint?.(s.map); wearPainting(this.material, this.paint); const calm = isCalm(look.paint ?? look.name); this.paint.bareRim.value = +calm; this.paint.soft.value = calm ? LOOK.painted.soft : 0; });
    this.skin.add(mesh, shade); /* The black line draws every man a second time: too dear for a television. */ if (!TV) this.skin.add(this.line); this.root.add(this.skin);
    // Longer legs do not make a taller man: he keeps his height, and the rest of him comes down a little.
    const size = (1.45 * TALL) / (TALL + lift); this.scale = size * (1 + (bulk - 1) * 0.6);
    this.root.scale.set(size * bulk, this.scale, size * bulk);
  }
  private readonly fingers = {} as Record<(typeof FINGERS)[number], THREE.Bone>; private readonly clench = { L: 0.6, R: 0.6 };
  /** Fingers follow in about a tenth of a second: a hand opens before the ball arrives. */
  private hand(k: 'L' | 'R', q: Motion, dt: number): void { this.clench[k] += (fist(q, k === 'L' ? 1 : -1) - this.clench[k]) * (1 - Math.exp(-dt * 16)); const { grip, tip } = bend(this.clench[k]); this.fingers[`grip${k}`].rotation.x = grip; this.fingers[`tip${k}`].rotation.x = tip; }
  private readonly mesh: THREE.SkinnedMesh; private full!: THREE.BufferGeometry; private light!: THREE.BufferGeometry; /** His full body has been drawn: it is on the chip. */ private seen = false;
  /** Seen from high above on a phone, he and his black line take the body made for the shadow: 4.6 ms less per image on a Pixel 10, and no eye tells. Never before his full body was drawn once: it would reach the chip in the middle of a goal. */
  afar(on: boolean): void { if (this.bare) return; const g = on && this.seen ? this.light : this.full; if (this.mesh.geometry !== g) this.mesh.geometry = this.line.geometry = g; }
  private bare = true; private readonly make: () => void;
  /** Nobody walks out without a body: one made in code stands in for a sculpture still on its way. It takes 80 ms, so only when it is needed. */
  cover(): void { if (this.bare && !this.gone) this.make(); }
  /** The body that stands in for his sculpture: his alone, and freed once he no longer wears it. */
  private own?: Made; private gone = false;
  private shed(): void { const o = this.own; if (!o) return; this.own = undefined; for (const g of [o.geometry, o.shade]) { scrap(g); g.dispose(); } o.map.dispose(); }
  private worn?: string; private rig?: { mesh: THREE.SkinnedMesh; line: THREE.SkinnedMesh; paint: Paint };
  /** What the clinic bolted on him (implants.ts). */
  wear(implant?: string): void { this.worn = implant; this.bolt(); }
  /** His implant follows his skeleton. It is forged on the body he has: again when the sculpture arrives. */
  private bolt(): void {
    if (this.bare) return; if (!this.worn) { if (this.rig) this.rig.mesh.visible = this.rig.line.visible = false; return; }
    const g = implantOn(this.worn, this.full, this.look.kit, this.legs); let r = this.rig;
    if (!r) {
      const { material, paint } = playerPaint({ rim: this.look.kit.rim }), on = (m: THREE.Material) => { const s = new THREE.SkinnedMesh(g, m); bounded(s); s.bind(this.line.skeleton, this.line.bindMatrix); return s; };
      paint.rim.value = this.paint.rim.value; paint.pulse.value = this.paint.pulse.value; r = this.rig = { mesh: on(material), line: on(outline), paint }; this.skin.add(r.mesh); if (!TV) this.skin.add(r.line);
    }
    r.mesh.geometry = r.line.geometry = g; r.mesh.visible = true; r.line.visible = this.line.visible;
  }
  /** Where a ball under the arm sits, in the world. `side` runs from -1 to 1: changing arms, it passes in front of the chest. */
  cradle(side: number, out: THREE.Vector3, above = 0): THREE.Vector3 {
    const x = CRADLE.x + (CRADLE.above.x - CRADLE.x) * above, z = CRADLE.z + (CRADLE.above.z - CRADLE.z) * above;
    this.root.updateMatrixWorld(true); return this.bones.chest.localToWorld(out.set(side * x, CRADLE.y, z + (1 - side * side) * Math.max(0, 0.6 - z)));
  }
  /** Where the ball sits in the hand that throws it, in the world. */
  palm(side: number, out: THREE.Vector3): THREE.Vector3 { const { x, y } = THROW.palm; this.root.updateMatrixWorld(true); return this.bones[side > 0 ? 'handL' : 'handR'].localToWorld(out.set(x, y, this.grasp)); }
  private readonly neon: THREE.Color; private edge: number;
  /** The neon edge that cuts him out of the dark: 1 in play, more when the arena goes down around him. `tint` replaces the colour of his kit. */
  rim(power: number, tint?: number): void { const c = this.paint.rim.value; (tint === undefined ? c.copy(this.neon) : c.setHex(tint)).multiplyScalar(this.edge * power); }
  /** After a change in LOOK: what is kept on each man rather than shared. Only the test page needs it. */
  retouch(): void { const { painted, made } = LOOK.rim; if (this.paint.painted.value) wearPainting(this.material, this.paint); this.edge = this.paint.painted.value ? painted : made; this.rim(1); }
  /** 0 to 1: the flash of a blow, over everything he wears. */
  hit(power: number): void { this.paint.uHitFlash.value = power * LOOK.flash.most; if (this.rig) this.rig.paint.uHitFlash.value = this.paint.uHitFlash.value; }
  /** The pack lights up in its colour. */
  pulse(colour: number, power: number): void { this.paint.pulse.value.setHex(colour).multiplyScalar(power); }
  get cheering(): boolean { return this.was === 'cheer'; }
  /** Seconds since the gesture started, below zero when there is none. */
  get cheered(): number { return this.cheering ? this.since : -1; }
  /** He is not in this match: nothing of his own stays behind, and he is put together again if he comes back. The body of a sculpture is shared, and stays. */
  leave(): void { this.gone = true; this.root.removeFromParent(); this.material.map?.dispose(); forget(this.look.paint ?? this.look.name); this.shed(); this.material.dispose(); (this.rig?.mesh.material as THREE.Material | undefined)?.dispose(); this.line.skeleton.dispose(); }
  set outlined(on: boolean) { this.line.visible = on; if (this.rig) this.rig.line.visible = on && this.rig.mesh.visible; }

  update(dt: number, q: Motion): void {
    if (dt <= 0) return;
    const { pose } = q; this.clock += dt; this.since += dt; const fresh = pose !== this.was; if (fresh) { this.drawn = this.was === 'cock' ? this.since : 0; this.was = pose; this.since = 0; this.landed = false; }
    const T: Partial<Record<Bone, Turn>> = {}, set = (n: Bone, x: number, z = 0, y = 0) => { T[n] = [x, z, y]; };
    // Velocity and acceleration in the player's own frame.
    const yaw = this.root.rotation.y, wx = q.vx ?? 0, wz = q.vz ?? 0, sn = Math.sin(yaw), cs = Math.cos(yaw), vx = wx * cs - wz * sn, vz = wx * sn + wz * cs, sp = Math.hypot(vx, vz), k = 1 - Math.exp(-dt * 9);
    const dx = (wx - this.lx) / dt, dz = (wz - this.lz) / dt; this.lx = wx; this.lz = wz;
    this.ax += (clamp(dx * cs - dz * sn, -60, 60) - this.ax) * k; this.az += (clamp(dx * sn + dz * cs, -60, 60) - this.az) * k;
    const go = Math.min(1, sp / 8.5), move = smooth(0.4, 1.8, sp), breath = Math.sin(this.clock * (2 + go * 2)) * 0.022, m = this.mass;
    let drop = 0.05, plant = true, swift = 70, stiff = 21 / Math.sqrt(m), damp = 0.72, fl = [0.25, 0.04, 0], fr = [-0.25, -0.04, 0], hop = [0, 0], high: number | undefined, spin: number | undefined;

    const held = HELD[pose];
    if (held) {
      Object.assign(T, held.turns); drop = held.drop; const f = held.feet; fl = [f[0], f[1], 0]; fr = [f[2], f[3], 0];
      T.chest = [(T.chest?.[0] ?? 0) + breath, T.chest?.[1] ?? 0, T.chest?.[2]];
    } else if (pose === 'cheer') {
      const act = q.act ?? 'fist', s = celebrate(act, this.since, set); drop = s.drop; stiff = s.stiff / Math.sqrt(m); swift = 24; fl = s.feet.slice(0, 3); fr = s.feet.slice(3); if (s.tip) hop = s.tip;
      const { at, floor, by, power } = STRIKES[act], hit = at.findIndex((t) => this.since >= t && this.since - dt < t); if (hit >= 0) { const hard = power?.[hit] ?? 1; this.yv -= floor ? 1.2 * m * Math.min(1, hard) * (s.tip ? 0.35 : 1) : 0.35; this.onStrike?.(floor, by[hit], hard); }
    } else if (pose === 'hung') {
      // Held by the harness: nothing answers any more, everything swings.
      drop = 0; plant = false; stiff = 6.5 / Math.sqrt(m); damp = 0.22; set('hips', 0.1); set('spine', 0.22); set('chest', 0.3); set('neck', 0.45); set('head', 0.5, 0.12, 0.2);
      set('armL', -0.3, 0.2); set('armR', -0.22, -0.16); set('foreL', -0.3); set('foreR', -0.2); set('legL', -0.3, 0.07); set('legR', -0.12, -0.08); set('shinL', 0.45); set('shinR', 0.25); set('footL', 0.55); set('footR', 0.6);
    } else if (pose === 'air') {
      // Thrown flat out, the ball hugged under the chest; the legs come through for the landing.
      const e = smooth(16, 4, q.left ?? 0), k = Math.sin(this.clock * 15) * 0.07; plant = false; drop = 0.1 * e; stiff = 17; damp = 0.66;
      set('hips', 1.2 * (1 - e) + 0.15 * e); set('spine', -0.08 * (1 - e) + 0.2 * e); set('chest', -0.12 * (1 - e) + 0.15 * e); set('neck', -0.4 * (1 - e)); set('head', -0.55 * (1 - e) - 0.1);
      set('armL', -1.0, 0.1); set('armR', -1.0, -0.1); set('foreL', -1.25, -0.5); set('foreR', -1.25, 0.5);
      set('legL', 0.12 + k - 1.0 * e, 0.12); set('legR', 0.28 - k - 0.7 * e, -0.12); set('shinL', 0.35 + 0.5 * e); set('shinR', 0.6 + 0.3 * e); set('footL', 0.7 * (1 - e)); set('footR', 0.7 * (1 - e));
    } else if (pose === 'slide') {
      // Sat back on one hip, lead boot out, the other leg turned out and folded flat under it, a hand dragging behind.
      plant = false; drop = 0.75; stiff = 26; damp = 0.8;
      set('hips', -0.62, 0.22, 0.3); set('spine', 0.1, 0, -0.08); set('chest', 0.18, 0, -0.1); set('neck', 0.2); set('head', 0.24, 0, -0.1);
      set('legL', -0.98, 0.1); set('shinL', 0.12); set('footL', -0.35);
      set('legR', -1, -0.5, -1.6); set('shinR', 1.9); set('footR', -0.4);
      set('armL', -0.85, 0.75); set('foreL', -0.5); set('armR', 0.95, -0.6); set('foreR', -0.35); set('handR', -0.6);
    } else if (pose === 'down' && q.move && (q.left ?? 60) >= 26) {
      const s = taken(q.move, this.since, q.walled); Object.assign(T, s.turns); plant = false; high = s.y; spin = s.spin; stiff = s.stiff; damp = s.damp;
      // Three quarters of a turn back is the same as a quarter forward: from there he can get up without unwinding.
      if (s.down) { this.land(); const h = this.spring.hips; if (h[0] < -Math.PI) h[0] += Math.PI * 2; }
    } else if (pose === 'finish' && (q.move === 'spear' || q.move === 'clothesline')) {
      const s = given(q.move, q.struck ?? -1), f = s.feet; Object.assign(T, s.turns); drop = s.drop; fl = [f[0], f[1], 0]; fr = [f[2], f[3], 0]; stiff = 36; swift = 34; hop = [0, 0.8];
    } else if (pose === 'down') [drop, plant, stiff, damp] = this.fallen(q.left ?? 60, set, fl, fr);
    else if (pose === 'dive') [drop, plant, stiff, damp] = this.diving(q, set, fl, fr);
    else if (pose === 'tackle') {
      // Shoulder first, low, driven off the back leg.
      drop = 0.27; stiff = 34; swift = 34; fl = [0.2, 0.52, 0.05]; fr = [-0.17, -0.66, 0.16]; hop = [0, 0.9];
      set('hips', 0.52, 0, -0.25); set('spine', 0.22, 0, -0.18); set('chest', 0.2, -0.12, -0.32); set('neck', -0.35); set('head', -0.4, 0, 0.55);
      set('clavL', 0, 0, -0.3); set('armL', -0.95, 0.2); set('foreL', -2.0, -0.3); set('armR', 0.85, -0.35); set('foreR', -1.1); set('handR', -0.3);
    } else {
      // Gait. One cycle covers a real distance, and a foot on the ground travels back exactly as fast as the body goes forward.
      const cycle = (2 + sp * 0.33 + (m - 1) * 0.3) / (this.scale * this.legs), duty = 0.62 - 0.33 * go, reach = Math.min(1.08, duty * cycle);
      this.phase = (this.phase + (sp / (this.scale * this.legs)) * dt / cycle) % 1;
      const ux = sp > 0.1 ? vx / sp : 0, uz = sp > 0.1 ? vz / sp : 1, step = (u: number, s: number) => {
        const lift = 0.1 + 0.2 * go; let along: number, y = 0, tip = 0;
        if (u < duty) { const p = u / duty; along = reach * (0.5 - p); tip = 0.75 * smooth(0.62, 1, p) * go; y = tip * 0.13; }
        else { const p = (u - duty) / (1 - duty), e = p * p * (3 - 2 * p); along = reach * (e - 0.5); y = Math.sin(p * Math.PI) ** 0.8 * lift + 0.1 * go * (1 - p) * smooth(0, 0.2, p); tip = 0.75 * go * (1 - smooth(0, 0.6, p)) - 0.3 * go * smooth(0.55, 0.95, p); }
        // Running brings the feet under the body; standing sets them wide.
        return [s * (0.25 - 0.12 * go) * 1 + ux * along, uz * along, y, tip] as const;
      };
      const u = this.phase, a = step(u, 1), b = step((u + 0.5) % 1, -1), mix = (p: number[], g: readonly number[]) => [p[0] + (g[0] - p[0]) * move, p[1] + (g[1] - p[1]) * move, g[2] * move];
      fl = mix(fl, a); fr = mix(fr, b); hop = [a[3] * move, b[3] * move];
      const now = u < duty ? 0 : (u + 0.5) % 1 < duty ? 1 : -1;
      if (now !== this.foot) { if (now >= 0 && move > 0.6) { this.yv -= (0.5 + 0.75 * (m - 0.6)) * go; this.onStep?.(sp); } this.foot = now; }
      const crouch = pose === 'windup' ? 0.17 : pose === 'recover' ? 0.13 : 0, w = Math.cos(u * Math.PI * 2) * go * move, bob = Math.cos((u - duty / 2) * Math.PI * 4) * 0.035 * go * move;
      const guard = pose === 'run' && q.gaze !== undefined ? 1 : 0;
      drop = 0.07 + 0.05 * go + (1 - go) * 0.05 + crouch + bob + guard * (0.1 + 0.14 * (q.set ?? 0));
      // Lean comes from real acceleration: into the launch, back on the brakes, over in the turns.
      const pitch = clamp(this.az * 0.011, -0.36, 0.38) + 0.13 * go * Math.sign(vz || 1) + crouch * 1.5, roll = clamp(-this.ax * 0.0105, -0.34, 0.34);
      set('hips', pitch * 0.55, roll * 0.6 + 0.05 * Math.sin(u * Math.PI * 2) * go, -0.24 * w); set('spine', pitch * 0.3 + 0.06, roll * 0.25, 0.2 * w); set('chest', pitch * 0.25 + breath + 0.05, roll * 0.15, 0.36 * w);
      set('neck', -pitch * 0.35, -roll * 0.4, -0.14 * w); set('head', -pitch * 0.45 - 0.05, -roll * 0.4, -0.16 * w + clamp(q.gaze ?? 0, -0.9, 0.9));
      const limp = (q.tired ?? 0) * (1 - guard), dip = limp * Math.max(0, Math.cos((u - duty / 2) * Math.PI * 2)) * move;
      if (limp > 0) {
        drop += limp * 0.05 + dip * 0.13;
        for (const [n, x, z] of [['hips', 0.08, -0.2 * dip], ['spine', 0.16, -0.12 * dip], ['chest', 0.18, 0.1 * dip], ['head', 0.2 + 0.18 * dip, 0]] as const) { const t = T[n]!; T[n] = [t[0] + x * limp, t[1] + z, t[2]]; }
      }
      if (q.carrying && q.hug) {
        // Both arms round it, chin over it: nobody takes that one.
        set('armL', -0.72, 0.02); set('armR', -0.86, -0.02); set('foreL', -1.5, -0.72); set('foreR', -1.38, 0.72); set('handL', -0.5, -0.3); set('handR', -0.5, 0.3); set('clavL', 0, 0, -0.28); set('clavR', 0, 0, 0.28);
      } else if (q.carrying && q.tuck) {
        // Clamped against the ribs; the other arm swings, and comes up when somebody is near.
        const s = q.tuck > 0 ? 1 : -1, out = q.above ?? 0, near = s > 0 ? 'L' : 'R', off = s > 0 ? 'R' : 'L';
        set(`arm${near}`, 0.3 - 0.4 * out + 0.08 * w * s, (0.5 - 0.05 * out) * s); set(`fore${near}`, -1.5 + 0.2 * out, -0.15 * s); set(`hand${near}`, -0.35, -0.35 * s); set(`clav${near}`, 0, 0, 0.1 * s);
        if (q.fend === undefined) { set(`arm${off}`, 0.12 - 0.95 * w * s, -(0.16 + (1 - go) * 0.14) * s); set(`fore${off}`, -0.45 - 0.95 * go - 0.25 * w * s, 0.12 * s); set(`hand${off}`, -0.15); }
        else { set(`arm${off}`, -1.35 - 0.1 * w * s, -(0.12 + q.fend) * s); set(`fore${off}`, -0.35, 0.1 * s); set(`hand${off}`, -0.95); set(`clav${off}`, 0, 0, 0.3 * s); }
      } else if (q.carrying) {
        set('armL', -0.62 + 0.1 * w, 0.12); set('armR', -0.62 - 0.1 * w, -0.12); set('foreL', -1.05, -0.42); set('foreR', -1.05, 0.42); set('handL', -0.2, -0.3); set('handR', -0.2, 0.3); set('clavL', 0, 0, -0.15); set('clavR', 0, 0, 0.15);
      } else if (guard) {
        // Keeper's set position: low, hands out, ready to spring.
        const o = 0.62 + 0.24 * (q.set ?? 0); set('armL', -0.62, o); set('armR', -0.62, -o); set('foreL', -0.85, 0.1); set('foreR', -0.85, -0.1); set('handL', -0.5, 0.2); set('handR', -0.5, -0.2);
      } else {
        const open = 0.16 + (1 - go) * 0.14 + (m - 0.85) * 0.12, ready = pose === 'windup' ? 0.75 : 0;
        set('armL', 0.12 + 0.95 * w + ready, open); set('armR', 0.12 - 0.95 * w * (1 - limp * 0.8) + ready - 0.35 * limp, -open * (1 - limp * 0.5)); set('foreL', -0.45 - 0.95 * go + 0.25 * w, -0.12); set('foreR', -0.45 - 0.95 * go * (1 - limp) - 0.25 * w * (1 - limp) - 1.15 * limp, 0.12 + 0.75 * limp); set('handL', -0.15 + 0.2 * w); set('handR', -0.15 - 0.2 * w);
        set('clavL', 0, 0, 0.16 * w); set('clavR', 0, 0, 0.16 * w);
      }
      if (pose === 'cock' || pose === 'release') {
        // On top of the stride. The boot across from the arm goes ahead when he stands.
        const kind = q.kind ?? 'shot', s = (q.arm ?? -1) > 0 ? 1 : -1, still = 1 - move, back = cocked(kind, s, q.wind ?? 0), t = pose === 'cock' ? back : released(kind, s, this.since), low = THROW.drop[kind], hand = THROW.palm.z[kind];
        this.grasp += (hand - this.grasp) * (fresh ? 1 : 1 - Math.exp(-dt * 20));
        for (const n in t) { const b = n as Bone, [x, z, y] = t[b]!, lean = /^(hips|spine|chest)$/.test(n) ? T[b]! : [0, 0]; T[b] = [x + lean[0], z + lean[1], y]; }
        fl[1] -= s * 0.26 * still; fr[1] += s * 0.26 * still; drop += pose === 'cock' ? low[0] : this.since < THROW.hold + 0.05 ? low[1] : low[2];
        stiff = (pose === 'cock' ? 30 : this.since < 0.16 ? 58 : 30) / Math.sqrt(m); damp = 0.8; T.clavL = T.clavR = [0, 0];
        // A quick throw had no time to be wound up: most of the way back is given to the arm, or it would start from the ribs.
        const given = 0.7 * Math.max(0, 1 - this.drawn / 0.15); if (fresh && pose === 'release' && given > 0) for (const n in back) { const a = this.spring[n as Bone], [x, z, y] = back[n as Bone]!; [x, y, z].forEach((v, j) => { a[j] += (v - a[j]) * given; a[j + 3] = 0; }); }
      }
      if (this.since < 0.25) swift = 22;
    }

    // Springs, in small fixed steps so that a slow frame never blows them up.
    const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n, up = HIP_Y - drop, hk = (15 / Math.sqrt(m)) ** 2;
    for (let i = 0; i < n; i++) { this.yv += ((up - this.y) * hk - this.yv * 2 * 0.62 * Math.sqrt(hk)) * h; this.y += this.yv * h; }
    if (high !== undefined) { this.y = high; this.yv = 0; }
    if (spin !== undefined) { const h = this.spring.hips; h[0] = spin; h[3] = 0; T.hips = [spin, 0]; }
    for (const name of BONES) {
      if (/^(leg|shin|foot)/.test(name) && plant) continue;
      const t = T[name] ?? [0, 0, 0], s = this.spring[name], goal = [t[0], t[2] ?? 0, t[1]], w = name.startsWith('hand') || name === 'head' ? stiff * 0.85 : stiff;
      for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { s[j + 3] += ((goal[j] - s[j]) * w * w - s[j + 3] * 2 * damp * w) * h; s[j] += s[j + 3] * h; }
      this.bones[name].rotation.set(s[0], s[1], s[2]);
    }
    const hips = this.bones.hips; hips.position.y = Math.max(0.17, this.y) * this.legs;
    this.planted += ((plant ? 1 : 0) - this.planted) * (1 - Math.exp(-dt * 13));
    if (plant) {
      if (!this.stood) { hips.updateMatrix(); this.stand('L', HIP_X, 0); this.stand('R', -HIP_X, 4); }
      const e = 1 - Math.exp(-dt * swift), f = this.feet, goal = [...fl, hop[0], ...fr, hop[1]];
      for (let i = 0; i < 8; i += 4) { f[i] += (goal[i] - f[i]) * e; f[i + 2] += (goal[i + 1] - f[i + 2]) * e; f[i + 1] += (ANKLE + goal[i + 2] - f[i + 1]) * e; f[i + 3] += (goal[i + 3] - f[i + 3]) * e; }
      hips.updateMatrix(); this.leg('L', HIP_X, 0); this.leg('R', -HIP_X, 4);
    }
    this.stood = plant; if (this.planted < 0.98) this.settle();
    this.shoulder('L'); this.shoulder('R'); this.hand('L', q, dt); this.hand('R', q, dt);
  }

  /** Where the arm hangs on the collarbone at rest, and how far in it comes when it goes up. */
  private readonly joint = { L: AT.armL[0] - AT.clavL[0], R: AT.armR[0] - AT.clavR[0] }; private draw = 0;
  private readonly rides = {} as Record<'L' | 'R', THREE.Bone>;
  private readonly whole = new THREE.Matrix4(); private readonly half = new THREE.Matrix4(); private readonly turn = new THREE.Quaternion(); private readonly aside = new THREE.Quaternion();
  /**
   * A shoulder plate is skinned half to the collarbone, half to the arm. The average of two turns is thinner than either: at 160 degrees apart
   * the plate is a sliver, and the arm floats. Past RAISED it turns in one piece instead, about half as far as the arm. The skin still averages, so its
   * collarbone gets what makes the average come out right: twice the turn of the plate, less the arm, about the joint of the arm.
   */
  private shoulder(k: 'L' | 'R'): void {
    const arm = this.bones[`arm${k}`], ride = this.rides[k], q = arm.quaternion, up = 2 * (q.x * q.x + q.z * q.z) - 1, e = smooth(RAISED[0], RAISED[1], up), m = ride.matrix.identity().elements; arm.position.set(this.joint[k], 0, 0);
    if (e > 0) {
      // An arm that went up ahead of him would tip the plate over backwards, its dark hollow to the lens: the higher the hand, the more the plate goes up by the side.
      // Turned like that it is narrower, so it also comes in toward the neck, as a raised shoulder does.
      const s = k === 'L' ? 1 : -1, high = smooth(0.1, 0.9, up), far = 2 * Math.acos(clamp(q.w, -1, 1)), t = this.turn.set(q.x, q.y, q.z, q.w + 1).normalize().slerp(this.aside.setFromAxisAngle(AHEAD, s * far * 0.6), high);
      const a = this.whole.makeRotationFromQuaternion(q).elements, h = this.half.makeRotationFromQuaternion(t).elements, x = this.joint[k], d = this.draw * high * e;
      for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10]) m[i] += e * (2 * h[i] - a[i] - m[i]);
      // The arm of a narrow man comes in and up with it, or it would float beside his head: half of that already moves the plate, the collarbone's share is what is left.
      m[12] = x - m[0] * x - s * (2 * SHRUG * high * e - d / 2); m[13] = -m[1] * x - d * 0.22; m[14] = -m[2] * x; arm.position.set(x - s * d, d * 0.22, 0);
    }
    ride.matrixWorldNeedsUpdate = true;
  }

  private readonly target = new THREE.Vector3(); private readonly inverse = new THREE.Matrix4();
  private readonly spin = new THREE.Quaternion(); private readonly upper = new THREE.Quaternion(); private readonly axis = new THREE.Vector3(); private readonly joints = [new THREE.Vector3(), new THREE.Vector3()];
  /** Off his boots nothing solves the limbs: one that would go through the floor turns at the hip or the shoulder, just enough to lie on it. */
  private settle(): void {
    const b = this.bones, floor = -this.root.position.y / this.scale, m = this.whole; for (const n of BONES) b[n].updateMatrix();
    for (const k of ['L', 'R'] as const) {
      m.copy(b.hips.matrix); this.lie(m, b[`leg${k}`], b[`shin${k}`], b[`foot${k}`], SOLE, floor);
      m.multiply(b.spine.matrix).multiply(b.chest.matrix).multiply(b[`clav${k}`].matrix); this.lie(m, b[`arm${k}`], b[`fore${k}`], b[`hand${k}`], TIPS, floor);
    }
  }
  private lie(parent: THREE.Matrix4, root: THREE.Bone, mid: THREE.Bone, end: THREE.Bone, tip: THREE.Vector3, floor: number): void {
    const [from, at] = this.joints, up = this.upper.setFromRotationMatrix(parent);
    // The furthest joint last: it has the final word.
    for (const [part, room] of [[0, 0.12], [1, 0.12], [2, 0.06]]) {
      const m = this.half.multiplyMatrices(parent, root.matrix); from.setFromMatrixPosition(m);
      if (part === 0) at.copy(mid.position); else { m.multiply(mid.matrix); if (part === 1) at.copy(end.position); else { m.multiply(end.matrix); at.copy(tip); } }
      at.applyMatrix4(m); if (at.y >= floor + room) continue;
      const v = at.sub(from), far = v.length(), rise = Math.asin(clamp((floor + room - from.y) / far, -1, 0.9)) - Math.asin(clamp(v.y / far, -1, 1)); if (rise <= 0) continue;
      this.axis.set(-v.z, 0, v.x); if (this.axis.lengthSq() < 1e-6) this.axis.set(-1, 0, 0); this.spin.setFromAxisAngle(this.axis.normalize(), rise);
      // The turn is about the floor; the bone wants it in the frame of its parent.
      root.quaternion.premultiply(up).premultiply(this.spin).premultiply(up.invert()); up.invert(); root.updateMatrix();
    }
  }
  private stood = true;
  /** The boots take the weight again: they start from where the ankles are, never from under the floor, or the legs would swing through it on the way up. */
  private stand(k: 'L' | 'R', x: number, i: number): void {
    const l = this.legs, leg = this.bones[`leg${k}`], shin = this.bones[`shin${k}`]; leg.updateMatrix(); shin.updateMatrix();
    const a = this.target.copy(this.bones[`foot${k}`].position).applyMatrix4(shin.matrix).applyMatrix4(leg.matrix).applyMatrix4(this.bones.hips.matrix).divideScalar(l);
    this.feet[i] = a.x + x - x / l; this.feet[i + 1] = Math.max(ANKLE, a.y); this.feet[i + 2] = a.z;
  }
  /** Two-bone solve from hip to ankle: knee forward, boot flat unless the gait tips it. */
  private leg(k: 'L' | 'R', x: number, i: number): void {
    const l = this.legs, t = this.target.set(x + (this.feet[i] - x) * l, this.feet[i + 1] * l, this.feet[i + 2] * l).applyMatrix4(this.inverse.copy(this.bones.hips.matrix).invert()); t.x -= x; t.y += (HIP_Y - 0.95) * l; t.divideScalar(l);
    const d = clamp(t.length(), 0.25, THIGH + SHIN - 0.004), flat = Math.hypot(t.x, t.y), roll = Math.atan2(t.x, -t.y), pitch = -Math.atan2(t.z, flat);
    const bend = Math.PI - Math.acos(clamp((THIGH ** 2 + SHIN ** 2 - d * d) / (2 * THIGH * SHIN), -1, 1)), up = Math.acos(clamp((THIGH ** 2 + d * d - SHIN ** 2) / (2 * THIGH * d), -1, 1));
    const leg = this.bones[`leg${k}`], shin = this.bones[`shin${k}`], foot = this.bones[`foot${k}`], w = this.planted, hx = this.bones.hips.rotation.x, hz = this.bones.hips.rotation.z;
    const to = (b: THREE.Bone, ax: number, az: number) => { b.rotation.x += (ax - b.rotation.x) * w; b.rotation.z += (az - b.rotation.z) * w; b.rotation.y *= 1 - w; };
    to(leg, pitch - up, roll); to(shin, bend, 0); to(foot, -(hx + pitch - up + bend) + this.feet[i + 3], -(hz + roll) * 0.8);
    // The springs pick up from here if the player is knocked off the feet.
    for (const n of [`leg${k}`, `shin${k}`, `foot${k}`] as Bone[]) { const r = this.bones[n].rotation, s = this.spring[n]; s[0] = r.x; s[1] = r.y; s[2] = r.z; s[3] = s[4] = s[5] = 0; }
  }

  private land(): void { if (!this.landed) { this.landed = true; this.yv = -1.4 * this.mass; this.onLand?.(); } }

  /** Knocked off the feet, a flight, the floor, a dead stop, then the climb back up. */
  private span = 0;
  private fallen(left: number, set: (n: Bone, x: number, z?: number, y?: number) => void, fl: number[], fr: number[]): [number, boolean, number, number] {
    const t = this.since, air = 0.2 + 0.05 / this.mass, sway = Math.sin(this.clock * 3 + this.mass * 9) > 0 ? 1 : -1;
    // Somebody who is up again in half the time climbs faster too, or nobody would see him fall.
    if (!t) this.span = left; const rise = this.span < 40 ? this.span / 2 : 26;
    if (left < rise) {
      // Up through one knee, a hand on the ground, head last.
      const p = 1 - left / rise, e = smooth(0.25, 1, p); fl[0] = 0.24; fl[1] = 0.22; fr[0] = -0.24; fr[1] = -0.3 * (1 - e) - 0.05;
      set('hips', 0.55 * (1 - e) + 0.1); set('spine', 0.35 * (1 - e)); set('chest', 0.25 * (1 - e)); set('head', 0.3 * (1 - e) - 0.1);
      set('armL', -0.75 * (1 - e), 0.25); set('foreL', -0.8); set('armR', -0.5 * (1 - e), -0.3); set('foreR', -0.25 - 0.4 * e); return [0.5 * (1 - e) + 0.09, true, 12 / Math.sqrt(this.mass), 0.95];
    }
    if (t < air) {
      const p = t / air; set('hips', -0.5 - 0.95 * p, 0.12 * sway); set('spine', 0.4 * (1 - p)); set('chest', 0.35 * (1 - p)); set('neck', 0.3); set('head', 0.45);
      set('armL', -1.5, 0.55); set('armR', -1.35, -0.6); set('foreL', -0.4); set('foreR', -0.5); set('legL', -1.0, 0.12); set('legR', -0.7, -0.14); set('shinL', 0.55); set('shinR', 0.8);
      return [-0.1 * Math.sin(p * Math.PI) + 0.62 * p * p, false, 26, 0.7];
    }
    this.land(); const jolt = Math.exp(-(t - air) * 7);
    set('hips', -1.48, 0.1 * sway); set('spine', -0.05 + 0.2 * jolt); set('chest', -0.1 + 0.25 * jolt); set('neck', 0.12); set('head', 0.12 + 0.5 * jolt, 0, 0.35 * sway * (1 - jolt));
    set('armL', -0.35 - 0.8 * jolt, 1.05); set('armR', -0.2 - 0.9 * jolt, -1.15); set('foreL', -0.45); set('foreR', -0.55); set('legL', -0.35 - 0.5 * jolt, 0.22); set('legR', -0.05 - 0.55 * jolt, -0.26); set('shinL', 0.65); set('shinR', 0.2 + 0.3 * jolt); set('footL', 0.35); set('footR', 0.4);
    return [HIP_Y - 0.21 - 0.1 * Math.abs(Math.sin((t - air) * 13)) * jolt, false, 19, 0.6];
  }

  /** The keeper's dive: push, full stretch, hip and shoulder on the floor, slide, up. */
  private diving(q: Motion, set: (n: Bone, x: number, z?: number, y?: number) => void, fl: number[], fr: number[]): [number, boolean, number, number] {
    const left = q.left ?? 0, s = q.side ?? 1, hold = q.carrying, high = clamp((q.reach ?? 1) / 2.3, 0, 1);
    // Back up: the knees come under him first, and only then do the boots take the weight.
    if (left < 20 && left >= 11) { set('hips', 0.5, -s * (left > 16 ? 1.1 : 0.3)); set('spine', 0.3); set('armL', -0.9, 0.35); set('armR', -0.9, -0.35); set('foreL', -0.9, hold ? -0.4 : 0); set('foreR', -0.9, hold ? 0.4 : 0); set('legL', -2.1, 0.1); set('legR', -2.1, -0.1); set('shinL', 2.4); set('shinR', 2.4); set('footL', 0.2); set('footR', 0.2); return [left > 16 ? 0.62 : 0.45, false, 26, 0.9]; }
    if (left < 20) { const e = smooth(0, 1, 1 - left / 11); fl[0] = 0.26; fl[1] = 0.12; fr[0] = -0.26; fr[1] = -0.12; set('hips', 0.4 * (1 - e) + 0.1); set('spine', 0.25 * (1 - e)); set('armL', -0.7, 0.3); set('armR', -0.7, -0.3); set('foreL', -1, hold ? -0.4 : 0); set('foreR', -1, hold ? 0.4 : 0); return [0.42 * (1 - e) + 0.12, true, 14, 0.9]; }
    // Lying along the dive: the whole trunk rolls toward the side, both arms past the head. Near the floor the chest and the lower arm come up, the lower leg comes in: they lie on it.
    const air = left > 36, p = air ? 1 - (left - 36) / 22 : 1; if (!air) this.land();
    const flat = smooth(0.4, 0.9, p), lean = -s * (0.45 + 0.95 * smooth(0, 0.6, p)), tuck = hold && !air ? 1 : 0, low = 2.5 + 0.3 * flat, bow = -0.12 + 0.3 * flat, under = 0.05 - 0.32 * flat;
    set('hips', 0.05, lean); set('spine', 0, s * bow); set('chest', -0.05, s * bow, 0); set('neck', 0, s * 0.2); set('head', -0.05, s * 0.2);
    set('armL', tuck ? -0.9 : -0.15, tuck ? 0.1 : s > 0 ? low : 2.85); set('armR', tuck ? -0.9 : -0.15, tuck ? -0.1 : s > 0 ? -2.85 : -low); set('foreL', tuck ? -1.7 : -0.12, tuck ? -0.5 : 0); set('foreR', tuck ? -1.7 : -0.12, tuck ? 0.5 : 0);
    set('legL', s > 0 ? -0.75 * p : 0.1, s > 0 ? under : 0.18); set('legR', s > 0 ? 0.1 : -0.75 * p, s > 0 ? -0.18 : -under); set('shinL', s > 0 ? 1.15 * p : 0.2); set('shinR', s > 0 ? 0.2 : 1.15 * p); set('footL', 0.5); set('footR', 0.5);
    const y = air ? HIP_Y - 0.12 + (0.05 + 0.3 * high) * Math.sin(p * Math.PI) - 0.45 * p * p * (1 - 0.35 * high) : 0.3;
    return [HIP_Y - y, false, 27, 0.75];
  }
}
export type { Kit, Look } from './body';
