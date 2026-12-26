import { describe, expect, it } from 'vitest';
import { ALL, QUOTA, close, enter, isFinal, locals, next, ours, over, revive, sheet, sides, today, start, type Club, type Season, type Sheet } from '../src/core/season';
import { BEFORE, WINDOW, bid, buy, crew, honest, market, offer, sell, shirt, spare, type Sale } from '../src/core/purse';
import { LAST, ageOf } from '../src/core/years';
import { boyOf, choose, leaving, sound, waiting } from '../src/core/relief';
import { forged, gearOf, give, twin, unclaimed } from '../src/core/gear';
import { answer, asking } from '../src/core/tales';
import { called, reply } from '../src/core/underworld';
import { awards, legends } from '../src/core/awards';
import { departed, legendOf } from '../src/game/choices';
import { overall } from '../src/core/overall';

/** An evening nobody plays: everybody who starts sets foot on the floor, and a man I sold scores more than anybody. The engine has its own tests, and six seasons of it would take minutes. */
const evening = (s: Season, clubs: [Club, Club], n: number): Sheet => { const { clubs: at, squads } = sides(s, clubs), left = sales(s), turn = (s.day + n + (s.year ?? 0)) % 8, a = 10 + ((s.day * 7 + n * 3) % 20), b = 8 + ((s.day * 5 + n * 11) % 25); return { ...sheet(), score: [a, b], goals: [1, 1], spent: squads.map((q) => Object.fromEntries(q.members.map((p) => [p.number, 60]))) as Sheet['spent'], scorers: ([0, 1] as const).map((team) => { const sold = squads[team].members.find((p) => left.some((b) => b.to === at[team] && shirt(b.out) === p.number)); return { team, number: (sold ?? squads[team].members[turn + 1]).number, goals: sold ? 3 : 1 }; }) }; };
const mornings = (s: Season): void => { for (let c = called(s); c; c = called(s)) reply(s, 'yes'); if (asking(s)) answer(s, 'no'); };
const day = (s: Season): void => { const l = today(s), r = l.map((m, i) => evening(s, i ? m : sides(s, m).clubs, i)); if (l[0].includes(ours(s))) { enter(s, r[0], false); close(s, ...r.slice(1)); } else close(s, ...r); };
const sales = (s: Season): Sale[] => s.buys.filter((b): b is Sale => b.deal === 'sale');
const settle = (n: Season): void => { for (let r = waiting(n); r; r = waiting(n)) choose(n, r, r.other); for (let g = unclaimed(n); g; g = unclaimed(n)) { const two = twin(n, g) ?? g; give(n, two, two.number); } };

/** Everything that must hold, any morning of any year. */
function whole(s: Season, at: string): void {
  const all = ALL.flatMap((c) => crew(s, c)), names = all.map((p) => p.name); expect(all, at).toHaveLength(72); expect(new Set(names).size, `${at}: ${names.filter((n, i) => names.indexOf(n) !== i)}`).toBe(72);
  for (const c of ALL) { const l = crew(s, c); expect(locals(s, c), `${at}, locals of ${c}`).toBeGreaterThanOrEqual(QUOTA.twelve); expect(new Set(l.map((p) => p.number)).size, at).toBe(12); expect(l[0].role, at).toBe('Goalkeeper'); expect(Object.keys(s.men[c]).map(Number).sort((a, b) => a - b), at).toEqual(l.map((p) => p.number).sort((a, b) => a - b)); }
  expect([honest(s), sound(s) || !s.year, forged(s)], at).toEqual([true, true, true]); expect(revive(JSON.stringify(s)), at).toEqual(JSON.parse(JSON.stringify(s)));
  for (const b of sales(s)) if (b.day === BEFORE) expect(crew(s, b.to).some((p) => p.number === shirt(b.out)), `${at}: a sale without its man`).toBe(true);
}

const seen = { sold: 0, left: 0, legends: 0, wins: 0, steel: 0, second: 0, bought: 0 };
describe('six seasons with a sale every year', () => {
  it.each(Array.from({ length: 24 }, (_, i) => i))('hold together in career %i', (i) => {
    const me = ALL[i % 6], rich = i % 2 === 0; let s = start(100 + i, me); const boys = new Set<string>(), gone = new Map<string, Club>();
    for (let y = 0; y < 6; y++) {
      while (!over(s)) {
        const at = `career ${i}, year ${y}, day ${s.day}`; mornings(s); s.purse = s.purse.map((v, c) => Math.max(v, c === me ? 4000 : 1500));
        if (rich) { const f = offer(s); if (f && s.day % 4 === 1) buy(s, me, 'sign', f.number, spare(s, me)); const q = market(s)[i % 3]; if (q && s.day === WINDOW[1]) { const out = crew(s, me).slice(1).find((p) => !p.star)!; if (buy(s, me, 'transfer', q.man.number, out.number)) seen.bought++; } for (const p of crew(s, me)) { buy(s, me, 'fit', p.number); buy(s, me, 'second', p.number); } }
        if (WINDOW.includes(s.day) && !sales(s).some((b) => b.day > BEFORE)) {
          const can = crew(s, me).filter((p) => typeof bid(s, p.number) !== 'string').sort((a, b) => overall(b) - overall(a)), old = can.find((p) => gearOf(s, me, p.number, true)) ?? can.find((p) => gearOf(s, me, p.number)) ?? can[(i + y) % Math.max(1, can.length)];
          if (old) {
            const heir = [old.legacy, old.heirloom]; expect(sell(s, old.number), at).toBe(true); const b = sales(s).at(-1)!, him = crew(s, b.to).find((p) => p.name === old.name)!, boy = boyOf(me, b.number)!.name!; seen.sold++; expect([him.legacy, him.heirloom, him.implant, him.second], at).toEqual([...heir, old.implant, old.second]); if (heir[0]) seen.steel++; if (heir[1]) seen.second++;
            expect(boys.has(boy), `${at}: ${boy} came up twice`).toBe(false); boys.add(boy); gone.set(old.name!, b.to);
          }
        }
        if (s.day === WINDOW[1] || s.day === 9 || isFinal(s)) whole(s, at); day(s);
      }
      mornings(s); whole(s, `career ${i}, the end of year ${y}`); for (const l of legends(s)) if (gone.get(l.name) === l.club) seen.legends++; for (const m of awards(s)) if (gone.get(m.name) === m.club) seen.wins++;
      const bye = new Set(ALL.flatMap((c) => crew(s, c).filter((p) => leaving(s, p)).map((p) => p.name!))), n = next(s, i * 50 + y); settle(n); for (const q of departed(s, n)) { expect(q.done, `${q.man.name}`).toBe(bye.has(q.man.name!)); expect(q.age, `${q.man.name}`).toBe(ageOf(s, q.man.name!)! + (q.done ? 0 : 1)); if (q.done) expect(legendOf({ name: q.man.name!, club: q.club })?.number, `${q.man.name} in the hall`).toBe(q.man.number); } whole(n, `career ${i}, the spring of year ${y + 1}`);
      for (const [name, c] of gone) { const now = crew(n, c).find((p) => p.name === name); if (bye.has(name)) { expect(now, name).toBeUndefined(); expect(ALL.some((k) => crew(n, k).some((p) => p.name === name)), `${name} came back`).toBe(false); gone.delete(name); seen.left++; } else { expect(now, `${name}, year ${y + 1}`).toBeDefined(); expect(ageOf(n, name)!).toBe(ageOf(s, name)! + 1); expect(ageOf(n, name)!).toBeLessThanOrEqual(LAST[now!.role]); } }
      s = n;
    }
  }, 60000);
  it('have shown everything that can happen to him', () => { expect(seen.sold).toBeGreaterThan(130); expect(seen.left).toBeGreaterThan(10); expect(seen.steel).toBeGreaterThan(0); expect(seen.second).toBeGreaterThan(0); expect(seen.legends + seen.wins).toBeGreaterThan(0); });
});
