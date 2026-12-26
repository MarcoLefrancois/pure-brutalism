import { describe, expect, it } from 'vitest';
import { changes, checks, figures, goods, plates } from '../src/game/choices';
import { overall } from '../src/game/overall';
import { chemistry } from '../src/core/bond';
import { place, stop } from '../src/core/growth';
import { buy, crew, refusal } from '../src/core/purse';
import { allowed, close, enter, propose, sheet, start, type Season } from '../src/core/season';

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
    for (const p of men(s)) for (const c of changes(s, 0, nine, p.number)) { expect(!c.no).toBe(allowed(s, 0, c.next)); if (!c.no) expect(chemistry(s, 0, c.next)).toBe(chemistry(s, 0, nine) + c.chem); }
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
