import { attackDir, GOAL_TICKS, TICK, SHUTTERS, SPOTS, STRIKE, type GameEvent, type Match } from '../core/match';
import { COIN } from '../core/loot';
import { Sound } from './audio';
import type { Club } from './houses';
import { KEPT } from './kept';
import { MADE } from './made';
import { layersOf, Music, other, songOf, type Usual } from './music';
import { rolling } from './rolling';
import { PAYS, RISES } from './salute';
import { atGoal } from './throwing';
import { defaultTuning as tuning } from '../core/tuning';

/** The sounds and the music of the game, for the flat versions: the same calls as `main.ts`, without its pictures. */
const sound = new Sound(); sound.doors(false); sound.prepare(undefined, MADE, true); sound.keep(KEPT);
const music = new Music(sound.ctx!, sound.loaded), BEAT = 10;
let x = 0, y = 0, second = -1, usual: Usual | undefined, played = 0; const near = (ex: number, ey: number, reach = 26) => Math.max(0, 1 - Math.hypot(ex - x, ey - y) / reach);
// Away from the game, silence: the match stands still too.
document.addEventListener('visibilitychange', () => { if (document.hidden) void sound.ctx!.suspend(); else void sound.ctx!.resume(); });

export const ears = {
  sound, music,
  /** Settles once every sound can be played without computing anything: a match waits for it. */
  ready: () => sound.loaded,
  any: () => sound.unlock(), moved: () => sound.move(), taken: () => sound.click(),
  menu(): void { sound.roll(0); sound.doors(false); music.play('title'); },
  enter(m: Match): void { sound.place(m.squads[0].short as Club); sound.doors(true); second = -1; sound.kickoff(); if (songOf(m) !== 'great') usual = other(usual); music.play(songOf(m, usual)); },
  /** Once a tick, after the match: where one looks, what rolls, the last seconds. */
  tick(m: Match, fx: number, fy: number): void {
    x = fx; y = fy; m.events.forEach((e) => this.event(m, e)); const b = m.ball;
    sound.roll(m.ball.owner === undefined || !m.players[m.ball.owner] ? (m.phase === 'play' ? rolling(Math.hypot(b.vx, b.vy), b.z) * near(b.x, b.y) : 0) : 0);
    const s = Math.ceil(m.clock / 60); if (s !== second) { second = s; if (m.phase === 'play' && s > 0) { if (s <= 5) sound.second(s); else if (s % BEAT === 0) sound.beat(); } }
    // The game show of the Maniacs, at the times it has in the full game.
    const since = m.phase === 'goal' ? (GOAL_TICKS - m.timer) * TICK : 0, due = since >= RISES ? 2 : since >= PAYS ? 1 : 0; if (due > played) sound.show(due === 2 ? 'music' : 'money'); played = due;
    music.mix(layersOf(m, tuning.goalPoints)); music.follow(m.phase);
  },
  event(m: Match, e: GameEvent): void {
    const me = m.active;
    switch (e.type) {
      case 'tackle': { const n = near(e.x, e.y, 34), big = e.frozen || e.by === me || e.victim === me; sound.tackle(e.heavy, e.power, big ? 1 : n * 0.55); if (e.heavy && (big || n > 0.4)) music.duck(); break; }
      case 'goal': sound.goal(); music.duck(); break;
      case 'save': if (e.how !== 'touched') sound.stopped(); sound.save(e.how, Math.min(1, e.speed / 34)); break;
      case 'breaker': sound.breaker(e.held, near(e.x, e.y)); break;
      case 'link': { const loud = e.a === me || e.b === me ? 1 : near(e.x, e.y); if (e.move === 'start') sound.link(e.kind, loud); if (e.move === 'made') { sound.linked(e.kind, loud); music.duck(); } if (e.move === 'broken') sound.snapped(loud); break; }
      case 'slide': sound.slide(Math.max(near(e.x, e.y) * 0.7, +(e.by === me))); break;
      case 'trip': sound.trip(e.by === me || e.victim === me ? 1 : near(e.x, e.y) * 0.6, e.clean); break;
      case 'dash': if (e.late) sound.dash(e.by === me ? 1 : near(e.x, e.y) * 0.6); break;
      case 'hurl': sound.hurl(Math.max(near(e.x, e.y), +(e.id === me || e.by === me))); break;
      case 'rally': sound.rally(); break;
      case 'gamble': if (e.move !== 'end') sound.gamble(); break;
      case 'meltdown': if (e.move !== 'end') sound.meltdown(); break;
      case 'notch': if (e.to) sound.notch(e.to); break;
      case 'injury': sound.injury(); break;
      case 'spent': sound.spent(near(e.x, e.y)); break;
      case 'spring': sound.spring(near(e.x, e.y)); break;
      case 'shutter': if (e.index === 0) { const z = SHUTTERS[0].y, by = Math.max(near(0, z), near(0, -z)); sound.shutter(e.move, by); if (e.move === 'open' && m.gate > 60) sound.door(by); } break;
      case 'clang': sound.clang(Math.min(1, e.speed / 30), near(e.x, e.y)); break;
      case 'loot': sound.loot(e.kind === COIN, e.move, e.by !== undefined && e.by === me ? 1 : near(e.x, e.y)); break;
      case 'overload': sound.overload(e.kind, e.move, near(0, e.spot >= 0 ? SPOTS[e.spot].y : y)); break;
      case 'shock': sound.shock(near(e.x, e.y)); break;
      case 'dive': { const p = m.players[e.by]; sound.dive(near(p.x, p.y)); break; }
      case 'body': sound.body(Math.min(1, e.speed / 34), e.frozen ? 1 : near(e.x, e.y)); break;
      case 'bounce': sound.bounce(Math.min(1, e.speed / 14), near(e.x, e.y)); break;
      case 'whistle': if (e.phase === 'play') sound.clock(false); if (e.phase === 'half' || e.phase === 'over') sound.clock(true); if (e.phase === 'over') music.play(undefined, 3); break;
      case 'pylon': sound.pylon(e.chain, e.hits === 3); break;
      case 'wall': if (e.post) sound.post(Math.min(1, e.speed / 34)); else sound.wall(e.speed, near(e.x, e.y), m.events.some((q) => q.type === 'bank') ? 1.5 : 1); break;
      case 'swap': sound.land(1.2, 0.6); break;
      case 'drop': if (e.move === 'won') sound.shot(); break;
      case 'pickup': sound.pickup(Math.min(1, e.speed / 34), near(m.ball.x, m.ball.y)); break;
      case 'shot': { const by = m.players[e.by], n = near(e.x, e.y), hard = me === e.by ? Math.min(1, Math.max(e.once ? 0.45 : 0, (e.speed / tuning.shotSpeed - 1) / (STRIKE.full - 1))) : 0; if (e.lob) sound.lob(by.role, n, e.speed); else if (atGoal(m.ball, attackDir(m, by.team)) || (me === e.by && m.ball.to === undefined && hard > 0.3)) sound.shot(e.speed); else sound.pass(by.role, n, e.speed); break; }
    }
  },
};
