import { describe, expect, it } from 'vitest';
import { PLAYABLE } from '../src/core/invited';
import { defaultTactics, type Tactics } from '../src/core/tactics';
import type { Club } from '../src/core/season';
import { choicesOf, rivalWords, sceneOf, spread, type Block } from '../src/game/tactics-room';

const clubs = [0, 1, 2, 3, 4, 5] as Club[], own = (c: Club) => PLAYABLE[c].style, usual = (c: Club) => defaultTactics(own(c));
const plans = (['compact-zone', 'man-to-man', 'trap-counter'] as const).flatMap((formation) => (['balanced', 'tempo', 'pack-press'] as const).flatMap((strategy) => (['hold-shape', 'unleash-pack', 'direct-play'] as const).map((trailing): Tactics => ({ formation, strategy, trailing }))));

describe('the floor of GAME PLAN', () => {
  it('sends one man to the carrier, two when the plan presses, and nobody while my men have the ball', () => {
    for (const c of clubs) {
      const plan = { ...usual(c), formation: 'compact-zone' as const };
      expect(sceneOf(own(c), { ...plan, strategy: 'balanced' }, 'strategy').hunters).toHaveLength(1);
      expect(sceneOf(own(c), { ...plan, strategy: 'pack-press' }, 'strategy').hunters).toHaveLength(2);
      const ours = sceneOf(own(c), { ...plan, strategy: 'tempo' }, 'strategy'); expect(ours.hunters).toEqual([]); expect(ours.carrier).toBeUndefined();
      expect(sceneOf(own(c), { ...plan, strategy: 'balanced', trailing: 'unleash-pack' }, 'trailing').hunters).toHaveLength(2);
    }
  });
  it('never sends the goalkeeper, and leaves everybody on the floor', () => {
    for (const c of clubs) for (const p of plans) for (const row of ['formation', 'trailing', 'training'] as const) {
      const s = sceneOf(own(c), p, row); expect(s.men).toHaveLength(9); expect(s.hunters).not.toContain(0);
      for (const [x, y] of s.men) { expect(Math.abs(x)).toBeLessThanOrEqual(28); expect(Math.abs(y)).toBeLessThanOrEqual(16); }
    }
  });
  it('steps up when the plan says so, and only when we are behind', () => {
    const p: Tactics = { formation: 'compact-zone', strategy: 'balanced', trailing: 'direct-play' }, back = (row: 'formation' | 'trailing') => sceneOf(own(0), p, row).men[4][0];
    expect(back('trailing')).toBeGreaterThan(back('formation'));
  });
  it('never covers one man with another, on any floor', () => {
    // As wide and as high as the floor, a face and its name are on a desk, in a window and on a phone.
    for (const [W, H, w, h, stands] of [[680, 480, 76, 82, false], [695, 250, 76, 62, false], [390, 340, 62, 50, true], [330, 290, 62, 44, true]] as const) for (const c of clubs) for (const p of plans) for (const row of ['formation', 'trailing'] as const) {
      const s = sceneOf(own(c), p, row), l: Block[] = s.men.map(([x, y]) => (stands ? { x: (y + 16) / 32 * W, y: (30 - x) / 60 * H, w, h } : { x: (x + 30) / 60 * W, y: (y + 16) / 32 * H, w, h }));
      const put = spread(l, W, H); put.forEach((a, i) => { for (const b of put.slice(i + 1)) expect(Math.abs(a.x - b.x) >= w - 0.01 || Math.abs(a.y - b.y) >= h - 0.01, `${W}x${H} club ${c} ${Object.values(p).join(' ')}`).toBe(true); });
    }
  });
  it('leaves alone those who have room', () => { const l = [{ x: 50, y: 50, w: 20, h: 20 }, { x: 150, y: 50, w: 20, h: 20 }]; expect(spread(l, 200, 100)).toEqual(l); });
});

describe('the words of GAME PLAN', () => {
  const seen = (c: Club, strategy: Tactics['strategy']) => ({ plan: { ...usual(c), strategy }, day: 4 });
  it('recommends Tempo against a press, and says when it would tire us', () => {
    expect(rivalWords(1, seen(1, 'pack-press'))).toMatchObject({ did: 'pressed', tempo: 'Beats a press', tone: 'good' });
    expect(rivalWords(1, seen(1, 'balanced'))).toMatchObject({ did: 'played Balanced', tempo: 'No press to beat', tone: 'bad' });
  });
  it('promises little against a club that presses by nature', () => { const c = clubs.find((k) => own(k)?.press)!; expect(rivalWords(c, seen(c, 'pack-press')).tempo).toBe('A small edge'); });
  it('does not call a rival nobody has seen', () => { const w = rivalWords(1, { plan: usual(1) }); expect(w.did).toBe('not seen yet'); expect(w.says).toMatch(/^Usually/); });
  it('says that he may change his mind', () => { expect(rivalWords(1, { ...seen(1, 'balanced'), mood: 'trouble' }).tempo).toBe('May press'); expect(rivalWords(1, { ...seen(1, 'pack-press'), mood: 'over' }).tempo).toBe('May stop'); });
  it('closes the drills when a starter is hurt, and says when Conditioning is worth nothing', () => {
    const p: Tactics = { formation: 'compact-zone', strategy: 'balanced', trailing: 'hold-shape' };
    expect(choicesOf(own(0), p, false, 'training').filter((o) => o.shut).map((o) => o.value)).toEqual(['pack-drill', 'conditioning']);
    expect(choicesOf(own(0), p, true, 'training').find((o) => o.value === 'conditioning')).toMatchObject({ idle: true, say: 'Nothing: we do not press.' });
  });
});
