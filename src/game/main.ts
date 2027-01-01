import * as THREE from 'three';
import './style.css';
import './home.css';
import './clubs.css'; import './ceremony.css'; import './summons.css'; import './changes.css'; import './commands.css'; import './options.css'; import './guide.css';
import './versus.css';
import './locker.css'; import './season.css'; import './clash.css'; import './result.css'; import './carried.css'; import './calendar.css'; import './records.css'; import './scout.css'; import './planning.css'; import './messages.css'; import './lockers.css'; import './markets.css'; import './terminal.css'; import './ending.css'; import './gala.css'; import './winter.css'; import './receipts.css'; import './word.css'; import './sagas.css'; import './offseason.css'; import './signing.css'; import './evening.css';
import './inspection.css';
import './news.css';
import './walkin.css'; import './press.css'; import './halt.css'; import './board.css';
import './foot.css'; import './ask.css';
import { flip, layersOf, Music, other, songOf, walkOf, tuneOf, type Usual } from './music';
import { KEPT as HEARD_NOW, TRYING, trying, type Trying } from './kept';
import { atGoal } from './throwing';
import { WALK, WALK_LASTS, arrow, beatAt, billing, headline, placeOf, recordOf, shotAt, stanceOf, type Words } from './walkin';
import { News } from './news';
import { Home, apple, installed } from '../offline/home';
import { lettered } from './lettering';
import { APPS, inApp, NAMES, NEXT_LOOK, nextTheme, pickClub, themeOf, type Theme } from './home';
import { frontPage, signed } from './front';
import { Options, TENTHS, type Option } from './options';
import { TitleHero } from './title-hero';
import { Guide } from './guide';
import { giveOrder, type Order, EMPTY, keeping, unkept as deserted, raging, notchOf, swinging, pressure, dashOf, ARENA, shotOf, bending, onceFor, powerOf, LOB, loftOf, STRIKE, NO_INPUT, synergy, INJURY_TICKS, BREAKER, ENERGY, KINDS, OVERLOAD, SPOTS, charged, SHUTTERS, heldBy, multiplier, shutterLift, shutterWarns, BALL_R, TICK, attackDir, createMatch, faceOff, dueling, momentOf, DROP, type GameEvent, type Input, type Match, GOAL_TICKS, rivalOf } from '../core/match';
import { play } from '../core/session';
import { PAYS, ROOM, salute } from './salute';
import { SIGNATURES, STRIKES, WHEEL, acclaimed, dark, type Celebration, type Signature } from './celebrate';
import { VICTORY, gestureOf, litFor, victor, type Scored } from './acclaim';
import { Wardrobe, dusted, vent } from './props';
import { Contact } from './contact';
import { Sparks } from './sparks';
import { SPOT, Spotlight } from './spotlight';
import { Beams } from './beams';
import { shirtOf, MASS, type Role, type Squad } from '../core/squads';
import { rival } from '../core/story';
import { defaultTuning, type Tuning } from '../core/tuning';
import { Sound } from './audio';
import { Controls, type Setup } from './controls';
import { defaults, feelOf, honestBinds, honestFeel, honestPlay, LAYOUT, WIDEST, backMark, namesOf, type Act } from './bindings';
import { codeOf, orderOf, ORDER_ACTS, ORDER_NAMES } from './orders';
import { Commands, type Behind } from './commands'; import { Keys } from './keys';
import { Lag } from './lag';
import { HAND, TV, LIGHT } from './device';
import { handScales, Pace, SCALES } from './pace';
import { Figure, type Pose } from './figure';
import { moveOf, Moves, roar, saidIn, upset, wallward, type Said } from './moves';
import { THROW, type Throw } from './gestures';
import { fileName, pick, save } from './season-file';
import { portrait } from './sculpt';
import { recruit } from './recruit';
import { glide, pushed, turn } from './reader';
import { lookOf, spareLook } from '../core/faces';
import { Debris } from './fx';
import { GRAB, Gantry, lifted } from './gantry';
import { Ball } from './ball';
import { BallTrail } from './ball-trail';
import { rolling } from './rolling';
import { LEVELS } from '../core/skill';
import { MOVES, SHOWSTOPPER, SLINGSHOT, TRAP, linkOf } from '../core/links';
import { Card } from './card';
import { Changes } from './changes';
import { calls } from './trade';
import { RING, fate } from './drop-words';
import { ImpactCam } from './impact';
import { CAMERAS, keptCamera, liesDown, nextCamera, OVERHEAD, screenOf, speck, turned, VIEWS, type Camera } from './overhead';
import { LinkUps } from './linkups';
import { Halt, type Scene } from './halt';
import { Menu } from './menu';
import { pads } from './pads';
import { Meter } from './meter';
import { thrown as noted, Throws } from './throw-log';
import { Played } from './played-log';
import { NOTCH, forceOf } from './force';
import { Feed, FeedView, type Item } from './feed';
import { OVERLOAD_COLORS, Overloads } from './overloads';
import { LOOT_COLORS, LootView } from './loot';
import { COIN, COIN_WORTH, PIECES } from '../core/loot';
import { Screens, type Screen } from './screens';
import { Tale, why } from './tale';
import { Touch, fingered } from './touch';
import { Table } from './season';
import { LEDGER, Shelf } from './shelf';
import { leaving, wayOut } from './way-out';
import { away, pace } from './simulate';
import { pass } from '../core/purse';
import { changes as altered, dressed, room } from '../core/friendly';
import { bout, CLUBS, close, enter, feud, foeOf, follow, isFinal, kickOff, mine, ours, over, next, press, sheet, start, today, type Club, type Season, type Sheet } from '../core/season';
import { speak } from '../core/underworld';
import { count, tally } from '../core/tally';
import type { Club as House } from './houses';
import { SIDES, paintClubs, paintSides } from './colours';
import { badge, paintCrests } from './crest';
import { layoutOf } from './layout';
import { WayBack } from './way-back';
import { Ask } from './ask';
import { Versus, drawn, honestPair, houseOf, opening, type Pair } from './versus';
import { Log, write } from './log';
import { DRILLS, Training } from '../core/training';
import { Lesson } from './lesson';
import { Me } from './me';
import { Watcher } from '../core/watch-log';
import { NEWEST, PLAYABLE } from '../core/invited';
import { Dash } from './dash';
import { COLORS, GUESTS, KITS, PLAIN, Stage, type Quality } from './stage';
import { KEPT, honestCalls, hooded, verdict, type Call, type Hood } from './blind';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
let match: Match = createMatch(), told = tally();
/** When the last whistle went. */
let whistled = 0;
/** The bench was called from the pause: it goes back there. */
let recall = false;
/** The season under way, and what the match being played leaves behind. */
let season: Season | undefined, log: Sheet = sheet();
let tuning: Tuning = { ...defaultTuning };
const feel = { shake: 1, volume: 0.8, weight: 1, metal: 1 };
let view: Camera = 'classic', tilt = 1, closeUp = 0, scorer = -1, /** Who struck the last ball as it came. */ firstTime = -1, act: Celebration = 'fist', party = 0, /** Every goal of the match, for the end of it. */ scored: Scored[] = [], /** Whose scene the win is, and how long ago the whistle was, in seconds of the screen. */ champ = -1, won = 0, spot: { x: number; z: number } | undefined;
let quality: Quality = TV ? 'low' : 'high', paused = false, switchHeld = false, demo = new URLSearchParams(location.search).has('demo'), trauma = 0, zoom = 1;
let lastSecond = 0, beaten = -1;
const kick = new THREE.Vector2(), focus = new THREE.Vector3();

// The arena paints its names once: the fonts have to be there first.
await lettered();
const stage = new Stage($<HTMLCanvasElement>('view'), match.pylons);
stage.setQuality(quality);
const sound = new Sound(), debris = new Debris(stage.scene), sparks = new Sparks(stage.scene), contact = new Contact(stage.scene, 18), meter = new Meter();
sound.doors(false); sound.prepare(); sound.listen(); sound.keep(HEARD_NOW);
const music = new Music(sound.ctx!, sound.loaded);
/** What the person plays with, and which button does what. */
const setup: Setup = { play: 'auto', binds: defaults(), feel: feelOf() };
$('force').style.setProperty('--notch', `${NOTCH * 100}%`);
const controls = new Controls(() => { sound.unlock(); }, setup);
const touch = controls.touch = new Touch({ mode: () => seat(), any: () => sound.unlock() });
/** The picture leaves the thumbs their own ground, when the phone stands up. */
function seat(): void { const deck = $('deck').offsetHeight; document.body.style.setProperty('--deck', `${deck}px`); if (deck !== stage.deck) { stage.deck = deck; stage.resize(); } }
addEventListener('resize', () => seat());
/** Silhouettes tell the roles apart before any label does. */
const BULK: Record<Role, number> = { Goalkeeper: 1.12, Tank: 1.24, Enforcer: 1.1, Disruptor: 1, Playmaker: 0.93, Striker: 0.93 };
type Who = { team: 0 | 1; role: Role; number: number; back?: number; name?: string; club: string; implant?: string };
/** The clubs of the league have a bare armour in the bank (tools/sculpt/recruits.py): whoever was never painted in their colours wears it, rather than a body made in code. */
const faceIn = (name: string | undefined, role: Role, club: string): string | undefined => (season && lookOf(season, name)) ?? (name && CLUBS.some((c) => c.short === club) && !portrait(name, club) ? spareLook(name, role, season) : undefined);
const build = (p: Who, i: number) => {
  // One body for all: how many Tanks a club sends out would give it away.
  if (p.club in PLAIN) return new Figure({ role: p.role === 'Goalkeeper' ? p.role : 'Disruptor', number: shirtOf(p), kit: PLAIN[p.club as Hood], seed: i }, p.role === 'Goalkeeper' ? BULK.Goalkeeper : 1, 1);
  const look = faceIn(p.name, p.role, p.club), gk = p.role === 'Goalkeeper', kit = p.club in GUESTS ? GUESTS[p.club as keyof typeof GUESTS] : p.club === 'ANVIL' ? (gk ? KITS.anvilKeeper : KITS.anvil) : gk ? KITS.boilermenKeeper : KITS.boilermen;
  return new Figure({ role: p.role, number: shirtOf(p), name: p.name, paint: look ? recruit(look, p.club, shirtOf(p), p.name!) : portrait(p.name, p.club), crest: p.club, kit, seed: i }, BULK[p.role], MASS[p.role]);
};
/** The men of both clubs, the bench included: whoever is not in the match leaves (`gather`). `figures` holds who stands in each place right now. A recruit is known by his face too: it changes when he is thirty, and another career has another man under his number. */
const cast = new Map<string, Figure>(), keyOf = (p: { team: 0 | 1; role: Role; number: number; back?: number; name?: string }) => { const { short } = match.squads[p.team]; return `${short}|${p.number}|${shirtOf(p)}|${faceIn(p.name, p.role, short) ?? ''}`; };
const crewOf = (m: Match): Who[] => [...m.players, ...m.bench.flatMap((l, team) => l.map((q) => ({ ...q, team: team as 0 | 1 })))].map((p) => ({ ...p, club: m.squads[p.team].short }));
const figures: Figure[] = [];
const struck = new THREE.Vector3();
/** How much of a sound or a shake reaches the camera from there. */
const nearby = (x: number, z: number) => Math.max(0, 1 - Math.hypot(x - focus.x, z - focus.z) / 26);
/** The wrestling moves on screen, and how fast each man was going before the tick: a tackle turns the man it hits round, and overwrites his speed. */
let said: Said | undefined; const moves = new Moves(), ran = new Float32Array(36);
/** How many were ever put together: no two men on the floor run in step. */
let joined = 0;
function join(who: Who): void {
  const key = keyOf(who), f = build(who, joined++); cast.set(key, f); f.root.visible = false; stage.scene.add(f.root); stage.bring(() => f.cover()); /* His painting reaches the chip behind the menus, one man at a time, or the first image of the match would wait for all of them. */ f.onPaint = (map) => stage.bring(() => { if (cast.get(key) !== f || screens.now === 'match') return; stage.renderer.initTexture(map); stage.expect(f.root, () => cast.get(key) !== f); }); const mass = MASS[who.role], at = f.root.position;
  f.onStep = (v) => { const n = nearby(at.x, at.z); /* Seen, not heard: one boot is fine, five men running are an endless drum roll. */ if (mass > 1.5) trauma = Math.max(trauma, 0.17 * n); if (v > 7) debris.burst(at.x, 0.05, at.z, mass > 1.2 ? 4 : 1, 1.6, 0x6d6a66, 0.07 * mass); };
  f.onStrike = (floor, by, power) => {
    if (screens.staged) return;
    if (act === 'valve') { sound.clang(power, 1); if (power === 1) sound.steam(); trauma = Math.max(trauma, 0.5 * power); if (power === 1) { f.bones.chest.localToWorld(struck.set(0, WHEEL.y, WHEEL.z)); sparks.burst(struck.x, struck.y, struck.z, 30, 7); stage.crowd.excite(1.4); controls.rumble(0.7, 0.4, 260); } return; }
    if (act === 'lights') { sound.breaker(1, 1); trauma = Math.max(trauma, 0.15); controls.rumble(0.3, 0.2, 120); return; }
    if (act === 'gate') { sound.clang(power, 1); if (power < 1) sound.land(mass, 1); trauma = Math.max(trauma, 0.6 * power); for (const b of by) { f.bones[b].getWorldPosition(struck); sparks.burst(struck.x, struck.y, struck.z, Math.round(22 * power), 8 * power); } if (power === 1) { stage.crowd.excite(1.4); controls.rumble(0.7, 0.4, 220); } return; }
    if (act === 'ice') { sound.floored(0.5, 1); sound.ice(); trauma = Math.max(trauma, 0.6); stage.crack(at.x, at.z, 3); stage.dust(at.x, at.z, 3.6); debris.burst(at.x, 0.1, at.z, 40, 6, 0xbfe4ff, 0.13); stage.crowd.excite(1.4); controls.rumble(0.7, 0.4, 200); return; }
    if (act === 'shutter') { sound.clang(1, 1); trauma = Math.max(trauma, 0.35); stage.crowd.excite(1.4); controls.rumble(0.6, 0.4, 120); return; }
    if (act === 'angle') { sound.wall(34, 1); trauma = Math.max(trauma, 0.2); f.bones.handL.getWorldPosition(struck); sparks.burst(struck.x, struck.y, struck.z, 26, 7); stage.crowd.excite(1.4); controls.rumble(0.4, 0.3, 120); return; }
    if (act === 'stoke') { if (power < 1) { sound.coal(power); trauma = Math.max(trauma, 0.12); return; } sound.clang(0.9, 1); sound.steam(); trauma = Math.max(trauma, 0.45); stage.dust(at.x, at.z, 1.6); stage.crowd.excite(1.6); controls.rumble(0.7, 0.4, 240); return; }
    if (act === 'dust') { if (power === 1) { stage.crowd.excite(2.1); controls.rumble(0.3, 0.3, 160); return; } sound.brush(); for (const b of by) dusted(f, b, (x, y, z) => stage.smoke(x, y, z)); return; }
    if (act === 'anchor') {
      sound.chain(Math.min(1, power)); if (power < 1) { trauma = Math.max(trauma, 0.12); return; }
      const [x, z] = STRIKES.anchor.spot!; f.root.localToWorld(struck.set(x, 0, z)); sound.floored(1, 1); sound.clang(0.8, 1); trauma = 1; stage.crack(struck.x, struck.z, 3 * power); stage.dust(struck.x, struck.z, 2.6 * power); debris.burst(struck.x, 0.1, struck.z, 60, 7, 0x8b8680, 0.18); sparks.burst(struck.x, 0.1, struck.z, 60, 12); stage.crowd.excite(2.1); controls.rumble(1, 0.6, 300); return;
    }
    if (!floor) { sound.land(mass * 0.7, 0.8); trauma = Math.max(trauma, 0.22); return; }
    if (act === 'blows') sound.floored(power / 1.6, 1); sound.land(mass * 1.3, 1); trauma = Math.min(1, (0.55 + 0.2 * mass) * power); stage.crack(at.x, at.z + 0.3, (2.6 + mass) * power); stage.dust(at.x, at.z, (2.4 + mass) * power); debris.burst(at.x, 0.1, at.z, Math.round(34 * power), 6, 0x8b8680, 0.16); for (const b of by) { f.bones[b].getWorldPosition(struck); sparks.burst(struck.x, 0.1, struck.z, (36 * power) / by.length, 9 * Math.sqrt(power)); } stage.crowd.excite(1.2 * power); controls.rumble(0.8, 0.4, 220);
  };
  f.onLand = () => {
    const n = nearby(at.x, at.z), t = moves.taken(figures.indexOf(f));
    // The second beat of a move: the man meets the floor.
    if (t) { sound.floored(t.power, n); trauma = Math.max(trauma, 0.62 * n); stage.dust(at.x, at.z, 3.4); debris.burst(at.x, 0.1, at.z, 34, 6.5, 0x77736e, 0.14); stage.crack(at.x, at.z, 2.7); return; }
    sound.land(mass, n); trauma = Math.min(1, Math.max(trauma, (0.2 + 0.16 * mass) * n)); debris.burst(at.x, 0.1, at.z, 10 + Math.round(mass * 10), 4.5, 0x77736e, 0.13 * mass); stage.dust(at.x, at.z, 1.5 + mass); if (mass > 1.05) stage.crack(at.x, at.z, 1.3 + mass * 0.8);
  };
}
/** The two clubs of a quick match, mine first. */
let pair: Pair = [0, NEWEST];
/** The two clubs of a blind test, until it is left. Never written down: the next screen would tell. */
let secret: Pair | undefined, answer: ReturnType<typeof verdict> | undefined;
/** A blind test shows the whole floor at once, for a club is told by where its men stand. On a wide screen it lies on its side. */
const lying = () => (secret ? stage.camera.aspect > 1 : liesDown(view, stage.camera.aspect));
/** Degrees. Wide enough that the camera stays under 120 m on a phone held upright: past 200 nothing is drawn. */
const WHOLE = 44;
const wardrobe = new Wardrobe();
function equip(): void { wardrobe.dress(secret || school ? [] : crewOf(match).flatMap((p): [Figure, Signature][] => { const act = SIGNATURES[p.name ?? ''], f = cast.get(keyOf(p)); return act && f ? [[f, act]] : []; })); }
let clubs = ''; const playing = (key: string) => match.squads.some((s) => key.startsWith(s.short + '|')), /** Not painted whole: his face is in his key. */ raw = (key: string) => !key.endsWith('|');
/** The bodies of both clubs are there before anybody walks out. */
const gather = () => {
  const crew = new Set(crewOf(match).map((p) => { const k = keyOf(p); if (!cast.has(k)) join(p); cast.get(k)!.wear(p.implant); return k; }));
  // Eleven clubs, and hundreds of recruits in a long career: who is not here tonight leaves, and is put together again if he comes back.
  const here = (key: string) => (raw(key) ? crew.has(key) : playing(key));
  const now = [...match.squads.map((s) => s.short), ...[...crew].filter(raw)].join(); if (now !== clubs) { clubs = now; for (const [k, f] of cast) if (!here(k)) { f.leave(); cast.delete(k); } }
};
/** Seconds of the walk-in still to come. */
let arrival = 0; /** What the announcer opens with, on an evening that counts: the teams walk in one after the other. */ let grand: Words | undefined;
/** The hammer of the Anvil Dome falls on every tenth second. */
const BEAT = 10;
/** The home club of the day dresses the arena, and a blind test always has the same one; a final belongs to both. A quick match is played at my own club's. */
let hall: string = 'BOILERMEN'; const host = () => { const [a, b] = drill >= 0 || secret ? ['BOILERMEN' as House] : season && !over(season) ? today(season)[0].map((c) => CLUBS[c].short as House) : [houseOf(PLAYABLE[pair[0]].short).club]; stage.host(a, season && isFinal(season) ? b : undefined); sound.place(a); hall = a; };
gather(); match.players.forEach((p) => figures.push(cast.get(keyOf(p))!));

/** Puts the right body in each place after a substitution or a new match. */
function field(): void {
  gather(); equip();
  match.players.forEach((p, i) => {
    const f = cast.get(keyOf(p))!; if (figures[i] !== f) { figures[i].root.visible = false; figures[i] = f; f.root.rotation.y = Math.atan2(p.fx, p.fy); }
    f.root.visible = !p.out; f.root.rotation.z = 0;
  });
}
const gantry = new Gantry(stage.scene), harness = new THREE.Vector3(), spotlight = new Spotlight(stage.scene, gantry.beam), beams = new Beams(); let hailed: Figure | undefined; /** How far the show of a goal has been heard: the money, the music. */ let played = 0;
/** The lamp finds the man who scored; the arena steps back, and his edge burns in the colour of his club. */
function hail(f: Figure, team: number, beam = true): void { if (beam) unhail(); hailed = f; if (beam) beams.start('goal', SIDES[team]); spotlight.start(SIDES[team], beam, beam ? litFor(act) : undefined); }
function unhail(): void { spotlight.stop(); beams.stop(); stage.dim(0); hailed?.rim(1); hailed = undefined; blackout(0); }
/** With the arena out, nobody but the man of the moment keeps his edge. */
let night = 0;
function blackout(k: number): void { if (k === night) return; night = k; figures.forEach((f) => { if (f !== hailed) f.rim(1 - k); }); }

const marker = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.1, 40), new THREE.MeshBasicMaterial({ color: SIDES[0] }));
marker.rotation.x = -Math.PI / 2;
const aim = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 3), marker.material); aim.rotation.set(Math.PI / 2, 0, 0);
const holder = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.84, 32), new THREE.MeshBasicMaterial({ color: COLORS.amber })); holder.rotation.x = -Math.PI / 2;
/** The duel at the drop: a ring closes on the ball's mark, and touches it at the right moment. It stops where he pressed. `word`: what became of his press, for a second. */
const closing = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 64), new THREE.MeshBasicMaterial({ color: COLORS.amber })); closing.rotation.x = -Math.PI / 2; closing.visible = false;
let word = '', wordLeft = 0;
/** In Training the word says by how much. With nobody to beat, winning it is not the point: the moment is. */
const taught = (said: string, off?: number): string => ((said === 'Perfect' || said === 'Yours') && school?.now.aim && school.sent < 0 ? 'Steer as you press' : off === undefined || said === 'Perfect' ? said : `${said === 'Yours' && school?.now.order ? (off < 0 ? 'Early' : 'Late') : said} · ${(Math.abs(off) / 60).toFixed(2)} s`);
stage.scene.add(marker, aim, holder, closing);
const steel = new Ball(stage.scene), ball = steel.mesh, ballMat = steel.mat;
/** Perfect Geometry: seconds the trail of the ball still wears the colour of the team that played the wall. */
let mirrored = 0, mirrorOf: 0 | 1 = 0;
const tail = new BallTrail(stage.scene), trail = tail.mesh; for (const o of [marker, holder, trail]) stage.expect(o);
// A television has not been measured: it goes without the beams.
if (!TV) { stage.scene.add(beams.group); stage.expect(beams.group, undefined, true); /* First seen at a goal: a match started within seconds of the menu must not build them there. */ }
const screens = new Screens(stage, figures, ball), eye = new THREE.Vector3(), look = new THREE.Vector3(), tagAt = new THREE.Vector3();
const lootView = new LootView(stage.scene, match.players.length);
const overloads = new Overloads(stage.scene, stage.shutters[0].slab.material as THREE.MeshStandardMaterial, match.players.length); let sparkIn = 0;
const linkups = new LinkUps(stage.scene), impact = new ImpactCam($('flash'), (on) => sound.hush(on));
const card = new Card({ tick: () => sound.move(), press: () => sound.click() });
const changes = new Changes({ season: () => season, bench: (code) => controls.is(code, 'bench'), cards: (l, at) => card.open(l, at), tick: () => sound.move(), press: () => sound.click(), closed: () => { controls.drop(); if (recall) { recall = false; pause(true); } } });

interface Snap { p: { x: number; y: number; lift: number }[]; b: THREE.Vector3 }
const snap = (): Snap => ({ p: match.players.map(({ x, y, lift }) => ({ x, y, lift })), b: new THREE.Vector3(match.ball.x, match.ball.z, match.ball.y) });
let prev = snap(), now = snap();
/** Seconds left of a throw's follow-through, and of the fire on a Showstopper. */
const hurled = new Float32Array(18), reach = new Float32Array(18), thrown = new Float32Array(18), /** The same for a throw from the hand, which one it is, and the arm. */ throwing = new Float32Array(18), kindOf = new Array<Throw>(18).fill('shot'), armOf = new Int8Array(18).fill(-1); let blaze = 0, blazeOf = 0;
const hurt = new Float32Array(18), smoulder = new Float32Array(18);
const wake = match.players.map(() => 0);
/** What each man leaves behind him after a shutter: 1 a short trail, 2 a long one. */
const dashing = new Uint8Array(18), trails = new Dash(stage.scene, 18);
const label = (id: number) => { const p = match.players[id]; if (secret) return `Number ${shirtOf(p)}`; return `${shirtOf(p)} ${p.name ? `${p.name} · ` : ''}${p.role}`; };
function say(big: string, small: string, team?: 0 | 1): void {
  $('banner').hidden = !big; $('banner-big').textContent = big; $('banner-small').textContent = small;
  $('banner').dataset.team = team === undefined ? '' : String(team);
}

function onEvent(e: GameEvent): void {
  switch (e.type) {
    case 'tackle': {
      const near = Math.max(0, 1 - Math.hypot(e.x - focus.x, e.y - focus.z) / 34), mine = e.by === match.active || e.victim === match.active;
      const big = e.frozen || mine; sound.tackle(e.heavy, e.power, big ? 1 : near * 0.55); if (e.heavy && (big || near > 0.4)) music.duck();
      hurt[e.victim] = e.heavy ? 1 : 0.55; stage.crowd.excite(e.heavy ? 0.55 : 0.2);
      const by = match.players[e.by], to = match.players[e.victim], blow = { heavy: e.heavy, felled: to.mode === 'down', power: e.power, into: -(ran[e.victim * 2] * e.dx + ran[e.victim * 2 + 1] * e.dy), by, to, wall: wallward(e.x, e.y, e.dx, e.dy), foe: rivalOf(match), said }, move = school ? undefined : moveOf(blow);
      if (move) { moves.start(e.by, e.victim, move, e.power); stage.crowd.excite(roar(upset(blow))); }
      // The great knock-outs: the Guillotine, or a full charge that takes the ball. Only where the person is looking.
      const jaws = match.events.some((q) => q.type === 'link' && q.kind === 1 && q.move === 'made');
      if (match.players[e.victim].mode === 'down' && (jaws || (e.stripped && e.power >= 0.9)) && nearby(e.x, e.y) > 0.4) impact.start('ko', match, e.x, e.y, e.dx, e.dy, [e.by, e.victim]);
      if (big) { trauma = Math.min(1, trauma + (e.heavy ? 0.65 + 0.35 * e.power : 0.34 + 0.2 * e.power)); kick.set(e.dx, e.dy).multiplyScalar(e.heavy ? 1.3 : 0.5); }
      if (e.heavy) stage.shock.strike(e.x, 1.25, e.y, SIDES[match.players[e.by].team], 0.75 + 0.35 * e.power);
      if (e.heavy) sparks.burst(e.x, 1.3, e.y, to.mode !== 'down' ? 28 : /* From above they would hide the move. */ move && view !== 'broadcast' ? 14 : 44, 11, e.dx * 7, e.dy * 7); else debris.burst(e.x, 1.3, e.y, 14, 7, COLORS.amber, 0.13, e.dx * 7, e.dy * 7);
      debris.burst(e.x, 0.3, e.y, e.heavy ? 22 : 8, 6, 0x8b94a3, 0.2, e.dx * 4, e.dy * 4);
      { if (match.squads[by.team].synergy === 'Heavy Impact' && synergy(match, by.team) > 0) { sound.press(big ? 1 : near * 0.55); stage.dust(e.x, e.y, e.heavy ? 2 : 1.3); debris.burst(e.x, 1, e.y, 10, 6, SIDES[by.team], 0.12, e.dx * 5, e.dy * 5); } }
      if (mine) controls.rumble(e.heavy ? 0.7 + 0.3 * e.power : 0.4 + 0.3 * e.power, 0.4, e.heavy ? 260 + 400 * e.power : 130);
      break;
    }
    case 'goal': {
      sound.goal(); stage.signal('goal'); trauma = 1; spot = undefined; beaten = 1 - e.team; bump(e.team); scorer = match.players[e.by]?.team === e.team ? e.by : -1; tail.clear();
      if (scorer >= 0) hurt[scorer] = wake[scorer] = hurled[scorer] = reach[scorer] = thrown[scorer] = throwing[scorer] = 0;
      if (scorer >= 0) { const p = match.players[scorer]; act = gestureOf(p, act, party++, !!secret || !!school); scored.push({ team: p.team, number: p.number }); }
      if (e.points > tuning.goalPoints) impact.start('goal', match, e.x, match.ball.y, Math.sign(e.x), 0, []);
      stage.crowd.excite(2.1); debris.burst(e.x, 1.2, 0, 120, 13, SIDES[e.team], 0.2, -Math.sign(e.x) * 9);
      const p = match.players[e.by]; say(`GOAL ${match.squads[e.team].short}`, `${p ? (p.team === e.team ? label(p.id) : 'Own goal') : 'Loose ball'}${p && e.by === firstTime ? ' · One-timer' : ''} · ${e.points} points`, e.team); break;
    }
    case 'save': {
      const hard = Math.min(1, e.speed / 34); if (e.how !== 'touched') sound.stopped(); sound.save(e.how, hard); stage.crowd.excite(e.how === 'spilled' ? 1.2 : 0.9); reach[e.by] = e.how === 'beaten' ? 0.3 : 0; trauma = Math.min(1, trauma + 0.35 * hard);
      debris.burst(e.x, 1.2, e.y, 16, 7, 0xf0e6d0, 0.1); stage.dust(e.x, e.y, 1.4); break;
    }
    case 'breaker': {
      const n = nearby(e.x, e.y), c = SIDES[e.team]; sound.breaker(e.held, n); stage.breakers[e.index].flash = 1; stage.crowd.excite(0.3 + 0.35 * e.held);
      debris.burst(e.x, 1.7, e.y * 0.97, 34 + 14 * e.held, 10, c, 0.11, 0, -Math.sign(e.y) * 5); trauma = Math.min(1, trauma + 0.2 + 0.1 * e.held); if (match.players[e.by].team === 0) controls.rumble(0.1, 0.9, 80);
      $('power').animate([{ transform: 'translateX(-50%) scale(1.22)' }, { transform: 'translateX(-50%) scale(1)' }], { duration: 260, easing: 'ease-out' }); break;
    }
    case 'link': {
      const n = nearby(e.x, e.y), mine = e.a === match.active || e.b === match.active, loud = mine ? 1 : n;
      if (e.move === 'start') { sound.link(e.kind, loud); wake[e.a] = wake[e.b] = 0.62; if (mine) controls.rumble(0.1, 0.6, 90); }
      if (e.move === 'made') { sound.linked(e.kind, loud); music.duck(); stage.crowd.excite([1.2, 1.7, 1.5, 1.4, 2.1][e.kind]); notice(e.team, MOVES[e.kind]);
        if (e.kind === SLINGSHOT) { stage.dust(e.x, e.y, 2.6); stage.crack(e.x, e.y, 2.2); debris.burst(e.x, 0.1, e.y, 24, 6, 0x8b8680, 0.14); trauma = Math.min(1, trauma + 0.5 * loud); if (mine) controls.rumble(0.8, 0.3, 240); }
        if (e.kind === TRAP) { stage.dust(e.x, e.y, 2); debris.burst(e.x, 1.2, e.y, 26, 7, SIDES[e.team], 0.1); trauma = Math.min(1, trauma + 0.55 * loud); if (mine) controls.rumble(0.9, 0.5, 260); }
        if (e.kind === SHOWSTOPPER) { blaze = 1; blazeOf = e.team; debris.burst(e.x, 1, e.y, 34, 9, COLORS.amber, 0.11); trauma = Math.min(1, trauma + 0.4 * loud); if (mine) controls.rumble(0.7, 0.7, 220); }
      }
      if (e.move === 'broken') { sound.snapped(loud); stage.crowd.excite(0.7); for (const id of [e.a, e.b]) for (let i = 0; i < 3; i++) stage.smoke(match.players[id].x, 1.5 + i * 0.3, match.players[id].y); notice(e.team, 'Broken Link', true); if (mine) controls.rumble(0.7, 0.2, 260); }
      break;
    }
    case 'slide': { const n = nearby(e.x, e.y); sound.slide(Math.max(n * 0.7, +(e.by === match.active))); if (e.by === match.active) controls.rumble(0.25, 0.5, 300); break; }
    case 'trip': {
      const n = nearby(e.x, e.y), mine = e.by === match.active || e.victim === match.active; sound.trip(mine ? 1 : n * 0.6, e.clean); hurt[e.victim] = 0.6; stage.crowd.excite(e.stripped ? 0.5 : 0.2); stage.dust(e.x, e.y, 1.7);
      debris.burst(e.x, 0.3, e.y, 22, 7, COLORS.amber, 0.09, e.dx * 7, e.dy * 7); if (mine) { trauma = Math.min(1, trauma + 0.35); controls.rumble(0.6, 0.5, 170); } break;
    }
    case 'dash': { const own = e.by === match.active, n = nearby(e.x, e.y); dashing[e.by] = e.late ? 2 : 1; if (e.late) { sound.dash(own ? 1 : n * 0.6); stage.dust(e.x, e.y, 1.4); } if (own) controls.rumble(e.late ? 0.4 : 0.1, e.late ? 0.8 : 0.35, e.late ? 260 : 110); break; }
    case 'hurl': { const n = nearby(e.x, e.y); hurled[e.by] = 0.4; sound.hurl(Math.max(n, +(e.id === match.active || e.by === match.active))); stage.dust(e.x, e.y, 2); trauma = Math.min(1, trauma + 0.3 * n); break; }
    case 'rally': { sound.rally(); stage.crowd.excite(1.1); match.players.forEach((p) => { if (p.team === e.team && !p.out) { wake[p.id] = 1; stage.dust(p.x, p.y, 1); } }); if (e.team === 0) controls.rumble(0.5, 0.2, 380); break; }
    case 'gamble': {
      if (e.move === 'end') break; const k = match.players[e.team * 9]; sound.gamble(); stage.crowd.excite(1.4); trauma = Math.min(1, trauma + 0.2);
      wake[k.id] = 1; stage.dust(k.x, k.y, 1.8); debris.burst(k.x, 1.2, k.y, 26, 8, SIDES[e.team], 0.12); controls.rumble(0.5, 0.6, 260); break;
    }
    case 'swing': if (!e.on) break; sound.swing(); stage.wave(attackDir(match, e.team)); stage.crowd.excite(0.6); trauma = Math.min(1, trauma + 0.12); match.players.forEach((p) => { if (p.team === e.team && !p.out) wake[p.id] = 0.7; }); controls.rumble(0.4, 0.2, 120); break;
    case 'notch': if (!e.to) break; sound.notch(e.to); stage.crowd.excite(0.6); trauma = Math.min(1, trauma + 0.12); match.players.forEach((p) => { if (p.team === e.team && !p.out) wake[p.id] = 0.7; }); controls.rumble(0.4, 0.2, 120); break;
    case 'meltdown': if (e.move === 'end') break; sound.meltdown(); stage.crowd.excite(1.6); trauma = Math.min(1, trauma + 0.35); match.players.forEach((p) => { if (p.team === e.team && !p.out) { wake[p.id] = 1; stage.dust(p.x, p.y, 1.4); debris.burst(p.x, 1.4, p.y, 14, 7, SIDES[e.team], 0.1); } }); controls.rumble(0.8, 0.4, 420); break;
    case 'injury': {
      { const by = match.players[e.by], n = Math.hypot(e.x - by.x, e.y - by.y) || 1; impact.start('injury', match, e.x, e.y, (e.x - by.x) / n, (e.y - by.y) / n, [e.by, e.victim]); }
      sound.injury(); stage.signal('injury'); trauma = 1; spot = undefined; stage.crowd.excite(2.2); hurt[e.victim] = 1; sparks.burst(e.x, 1.2, e.y, 44, 10); stage.shock.strike(e.x, 1.2, e.y, SIDES[e.team], 1.25); controls.rumble(1, 1, 700);
      say(`${(match.players[e.victim].name ?? label(e.victim)).toUpperCase()} IS OUT`, `+${e.points} points ${match.squads[e.team].short} · ${e.on ? `${shirtOf(e.on)} ${e.on.name ?? e.on.role} comes on` : 'Bench empty'}`, e.team); break;
    }
    case 'spent': { const n = nearby(e.x, e.y); sound.spent(n); debris.burst(e.x, 1.5, e.y, 26, 8, COLORS.amber, 0.09); for (let i = 0; i < 4; i++) stage.smoke(e.x + Math.random() - 0.5, 1 + i * 0.3, e.y + Math.random() - 0.5); if (e.victim === match.active) controls.rumble(1, 0.5, 420); break; }
    case 'spring': sound.spring(nearby(e.x, e.y)); debris.burst(e.x, 1.7, e.y * 0.97, 8, 5, 0xe9e2d2, 0.08); break;
    case 'shutter': { const z = SHUTTERS[e.index].y, n = nearby(0, z); if (e.index === 0) { const by = Math.max(n, nearby(0, -z)); sound.shutter(e.move, by); if (e.move === 'open' && match.gate > 60) sound.door(by); } if (e.move === 'shut') { trauma = Math.max(trauma, 0.3 * n); stage.dust(0, z - 2, 1.6); stage.dust(0, z + 2, 1.6); debris.burst(0, 0.2, z, 14, 4, 0x77736e, 0.12); } break; }
    case 'clang': { const h = Math.min(1, e.speed / 30), n = nearby(e.x, e.y); sound.clang(h, n); if (Math.abs(e.x) > 20) overloads.ring(e.x, h); else stage.shutters[e.y < 0 ? 0 : 1].shake = 0.4 + 0.6 * h; trauma = Math.min(1, trauma + (e.body ? 0.5 : 0.3) * h * n); debris.burst(e.x, e.z + 0.3, e.y, 16, 7, 0xffe2a0, 0.1); break; }
    case 'loot': {
      const n = nearby(e.x, e.y), own = e.by !== undefined && e.by === match.active, tone = e.kind === COIN ? LOOT_COLORS.coin : LOOT_COLORS.steel; sound.loot(e.kind === COIN, e.move, own ? 1 : n);
      if (e.move === 'taken') { debris.burst(e.x, 0.8, e.y, 18, 6, tone, 0.1); if (e.kind === COIN) feed.credits(e.team!, COIN_WORTH, performance.now()); else if (e.team === 0) notice(0, PIECES[e.kind].name); if (own) controls.rumble(0.2, 0.5, 90); }
      if (e.move === 'lost') { debris.burst(e.x, 1.2, e.y, 26, 8, tone, 0.16); if (own) notice(0, `${PIECES[e.kind].name} lost`, true); }
      break;
    }
    case 'overload': {
      const z = e.spot >= 0 ? SPOTS[e.spot].y : focus.z, n = nearby(0, z); sound.overload(e.kind, e.move, n);
      if (e.move === 'taken') { debris.burst(0, 1.4, z, 46, 9, OVERLOAD_COLORS[e.kind], 0.12); stage.dust(0, z, 2.2); trauma = Math.min(1, trauma + 0.3 * n); stage.crowd.excite(0.6); if (e.by === match.active) controls.rumble(0.3, 0.7, 120); }
      break;
    }
    case 'shock': {
      const n = nearby(e.x, e.y); sound.shock(n); overloads.strike(e.x, e.y); hurt[e.victim] = 1; stage.crowd.excite(0.9); trauma = Math.min(1, trauma + 0.55 * n);
      debris.burst(e.x, 1.2, e.y, 44, 10, OVERLOAD_COLORS[1], 0.1, e.dx * 3, e.dy * 3); if (e.victim === match.active) controls.rumble(1, 1, 320); break;
    }
    case 'dive': { const p = match.players[e.by]; sound.dive(nearby(p.x, p.y)); break; }
    case 'body': {
      const n = e.frozen ? 1 : nearby(e.x, e.y), hard = Math.min(1, e.speed / 34); sound.body(hard, n); hurt[e.by] = 0.7; trauma = Math.min(1, trauma + 0.45 * hard * n); if (e.by === match.active) { kick.set(e.dx, e.dy).multiplyScalar(0.5); controls.rumble(0.5, 0.5, 120); }
      debris.burst(e.x, 1.2, e.y, 18, 8, COLORS.amber, 0.1, e.dx * 4, e.dy * 4); break;
    }
    case 'bounce': { const h = Math.min(1, e.speed / 14); sound.bounce(h, nearby(e.x, e.y)); debris.burst(e.x, 0.1, e.y, 5, 3, 0x77736e, 0.08); if (h > 0.6) stage.dust(e.x, e.y, 0.9); break; }
    case 'whistle':
      if (e.phase === 'play') { sound.clock(false); say('', ''); }
      if (e.phase === 'half') { sound.clock(true); if (match.half === 1) say('HALF TIME', 'Teams change sides'); else say('ALL LEVEL', 'Overtime: the next point wins'); }
      if (e.phase === 'over') { whistled = performance.now(); won = 0; champ = secret || school ? -1 : victor(match, scored); void news.check(); sound.clock(true); music.play(undefined, 3); const [a, b] = match.score; say('FULL TIME', `${a === b ? 'Draw' : `${match.squads[a > b ? 0 : 1].club} win`}`, a === b ? undefined : a > b ? 0 : 1); }
      break;
    case 'pylon': {
      const broke = e.hits === 3 && stage.pylons[e.index].whole.visible;
      sound.pylon(e.chain, broke); stage.pylons[e.index].glow = 1; trauma = Math.min(1, trauma + (broke ? 0.6 : 0.16)); stage.crowd.excite(broke ? 0.8 : 0.25);
      debris.burst(e.x, 1, e.y, 12, 8, COLORS.amber, 0.09); stage.shock.strike(e.x, 1, e.y, COLORS.amber, broke ? 1 : 0.5, broke);
      if (broke) debris.burst(match.pylons[e.index].x, 1.6, match.pylons[e.index].y, 90, 10, 0xa6abb3, 0.42);
      controls.rumble(broke ? 0.8 : 0, 0.9, broke ? 200 : 60); break;
    }
    case 'wall': {
      const hard = Math.min(1, e.speed / 34); if (e.post) sound.post(hard); else sound.wall(e.speed, nearby(e.x, e.y), /* Perfect Geometry: the same steel, struck higher. */ match.events.some((q) => q.type === 'bank') ? 1.5 : 1);
      if (e.speed > 10) { trauma = Math.min(1, trauma + (e.post ? 0.5 : 0.28) * hard); debris.burst(e.x, e.z + 0.4, e.y, Math.round(26 * hard), 8, e.post ? 0xffe2a0 : 0xa6abb3, 0.14, -Math.sign(e.x) * 3 * +(Math.abs(e.x) > 29), -Math.sign(e.y) * 3 * +(Math.abs(e.y) > 16)); if (!e.post) stage.scar(e.x, Math.min(2, e.z + 0.35), e.y, 0.5 + hard); }
      break;
    }
    case 'bank': mirrored = 0.45; mirrorOf = match.players[e.by].team; debris.burst(e.x, 0.9, e.y, 34, 10, SIDES[mirrorOf], 0.16, -Math.sign(e.x) * 4 * +(Math.abs(e.x) > 29), -Math.sign(e.y) * 4 * +(Math.abs(e.y) > 16)); if (e.by === match.active) controls.rumble(0.2, 0.6, 90); break;
    case 'swap': {
      const all = match.events.filter((q) => q.type === 'swap' && q.team === e.team); if (all[0] !== e) break;
      notice(e.team, all.length > 1 ? `${all.length} changes` : `${shirtOf(e.on)} ${e.on.name ?? e.on.role} on`); sound.land(1.2, 0.6); break;
    }
    case 'shot': {
      // Wound up well past a tap: it leaves with a kick.
      firstTime = e.once ? e.by : -1; const hard = match.active === e.by ? THREE.MathUtils.clamp((e.speed / tuning.shotSpeed - 1) / (STRIKE.full - 1), e.once ? 0.45 : 0, 1) : 0; if (hard > 0.3) { trauma = Math.min(1, trauma + 0.3 * hard); controls.rumble(0.7 * hard, 0.5, 110); debris.burst(e.x, 0.8, e.y, Math.round(16 * hard), 6, 0xffe2a0, 0.12); }
      { const by = match.players[e.by]; const n = nearby(e.x, e.y); if (e.lob) sound.lob(by.role, n, e.speed); else if (atGoal(match.ball, attackDir(match, by.team)) || (match.active === e.by && match.ball.to === undefined && hard > 0.3)) sound.shot(e.speed); else sound.pass(by.role, n, e.speed); }
      if (keeping(match, match.players[e.by])) thrown[e.by] = 0.38;
      // The person's own is a shot when the button was SHOOT, the others' when it goes at the goal. Not a ball struck as it comes: that one never was in his hand.
      else if (!e.once) { kindOf[e.by] = e.lob ? 'lob' : match.ball.to === undefined && (match.active === e.by ? shooter === e.by : atGoal(match.ball, attackDir(match, match.players[e.by].team))) ? 'shot' : 'pass'; throwing[e.by] = THROW.time; armOf[e.by] = carry.side; if (carry.by === e.by) { carry.late = THROW.hold; carry.from = e.by; } }
      if (aiming.aim && e.by === match.active && !demo) { const p = match.players[e.by], { ball } = match; throws.add(noted({ kind: e.lob ? 'lob' : e.once || shooter === e.by ? 'shot' : 'pass', aim: aiming.aim, ball, from: p, dir: attackDir(match, p.team), line: ARENA.halfX, speed: e.speed, to: ball.to, once: e.once }, new Date().toISOString(), __BUILD__, view)); }
      break;
    }
    case 'call': if (e.by === match.active) controls.rumble(0.1, 0.4, 60); break;
    case 'pickup': firstTime = -1; sound.pickup(Math.min(1, e.speed / 34), nearby(match.ball.x, match.ball.y)); break;
    case 'drop':
      if (e.move === 'swing') { reach[e.by] = 0.3; break; }
      if (match.active >= 0) { const off = match.drop?.press[0]; word = school ? taught(fate(e, off), off) : fate(e, off); wordLeft = 1; }
      if (e.move === 'won') { const own = e.by === match.active; sound.shot(); debris.burst(match.ball.x, match.ball.z, match.ball.y, 18, 6, SIDES[e.team], 0.12); trauma = Math.min(1, trauma + 0.2); stage.crowd.excite(0.25); if (own) controls.rumble(0.4, 0.7, 110); }
      break;
  }
}

/** The first of the two landings of a Wall Crush. */
function walled(x: number, y: number, power: number): void {
  const n = nearby(x, y); sound.floored(power, n, true); trauma = Math.max(trauma, 0.8 * n); stage.scar(x, 1.9, y, 3); stage.dust(x, y, 2.6); debris.burst(x, 1.9, y, 40, 6, 0x8b8680, 0.16, -Math.sign(x) * (Math.abs(x) > ARENA.halfX - 1 ? 5 : 0), -Math.sign(y) * (Math.abs(y) > ARENA.halfY - 1 ? 5 : 0));
}
/** Who had asked for a shot before this tick, ball in hand or on its way: the rules forget it as the ball leaves. */
let shooter = -1;
/** The throw he is winding up. The pass becomes a lob when it is held, and the arm goes from below to over the head. */
const winding = (i: number): Throw | undefined => { const p = match.players[i]; return !p || match.ball.owner !== i || p.mode !== 'free' || keeping(match, p) ? undefined : p.strikeHeld > 0 ? 'shot' : p.fireHeld >= LOB.from ? 'lob' : p.fireHeld > 0 ? 'pass' : undefined; };
/** What the person asked for last: the arrow shows where his shot would go. */
let aiming: Input = NO_INPUT; const throws = new Throws(); addEventListener('pagehide', () => throws.save());
function tick(): void {
  { const p = match.players[match.active]; shooter = p && (winding(p.id) === 'shot' || (p.buffer > 0 && p.first === 'shot')) ? p.id : -1; }
  const raw = controls.read(), input = view !== 'broadcast' && !lying() ? turned(raw) : raw; aiming = input;
  const pressed = input.curve && !switchHeld; switchHeld = input.curve;
  match.players.forEach((p, i) => { ran[i * 2] = p.vx; ran[i * 2 + 1] = p.vy; });
  const was = match.phase; prev = now; const orders = school ? (school.play(input, pressed, tuning), []) : play(match, demo ? undefined : input, pressed, tuning); if (watching && was !== 'over') { watching.by.see(orders); if (match.phase === 'over') record(); } now = snap(); if (was !== 'over') count(told, match); if (season && demo && !led() && was !== 'over') follow(log, match); if (season && (!demo || led())) { follow(log, match); if (match.phase === 'over' && !season.mine) { enter(season, log, true); keepSeason(); } }
  // Kickoff teleports everyone: do not interpolate across it.
  if (school?.moved) { prev = now; tail.clear(); moves.clear(); hurt.fill(0); wake.fill(0); closeUp = 0; scorer = -1; beaten = -1; unhail(); field(); say('', ''); }
  if (match.phase === 'kickoff' && was !== 'kickoff') { prev = now; tail.clear(); moves.clear(); hurt.fill(0); wake.fill(0); closeUp = 0; scorer = -1; beaten = -1; unhail(); field(); if (was === 'injury') gantry.park(); if (was !== 'half') say('', ''); else say(match.half === 3 ? 'OVERTIME' : 'SECOND HALF', match.half === 3 ? 'Next point wins' : '', undefined); }
  match.events.forEach(onEvent); match.players.forEach((p, i) => { if (moves.meets(i, p)) walled(p.x, p.y, moves.taken(i)!.power); });
  if (match.phase === 'play') stage.wear.tread(match.players);
  if (match.phase === 'half' && match.half === 1 && match.timer === 130 && (!demo || led())) changes.open(match, true, told);
}

/** Is this body on the way from the lens to its subject? The closer to the lens, the more of the frame it eats. */
function blocks(from: { x: number; z: number }, to: { x: number; z: number }, p: { x: number; z: number }): boolean {
  const vx = to.x - from.x, vz = to.z - from.z, l = Math.hypot(vx, vz) || 1, along = ((p.x - from.x) * vx + (p.z - from.z) * vz) / l, off = Math.abs((p.x - from.x) * vz - (p.z - from.z) * vx) / l;
  return along > -1.5 && (along < l * 0.65 ? off < 1.3 + Math.max(0, along) * 0.62 : along < l - 0.6 ? off < 2.4 : along < l + 1.4 && off < 1.5);
}
const crowded = (hero: { x: number; z: number }, q: { x: number; z: number }, star: number) => match.pylons.filter((p) => blocks(q, hero, { x: p.x, z: p.y })).length * 5 + match.players.filter((p) => !p.out && p.id !== star && blocks(q, hero, { x: p.x, z: p.y })).length;

/** Last man on the ball: with nobody at the controls, the display and the camera stay with the play. */
let lastOn = 0;
/** How the ball is carried, for the eye only: in the rules it stays in front of him. `side` is the arm, `at` its place on the way there, `slack` what is left of the last hold. */
const carry = { fend: undefined as number | undefined, by: -1, side: 1, at: 1, hold: 0, wait: 0, /** 0 under the arm, 1 in the raised hand. */ grip: 0, /** Seconds the ball still shows in the hand of `from`. */ late: 0, from: -1, off: new THREE.Vector3(), slack: new THREE.Vector3() }, truth = new THREE.Vector3(), under = new THREE.Vector3(), inHand = new THREE.Vector3();
/** Metres: the free arm comes up inside `near`, and goes down again outside `far`. */
const FEND = { near: 3.5, far: 4.5, widest: 1.1 };
/** The arm away from the nearest opponent; 0 when both hands are needed. */
function tuckOf(i: number, dt: number): number {
  const p = match.players[i]; carry.wait -= dt;
  let d = 8, lat = 0, close: number = carry.fend === undefined ? FEND.near : FEND.far; carry.fend = undefined; for (const o of match.players) if (o.team !== p.team && !o.out && o.mode !== 'down') { const x = o.x - p.x, y = o.y - p.y, h = Math.hypot(x, y); const l = x * p.fy - y * p.fx, ahead = x * p.fx + y * p.fy; if (h < d) { d = h; lat = l; }
    // Nobody pushes off a man who is behind him.
    if (h < close && ahead > -0.35 * h) { close = h; carry.fend = Math.atan2(l, ahead); } }
  if (carry.wait <= 0 && !winding(i) && Math.abs(lat) > 0.8 && Math.sign(lat) === carry.side) { carry.side = -carry.side; carry.wait = 1; }
  if (carry.fend !== undefined) carry.fend = THREE.MathUtils.clamp(-carry.fend * carry.side, 0, FEND.widest);
  const busy = match.brains[i].windup > 0 || p.strikeHeld > 0 || p.fireHeld > 0;
  return keeping(match, p) || p.mode !== 'free' || busy ? 0 : carry.side;
}
/** The camera is on the man the win belongs to. */
const crowned = () => champ >= 0 && match.phase === 'over' && won >= VICTORY.cut;
/** The picture cuts to him, already on his feet: he may have been on the floor, in the air or in full stride. */
function crown(): void {
  const p = match.players[champ], f = figures[champ], step = f.onStep; impact.stop(); moves.clear(); unhail(); beaten = 1 - p.team; spot = undefined; closeUp = 1; act = gestureOf(p, act, party++);
  hurt[champ] = wake[champ] = hurled[champ] = reach[champ] = thrown[champ] = throwing[champ] = 0;
  f.root.position.y = 0; f.onStep = undefined; for (let n = 0; n < 60; n++) f.update(1 / 60, { pose: 'run' }); f.onStep = step; stage.crowd.excite(2.1);
}
/** `pace`: how fast the match runs under the Impact Cam. The camera itself keeps real time. */
function draw(dt: number, a: number, pace = 1): void {
  // The rules have stopped: nothing of theirs may hold or slow the winner.
  if (match.phase === 'over') { const before = won; won += dt; if (champ >= 0 && before < VICTORY.cut && won >= VICTORY.cut) crown(); }
  const feted = crowned(), frozen = match.freeze > 0 && !feted, fdt = feted ? dt : frozen ? 0 : dt * pace * SPEEDS[saved.speed].rate;
  const since = match.phase === 'injury' ? (INJURY_TICKS - match.timer + a) / 60 : -1;
  const arm = match.ball.owner >= 0 ? tuckOf(match.ball.owner, fdt) : 0; let tucked = false;
  match.players.forEach((p, i) => {
    if (p.out) return;
    const f = figures[i], q = prev.p[i], r = now.p[i];
    f.root.position.set(q.x + (r.x - q.x) * a, q.lift + (r.lift - q.lift) * a, q.y + (r.y - q.y) * a);
    const l = p.mode === 'down' ? undefined : linkOf(match, i); hurled[i] = Math.max(0, hurled[i] - fdt); reach[i] = Math.max(0, reach[i] - fdt); thrown[i] = Math.max(0, thrown[i] - fdt); throwing[i] = Math.max(0, throwing[i] - fdt); const cock = winding(i);
    /* The scene of the win stops the rules: whoever was in the air or on a slide is back on his feet. */ const landed = feted && (p.mode === 'air' || p.mode === 'slide');
    if (p.mode === 'slide' && !landed && Math.random() < fdt * 50) debris.burst(p.x - p.fx * 0.3, 0.08, p.y - p.fy * 0.3, 3, 2.5, COLORS.amber, 0.07, p.vx * 0.25, p.vy * 0.25);
    const stance: Pose | undefined = landed ? 'run' : p.mode === 'air' ? 'air' : hurled[i] > 0 && p.mode !== 'down' ? 'hurl' : l?.kind === TRAP ? 'wall' : l?.kind === SLINGSHOT && l.at === i && !l.step ? 'grip' : p.mode === 'free' && thrown[i] > 0 ? 'throw' : cock ? 'cock' : p.mode === 'free' && throwing[i] > 0 && match.ball.owner !== i ? 'release' : p.mode === 'free' && reach[i] > 0 ? 'punch' : undefined;
    moves.pass(i, p.mode, fdt); const took = moves.taken(i), gave = moves.given(i); if (took && took.walled >= 0) { const [x, z] = moves.shown(i, f.root.position.x, f.root.position.z); f.root.position.x = x; f.root.position.z = z; }
    const smother = keeping(match, p) && (p.mode === 'slide' || (p.mode === 'recover' && match.ball.owner === i));
    const gone = since >= 0 && i === match.hurt; if (gone && since > GRAB) { f.root.position.y = lifted(since); f.root.rotation.z = Math.sin((since - GRAB) * 3.2) * 0.09 * Math.exp(-(since - GRAB) * 0.4); }
    const want = Math.atan2(p.fx, p.fy), d = Math.atan2(Math.sin(want - f.root.rotation.y), Math.cos(want - f.root.rotation.y));
    const hero = match.phase === 'goal' ? i === scorer : feted && i === champ; if (landed || (hero && feted)) f.root.position.y = 0;
    if (!hero) f.root.rotation.y += d * (1 - Math.exp(-fdt * 17 / p.mass));
    const speed = Math.hypot(p.vx, p.vy), bow = hero ? acclaimed(feted ? GOAL_TICKS : GOAL_TICKS - match.timer, speed, f.root.position.y, f.cheering) : undefined, still = bow === 'cheer'; if (still && !f.cheering) hail(f, p.team);
    const pose: Pose = bow ? bow : smother ? 'dive' : gone ? (since > GRAB ? 'hung' : 'down') : stance ? stance : (match.phase === 'goal' || feted) && beaten >= 0 && p.team !== beaten && p.mode === 'free' && (feted || Math.hypot(p.vx, p.vy) < 0.6) ? 'fists' : p.mode === 'free' || p.mode === 'air' ? (match.brains[i].windup > 0 || (match.ball.once !== undefined && match.ball.to === i) ? 'windup' : 'run') : gave && gave.move !== 'crush' ? 'finish' : p.mode;
    const goalie = keeping(match, p) && match.ball.owner !== i && match.phase === 'play', bear = Math.atan2(match.ball.x - p.x, match.ball.y - p.y) - f.root.rotation.y;
    // In the rules a dive goes along y; here that is left or right of the way the keeper faces.
    const tuck = match.ball.owner === i && pose === 'run' ? arm : 0; if (tuck) tucked = true;
    f.update(fdt, { pose, move: took?.move ?? gave?.move, struck: gave?.t, walled: took?.walled, vx: still || feted ? 0 : p.vx, vz: still || feted ? 0 : p.vy, carrying: match.ball.owner === i && !feted, tuck, kind: cock ?? kindOf[i], arm: cock ? carry.side : armOf[i], wind: cock === 'shot' ? powerOf(p.strikeHeld) : cock === 'lob' ? loftOf(p.fireHeld) : cock ? p.fireHeld / LOB.from : 0, above: tilt, fend: carry.fend, left: smother ? 30 : p.timer, side: smother ? 1 : p.side * (Math.sin(f.root.rotation.y) > 0 ? -1 : 1), reach: smother ? 0 : p.reach, hug: keeping(match, p), set: goalie ? THREE.MathUtils.clamp((17 - Math.hypot(match.ball.x - p.x, match.ball.y - p.y)) / 8, 0, 1) : 0, act, tired: match.phase === 'over' ? (feted && p.team === beaten ? 0.85 : 0) : match.phase === 'goal' && p.team === beaten ? 0.85 : THREE.MathUtils.clamp(1.3 - p.energy / ENERGY.low, 0, 1) * +(p.energy < ENERGY.low), gaze: goalie ? Math.atan2(Math.sin(bear), Math.cos(bear)) : undefined });
    wardrobe.update(fdt, f, act); if (hero) vent(f, act, fdt, (x, y, z) => stage.smoke(x, y, z));
    if (gone) { f.root.updateMatrixWorld(true); f.bones.chest.getWorldPosition(harness); if (since < GRAB) harness.y = 0.9; else harness.y += 0.35; gantry.update(since, r.x, r.y, harness); }
    if (p.energy < ENERGY.low && (smoulder[i] -= fdt) <= 0) { smoulder[i] = 0.07 + 0.16 * (p.energy / ENERGY.low) + Math.random() * 0.04; stage.smoke(f.root.position.x + (Math.random() - 0.5) * 0.25, f.root.position.y + (p.mode === 'down' && !gone ? 0.6 : 1.8), f.root.position.z + (Math.random() - 0.5) * 0.25); }
    trails.follow(i, f.root.position.x, f.root.position.z, match.phase === 'play' && p.mode === 'free' && dashOf(match, p) > 1 ? dashing[i] : 0, SIDES[p.team], fdt);
    // The pack lights up in its colour, twice, in time with the stand.
    // Reboot: his light comes on while he climbs back up.
    if (p.mode === 'down' && p.timer < 14 && !p.out && match.squads[p.team].synergy === 'Reboot' && synergy(match, p.team) > 0) wake[i] = Math.max(wake[i], 0.62);
    hurt[i] = Math.max(0, hurt[i] - (pace < 1 ? dt : fdt) * 7); wake[i] = Math.max(0, wake[i] - fdt / 1.7); const beat = wake[i] * Math.abs(Math.cos((1 - wake[i]) * Math.PI * 2)) * 0.36;
    f.hit(hurt[i]); f.pulse(SIDES[p.team], beat);
  });
  if (match.ball.owner >= 0) lastOn = match.ball.owner;
  const lead = match.active >= 0 ? match.active : lastOn, me = figures[lead].root.position, p0 = match.players[lead], owner = match.players[match.ball.owner];
  const on = owner && owner.id === match.active && match.phase === 'play' ? shotOf(match, owner, NO_INPUT, tuning).breaker : undefined;
  match.breakers.forEach((h, i) => stage.updateBreaker(i, h, fdt, match.springs[i] < BREAKER.warn, on === i)); SHUTTERS.forEach((_, i) => stage.updateShutter(i, shutterLift(match, i), shutterWarns(match, i), fdt));
  marker.visible = aim.visible = match.active >= 0 && !feted;
  holder.visible = !!owner && !feted; if (owner) holder.position.set(figures[owner.id].root.position.x, 0.025, figures[owner.id].root.position.z);
  const d = dueling(match), own = d && match.active >= 0 ? d.press[0] : undefined; closing.visible = !!d && d.at >= DROP.wait; wordLeft = Math.max(0, wordLeft - fdt);
  if (d) { const e = own ?? Math.min(0, momentOf(d) + a), r = RING.mark + (RING.from - RING.mark) * Math.max(0, -e / DROP.up); closing.position.set(0, 0.035, 0); closing.scale.set(r, r, 1); closing.material.color.setHex(own === undefined ? COLORS.amber : SIDES[0]); holder.visible = true; holder.position.set(0, 0.025, 0); }
  marker.position.set(me.x, 0.03, me.z); { const way = aiming.aim && owner === p0 && match.phase === 'play' && p0.fireHeld <= 0 ? shotOf(match, p0, aiming, tuning) : { x: p0.fx, y: p0.fy }; aim.position.set(me.x + way.x * 1.5, 0.12, me.z + way.y * 1.5); aim.rotation.z = -Math.atan2(way.x, way.y); }
  // The arrow grows with the shot. The meter under the name, and the button on a phone, fill up for a shot and a pass.
  const wind = match.ball.owner === match.active && match.active >= 0 && match.phase === 'play' ? powerOf(p0.strikeHeld) : 0; aim.scale.set(1 + wind * 0.6, 1 + wind * 2.4, 1); const force = forceOf(match, tuning), bar = $('force'); bar.hidden = !force; document.body.classList.toggle('winding', force?.kind === 'shot'); document.body.classList.toggle('lofting', force?.kind === 'pass');
  if (force) { document.body.style.setProperty('--wind', `${Math.round(force.fill * 100)}%`); bar.dataset.kind = force.kind; bar.dataset.full = String(force.fill === 1); bar.dataset.shutter = force.shutter ?? ''; }
  truth.lerpVectors(prev.b, now.b, a); truth.y += BALL_R;
  if (carry.by !== match.ball.owner) { carry.by = match.ball.owner; carry.slack.copy(carry.off); carry.hold = 0; carry.at = carry.side; }
  const held = !!owner && !!winding(owner.id); if (owner) carry.late = 0; carry.grip += (+held - carry.grip) * (1 - Math.exp(-fdt * 16)); if (held) tucked = true;
  carry.hold += (+tucked - carry.hold) * (1 - Math.exp(-fdt * (tucked ? 12 : 26))); carry.at += (carry.side - carry.at) * (1 - Math.exp(-fdt * 11)); { const flat = Math.exp(-fdt * THROW.catch); carry.slack.x *= flat; carry.slack.z *= flat; carry.slack.y *= Math.exp(-fdt * (throwing[carry.from] > 0 && !owner ? THROW.sink[kindOf[carry.from]] : THROW.catch)); }
  // The ball has left in the rules; the eye still sees the arm whip it.
  if (carry.late > 0) { carry.late -= fdt; carry.slack.copy(figures[carry.from].palm(armOf[carry.from], under)).sub(truth); }
  carry.off.copy(carry.slack); if (owner) { figures[owner.id].cradle(carry.at, under, tilt); if (carry.grip > 0.01) under.lerp(figures[owner.id].palm(carry.side, inHand), carry.grip); carry.off.addScaledVector(under.sub(truth), carry.hold); }
  // The goal is scored: the ball has nothing more to say until the next kickoff.
  const shut = match.phase === 'goal' || feted; ball.visible = !shut; ball.position.copy(truth).add(carry.off); steel.update(!!owner || carry.late > 0 || shut, match.ball.z, fdt);
  sound.roll(rolled = !frozen && !paused && !owner && match.phase === 'play' ? rolling(Math.hypot(match.ball.vx, match.ball.vy), match.ball.z) * nearby(match.ball.x, match.ball.y) : 0);
  const live = charged(match) >= 0, lit = match.links.findIndex((l) => l && ((!l.kind && l.bounced) || (l.kind === SHOWSTOPPER && l.step === 1))), relayed = lit < 0 && blaze > 0 ? blazeOf : lit; blaze = match.phase === 'play' && match.ball.owner < 0 ? Math.max(0, blaze - fdt) : 0; ballMat.emissive.setHex(live ? OVERLOAD_COLORS[1] : 0x4a3200); ballMat.emissiveIntensity = live ? 1.6 : 1; mirrored = match.phase === 'play' && match.ball.owner < 0 ? Math.max(0, mirrored - fdt) : 0; if (owner || shut) tail.clear(); else tail.follow(ball.position, stage.camera.position, live ? OVERLOAD_COLORS[1] : relayed >= 0 ? SIDES[relayed] : mirrored > 0 ? SIDES[mirrorOf] : COLORS.amber, live || relayed >= 0 || mirrored > 0, fdt); (holder.material as THREE.MeshBasicMaterial).color.setHex(live ? OVERLOAD_COLORS[1] : COLORS.amber);
  if (live && (sparkIn -= fdt) <= 0) { sparkIn = 0.05 + Math.random() * 0.09; sound.spark(nearby(ball.position.x, ball.position.z)); }
  const offer = linkups.update(match, (id) => figures[id].root.position, fdt);
  overloads.update(match, (id) => figures[id].root.position, ball.position, fdt); lootView.update(match, (id) => figures[id].root.position, fdt, stage.camera.up.x > 0.5);
  match.pylons.forEach((p, i) => stage.updatePylon(i, p.hits, dt)); debris.update(fdt); sparks.update(fdt);
  // Where a colossus stands up for a goal, the picture ends on it. The lamp of the scorer goes out, or its beam would hang across the picture.
  const shot = match.phase === 'goal' ? salute(hall, (GOAL_TICKS - match.timer) * TICK, scorer >= 0 ? figures[scorer].root.position.x : 0) : undefined; if (shot && hailed) unhail();
  // Its music comes in with the picture, and the till with the first notes: a pause holds them back too.
  { const since = match.phase === 'goal' ? (GOAL_TICKS - match.timer) * TICK : 0, due = shot ? 2 : since >= PAYS ? 1 : 0; if (due > played) sound.show(due === 2 ? 'music' : 'money'); played = due; }
  if (hailed) { const on = spotlight.update(fdt, hailed.root.position.x, hailed.root.position.z); /* Vance puts the arena out: the lamp goes with it, and only his edge is left. */ blackout(on ? dark(act, hailed.cheered) : 0); if (night) spotlight.shade(1 - night); beams.update(fdt, hailed.root.position.x, hailed.root.position.z, /* From above they would hang across the picture: they come with the camera. */ on * (1 - night) * closeUp ** 2); stage.dim(Math.max(SPOT.dims * on, 0.985 * night)); hailed.rim(1 + 1.2 * on + 4 * night); }
  trauma = Math.max(0, trauma - dt * 2.4); kick.multiplyScalar(Math.exp(-dt * 11));
  // Both views lead toward the ball, pull back when it is far, and never let the player leave the frame.
  // On a phone held upright the men would be specks: the picture comes closer and follows them sideways.
  const screen = screenOf(innerWidth, innerHeight, { touch: touch.on, hand: HAND, tv: TV }), { rows, across, end } = VIEWS[screen];
  const who = match.active >= 0 ? me : truth, k = 1 - Math.exp(-dt * 5), lie = !secret && lying(), whole = !!secret || lie, over = view !== 'broadcast' && !lie, { clamp, lerp } = THREE.MathUtils;
  let tx = THREE.MathUtils.clamp(THREE.MathUtils.clamp(who.x * 0.42 + truth.x * 0.58, who.x - 14, who.x + 14), -18, 18), tz = THREE.MathUtils.clamp(THREE.MathUtils.clamp(who.z * 0.42 + truth.z * 0.58, who.z - 6, who.z + 6), -9, 8);
  if (over) {
    // The whole width fits on a wide screen: only a narrow one slides sideways.
    const side = Math.max(0, ARENA.halfY + 1.5 - (rows * Math.max(across, stage.camera.aspect)) / 2), mid = who.x * 0.42 + truth.x * 0.58 + (owner ? attackDir(match, owner.team) * OVERHEAD.lead : 0);
    tx = clamp(clamp(mid, who.x - 8, who.x + 8), -end, end); tz = clamp(tz, -side, side);
  }
  focus.x += (tx - focus.x) * k; focus.z += (tz - focus.z) * k;
  const gx = Math.abs(who.x - truth.x), gz = Math.abs(who.z - truth.z), gap = over ? Math.max(gx, gz / 1.8) : Math.max(gx / 1.8, gz);
  zoom += (THREE.MathUtils.clamp(1.08 + (gap - 6) * 0.045, 1.08, 1.6) - zoom) * (1 - Math.exp(-dt * 3));
  const s = trauma * trauma * 0.8 * feel.shake, j = () => (Math.random() * 2 - 1) * s;
  const cx = focus.x + kick.x * feel.shake + j(), cz = focus.z + kick.y * feel.shake + j();
  // Broadcast is low and close, from the side. Classic hangs over the pitch. The switch glides.
  tilt += ((secret || view !== 'broadcast' ? 1 : 0) - tilt) * (1 - Math.exp(-dt * 6));
  const far = 0.84 + (zoom - 1.08) * 1.15, high = (rows * clamp(far / 0.84, 1, 1.3)) / 2 / Math.tan((OVERHEAD.fov * Math.PI) / 360), lean = (OVERHEAD.lean * Math.PI) / 180;
  eye.set(cx - Math.sin(lean) * high * tilt, lerp(17.5 * far, Math.cos(lean) * high, tilt), cz + 22.5 * far * (1 - tilt)); look.set(cx, 0.8 * (1 - tilt), cz - 0.6 * (1 - tilt));
  if (whole) { const long = ARENA.halfX * 2 + 6, wide = ARENA.halfY * 2 + 6, a = stage.camera.aspect, rows = lying() ? Math.max(wide, long / a) : Math.max(long, wide / a), up = rows / 2 / Math.tan((WHOLE * Math.PI) / 360), glide = secret ? 1 : tilt, sx = j(), sz = j(); eye.lerp(tagAt.set(sx, up, sz), glide); look.lerp(tagAt.set(sx, 0, sz), glide); }
  // A goal belongs to its scorer: the camera drops to their eye level.
  // An injury belongs to the injured, all the way up.
  const star = feted ? champ : match.phase === 'goal' && match.timer < GOAL_TICKS - 24 ? scorer : since > 0.22 ? match.hurt : -1, hero = star >= 0 ? figures[star].root.position : undefined;
  closeUp = hero ? closeUp + (1 - closeUp) * (1 - Math.exp(-dt * 7)) : 0; document.body.classList.toggle('goal', !!hero);
  if (hero) {
    // Of a few angles, the first with no pylon in the way. The scorer turns to face it.
    const e = closeUp, inward = -Math.sign(hero.x) || 1;
    const spots = [0.6, 0.95, 0.25, 1.3, -0.2, 1.7, -0.6, 2.1].map((a) => ({ x: hero.x + inward * Math.sin(a) * 7.4, z: Math.min(16, hero.z + Math.cos(a) * 7.4) }));
    const clear = (q: { x: number; z: number }) => [...match.pylons.map((p) => ({ x: p.x, y: p.y, r: 2.9 })), ...match.players.filter((p) => p.id !== star).map((p) => ({ x: p.x, y: p.y, r: 1.5 }))].every((p) => { const vx = q.x - hero.x, vz = q.z - hero.z, u = THREE.MathUtils.clamp(((p.x - hero.x) * vx + (p.y - hero.z) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(hero.x + vx * u - p.x, hero.z + vz * u - p.y) > p.r || (u === 0 && p.r < 2); });
    const q = (spot ??= spots.find(clear) ?? spots.reduce((a, b) => (crowded(hero, b, star) < crowded(hero, a, star) ? b : a))), f = figures[star].root, d = Math.atan2(q.x - hero.x, q.z - hero.z) - f.rotation.y; if (since < 0 || since > GRAB) f.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * (feted && won - dt < VICTORY.cut ? 1 : 1 - Math.exp(-dt * 9));
    eye.lerp(tagAt.set(q.x, 1.15, q.z), e); look.lerp(tagAt.set(hero.x, 1.55 + (hero.y > 0 ? Math.min(1.7, hero.y * 0.9) : 0) + hero.y * 0.86, hero.z), e); }
  if (shot) { eye.copy(shot.eye); look.copy(shot.look); }
  // The frame of the goal burns bright from above; up close it would swallow the man in front of it.
  stage.goals.forEach((g, i) => { /* Nobody in it: the frame blinks. */ g.emissiveIntensity = (1.6 - 1.05 * closeUp) * (match.phase === 'play' && deserted(match, (i === 1) === (attackDir(match, 0) === 1) ? 1 : 0) ? (Math.sin(performance.now() / 75) > 0 ? 2 : 0.12) : 1); });
  // Whoever still stands between the lens and the man of the moment steps out of the picture.
  figures.forEach((f, i) => { f.root.visible = !match.players[i].out && !(shot ? Math.hypot(f.root.position.x - eye.x, f.root.position.z - eye.z) < ROOM : hero && i !== star && blocks(eye, hero, f.root.position)); });
  contact.begin(); figures.forEach((f, i) => { if (f.root.visible) { const p = match.players[i], flat = p.mode === 'down' || p.mode === 'dive' || p.mode === 'slide'; contact.add(f.root.position.x, f.root.position.y, f.root.position.z, (flat && !f.cheering ? 1.2 : 0.95) * BULK[p.role]); } }); contact.end();
  const low = impact.frame(eye, look, impact.on && match.phase !== 'goal' && match.hurt >= 0 ? tagAt.set(match.players[match.hurt].x, 0, match.players[match.hurt].y) : undefined), wide = !!hero || !!shot || low > 0.3 || arrival > 0;
  if (low) document.body.classList.add('goal');
  // Close shots stand upright again, whatever the view.
  const come = THREE.MathUtils.smoothstep(arrival, 0, ARRIVAL.glide); if (come) { const slim = stage.camera.aspect < 1, near = grand ? Math.min(1, (WALK_LASTS - arrival) / ARRIVAL.lasts) : 1 - arrival / ARRIVAL.lasts; eye.lerp(tagAt.set(-2.5 + 2 * near, 3, 15.5 - 2.5 * near), come); look.lerp(tagAt.set(0, slim ? 9 : 10.5, -30), come); }
  const above = tilt * (1 - Math.max(low, hero ? closeUp : 0, shot ? 1 : 0, come)); stage.above(above, lying()); const small = HAND && speck(screen, above); for (const f of figures) f.afar(small); sparks.above = stage.shock.above = above; if (lying()) stage.camera.up.set(0, 1 - above, -above).normalize(); else stage.camera.up.set(above, 1 - above, 0).normalize();
  stage.lens(34 + 10 * come + 14 * low + (shot ? shot.fov - 34 : 0) - (34 - (whole ? WHOLE : OVERHEAD.fov)) * above, secret ? 0 : THREE.MathUtils.lerp(1.5, whole ? 0 : across, above)); stage.camera.position.copy(eye); stage.camera.lookAt(look); stage.camera.updateMatrixWorld();
  marker.visible &&= !wide; aim.visible &&= !wide; holder.visible &&= !wide; closing.visible &&= !wide;
  const tag = $('tag'); tag.hidden = wide || match.active < 0; /* At the drop it stays out of the way: over the ball from the side, behind him from above. */ tagAt.set(me.x + (lie ? 0 : (d && attackDir(match, 0) > 0 ? -2.5 : 1.5) * above), (d ? 5.2 : 3.75) * (1 - above) + me.y * 0.9, me.z + (lie ? aside(me.z) * above : 0)).project(stage.camera);
  tag.style.transform = `translate(${(((tagAt.x + 1) / 2) * innerWidth).toFixed(1)}px, ${(((1 - tagAt.y) / 2) * stage.height).toFixed(1)}px) translate(-50%, -100%)`; const mine = match.links[0]; const press = dueling(match)?.press[0] === undefined && dueling(match); put('tag-text', press ? `${touch.on ? 'Shoot' : written('shoot')} · when the ring closes` : wordLeft > 0 ? word : mine?.kind === SHOWSTOPPER && mine.a === match.active ? 'Strike it!' : offer ? `${touch.on ? '' : `${written('link')} · `}${MOVES[offer.kind]}` : p0.name ?? p0.role); tag.classList.toggle('offer', !!press || !!offer || (mine?.kind === SHOWSTOPPER && mine.a === match.active));
  hunted(wide); if (touch.on) { const ours = owner && owner.id === match.active; const bend = bending(match, match.active), once = onceFor(match)?.team === 0; touch.label(ours ? 'Pass' : bend ? 'Curve' : 'Slide', ours || once || dueling(match) ? 'Shoot' : bend ? 'Curve' : 'Tackle', !ours && !bend && !once, offer ? MOVES[offer.kind] : ''); touch.teach((match.phase === 'play' || match.phase === 'kickoff') && !wide && !demo); }
  vital.draw(p0, secret ? `Number ${shirtOf(p0)}` : p0.name ?? p0.role, p0.piece === undefined ? '' : `${PIECES[p0.piece].name}: ${PIECES[p0.piece].says.toLowerCase()}`);
  board();
  stage.animate(fdt); stage.render();
}

/** The man I play, as the foot of the screen shows him. */
const vital = new Me();
const feed = new Feed(), feedView = new FeedView($('feed'));
/** The two orders: what I called for stays lit, and each carries its key. */
const orders = [...document.querySelectorAll<HTMLButtonElement>('#orders button')];
function notice(team: number, text: string, bad = false): void { feed.tell(team as 0 | 1, text, performance.now(), bad); }
/** The keys, for the first ten seconds of play of the first matches. After that they are in CONTROLS. */
const HINT = { matches: 3, lasts: 10 }; let hintLeft = 0;
const shown: Record<string, string> = {};
/** Writes to the page only when a value changes. */
function put(id: string, text: string): void { if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; } }
function board(): void {
  const s = Math.ceil(match.clock / 60); if (s !== lastSecond) { lastSecond = s; if (match.phase === 'play' && s > 0) { if (s <= 5) sound.second(s); else if (s % BEAT === 0) { sound.beat(); stage.signal('beat'); } } }
  const right = attackDir(match, 0) === 1;
  put('score-a', String(match.score[0])); put('score-b', String(match.score[1]));
  put('clock', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`); put('half', ['1st half', '2nd half', 'Overtime'][match.half - 1]);
  stage.score([$('name-a').textContent!, $('name-b').textContent!], [match.score[0], match.score[1]], shown.clock, shown.half);
  match.breakers.forEach((h, i) => { const el = $(`br${i}`); el.dataset.team = String(h); el.style.setProperty('--left', h < 0 ? '1' : (match.springs[i] / BREAKER.holds).toFixed(2)); });
  // Shown only while one is held. Of three breakers, one club at most holds two.
  const power = $('power'), idle = match.breakers.every((h) => h < 0), lead = ([0, 1] as const).find((t) => heldBy(match, t) > 1); if (power.hidden !== idle) power.hidden = idle;
  power.dataset.lead = String(lead ?? ''); put('mult', lead === undefined ? '' : `×${multiplier(match, lead)}`);
  const now = performance.now(), effects = match.power.flatMap((left, team) => left.flatMap((n, kind): Item[] => (n > 0 ? [{ key: `${team}${kind}`, team: team as 0 | 1, text: KINDS[kind], sort: 'effect', left: n / OVERLOAD.lasts, tint: `#${OVERLOAD_COLORS[kind].toString(16)}` }] : [])));
  for (const team of [0, 1] as const) if (raging(match, team)) effects.push({ key: `melt${team}`, team, text: 'MELTDOWN', sort: 'effect', left: pressure(match, team), tint: `#${SIDES[team].toString(16).padStart(6, '0')}` });
  for (const team of [0, 1] as const) if (match.gamble?.out[team]) effects.push({ key: `empty${team}`, team, text: 'EMPTY NET', sort: 'effect', left: Math.min(1, match.clock / EMPTY.for), tint: `#${SIDES[team].toString(16).padStart(6, '0')}` });
  (['bench-a', 'bench-b'] as const).forEach((id, team) => { const n = String(match.bench[team].length); if ($(id).dataset.n !== n) $(id).dataset.n = n; });
  const asked = String(match.swaps[0].length), call = String((!demo || led()) && calls(match)); if ($('bench-a').dataset.asked !== asked) $('bench-a').dataset.asked = asked; if (document.body.dataset.call !== call) document.body.dataset.call = call;
  orders.forEach((b) => { const on = String(match.orders?.[0] === b.dataset.order); if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on); });
  feed.bench(call === 'true' && !touch.on, `${written('bench')} · Bench`, now); feedView.draw(feed.show(effects, now));
  // What three of the clubs' own strengths show of themselves: Meltdown fills the name, the closing door shoots its bolts, the pendulum goes over.
  ([0, 1] as const).forEach((team) => { const hot = match.squads[team].synergy === 'Meltdown', on = raging(match, team as 0 | 1), name = $(team ? 'name-b' : 'name-a'), melt = hot ? (on ? 'on' : 'up') : undefined, at = hot ? `${Math.round(pressure(match, team as 0 | 1) * 100)}%` : ''; if (name.dataset.melt !== melt) { if (melt) name.dataset.melt = melt; else delete name.dataset.melt; } if (hot && name.dataset.at !== at) { name.dataset.at = at; name.style.setProperty('--melt', at); }
    const door = match.squads[team].style?.door ? String(notchOf(match, team as 0 | 1)) : undefined, box = name.closest<HTMLElement>('.club')!; if (door) stage.shut(+door + 1); if (box.dataset.door !== door) { if (door) { box.dataset.door = door; box.style.setProperty('--bolts', ['33%', '67%', '100%'][+door]); } else delete box.dataset.door; }
    const swing = match.squads[team].style?.swing ? (swinging(match, team as 0 | 1) ? 'on' : 'off') : undefined; if (box.dataset.swing !== swing) { if (swing) box.dataset.swing = swing; else delete box.dataset.swing; } });
  document.body.classList.toggle('classic', view === 'classic');
  stage.goals.forEach((g, i) => g.emissive.setHex(SIDES[(i === 1) === right ? 0 : 1]));
}

/** The teams walk in: the hall and its giant, then the camera takes its place. Nothing is played meanwhile, and any key, click or touch cuts it short. */
const ARRIVAL = { lasts: 2.6, glide: 0.8 }, cut = () => { if (arrival < (grand ? WALK_LASTS : ARRIVAL.lasts) - 0.2) arrival = Math.min(arrival, ARRIVAL.glide * 0.6); };
for (const e of ['keydown', 'pointerdown'] as const) addEventListener(e, cut);
/** What was last announced, when the next boot falls, and when the next floor steam puff rises. */
let told0 = '', boot = 0, mist = 0;
/** The broadcast steel plate of the announcer: the evening, then each club with its emblem, star and synergy. */
function announce(key: string, words?: Words, team?: 0 | 1): void {
  if (key === told0) return; told0 = key; const box = $('walk'); box.hidden = !words; if (!words) return;
  box.dataset.team = team === undefined ? '' : String(team); badge(box, team === undefined ? '' : match.squads[team].short);
  box.querySelector('.pill')!.textContent = words.pill ?? ''; box.querySelector('.meta')!.textContent = words.meta ?? '';
  box.querySelector('h2')!.textContent = words.big;
  box.querySelector('.lead')!.textContent = words.small; box.querySelector('.syn')!.textContent = words.synergy ?? '';
}
/** One club walks towards the camera and stands. The rest of the hall is empty: nobody else is in the picture. */
function parade(dt: number, beat: 'away' | 'home', t: number): void {
  const host = match.squads[0].short === CLUBS[today(season!)[0][0]].short ? 0 : 1, team = (beat === 'home' ? host : 1 - host) as 0 | 1, squad = match.squads[team], line = arrow(match.players.filter((p) => p.team === team && !p.out)), man = line[0];
  if (told0 !== beat) { boot = mist = 0; unhail(); beams.start('walkin', SIDES[team]); if (beat === 'home') { sound.packed(); stage.crowd.excite(2.4); } }
  const clubIdx = CLUBS.findIndex((c) => c.short === squad.short);
  const meta = season && clubIdx >= 0 ? recordOf(season, clubIdx as Club) : '';
  announce(beat, { pill: billing(squad, man.number, beat === 'home'), meta, big: squad.club, small: `#${shirtOf(man)} ${(man.name ?? man.role).toUpperCase()} · ${man.role.toUpperCase()}`, synergy: squad.synergy }, team);
  match.players.forEach((_, i) => { figures[i].root.visible = false; }); contact.begin();
  line.forEach((p, k) => {
    const q = placeOf(k, t), f = figures[p.id]; f.afar(false); f.root.visible = true; f.root.position.set(q.x, 0, q.z); f.root.rotation.set(0, q.vz ? 0 : q.yaw, 0);
    f.update(dt, { pose: q.vz ? 'run' : stanceOf(p.role, k), vx: 0, vz: q.vz }); contact.add(q.x, 0, q.z, 0.95 * BULK[p.role]);
  }); contact.end();
  const front = placeOf(0, t), walks = front.vz > 0; boot -= dt; if (walks && boot <= 0) { boot = 0.42; sound.march(); }
  mist -= dt; if (mist <= 0) { mist = 0.16; const side = Math.sin(t * 17) >= 0 ? 1 : -1; stage.smoke(side * (2.2 + ((t * 7) % 3.6)), 0.28, -1.8 - ((t * 5) % 1.4)); }
  if (!walks && !hailed) { hail(figures[man.id], team, false); if (beat === 'home') sound.rally(); }
  const on = hailed ? spotlight.update(dt, front.x, front.z) : 0;
  beams.update(dt, front.x, front.z - 1.3); stage.prematch(0.76 + 0.24 * on, SIDES[team]);
  if (hailed) hailed.rim(1 + (beat === 'home' ? 1.35 : 0.95) * on);
  ball.visible = marker.visible = aim.visible = closing.visible = holder.visible = trail.visible = false; $('tag').hidden = true;
  const shot = shotAt(stage.camera.aspect, t), cam = stage.camera;
  cam.up.set(0, 1, 0); stage.above(0); stage.lens(shot.fov, shot.across); cam.position.set(shot.x, shot.y, shot.z); cam.lookAt(shot.x * 0.78, shot.lookY, -5); cam.updateMatrixWorld();
  stage.animate(dt); stage.render();
}
/** The men go to their places, and the picture is the match's again. On a phone held upright it gives the thumbs their ground back, in the same cut. */
function takePlaces(): void { announce(''); document.body.classList.remove('full'); seat(); unhail(); stage.prematch(0); ball.visible = trail.visible = true; figures.forEach((f, i) => { f.root.rotation.y = Math.atan2(match.players[i].fx, match.players[i].fy); }); }
let last = 0, bank = 0, shown0 = 0; const pacer = new Pace(HAND ? handScales(devicePixelRatio) : SCALES, !LIGHT);
/** A phone that cannot keep up, once its picture is as small as it gets, loses its shadows and its glow for this visit, before its owner loses patience. */
let seen = 0, late = 0, chosen = false;
function ease(ms: number): void {
  if (!touch.on || chosen || quality === 'low' || !pacer.spent) return; seen++; if (ms > 24) late++;
  if (seen >= 150) { if (late > 60) setQuality('low'); seen = late = 0; }
}
/** Behind a list the arena barely moves: 30 images a second are enough, and the chip is free to show the list. */
const BEHIND = 32, listed = () => (screens.staged ? screens.now !== 'rival' : paused || changes.on);
/** How loud the ball rolls, as last asked for. */
let rolled = 0;
function frame(t: number): void {
  requestAnimationFrame(frame); pacer.beat(t - shown0); shown0 = t;
  // Nothing below draws the match while it stands still or once it is left: the ball would go on rolling by ear.
  if (rolled && (screens.now !== 'match' || paused || changes.on || stage.lost)) sound.roll(rolled = 0);
  // A list answers at every refresh, image or not: a press between two images would be lost.
  music.pause(paused); if (screens.now === 'match') { music.walk(arrival, paused || changes.on || stage.lost); music.mix(layersOf(match, tuning.goalPoints)); music.follow(match.phase); } menuPad(t); if (stage.busy || (listed() && t - last < BEHIND)) return;
  const ms = last ? t - last : 16.7, dt = Math.min(ms / 1000, 0.1); last = t;
  if (meter.frame(t, ms)) $('fps').textContent = `${meter.fps} fps · worst ${meter.worstMs} ms`;
  $('lost').hidden = !stage.lost;
  if (screens.staged && !stage.lost) { screens.draw(dt); if (screens.now === 'rival' && t - faced > 3600) floor(); return; }
  if (paused || changes.on || stage.lost) { stage.render(); return; }
  // The winners get their moment, then the numbers come.
  if (match.phase === 'over' && !halt.on && won > (champ >= 0 ? VICTORY.result : VICTORY.plain)) halt.finish(scene());
  ease(ms); if ((HAND || !touch.on) && quality === 'high' && match.phase === 'play' && pacer.drew(ms)) { stage.scale = pacer.scale; stage.resize(); }
  if (arrival > 0) { if (controls.pad()?.buttons.some((b) => b.pressed)) cut(); arrival = Math.max(0, arrival - dt); document.body.classList.toggle('arrival', arrival > 0);
    if (grand) { const { beat, t: at } = beatAt(arrival); if (beat === 'away' || beat === 'home') { parade(dt, beat, at); return; } if (beat === 'hall') { announce(beat, grand); stage.prematch(0.55); } else { if (told0) takePlaces(); stage.prematch(arrival ? (arrival / WALK.glide) * 0.65 : 0); if (!arrival) { grand = undefined; document.body.classList.remove('grand'); } } }
    draw(dt, 0); return; }
  controls.poll(); if (match.phase === 'play') { if (!demo) lag.feed(ms, controls.pad()); course?.image(ms, pacer.scale); } const pace = impact.pace(dt, match.freeze > 0); bank += dt * pace * SPEEDS[saved.speed].rate; let n = 0;
  while (bank >= TICK && n++ < 6) { tick(); bank -= TICK; }
  if (n > 6) bank = 0;
  const hand = controls.device; if (hand !== holding) { holding = hand; hint(); }
  if (school) { const [pass, shoot, link] = (['pass', 'shoot', 'link'] as const).map(written); lesson.draw(school, hand, hand === 'touch' ? undefined : [pass, shoot, shoot, pass, link]); } else lesson.draw(undefined, hand);
  if (school?.done && !(saved.drills >> drill & 1)) { saved.drills |= 1 << drill; keep(); sound.clock(true); stage.crowd.excite(1.6); }
  if (school?.finished) { drill++; again(); }
  if (hintLeft > 0 && match.phase === 'play') { hintLeft -= dt; if (hintLeft <= 0) hint(); }
  draw(dt, bank / TICK, pace);
}
/** The first of the buttons for that, as it is written on what the person holds. */
const written = (a: Act): string => { const pad = controls.device === 'pad'; return namesOf(setup.binds[pad ? 'pad' : 'keys'][a].slice(0, 1), keys.pad); };
let holding = ''; const lag = new Lag();
/** Shouted from the bench, on my match of the season and nowhere else. */
function shout(o: Order | undefined): void { if (!o || !led() || paused || changes.on || arrival > 0 || match.phase === 'over') return; giveOrder(match, 0, o); sound.click(); notice(0, match.orders![0] ? ORDER_NAMES[o] : 'Orders off'); }
orders.forEach((b) => { b.addEventListener('pointerdown', (e) => e.preventDefault()); b.addEventListener('mousedown', (e) => e.preventDefault()); b.onclick = () => shout(b.dataset.order as Order); });
/** The bar of keys follows `hintLeft`, and what the person holds. */
function hint(): void { const bench = led(), off = hintLeft <= 0 && !bench; if (!off) document.querySelectorAll<HTMLElement>('#hint [data-act]').forEach((k) => { const a = k.dataset.act!, pad = controls.device === 'pad'; k.textContent = a === 'move' ? (pad ? 'Left stick' : [...new Set((['up', 'left', 'down', 'right'] as const).map(written))].join(' ')) : a === 'pause' && !pad ? 'Esc' : written(a as Act); k.parentElement!.hidden = k.textContent === 'Not set' || (bench && !['bench', 'camera', 'pause'].includes(a)); }); orders.forEach((b) => { const pad = controls.device === 'pad', code = codeOf(setup.binds[pad ? 'pad' : 'keys'][ORDER_ACTS[b.dataset.order as Order]]), k = b.querySelector('kbd')!; k.textContent = code ? namesOf([code], keys.pad) : ''; k.hidden = !code; });
  $('hint').hidden = off; document.body.classList.toggle('keys', !off); }

/** Side View: a name stands over its man, and under him along the top wall, where the scoreboard is. In metres down the picture. */
const aside = (z: number) => (z < -12 ? 3 : -1.5);
/** His name stays over his head, and swells when he comes. Not over my own man, when he is the one who hunts. */
function hunted(wide: boolean): void {
  const p = rivalOf(match), el = $('rival'), off = !p?.team || wide; el.hidden = off; if (!p || off) return;
  const at = figures[p.id].root.position; tagAt.set(at.x + (!secret && lying() ? 0 : 1.5 * tilt), 3.6 * (1 - tilt) + at.y * 0.9, at.z + (!secret && lying() ? aside(at.z) * tilt : 0)).project(stage.camera);
  const x = Math.max(-0.92, Math.min(0.92, tagAt.x)), y = Math.max(-0.88, Math.min(0.9, tagAt.y));
  el.style.transform = `translate(${(((x + 1) / 2) * innerWidth).toFixed(1)}px, ${(((1 - y) / 2) * stage.height).toFixed(1)}px) translate(-50%, -100%)`;
  put('rival', p.name ?? p.role); el.classList.toggle('near', match.phase === 'play' && match.grudge!.wait === 0);
}
/** The points land on the board: the number jumps in the colour of the club. */
function bump(team: number): void { const el = $(team ? 'score-b' : 'score-a'); el.classList.remove('up'); void el.offsetWidth; el.classList.add('up'); }
/** The drill under way, and which one. No match, no season, no log: nothing here counts elsewhere. */
let school: Training | undefined, drill = -1; const lesson = new Lesson();
/** The commit this page was built from: a match in the log plays again only there. */
declare const __BUILD__: string;
/** Follows the match nobody plays. Written at the whistle, or on the way out if something went wrong. */
let watching: { by: Watcher; seed: number; kept?: boolean } | undefined;
function record(): void { if (!watching || watching.kept !== undefined || (match.phase !== 'over' && !watching.by.faults.length)) return; watching.kept = write(watching.by.entry(new Date().toISOString(), __BUILD__, watching.seed, tuning)); }
/** The same for a match somebody plays or leads, and how it ran. Written when he leaves it. */
let course: Played | undefined;
function chip(): string { const gl = stage.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info'); return String((info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) ?? ''); }
function wrote(): void { course?.save(match, new Date().toISOString(), __BUILD__, chip); }
/** Between two matches the floor behind the menus is nobody's match. */
const broke = (text: string) => { watching?.by.error(text); if (screens.now === 'match') course?.error(text, match); };
addEventListener('error', (e) => broke(e.message)); addEventListener('unhandledrejection', (e) => broke(String((e.reason as Error | undefined)?.message ?? e.reason)));
addEventListener('pagehide', () => { record(); wrote(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) course?.away(); });
/** My match of the season, watched: nobody plays, the bench is mine and the result counts. It starts from the draw SIMULATE uses, so leaving it changes no luck. */
const led = () => demo && !!season && mine(season);
/** The locker room of the next single match, forgotten with the club or on the title screen. `inside`: I am in it. */
let locker: Season | undefined, inside = false, lockerSeed = 0;
const anew = (): Season => (locker = room(lockerSeed, pair[0] as Club)), /** Drawn at random after a match, my club may be another one. */ mineNow = () => (locker && ours(locker) === pair[0] ? locker : undefined), walkOut = () => (mineNow() ? dressed(locker!, pair[1] as Club) : [PLAYABLE[pair[0]], PLAYABLE[pair[1]]] as [Squad, Squad]);
function reset(): void { champ = -1; won = 0; scored = []; unhail(); arrival = 0; grand = undefined; announce(''); stage.prematch(0); document.body.classList.remove('arrival', 'grand', 'full'); seat(); record(); wrote(); watching = answer = course = undefined; told = tally(); halt.close(); recall = false; host(); stage.wear.reset(); moves.clear(); said = drill < 0 && !secret ? saidIn(season) : undefined; hurled.fill(0); beaten = -1; blaze = 0; changes.close(); impact.stop(); { const seed = (Math.random() * 1e9) | 0; school = drill < 0 ? undefined : new Training(drill, seed, tuning); match = school ? school.match : season && demo ? kickOff(bout(season, 0)) : season && !over(season) && mine(season) ? kickOff(bout(season, 0), seed) : faceOff(createMatch(seed, secret ? [hooded(secret[0], 0), hooded(secret[1], 1)] : demo ? [PLAYABLE[pair[0]], PLAYABLE[pair[1]]] : walkOut(), undefined, layoutOf(PLAYABLE[pair[0]].short, !!season || !!secret))); stage.placePylons(match.pylons); if (demo && !season && !secret) watching = { by: new Watcher(match), seed }; } if (led()) match.led = true; if (!school && !secret && (!demo || led())) course = new Played(); if (!school && !(season && demo)) match.skill = LEVELS[season?.level ?? saved.level].skill; log = sheet(); feed.clear(); paintSides(document.documentElement, match.squads[0].short, match.squads[1].short); marker.material.color.setHex(SIDES[0]); put('name-a', match.squads[0].short); put('name-b', match.squads[1].short); badge($('name-a').closest<HTMLElement>('.club')!, match.squads[0].short); badge($('name-b').closest<HTMLElement>('.club')!, match.squads[1].short); prev = now = snap(); tail.clear(); stage.shock.clear(); hurt.fill(0); wake.fill(0); say('', ''); scorer = -1; bank = 0; stage.clean(); sparks.clear(); unhail(); gantry.park(); field(); }
/** Onto the floor of the day, played or watched: the one way there, from every screen before it. */
const floor = () => open('match', going === 'watch');
/** Into the match, past the face of the man who waits for us in it. */
function face(): void { const f = season && feud(season), r = f && rival(f); if (!r) { floor(); return; } $('foe-name').textContent = r.man.name.toUpperCase(); $('foe-role').textContent = `${r.man.role}, number ${shirtOf(r.man)}, ${f.squads[1].club}`; $('foe-why').textContent = why(r); open('rival'); }
let faced = 0;
/** Not yet: one step back, to the table and the button that led here. */
const flinch = () => { sound.click(); open('season'); };
const stare = () => { if (screens.now === 'rival' && performance.now() - faced > 450) floor(); };
/** A season the browser refused to keep stays in hand, even on the title screen. */
let unkept = false, held: Season | undefined;
/** What is written on the shelf is written before anything is shown. */
const shelf = new Shelf(() => localStorage), keepSeason = () => { if (!season) return; const kept = shelf.keep(season); if (!kept && shelf.moved) { unkept = true; setTimeout(part); return; } unkept = !shelf.engrave(season) || !kept; };
/** Another window went on with this career, and what was just done here would erase it. Neither is lost: the one left goes where OLD CAREER finds it. */
function part(): void {
  const s = season; if (!s || ask.on || !shelf.moved) return;
  const settle = (mine: boolean) => { const to = season === s ? shelf.settle(s, mine) : undefined; if (!to) return; if (mine) { keepSeason(); desk.kept(); } else resume(to); };
  ask.open({ head: 'This career went on in another window', ways: [
    { key: 'play', name: 'KEEP THIS ONE', text: 'What you just did here counts. The other one is put aside: OLD CAREER, in SEASON, brings it back.', then: () => settle(true) },
    ...(shelf.newer() ? [{ key: 'watch', name: 'TAKE THE OTHER', text: 'You go on from the other window. This one is put aside: OLD CAREER, in SEASON, brings it back.', then: () => settle(false) }] : []),
  ] });
}
/** Between two presses, this page simply follows the other window. Not in a match, nor under a question: there, `part` asks before anything is written. */
addEventListener('storage', (e) => {
  if (e.key !== LEDGER || !season || unkept || inside || ask.on || card.on || screens.now !== 'season' || !desk.idle) return;
  const s = shelf.newer(); /* A day half played there: the rest of it is being written. */ if (!s || s.mine) return; shelf.read(); season = s; desk.follow(s);
});
/** Into a season. A day left before its other matches were played is finished first. */
function resume(s: Season): void { if (s.year && !s.cups) s.cups = shelf.cups(s); season = s; keepSeason(); open('season'); if (s.mine) void finish(); }
/** The other matches of the day, then the day is closed. A season left in the meantime is finished by the next visit. */
async function finish(): Promise<void> {
  const s = season!; desk.wait(); const others = isFinal(s) ? [] : await Promise.all([away(bout(s, 1)), away(bout(s, 2))]); if (season !== s) return;
  close(s, ...others); keepSeason(); desk.show(s, 'day');
}
/** My match of the day without me on the floor, or the final I am not in. */
async function simulated(): Promise<void> {
  const s = season!; desk.wait(); const l = await away(bout(s, 0)); if (season !== s) return;
  if (mine(s)) { enter(s, l, false); keepSeason(); await finish(); } else { close(s, l); keepSeason(); desk.show(s, 'day'); }
}
/** My match of the day. Before a return match the press comes first, and what is said there is said for good. */
let going: 'play' | 'watch' | 'simulate' = 'play';
function go(how: typeof going): void { going = how; if (!isFinal(season!) && pass(season!, foeOf(season!))) { keepSeason(); open('season'); desk.show(season!, 'signed'); return; } if (press(season!)) open('tale'); else if (how !== 'simulate') { fill(); face(); } else { open('season'); void simulated(); } }
/** The match is over and somebody has read the score: on with the season. */
function onward(): void {
  if (!season || match.phase !== 'over') return; if (!demo || led()) { open('season'); void finish(); return; }
  // The final from the stand: the very match SIMULATE would have told, so leaving it early changes nothing.
  close(season, log); keepSeason(); open('season'); desk.show(season, 'day');
}
/** From the menu to the page of the two clubs. */
const choose = (watch: boolean) => { pair = opening(saved.pair[0], watch); open('lineup', watch); };
let titleTheme: Theme | undefined, titleClub: number | undefined;
const titleHero = new TitleHero($<HTMLImageElement>('hero'), () => screens.now === 'title' && !document.querySelector<HTMLElement>('#title nav')!.hidden, (h) => { titleClub = h.club; signed(h); screens.dress(titleTheme!, h.colour); });
/** Applies the chosen title look, what the player comes back for, and the star. */
function stageTitle(forceTheme?: Theme, forceClub?: number): void {
  const savedSeason = held ?? (() => { const s = shelf.read(); return s && s !== 'lost' ? s : undefined; })();
  titleTheme = forceTheme ?? (titleTheme ? nextTheme(titleTheme) : themeOf($('title').dataset.theme)); try { localStorage.setItem(NEXT_LOOK, nextTheme(titleTheme)); } catch { /* no room: the first look again */ }
  $('title').dataset.theme = titleTheme; const sign = $('name').firstElementChild as HTMLImageElement; if (sign.getAttribute('src') !== NAMES[titleTheme]) sign.src = NAMES[titleTheme]; new Image().src = NAMES[nextTheme(titleTheme)]; /* The next one is there before its turn. */ const all = DRILLS.length - 1; frontPage(savedSeason, Array.from({ length: all }, (_, i) => saved.drills >> i & 1).filter(Boolean).length, all);
  titleHero.show(forceClub ?? pickClub(savedSeason, titleClub));
}
/** Every match has its music, played or watched. TRAINING has none: there, one listens. */
let usual: Usual | undefined;
const anthem = () => (drill < 0 ? songOf(match, usual) : undefined);
function open(to: Screen, watch = false, lessonAt = -1): void {
  drill = to === 'match' ? lessonAt : -1; if (to !== 'match') secret = undefined;
  clearTimeout(settling);
  if (to !== 'season') inside = false;
  if (to === 'title') { locker = undefined; if (season) held = unkept ? season : undefined; season = undefined; }
  paused = false; halt.close(); if (to !== 'title') sound.unlock();
  if (to === 'match') { demo = watch; hintLeft = !watch && drill < 0 && !touch.on && saved.matches < HINT.matches ? HINT.lasts : 0; if (!watch) lag.clear(); if (pacer.retry()) { stage.scale = pacer.scale; stage.resize(); } if (hintLeft) { saved.matches++; keep(); } hint(); reset(); halt.meet(match); vital.meet(match, season); if (!demo || led()) changes.meet(match); /* A match played over keeps its song: `again` does not come here. */ if (drill < 0 && songOf(match) !== 'great') usual = other(usual); stage.dry(); stage.crowd.excite(1); sound.kickoff(); if (drill < 0 && !secret && !matchMedia('(prefers-reduced-motion: reduce)').matches) { grand = season && headline(season, !!match.mood?.risk); arrival = grand ? WALK_LASTS : ARRIVAL.lasts; document.body.classList.add('arrival'); if (grand) { document.body.classList.add('grand', 'full'); figures.forEach((f) => f.cover()); } } figures.forEach((f, i) => { f.root.rotation.y = Math.atan2(match.players[i].fx, match.players[i].fy); }); }
  closing.visible = false; marker.visible = aim.visible = holder.visible = trail.visible = to === 'match'; $('tag').hidden = true;
  if (to !== 'match') { record(); demo = false; overloads.clear(); lootView.clear(); gantry.park(); reset(); stage.wear.reset(0.5); figures.forEach((f) => { f.root.position.y = 0; f.hit(0); }); }
  if (to === 'rival') figures.forEach((f) => f.cover());
  // The giant board behind him is only written while a match is drawn: it would still name the clubs of the last one.
  if (to === 'rival') { board(); faced = performance.now(); screens.face = match.players.findIndex((p) => p.team === 1 && p.number === match.grudge?.number); sound.land(1.6, 1); }
  if (to === 'match' && match.mood) { const { breath, risk, team = 0 } = match.mood; if (breath > 1) { stage.crowd.excite(2.2); sound.packed(); } if (risk) say('RIVALRY NIGHT', breath > 1 ? `The crowd carries ${match.squads[team].short}` : 'Men break more easily'); else say('FULL HOUSE', `The crowd carries ${match.squads[team].short}`, team); }
  if (to !== 'match') { throws.save(); unhail(); sparks.clear(); contact.begin(); contact.end(); ball.visible = true; } screens.go(to); sound.doors(to === 'match'); music.play(to === 'match' ? anthem() : tuneOf(to), /* The walk-in may be the same song, from another place: the two must not be heard together. */ arrival > 0 ? 0.3 : 1, arrival > 0 ? walkOf(hall, !!match.golden) : undefined); if (to !== 'match') music.stock(); document.body.classList.toggle('demo', demo); document.body.classList.toggle('led', led()); controls.drop(); seat(); if (to === 'season') { if (inside) desk.dress(locker!, pair[1] as Club); else if (season) desk.show(season); else if (shelf.read()) desk.lost(); else desk.choose(); } if (to === 'tale') tale.show(feud(season!)!, season!); if (to === 'title') { stageTitle(); menu.arm(); void news.check(); } if (to === 'lineup') versus.show(pair, watch); if (to === 'log') book.show();
}
/** How fast the match is fed. The rules see the same ticks at every speed, so nothing in the balance moves; only the time to read and react does. */
const SPEEDS = [{ name: 'Slow', rate: 0.8 }, { name: 'Medium', rate: 0.9 }, { name: 'Fast', rate: 1 }] as const;
paintClubs(document.documentElement); paintCrests(document.documentElement);
/** Kept between visits. A blocked or damaged store falls back to the defaults. */
const saved = { /** One bit per drill done. */ drills: 0, /** Blind tests: what it was, what was said. Counted afresh since the clubs have figures (it was `calls`). */ named: [] as Call[], /** The clubs of KICK OFF: what is looked at in WATCH is not kept. */ pair: [0, NEWEST] as Pair, matches: 0, level: 0, speed: 1, volume: 0.8, music: 0.6, /** The last level that was not silence. */ loud: 0.6, shake: 1, view: 'classic' as Camera, quality: (TV ? 'low' : 'high') as Quality, /** The quality was chosen by hand: a television only draws in high when asked to. */ picked: false, slow: !matchMedia('(prefers-reduced-motion: reduce)').matches };
try { const o = JSON.parse(localStorage.getItem('pure-brutalism') ?? '{}'); if (o.matches > 0) saved.matches = o.matches; if (Number.isInteger(o.drills)) saved.drills = o.drills & ((1 << (DRILLS.length - 1)) - 1); saved.named = honestCalls(o.named); if (LEVELS[o.level]) saved.level = o.level; saved.pair = honestPair(o.pair); pair = opening(saved.pair[0], false); if (SPEEDS[o.speed]) saved.speed = o.speed; if (o.volume >= 0 && o.volume <= 1) saved.volume = o.volume; if (o.music >= 0 && o.music <= 1) saved.music = o.music; if (o.loud > 0 && o.loud <= 1) saved.loud = o.loud; if (o.shake >= 0 && o.shake <= 1.5) saved.shake = o.shake; saved.view = keptCamera(o.view); saved.picked = o.picked === true; if (o.quality === 'low' || (o.quality === 'high' && (!TV || saved.picked))) saved.quality = o.quality; if (typeof o.slow === 'boolean') saved.slow = o.slow; setup.play = honestPlay(o.play); setup.binds = honestBinds(o.binds, o.layout); setup.feel = honestFeel(o.feel); } catch { /* defaults */ }
const keep = () => { try { localStorage.setItem('pure-brutalism', JSON.stringify({ ...saved, play: setup.play, feel: setup.feel, layout: LAYOUT, binds: JSON.stringify(setup.binds) === JSON.stringify(defaults()) ? undefined : setup.binds })); } catch { /* private window */ } };
const setQuality = (q: Quality) => { quality = q; stage.setQuality(q); $('quality').textContent = `Quality: ${q === 'high' ? 'high' : 'low'}`; };
feel.volume = saved.volume; sound.setVolume(saved.volume); music.setVolume(saved.music); feel.shake = saved.shake; view = saved.view; impact.enabled = saved.slow; if (saved.quality !== quality) setQuality(saved.quality);
const SHAKES: [number, string][] = [[0, 'Off'], [0.5, 'Low'], [1, 'Full'], [1.5, 'Brutal']];
/** The music, from SETTINGS or from the button at the foot of the title screen: both always say the same. */
function tune(v: number): void { if (saved.music > 0) saved.loud = saved.music; saved.music = v; music.setVolume(v); $('tune').textContent = `Music ${v > 0 ? 'on' : 'off'}`; keep(); }
tune(saved.music); $('tune').onclick = () => { sound.unlock(); sound.click(); tune(flip(saved.music, saved.loud)); };
const difficulty: Option = { name: 'Difficulty', group: 'Game', values: LEVELS.map((l) => l.name), at: () => saved.level, set: (i) => { saved.level = i; keep(); } };
const settings: Option[] = [
  { name: 'Game speed', group: 'Game', values: SPEEDS.map((s) => s.name), at: () => saved.speed, set: (i) => { saved.speed = i; keep(); } },
  { name: 'Volume', group: 'Sound', values: TENTHS, bar: true, at: () => Math.round(saved.volume * 10), set: (i) => { saved.volume = i / 10; feel.volume = saved.volume; sound.setVolume(saved.volume); keep(); } },
  { name: 'Music', group: 'Sound', values: TENTHS, bar: true, at: () => Math.round(saved.music * 10), set: (i) => tune(i / 10) },
  { name: 'Camera', group: 'Picture', values: ['Classic', 'Broadcast', 'Side'], at: () => CAMERAS.indexOf(saved.view), set: (i) => { view = saved.view = CAMERAS[i]; keep(); } },
  { name: 'Screen shake', group: 'Picture', values: SHAKES.map(([, name]) => name), at: () => { const i = SHAKES.findIndex(([v]) => v === saved.shake); return i < 0 ? 2 : i; }, set: (i) => { saved.shake = SHAKES[i][0]; feel.shake = saved.shake; keep(); } },
  { name: 'Impact Cam', group: 'Picture', values: ['Off', 'On'], at: () => Number(saved.slow), set: (i) => { impact.enabled = saved.slow = !!i; keep(); } },
  { name: 'Graphics', group: 'Picture', values: ['Low', 'High'], at: () => Number(quality === 'high'), set: (i) => { chosen = saved.picked = true; saved.quality = i ? 'high' : 'low'; setQuality(saved.quality); keep(); } },
];
const news = new News($('new'), () => localStorage, { tick: () => { sound.unlock(); sound.move(); }, closed: () => released() });
/** CONTROLS, on the title screen and in the pause. */
/** For the gamepad, from CONTROLS. */
const { feel: grip } = setup, dead = (name: string, of: 'rest' | 'restAim'): Option => ({ name, group: 'Sticks', values: TENTHS, bar: true, at: () => Math.round((grip[of] / WIDEST) * 10), set: (i) => { grip[of] = (i / 10) * WIDEST; keep(); } });
const advanced: Option[] = [
  { name: 'Right stick', group: 'Aiming', values: ['Off', 'Aim'], at: () => Number(grip.aim), set: (i) => { grip.aim = !!i; keep(); } },
  { name: 'Aim at goal', group: 'Aiming', values: ['Free', 'Corners'], at: () => Number(grip.corners), set: (i) => { grip.corners = !!i; keep(); } },
  dead('Left dead zone', 'rest'), dead('Right dead zone', 'restAim'),
  { name: 'Vibration', group: 'Hands', values: TENTHS, bar: true, at: () => Math.round(grip.rumble * 10), set: (i) => { grip.rumble = i / 10; keep(); controls.rumble(0.8, 0.5, 160); } },
];
const keys = new Keys(setup, { pads, keep: () => keep(), paint: () => commands.paint(), press: () => sound.click(), tick: () => sound.move(), touch: () => touch.on });
const commands = new Commands(keys, { tick: () => sound.move(), press: () => sound.click(), touch: () => touch.on, closed: () => released(), aims: () => setup.feel.aim, more: () => options.open(advanced, undefined, 'Advanced'), last: () => (lag.told ? lag.text + (HAND ? ` Picture ${quality === 'high' ? `at ${Math.round(pacer.scale * 100)}%` : 'on low'}.` : '') : '') });
const controlsOver = (behind?: Behind): void => commands.open(controls.device === 'pad' ? 'pad' : 'keys', behind);
/** SETTINGS, the same way. The difficulty is set at the kick-off: it is not offered in the middle of a match. */
const options = new Options({ tick: () => { sound.unlock(); sound.move(); }, closed: () => { if (commands.on) commands.back(); else released(); } });
/** The first drill not done yet, then the arena. */
const train = (at = DRILLS.findIndex((_, i) => !(saved.drills >> i & 1))): void => { fill(); open('match', false, at); };
const guide = new Guide({ tick: () => { sound.unlock(); sound.move(); }, press: () => { sound.unlock(); sound.click(); }, closed: () => released(), train: (at) => train(at < 0 ? undefined : at) });
/** The button that closed a page must be let go before it counts on the one under it. */
const released = (): void => { menu.hold(); halt.hold(); };
const menu = new Menu({ how: () => guide.open(), keys: () => controlsOver(), setup: () => options.open([difficulty, ...settings]), start: () => choose(false), season: () => { const s = held ?? shelf.read(); if (s && s !== 'lost') resume(s); else { season = undefined; open('season'); } }, watch: () => choose(true), train: () => train(), news: () => { if (!news.reload()) news.open(); }, tick: () => { sound.unlock(); sound.move(); }, press: () => { sound.unlock(); sound.click(); } });
// On the site only: whoever plays the app already has it. A browser that refuses the new tab (a gamepad press) opens it here.
$('get').hidden = inApp(location); $('get').onclick = () => { sound.unlock(); sound.click(); const tab = window.open(APPS, '_blank'); if (tab) tab.opener = null; else location.assign(APPS); };
// On a home screen the same button keeps the game for when there is no network. On an iPhone, where none of those apps opens, it says how to get there.
if (installed()) { const home = new Home($('get'), LIGHT); $('get').hidden = false; $('get').onclick = () => { sound.unlock(); sound.click(); void home.save(); }; news.load = () => { $('new').textContent = 'Loading'; void home.update(); }; void home.start(); }
else if (apple()) { const b = $('get'); b.textContent = 'Home screen'; b.dataset.about = 'In Safari: Share, then Add to Home Screen. It opens full screen, and can play with no network.'; b.onclick = () => { sound.unlock(); sound.click(); menu.about(b.dataset.about); }; }
// Only where the game can close itself: the Windows, Linux and Android apps.
const out = wayOut(), exit = out && leaving(out, () => (unkept ? season ?? held : undefined), (s) => shelf.keep(s), (q) => ask.open(q));
$('exit').hidden = !exit; $('exit').onclick = () => { sound.click(); exit?.(); };
const halt = new Halt({
  season: () => season,
  keys: (behind) => controlsOver(behind), settings: (behind) => options.open(settings, behind), pauses: (code) => controls.is(code, 'pause'),
  tick: () => sound.move(), press: () => sound.click(), resume: () => pause(false), bench: () => { pause(false); recall = true; changes.open(match, false, told); }, restart: () => { paused = false; again(); }, random: () => { paused = false; if (secret) secret = drawn(secret, Math.random, CLUBS.length); else pair = drawn(pair); again(); },
  scene: () => scene(), call: (said) => { const two = secret!.map((c, i): Call => [c, said[i]]) as [Call, Call]; saved.named = [...saved.named, ...two].slice(-KEPT); keep(); answer = verdict(two, saved.named); },
  leave: () => open(season ? 'season' : 'title'), exit, onward: () => onward(), title: () => open('title'), update: () => { news.reload(); }, drill: (i) => { paused = false; drill = i; again(); },
});
const ask = new Ask({ tick: () => sound.move(), press: () => sound.click() });
const tale = new Tale({ tick: () => sound.move(), press: () => sound.click(), speak: (t) => { speak(season!, t); keepSeason(); go(going); }, leave: () => open('season') });
const desk = new Table({ ask: (q) => ask.open(q), cards: (l, at, against) => card.open(l, at, against), tick: () => sound.move(), press: () => sound.click(), changed: () => keepSeason(), play: () => go('play'), kick: () => { fill(); open('match', false); }, simulate: () => { if (mine(season!)) go('simulate'); else void simulated(); }, watch: () => { if (mine(season!)) go('watch'); else { fill(); open('match', true); } }, onward: () => go(going), level: () => saved.level, fresh: (club, level) => { shelf.clear(); resume({ ...start((Math.random() * 1e9) | 0, club), level }); }, again: () => { const was = season!; resume(next(was, (Math.random() * 1e9) | 0)); desk.winter(was); }, honours: () => shelf.honours(), older: () => !!shelf.older(), aside: () => shelf.aside(), resume: (which) => { const s = shelf.swap(season!, which); if (s) resume(s); return !!s; }, unkept: () => unkept,
  save: () => { const name = fileName(season!); save(name, shelf.pack(season!)); return name; },
  open: (no) => pick((text) => { if (screens.now !== 'season' || !desk.filing) return; const s = shelf.take(text, season); if (typeof s === 'string') no(s); else resume(s); }), anew, dressed: () => open('lineup'), leave: () => open('title') });
$('foe').parentElement!.addEventListener('pointerdown', stare);
/** What is in front, to be read: nothing while a match is played. */
const page = (): HTMLElement | undefined => (ask.on ? $('ask') : options.on ? $('options') : commands.on ? $('controls') : guide.on ? $('guide') : news.on ? $('news') : card.on ? $('card') : halt.on ? $('halt') : changes.on ? $('change') : screens.staged && screens.now !== 'rival' ? $(screens.now) : undefined);
/** Back in the browser is Escape in the game, so that the two can never part ways. */
const way = new WayBack(history, () => screens.now === 'title' && !card.on && !commands.on && !options.on && !guide.on && !news.on, () => { for (const type of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(type, { code: 'Escape', key: 'Escape', bubbles: true, cancelable: true })); });
addEventListener('popstate', (e) => way.moved(e.state));
let readAt = 0;
let padS = true, padA = true, padB = true, padV = true, padC = true, padO = true;
/** With a gamepad in hand, BACK says which button it is. */
function letter(): void { const s = document.body; const mark = controls.device === 'pad' && controls.pad() ? backMark(keys.pad) : ''; if ((s.dataset.back ?? '') === mark) return; if (mark) s.dataset.back = mark; else delete s.dataset.back; s.style.setProperty('--back', `"${mark}"`); }
function menuPad(t: number): void {
  controls.grip(); letter();
  way.look(); const since = t - readAt, y = pushed(controls.pad()?.axes[3]); readAt = t; if (y) { const p = page(); if (p) glide(p, y, since); }
  if (keys.busy(t)) { padS = padA = padB = padV = padC = padO = true; return; }
  const g = controls.pad(), a = !!g?.buttons[0]?.pressed, b = !!g?.buttons[1]?.pressed, v = controls.holds('bench'), s = controls.holds('pause'), c = controls.holds('camera'), o = orderOf((act) => controls.holds(act));
  if (ask.pad(g, t)) { /* The question first. */ } else if (options.on) options.pad(g, t); else if (commands.on) commands.pad(g, t); else if (guide.on) guide.pad(g, t); else if (news.on) news.pad(g, t); else if (card.pad(g, t)) { /* The card has it. */ } else if (screens.now === 'title') menu.pad(g, t); else if (screens.now === 'lineup') versus.pad(g, t); else if (screens.now === 'log') book.pad(g, t);
  else if (screens.now === 'tale') tale.pad(g, t); else if (screens.now === 'season') desk.pad(g, t); else if (screens.now === 'rival') { if (b && !padB) flinch(); else if (a && !padA) stare(); } else if (halt.on) halt.pad(g, t); else if (match.phase === 'over') { if ((a && !padA) || (b && !padB)) skip(); }
  else if (changes.on) changes.pad(g, t); else if (v && !padV && (!demo || led()) && !school && !paused) changes.open(match, false, told);
  else if (s && !padS) pause(true); else if (c && !padC) swing(); else if (!padO) shout(o);
  padO = !!o; padS = s; padA = a; padB = b; padV = v; padC = c;
}
/** The address bar eats a fifth of a phone lying down. Where the browser refuses, nothing changes. */
const fill = () => { if (touch.on && !document.fullscreenElement) void document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {}); };
const book = new Log({ ask: (q) => ask.open(q), tick: () => sound.move(), press: () => sound.click(), leave: () => open('lineup', true) }, __BUILD__);
/** Once a club has stayed on show for a moment, its men and its arena get ready behind the page. */
let settling = 0;
const versus = new Versus({
  tick: () => sound.move(), press: () => sound.click(), levels: LEVELS.map((l) => l.name), level: () => saved.level, grade: (i) => { saved.level = i; keep(); }, go: (watch) => { fill(); open('match', watch); }, blind: () => { secret = drawn(pair, Math.random, CLUBS.length); fill(); open('match', true); }, log: () => open('log'), leave: () => open('title'),
  dress: () => { if (!mineNow()) { lockerSeed = (Math.random() * 1e9) | 0; anew(); } inside = true; open('season'); },
  room: () => { const l = mineNow(), n = l ? altered(l) : 0; return n ? `${n} ${n > 1 ? 'changes' : 'change'}` : 'The usual nine'; }, squads: (watch) => (watch ? [PLAYABLE[pair[0]], PLAYABLE[pair[1]]] : walkOut()),
  changed: (p) => { if (locker && ours(locker) !== p[0]) locker = undefined; pair = p; if (!versus.watch) { saved.pair = p; keep(); } paintSides(document.documentElement, PLAYABLE[p[0]].short, PLAYABLE[p[1]].short); clearTimeout(settling); settling = window.setTimeout(() => { reset(); figures.forEach((f) => { f.root.visible = false; }); }, 400); },
});
addEventListener('keydown', (e) => {
  if (e.code === 'PageUp' || e.code === 'PageDown') { const p = page(); if (p) { e.preventDefault(); turn(p, e.code === 'PageUp' ? 'up' : 'down', 0.8); return; } }
  if (ask.on) { ask.key(e); return; }
  if (options.on) { options.key(e); return; }
  if (commands.on) { commands.key(e); return; }
  if (guide.on) { guide.key(e); return; }
  if (news.on) { news.key(e); return; }
  if (card.on) { card.key(e); return; }
  if (screens.now === 'title') { menu.key(e); return; }
  if (screens.now === 'lineup') { versus.key(e); return; }
  if (screens.now === 'log') { book.key(e); return; }
  if (screens.now === 'tale') { tale.key(e); return; }
  if (screens.now === 'season') { desk.key(e); return; }
  if (screens.now === 'rival') { if (!e.repeat && (e.code === 'Escape' || e.code === 'Backspace')) { e.preventDefault(); flinch(); } else if (!e.repeat && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); stare(); } return; }
  if (changes.on) { changes.key(e); return; }
  if (halt.on) { halt.key(e); return; }
  if (e.repeat) return;
  if (match.phase === 'over') { if (['Space', 'Enter', 'Escape', 'KeyP', 'KeyR'].includes(e.code)) { e.preventDefault(); skip(); return; } }
  else if (e.code === 'Escape' || controls.is(e.code, 'pause')) { pause(true); return; }
  else if (e.code === 'KeyR' && controls.typed && !controls.bound(e.code) && school) { again(); return; }
  else if (e.code === 'KeyR' && controls.typed && !controls.bound(e.code)) { paused = true; controls.drop(); halt.restart(scene()); return; }
  if (controls.is(e.code, 'bench') && (!demo || led()) && !school && !paused && match.phase !== 'over') changes.open(match, false, told);
  if (controls.is(e.code, 'camera')) swing();
  shout(orderOf((a) => controls.is(e.code, a)));
  if (e.code === 'KeyT' && !controls.bound(e.code)) $('fps').hidden = $('panel').hidden = !$('panel').hidden;
});
// After the screens have answered: where the press has led is what counts.
for (const type of ['click', 'keyup']) addEventListener(type, (e) => { if (e.isTrusted) way.pressed(); });
/** The next camera. Not in a blind test. */
function swing(): void { if (secret || screens.now !== 'match') return; view = saved.view = nextCamera(view); keep(); }
const scene = (): Scene => ({ match, tally: told, half: tuning.halfSeconds, season: !!season, watching: demo, led: led(), blind: secret && { answer }, update: news.out?.id, training: school && { at: drill, drills: DRILLS.map((d, i) => ({ name: d.name, done: !!(saved.drills >> i & 1) })) }, note: watching ? (watching.kept ? 'Written in the match log.' : 'This browser did not keep the match.') : undefined });
function pause(on: boolean): void { if (on && (screens.now !== 'match' || match.phase === 'over' || changes.on || halt.on)) return; paused = on; if (on) { throws.save(); halt.pause(scene()); } else halt.close(); controls.drop(); }
/** The same two clubs, from the kick-off. */
function again(): void { reset(); halt.meet(match); vital.meet(match, season); if (!demo || led()) changes.meet(match); closeUp = 0; stage.dry(); sound.kickoff(); music.play(anthem()); controls.drop(); }
/** Straight to the numbers, for whoever has seen enough. */
function skip(): void { if (!halt.on && performance.now() - whistled > 900) halt.finish(scene()); }
fingered($('t-pause'), () => { if (match.phase === 'over') skip(); else pause(true); });
fingered($('t-bench'), () => { if ((!demo || led()) && !paused && match.phase !== 'over') changes.open(match, false, told); });
// A finger after the last whistle calls the numbers, as Space would.
document.addEventListener('pointerup', (e) => { if (!touch.on || (e.target as HTMLElement).closest('button') || screens.now !== 'match' || match.phase !== 'over') return; skip(); });
// Another window in front: the gamepad is not ours any more, and nobody plays on without it.
addEventListener('blur', () => { if (!demo && controls.device === 'pad') pause(true); });
// A call, a message, another app: the match waits.
document.addEventListener('visibilitychange', () => { sound.away(document.hidden); music.hide(document.hidden); if (document.hidden) pause(true); else if (screens.now === 'title') void news.check(); });
addEventListener('gamepaddisconnected', () => { if (holding === 'pad') pause(true); });

type Row = [string, keyof Tuning, number, number, number];
const rows: Row[] = [
  ['Running speed', 'runSpeed', 5, 14, 0.5], ['Sprint speed', 'sprintSpeed', 7, 18, 0.5], ['Shot speed', 'shotSpeed', 18, 50, 1],
  ['Curve strength', 'curve', 0, 120, 2], ['Ball drag', 'ballDrag', 0, 2, 0.05],
  ['Tackle knockback', 'knockback', 4, 30, 1], ['Heavy tackle knockback', 'heavyKnockback', 8, 45, 1],
  ['Freeze frame (frames)', 'hitstopTicks', 0, 12, 1], ['Heavy freeze frame (frames)', 'heavyHitstopTicks', 0, 18, 1],
];
function buildPanel(): void {
  const box = $('sliders'); box.replaceChildren();
  const add = (label: string, value: number, min: number, max: number, st: number, set: (v: number) => void, done?: () => void) => {
    const l = document.createElement('label'), o = document.createElement('output'), i = document.createElement('input');
    Object.assign(i, { type: 'range', min: String(min), max: String(max), step: String(st) }); i.value = String(value); o.textContent = i.value;
    i.oninput = () => { o.textContent = i.value; set(Number(i.value)); }; i.onchange = () => { i.blur(); done?.(); };
    l.append(label, o, i); box.append(l);
  };
  rows.forEach(([label, key, a, b, st]) => add(label, tuning[key], a, b, st, (v) => { tuning[key] = v; }));
  add('Camera shake', feel.shake, 0, 2.5, 0.1, (v) => { feel.shake = v; });
  const hear = () => { sound.unlock(); sound.tackle(true, 1); };
  add('Impact: dull mass', feel.weight, 0, 2, 0.1, (v) => { feel.weight = sound.weight = v; }, hear);
  add('Impact: metallic tint', feel.metal, 0, 3, 0.1, (v) => { feel.metal = sound.metal = v; }, hear);
  add('Volume', feel.volume, 0, 1, 0.05, (v) => { feel.volume = v; sound.setVolume(v); });
}
$('defaults').onclick = () => { tuning = { ...defaultTuning }; feel.shake = 1; feel.weight = sound.weight = 1; feel.metal = sound.metal = 1; buildPanel(); };
$('copy').onclick = async () => { await navigator.clipboard.writeText(JSON.stringify({ ...tuning, ...feel }, null, 1)); $('copy').textContent = 'Copied'; setTimeout(() => ($('copy').textContent = 'Copy my settings'), 1500); };
$('quality').onclick = () => setQuality(quality === 'high' ? 'low' : 'high');
buildPanel();
// Draw a shattered pylon once, off the clock, so its first appearance in play costs nothing.
gantry.update(1, 0, 0, harness.set(0, 1, 0)); stage.updatePylon(0, 3, 0); draw(0, 0); gantry.park(); if (demo) open('match', true); else open('title');
requestAnimationFrame(frame);

// While the sounds are being sorted, a verdict given on the listening page (`sounds.html`) is heard here at once.
if (import.meta.env.DEV) { const tryOut = () => { const l = localStorage.getItem(TRYING); sound.keep(l ? trying(JSON.parse(l) as Trying) : HEARD_NOW); }; addEventListener('storage', (e) => { if (e.key === TRYING) tryOut(); }); tryOut(); }
if (import.meta.env.DEV) Object.assign(window, { sound, __hit: { get match() { return match; }, ball, truth, carry, meter, stage, open, screens, pace, stageTitle, get season() { return season; }, set season(s) { season = s; } } });
