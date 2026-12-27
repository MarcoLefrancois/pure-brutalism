import { describe, expect, it } from 'vitest';
import { CLUBS } from '../src/core/squads';
import { ALL } from '../src/core/season';
import { NEW, SON, boys } from '../src/core/relief';
import { about, isWoman } from '../src/core/women';
import { faceOf } from '../src/game/bank';

const everyone = ALL.flatMap((c) => boys(c)), women = everyone.filter((p) => isWoman(p.name));

describe('the women', () => {
  it('are 67 recruits under a new name, and Lindqvist', () => {
    expect(women).toHaveLength(67); expect(women.every((p) => p.number >= NEW && p.number < SON)).toBe(true); expect(isWoman('Lindqvist')).toBe(true);
    expect(CLUBS.flatMap((c) => [...c.members, ...c.bench!]).filter((p) => isWoman(p.name)).map((p) => p.name)).toEqual(['Lindqvist']);
  });
  it('leave alone a man who carries the name of one of them', () => { for (const n of ['Lindqvist II', 'Nils Lindqvist', '', undefined]) expect(isWoman(n)).toBe(false); });
  it('have the face of a woman, and nobody else has', () => { for (const p of everyone) expect(faceOf(p.name)?.startsWith('woman') ?? false, p.name).toBe(isWoman(p.name)); });
  it('changed no face when they were listed', () => {
    let h = 0x811c9dc5; const all = everyone.map((p) => `${p.name}=${faceOf(p.name)}`).join('\n'); for (let i = 0; i < all.length; i++) h = Math.imul(h ^ all.charCodeAt(i), 0x01000193) >>> 0; expect(h).toBe(3843219255);
  });
});

describe('a sentence about a player', () => {
  it('stays as it is for a man, to the letter', () => { const t = 'HE PLAYS. He is hurt, his arm holds, and nobody helps him but himself.'; for (const n of ['Mercer', 'Lindqvist II', undefined]) expect(about(n, t)).toBe(t); });
  it('says she and her for a woman', () => { expect(about('Lindqvist', 'HE PLAYS. He is hurt, his arm holds, and nobody helps him but himself. LEAVES HIS CORE. His last season.')).toBe('SHE PLAYS. She is hurt, her arm holds, and nobody helps her but herself. LEAVES HER CORE. Her last season.'); });
  it('touches no other word', () => { expect(about('Lindqvist', 'The others: this, history, Hype, the shift, a chief.')).toBe('The others: this, history, Hype, the shift, a chief.'); });
});
