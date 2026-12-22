import { NO_INPUT, attackDir, createMatch, type Input, type Match } from './src/core/match';
import { play } from './src/core/session';
// Simple human strategies against the AI: none of them should win every time.
const [mode = 'rush', n = '60'] = process.argv.slice(2);
function person(m: Match): Input {
  const me = m.players[m.active], b = m.ball; if (!me) return NO_INPUT;
  const d = attackDir(m, 0), key = (v: number) => (v > 0.38 ? 1 : v < -0.38 ? -1 : 0);
  let x: number, y: number, fire = false;
  if (b.owner === me.id) {
    x = d * 30 - me.x; y = -me.y * 0.6 + (mode === 'rush' ? 0 : m.tick % 120 < 60 ? 4 : -4);
    if (mode === 'shoot') fire = me.x * d > 12 && m.tick % 14 < 4;
    if (mode === 'mix') fire = (me.x * d > 15 || m.brains[me.id].held % 70 > 60) && m.tick % 14 < 4;
  } else { const o = m.players[b.owner] ?? b; x = o.x - me.x; y = o.y - me.y; fire = b.owner >= 9 && Math.hypot(x, y) < 3.4 && m.tick % 8 < 3; }
  const q = Math.hypot(x, y) || 1;
  return mode === 'idle' ? NO_INPUT : { x: key(x / q), y: key(y / q), sprint: m.tick % 240 < 130, fire, curve: false };
}
let w = 0, a = 0, b = 0, run = 0, onMe = 0, byMe = 0, sw = 0;
for (let g = 0; g < Number(n); g++) {
  const m = createMatch(50 + g);
  while (m.phase !== 'over') {
    const was = m.active, held = m.ball.owner; play(m, person(m)); if (m.active !== was) sw++;
    for (const e of m.events) { if (e.type === 'goal' && e.team === 0 && held === e.by) run++; if (e.type === 'tackle') { if (e.victim === m.active) onMe++; if (e.by === m.active) byMe++; } }
  }
  if (m.score[0] > m.score[1]) w++; a += m.goals[0]; b += m.goals[1];
}
const k = Number(n), f = (v: number) => (v / k).toFixed(1);
console.log(`${mode.padEnd(6)} wins ${((w / k) * 100).toFixed(0)}% | goals ${f(a)} - ${f(b)} | walked in ${f(run)} | hits taken ${f(onMe)} given ${f(byMe)} | switches ${f(sw)}`);
