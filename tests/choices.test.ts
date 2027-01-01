import { describe, expect, it } from 'vitest';
import { bargain, changes, checks, figures, goods, leavers, plates, spared, wares } from '../src/game/choices';
import { reason } from '../src/game/locker-room';
import { overall } from '../src/core/overall';
import { chemistry } from '../src/core/bond';
import { place, stop } from '../src/core/growth';
import { PRICE, WINDOW, buy, crew, refusal, wage } from '../src/core/purse';
import { allowed, close, enter, locals, propose, sheet, side, start, type Season } from '../src/core/season';

const copy = <T>(v: T): T => structuredClone(v);
/** Six days in, with marks for the nine, so that everybody has a point or two. */
const played = (() => {
  const s = start(3); for (let d = 0; d < 6; d++) { enter(s, { ...sheet(), score: [10, 0] }, true); const at = s.mine!.clubs.indexOf(0), marks = Object.fromEntries(crew(s, 0).map((p) => [p.number, { mark: 7, share: 100, did: {} }])); s.mine!.marks = at ? [{}, marks] : [marks, {}]; close(s, { ...sheet() }, { ...sheet() }); }
  s.purse[0] = 5000; for (const p of crew(s, 0)) Object.assign(s.men[0][p.number], { energy: 100, miss: 0, grave: false }); return s;
})();
const men = (s: Season) => crew(s, 0), by = (s: Season, n: number) => men(s).find((p) => p.number === n)!;

describe('trading places', () => {
  it('greys out exactly the changes the game refuses, for every man', () => {
    const s = copy(played); s.men[0][3] = { ...s.men[0][3], miss: 2, grave: true }; const nine = propose(s, 0);
    for (const p of men(s)) for (const c of changes(s, 0, nine, p.number)) { if (!c.move) expect(!c.no).toBe(allowed(s, 0, c.next)); if (!c.no) expect(chemistry(s, 0, c.next)).toBe(chemistry(s, 0, nine) + c.chem); }
  });
  it('puts the best fit first and those who cannot at the end', () => {
    const s = copy(played); s.men[0][3] = { ...s.men[0][3], miss: 2, grave: true }; const nine = propose(s, 0), l = changes(s, 0, nine, nine[8]); expect(l[0].best).toBe(true); expect(l.map((c) => !!c.no)).toEqual([...l.map((c) => !!c.no)].sort()); expect(l.find((c) => c.man.number === 3)?.no).toBe('Cannot play');
  });
});

describe('the plates of his implants', () => {
  it('are for sale when the game sells, and give a reason when it does not', () => {
    for (const cash of [5000, 100]) { const s = copy(played); s.purse[0] = cash; buy(s, 0, 'fit', 8); for (const p of men(s)) for (const v of plates(s, 0, p)) { const no = refusal(s, 0, v.deal, p.number); expect([p.name, v.deal, v.state]).toEqual([p.name, v.deal, no === 'done' ? 'worn' : no ? 'shut' : 'open']); expect(!!v.why).toBe(v.state === 'shut'); } }
  });
  it('promise the overall he will have', () => {
    for (const p of men(played)) { const s = copy(played), [v] = plates(s, 0, by(s, p.number)); if (v.state !== 'open') continue; expect(v.from).toBe(overall(by(s, p.number))); buy(s, 0, 'fit', p.number); expect(overall(by(s, p.number))).toBe(v.to); const [on] = plates(s, 0, by(s, p.number)); expect([on.from, on.to]).toEqual([v.from, v.to]); }
  });
  it('know only the first one in a single match', () => { expect(plates(played, 0, by(played, 8), true)).toHaveLength(1); });
});

describe('his numbers', () => {
  it('put the two of his trade first, and take a point where the game takes one', () => {
    for (const p of men(played)) { const l = figures(played, 0, p); expect(l).toHaveLength(8); expect(l.map((f) => f.strong)).toEqual([true, true, false, false, false, false, false, false]); for (const f of l) expect(!!f.cost).toBe(!stop(played, 0, p.number, f.key)); }
  });
  it('count what was placed', () => { const s = copy(played), f = figures(s, 0, by(s, 5)).find((q) => q.cost)!; expect(place(s, 0, 5, f.key)).toBe(true); const to = figures(s, 0, by(s, 5)).find((q) => q.key === f.key)!; expect([to.value, to.placed]).toEqual([f.value + 1, f.placed + 1]); });
  it('take no point in a single match', () => { expect(figures(played, 0, by(played, 5), true).some((f) => f.cost)).toBe(false); });
});

describe('what waits before the match', () => {
  const kinds = (s: Season) => checks(s, 0, propose(s, 0)).map((c) => c.kind);
  it('says the points, the man the clinic can give back, and the most tired of the nine', () => {
    const s = copy(played), nine = propose(s, 0), striker = nine.find((n) => by(s, n).role === 'Striker')!; expect(kinds(s)).toEqual(['points']);
    s.men[0][6] = { energy: 100, miss: 1, grave: false }; s.men[0][striker].energy = 60; expect(checks(s, 0, nine).map((c) => c.kind)).toEqual(['points', 'heal', 'tired']); const t = checks(s, 0, nine).find((c) => c.kind === 'tired')!; if (t.kind === 'tired') { expect(t.on.man.role).toBe('Striker'); expect(t.on.energy).toBeGreaterThan(60); }
  });
  it('leaves out a man who would miss the match all the same, and says when I cannot pay', () => { const s = copy(played); s.men[0][6] = { energy: 100, miss: 2, grave: true }; expect(kinds(s)).not.toContain('heal'); s.men[0][6].miss = 1; s.purse[0] = 0; const c = checks(s, 0, propose(s, 0)).find((q) => q.kind === 'heal'); expect(c?.kind === 'heal' && c.no).toBe('Not enough credits'); });
  it('says nothing in a single match', () => { expect(checks(played, 0, propose(played, 0), true)).toEqual([]); });
});

describe('the way to the market', () => { it('says when it opens, or that nobody is there', () => { const g = goods(start(1)); expect(g.count > 0 || /Opens in \d+ days?|Nobody today/.test(g.word)).toBe(true); }); });

describe('the market', () => {
  /** Halfway: five clubs sell a man each. */
  const open = () => { const s = copy(played); s.day = WINDOW[0]; return s; };
  it('has one man from each club while the window is open, and at most one without a club otherwise', () => { const l = wares(open()); expect(l.map((w) => w.club)).toEqual([1, 2, 3, 4, 5]); expect(l.every((w) => w.man.implant && w.price === PRICE.transfer)).toBe(true); expect(wares(start(1)).every((w) => w.deal === 'sign')).toBe(true); });
  it('lets go of those the game lets go, and says why the others stay', () => {
    for (const s of [open(), start(1), start(2)]) for (const w of wares(s)) for (const l of leavers(s, 0, w)) { const t = copy(s); t.purse[0] = 9000; expect(!l.no).toBe(buy(t, 0, w.deal, w.man.number, l.man.number)); }
    const [w] = wares(open()), l = leavers(open(), 0, w); expect(l[0].no).toBe('The keeper stays'); expect(l.filter((v) => v.man.star).map((v) => v.no)).toEqual(['The star stays']);
  });
  it('names a man of the same trade when one may leave', () => { const s = open(); for (const w of wares(s)) { const l = leavers(s, 0, w), out = spared(l, w); expect(out.no).toBeUndefined(); if (l.some((v) => !v.no && v.man.role === w.man.role)) expect(out.man.role).toBe(w.man.role); } });
  it('promises what the exchange then does', () => {
    for (const s of [open(), start(1), start(2)]) for (const w of wares(s)) {
      const t = copy(s); t.purse[0] = 2000; const out = spared(leavers(t, 0, w), w).man, b = bargain(t, 0, w, out), was = side(t, 0, t.nine).chemistry, gone = wage(t, out); expect(buy(t, 0, w.deal, w.man.number, out.number)).toBe(true);
      const he = by(t, w.man.number); expect(overall(he)).toBe(b.overall[1]); expect(b.chem).toEqual([was, side(t, 0, t.nine).chemistry]); expect(b.wage).toEqual([gone, wage(t, he)]); expect(b.locals).toBe(locals(t, 0)); expect(b.left).toBe(t.purse[0]); expect(b.stats.map((f) => f.value)).toEqual(b.stats.map((f) => he.attr[f.key])); expect(t.men[0][w.man.number]).toMatchObject({ energy: w.energy, miss: w.miss });
    }
  });
  it('still shows the exchange when I cannot pay, and no wage in a single match', () => { const s = open(); s.purse[0] = 0; const [w] = wares(s), b = bargain(s, 0, w, spared(leavers(s, 0, w), w).man, true); expect(b.chem).toBeDefined(); expect(b.left).toBeLessThan(0); expect(b.wage).toBeUndefined(); });
});

describe('who trades places, and why', () => {
  const s = start(0), nine = propose(s, 0), all = crew(s, 0), bench = all.filter((p) => !nine.includes(p.number)), copyOf = () => structuredClone(s);
  const pair = bench.map((on) => ({ on, same: all.filter((p) => nine.includes(p.number) && p.role === on.role) })).find((v) => v.same.length > 1)!;
  it('sends the weakest of the same role to the bench when all are rested', () => {
    const l = changes(s, 0, nine, pair.on.number), best = l.find((c) => c.best)!, open = pair.same.filter((p) => l.some((c) => c.man.number === p.number && !c.no));
    expect(overall(best.man)).toBe(Math.min(...open.map((p) => overall(p)))); expect(reason(s, 0, l, pair.on, true)).toBe('Same role, the lowest Overall.');
  });
  it('warns when the man who comes in is the tired one', () => {
    const t = copyOf(); t.men[0][pair.on.number] = { ...t.men[0][pair.on.number], energy: 50 }; expect(reason(t, 0, changes(t, 0, nine, pair.on.number), pair.on, true)).toBe(`Same role, the lowest Overall. But ${pair.on.name} is tired, energy 50.`);
  });
  it('prefers a tired man, then a hurt one, and says so', () => {
    const strong = [...pair.same].sort((a, b) => overall(b) - overall(a))[0]!, t = copyOf(); t.men[0][strong.number] = { ...t.men[0][strong.number], energy: 45 };
    let l = changes(t, 0, nine, pair.on.number); expect(l[0]!.man.number).toBe(strong.number); expect(reason(t, 0, l, pair.on, true)).toBe('Same role, tired, energy 45.');
    t.men[0][strong.number] = { energy: 100, miss: 1, grave: false }; l = changes(t, 0, nine, pair.on.number); expect(l[0]!.man.number).toBe(strong.number); expect(reason(t, 0, l, pair.on, true)).toBe('Same role, plays hurt.');
  });
});
