import { parseSync } from 'rolldown/experimental';
import { describe, expect, it } from 'vitest';
import { ARCHETYPE, CLUBS } from '../src/core/squads';
import { fitted } from '../src/core/squads';
import { ALL, start } from '../src/core/season';
import { STAGES, trap } from '../src/core/underworld';
import { NEW, SON, boys } from '../src/core/relief';
import { about, isWoman } from '../src/core/women';
import { bareOf, read } from '../src/game/card';
import { faceOf } from '../src/game/bank';
import { marks, outcome, sent } from '../src/game/deals';
import { slots } from '../src/game/roster';
import { charge, ending, page } from '../src/game/stories';
import { why } from '../src/game/tale';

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

const HIM = /\b(he|his|him|himself)\b/i, WORDS = (q: object | undefined): string => Object.values(q ?? {}).map((v) => (typeof v === 'object' ? WORDS(v) : String(v))).join(' | ');
const q = { role: 'Striker', age: 34, old: true, steel: true, final: false }, HER = 'Lindqvist', MAN = 'Mercer';
type T = Parameters<typeof page>[0];
const tale = (plot: T['plot'], name: string, other: string, more: Partial<T> = {}): T => ({ plot, name, other, year: 0, day: 1, ...more }) as T;

describe('the stories', () => {
  it.each(['stand', 'back', 'heir', 'crown'] as const)('%s: speaks of a woman as she, and of a man as he', (plot) => {
    expect(WORDS(page(tale(plot, HER, HER), q))).not.toMatch(HIM); if (plot !== 'heir') { expect(WORDS(page(tale(plot, HER, MAN), q))).not.toMatch(HIM); expect(WORDS(page(tale(plot, MAN, HER), q))).not.toMatch(/\b(she|her)\b/i); }
    for (const end of ['won', 'lost'] as const) for (const said of ['yes', 'no'] as const) expect(WORDS(ending(tale(plot, HER, MAN, { end, said } as Partial<T>)))).not.toMatch(HIM);
  });
  it('a master and a pupil each have their own word', () => {
    const she = page(tale('heir', MAN, HER), q), he = page(tale('heir', HER, MAN), q);
    expect(she.text).toContain('Mercer, who taught her everything'); expect(she.yes.head).toBe('LINDQVIST, THE YOUNG ONE'); expect(she.no.head).toBe('MERCER, THE OLD MAN'); expect(she.no.text).toContain('plays with his head');
    expect(he.text).toContain('Lindqvist, who taught him everything'); expect(he.yes.head).toBe('MERCER, THE BOY'); expect(he.no.head).toBe('LINDQVIST, THE VETERAN'); expect(he.no.text).toContain('plays with her head');
  });
  it('and so does the league', () => { for (const kind of ['raid', 'scandal'] as const) for (const took of ['Core', undefined]) { const c = (name: string) => WORDS(charge({ kind, name, took, odds: 80 } as Parameters<typeof charge>[0], { cost: 1, have: 2, points: 3 })); expect(c(HER)).not.toMatch(HIM); expect(c(MAN)).toMatch(HIM); expect(c(MAN)).not.toMatch(/\b(she|her)\b/i); } });
  it('and a rival who left a mark', () => { const r = (name: string) => why({ man: { name }, mark: 'marked', over: { name: MAN } } as unknown as Parameters<typeof why>[0]); expect(r(HER)).toBe('Left her mark on Mercer, for good.'); expect(r(MAN)).toBe('Left his mark on Mercer, for good.'); });
});

describe('two people in one sentence', () => {
  it('the hunted has the word, never the hunter', () => {
    const s = start(3); s.under = { scrutiny: 20, worn: [] }; const m = marks(s, 'bounty')[0], risk = (name: string) => outcome(s, 'bounty', { ...m, man: { ...m.man, name } }).risk; expect(isWoman(sent(s)?.name)).toBe(false);
    expect(risk(HER)).toContain(`${sent(s)!.name} hunts her all match`); expect(risk(MAN)).toContain(`${sent(s)!.name} hunts him all match`);
  });
  it('and the press asks about the right one', () => { const ask = (stim: string) => { const s = start(3); s.under = { scrutiny: STAGES.press, worn: [], stim }; return trap(s)!.ask; }; expect(ask(HER)).toContain('What did you give her?'); expect(ask(MAN)).toContain('What did you give him?'); });
});

describe('the card', () => {
  it('of a woman says her', () => {
    const p = { ...CLUBS[4].members.find((v) => v.name === HER)!, attr: { ...ARCHETYPE.Striker } }; expect(read(p, p).says).toBe('The usual numbers for her trade.'); expect(slots(p).map((v) => v.word)).toContain('Not her trade'); expect(bareOf(fitted(p))).toMatch(/^ Without her implant: /);
  });
});

/** Texts with he or his that speak of nobody in particular, and those of men written by hand. A new one goes through about(), or here if it is about everybody. */
const GENERAL = ['core/invited', 'core/loot', 'core/ratings', 'core/squads', 'core/training', 'core/watch-log', 'game/cues', 'game/soundlist', 'game/rules', 'game/player-paint'];
const EVERYBODY = ['He plays, hurt or tired', 'His implant works twice', 'He must wear one', 'He counts as a local man', 'What he did', 'A mark of 6 is an ordinary evening for a man of his trade.', 'The scout has seen each of them once. He is wrong one time in four.', 'Any player from any club enters when he retires, provided he earned one of the four marks below.'];
/** Lists of texts about one player: each time one is read, it goes through about(). */
const TABLES = ['DOES', 'NO', 'ABOUT', 'SCOUT', 'HELD'], MEN = ['LINES'];
/** Two files give about() a shorter name for the player at hand. */
const SHORT: Record<string, string> = { 'game/stories': 'of', 'game/locker-room': 'add' };
const sources = import.meta.glob('../src/{core,game}/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
interface Node { type: string; [k: string]: unknown }
/** What says he outside of about(), in one file. */
function loose(file: string, code: string): string[] {
  const out: string[] = [];
  const walk = (n: unknown, safe: boolean, list: string): void => {
    if (Array.isArray(n)) { for (const v of n) walk(v, safe, list); return; } if (!n || typeof n !== 'object') return; const d = n as Node, id = (v: unknown) => (v as { name?: string } | undefined)?.name ?? '';
    if (d.type === 'CallExpression' && (id(d.callee) === 'about' || (file in SHORT && SHORT[file] === id(d.callee)))) safe = true;
    if (d.type === 'VariableDeclarator' && [...TABLES, ...MEN].includes(id(d.id))) list = id(d.id);
    if (d.type === 'MemberExpression' && d.computed && TABLES.includes(id(d.object)) && !safe && file !== 'game/figure') out.push(`${file}: ${id(d.object)}[…]`);
    const text = d.type === 'Literal' && typeof d.value === 'string' ? d.value : d.type === 'TemplateElement' ? (d.value as { raw: string }).raw : '';
    if (HIM.test(text) && !safe && !list && !EVERYBODY.includes(text)) out.push(`${file}: ${text}`);
    for (const [k, v] of Object.entries(d)) if (k !== 'type') walk(v, safe, list);
  };
  walk(parseSync(`${file}.ts`, code).program, false, ''); return out;
}
describe('every other text of the game', () => {
  it('says he only through about(), or about everybody', () => {
    const files = Object.entries(sources).map(([f, code]) => [f.replace(/^.*src\/|\.ts$/g, ''), code]).filter(([f]) => !GENERAL.includes(f)); expect(files.length).toBeGreaterThan(80);
    expect(files.flatMap(([f, code]) => loose(f, code))).toEqual([]);
  });
  it('and this check sees one that does not', () => { expect(loose('game/x', "const a = 'He is late', b = about(n, 'He is late'), c = `${n} lost his arm`, d = NO[k], e = about(n, NO[k]);")).toEqual(['game/x: He is late', 'game/x:  lost his arm', 'game/x: NO[…]']); });
  it('never announces a boy', () => { for (const [f, code] of Object.entries(sources)) expect(code.replace(/\/\*[\s\S]*?\*\//g, '').match(/['`][^'`\n]*\ba boy\b[^'`\n]*['`]/gi) ?? [], f).toEqual([]); });
});
