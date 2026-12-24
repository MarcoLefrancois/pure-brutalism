import { BREAKERS, SPOTS, NO_INPUT, attackDir, createMatch, type Input, type Match } from './src/core/match';
import { play } from './src/core/session';
// Simple human strategies against the AI: none of them should win every time.
const [mode = 'rush', n = '60'] = process.argv.slice(2);
function person(m: Match): Input {
  const me = m.players[m.active], b = m.ball; if (!me) return NO_INPUT;
  const d = attackDir(m, 0), key = (v: number) => (v > 0.38 ? 1 : v < -0.38 ? -1 : 0);
  let x: number, y: number, fire = false, strike = false;
  if (b.owner === me.id) {
    x = d * 30 - me.x; y = -me.y * 0.6 + (mode === 'rush' ? 0 : m.tick % 120 < 60 ? 4 : -4);
    if (mode === 'shoot') fire = me.x * d > 12 && m.tick % 14 < 4;
    // Always goes for the breakers first, then shoots.
    if (mode === 'breaker') { const i = m.breakers.findIndex((o, k) => o !== 0 && Math.hypot(BREAKERS[k].x - me.x, BREAKERS[k].y - me.y) < 16); if (i >= 0) { x = BREAKERS[i].x - me.x; y = BREAKERS[i].y - me.y; fire = Math.hypot(x, y) < 10 && m.tick % 14 < 4; } else fire = me.x * d > 12 && m.tick % 14 < 4; }
    if (mode === 'mix' || mode === 'link' || mode === 'slide' || mode === 'spam') fire = (me.x * d > 15 || m.brains[me.id].held % 70 > 60) && m.tick % 14 < 4;
    if (mode === 'fetch') fire = me.x * d > 12 && m.tick % 14 < 4;
  } else if (mode === 'fetch' && m.overload.spot >= 0 && Math.hypot(me.x, SPOTS[m.overload.spot].y - me.y) < 14) { x = -me.x; y = SPOTS[m.overload.spot].y - me.y; } else { const o = m.players[b.owner] ?? b; x = o.x - me.x; y = o.y - me.y; const far = Math.hypot(x, y); strike = b.owner >= 9 && far < 3.4 && m.tick % 8 < 3; if (mode === 'slide' || mode === 'spam') { x += o.vx * 0.2; y += o.vy * 0.2; strike = false; fire = mode === 'spam' ? m.tick % 34 < 14 : b.owner >= 9 && far < 7 && m.tick % 34 < 14; } }
  const q = Math.hypot(x, y) || 1;
  return mode === 'idle' ? NO_INPUT : { x: key(x / q), y: key(y / q), sprint: m.tick % 240 < 130, fire, strike, curve: false, link: mode === 'link' && m.tick % 3 === 0 };
}
// Where matches are won: shots near goal, saves, and how long each side keeps the ball before losing it to a tackle.
const why = { ourShots: 0, theirShots: 0, savedByThem: 0, savedByUs: 0, goalsByMe: 0, theyLoseBall: 0, toMe: 0, heldWhenHit: 0, weLoseBall: 0 }, dist: number[] = [];
const LATE = Number(process.argv[5] ?? 0), LOST = Number(process.argv[6] ?? 0); let queue: Input[] = [], lost = 0, whom = -1;
function human(m: Match): Input {
  if (!LATE) return person(m);
  queue.push(person(m)); if (queue.length > LATE) queue.shift();
  if (whom !== m.active) { whom = m.active; lost = LOST; }
  const now = queue[0]; if (lost-- > 0) return { ...now, fire: false, strike: false };
  // The thumb slips: one press in eight does not come off.
  return (now.fire || now.strike) && (m.tick >> 4) % 8 === 0 ? { ...now, fire: false, strike: false } : now;
}
let w = 0, a = 0, b = 0, run = 0, onMe = 0, byMe = 0, sw = 0;
for (let g = 0; g < Number(n); g++) {
  const m = createMatch(Number(process.argv[7] ?? 50) + g); queue = []; whom = -1; if (process.argv[8]) m.skill = { ...m.skill, ...JSON.parse(process.argv[8]) };
  while (m.phase !== 'over') {
    const was = m.active, held = m.ball.owner; const heldFor = held >= 0 ? m.brains[held].held : 0; play(m, human(m)); if (m.active !== was) sw++;
    for (const e of m.events) {
      if (e.type === 'shot') { const q = m.players[e.by], gx = attackDir(m, q.team) * 30 - q.x; if (m.ball.vx * gx > 0 && Math.abs(gx) < 20 && Math.abs(q.y + (m.ball.vy / m.ball.vx) * gx) < 3.6) { if (q.team) why.theirShots++; else why.ourShots++; } }
      if (e.type === 'trip' && e.stripped) { if (e.by === m.active) (why as any).mySlides = ((why as any).mySlides ?? 0) + 1; else if (e.by > 8) (why as any).theirSlides = ((why as any).theirSlides ?? 0) + 1; }
      if (e.type === 'save') { if (m.players[e.by].team) why.savedByThem++; else why.savedByUs++; }
      if (e.type === 'goal' && e.by === m.active) { why.goalsByMe++; dist.push(0); }
      if (e.type === 'tackle' && e.stripped) { if (m.players[e.victim].team) { why.theyLoseBall++; why.heldWhenHit += heldFor; if (e.by === m.active) why.toMe++; } else why.weLoseBall++; } if (e.type === 'goal' && e.team === 0 && held === e.by) run++; if (e.type === 'tackle') { if (e.victim === m.active) onMe++; if (e.by === m.active) byMe++; } }
  }
  if (m.score[0] > m.score[1]) w++; a += m.goals[0]; b += m.goals[1];
}
const k = Number(n), f = (v: number) => (v / k).toFixed(1);
console.log(`${mode.padEnd(6)} wins ${((w / k) * 100).toFixed(0)}% | goals ${f(a)} - ${f(b)} | walked in ${f(run)} | hits taken ${f(onMe)} given ${f(byMe)} | switches ${f(sw)}`);
if (process.argv[4]) console.log('  ' + Object.entries({ ...why, heldWhenHit: (why.heldWhenHit / why.theyLoseBall) * k }).map(([n, v]) => `${n} ${f(v)}`).join(' | '));
