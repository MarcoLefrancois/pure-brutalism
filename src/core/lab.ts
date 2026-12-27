import { createMatch, type Match } from './match';
import { play } from './session';
import type { Squad } from './squads';

/** One count for each of the `MOVES`, in the same order. */
const LINKS = ['relays', 'jaws', 'slings', 'traps', 'shows'] as const;

/** Plays full matches without display and returns averages per match. Run with: npm run lab */
export function simulate(games: number, squads?: [Squad, Squad], watch?: (m: Match) => void) {
  const s = { goals: 0, goalsA: 0, goalsB: 0, pylons: 0, tackles: 0, heavy: 0, stripped: 0, shrugged: 0, saves: 0, shots: 0, breakers: 0, boosted: 0, clangs: 0, taken: 0, missed: 0, byA: 0, lockdown: 0, surge: 0, shocks: 0, weight: 0, spent: 0, injuries: 0, relays: 0, relaysMade: 0, jaws: 0, jawsMade: 0, slings: 0, slingsMade: 0, traps: 0, trapsMade: 0, shows: 0, showsMade: 0, hurtA: 0, energy: 0, turnovers: 0, winA: 0, winB: 0, draws: 0, pointsA: 0, pointsB: 0, looseShare: 0, seconds: 0, passOk: 0 };
  for (let g = 0; g < games; g++) {
    const m = createMatch(1000 + g, squads); let last = -1, live = 0, loose = 0;
    while (m.phase !== 'over') {
      play(m); watch?.(m); s.seconds += 1 / 60;
      if (m.phase === 'play') { live++; if (m.ball.owner < 0) loose++; }
      for (const e of m.events) {
        if (e.type === 'goal') { s.goals++; if (e.points > 10) s.boosted++; if (e.team === 0) s.goalsA++; else s.goalsB++; last = -1; }
        else if (e.type === 'pylon' && e.scored) s.pylons++;
        else if (e.type === 'tackle') { s.tackles++; if (e.heavy) s.heavy++; if (e.stripped) s.stripped++; if (m.players[e.victim].mode !== 'down') s.shrugged++; }
        else if (e.type === 'save') s.saves++;
        else if (e.type === 'breaker') s.breakers++;
        else if (e.type === 'clang') s.clangs++;
        else if (e.type === 'shot') s.shots++;
        else if (e.type === 'shock') s.shocks++;
        else if (e.type === 'spent') s.spent++;
        else if (e.type === 'link') { const k = LINKS[e.kind]; if (e.move === 'start') s[k]++; if (e.move === 'made') s[`${k}Made`]++; }
        else if (e.type === 'injury') { s.injuries++; if (e.team === 1) s.hurtA++; last = -1; }
        else if (e.type === 'overload') { if (e.move === 'gone') s.missed++; if (e.move === 'taken') { s.taken++; if (!e.team) s.byA++; if (e.kind === 0) s.lockdown++; else if (e.kind === 1) s.surge++; else s.weight++; } }
        else if (e.type === 'pickup') { const team = m.players[e.by].team; if (last >= 0 && last !== team) s.turnovers++; else if (last === team) s.passOk++; last = team; }
      }
    }
    s.energy += m.players.reduce((n, p) => n + p.energy, 0) / m.players.length;
    s.looseShare += loose / live; s.pointsA += m.score[0]; s.pointsB += m.score[1];
    if (m.score[0] > m.score[1]) s.winA++; else if (m.score[0] < m.score[1]) s.winB++; else s.draws++;
  }
  return Object.fromEntries(Object.entries(s).map(([k, v]) => [k, +(v / games).toFixed(2)]));
}
