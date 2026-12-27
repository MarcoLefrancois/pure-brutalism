import { ALL, type Club, type Season } from './season';
import { KIN, SON, boyOf, type Relief } from './relief';
import { raised } from './purse';
import type { Role } from './squads';
import { roll } from './story';
import { isWoman } from './women';
import { ageOf, mark } from './years';

/** Which face of the bank each recruit has. Nothing of it is written in a season: it is read again from the list of those who came up, in the order they came. No screen here, only names of pictures. */

/** How many faces there are of each build (tools/portraits/bank.py). */
export const BANK = { heavy: 9, runner: 9, woman: 6 } as const;
export type Build = keyof typeof BANK;
const BIG: readonly Role[] = ['Goalkeeper', 'Tank', 'Enforcer'];
export const buildOf = (name: string, role: Role): Build => (isWoman(name) ? 'woman' : BIG.includes(role) ? 'heavy' : 'runner');
const line = (b: Build): string[] => Array.from({ length: BANK[b] }, (_, i) => `${b}-${i + 1}`), FACES: Record<Build, string[]> = { heavy: line('heavy'), runner: line('runner'), woman: line('woman') };
/** The faces that pass for somebody of the country of each club: there is one of each build painted for the north, so whoever else could come from there counts too. Two clubs are British. */
const NORTH = ['heavy-7', 'heavy-9', 'runner-3', 'runner-9', 'woman-5', 'woman-6'];
export const HOME: readonly (readonly string[])[] = [NORTH, [...NORTH, 'heavy-6', 'runner-7'], NORTH, ['heavy-1', 'heavy-3', 'heavy-4', 'heavy-8', 'heavy-9', 'runner-1', 'runner-2', 'runner-7', 'runner-9', 'woman-2', 'woman-3', 'woman-6'], [...NORTH, 'runner-7'], ['heavy-3', 'heavy-5', 'heavy-7', 'runner-1', 'runner-3', 'runner-7', 'woman-3', 'woman-4', 'woman-5']];
/** How often a recruit looks for one of those first. Some are taken when he comes: about one in two has one in the end, one in three where the bank is short of them. */
export const LOCAL = 0.65;
/** Nobody among the first twelves has a skin as dark as these, so no son of theirs has. */
export const DARK: readonly string[] = ['heavy-1', 'heavy-8', 'runner-2'];
/** Painted as veterans only: they have one age, and come up when no other face is free. */
export const WORN: readonly string[] = ['heavy-2', 'runner-4', 'runner-6', 'runner-8'];
/** From the season he is this old, a recruit wears the marks of his years. */
export const MARKED = 30;

const books = new Map<string, Map<string, string>>();
/** The face of everybody who came up in this career, and of those who were turned away. */
export function facesOf(s: Season): Map<string, string> {
  const l = raised(s) ?? [], root = s.root ?? s.seed, key = `${root}/${l.map((r) => [r.club, r.year, r.slot, r.number, r.other]).join('/')}`; let book = books.get(key);
  if (!book) { book = new Map(); for (const c of ALL) house(root, c, l.filter((r) => r.club === c), book); if (books.size > 7) books.clear(); books.set(key, book); } return book;
}
/** One club, one winter after the other. What I choose between two of them changes the face of nobody who came the same year: both are kept away from the others. */
function house(root: number, c: Club, l: Relief[], book: Map<string, string>): void {
  const place: (string | undefined)[] = [], last = new Map<string, number>(); let at = 0;
  // Whoever comes up in mid-season comes alone, once my choice of the winter is made: those I turned away keep nothing from him.
  const waves = [...new Set(l.map((r) => r.year))].flatMap((y) => { const all = l.filter((r) => r.year === y); return [all.filter((r) => !r.sold), ...all.filter((r) => r.sold).map((r) => [r])]; });
  for (const came of waves) {
    const taken = new Set(place.filter((f) => f));
    for (const r of came) for (const n of [...new Set([r.number, r.other])].sort((a, b) => a - b)) {
      const { name, role } = boyOf(c, n)!; if (n < KIN) continue; // The first boys have a portrait of their own.
      const dice = roll(root ^ mark(name!) ^ 0x3ace), local = dice() < LOCAL, all = FACES[buildOf(name!, role)], draw = new Map(all.map((f) => [f, dice()])), son = (f: string) => n < SON || !DARK.includes(f), near = (f: string) => HOME[c].includes(f) === local, free = all.filter((f) => !taken.has(f)), fresh = free.filter((f) => !WORN.includes(f)), rival = all.filter((f) => f === book.get(boyOf(c, n === r.number ? r.other : r.number)!.name!));
      // The country gives way first, then a young face, then the skin of the father, then the two of one place look alike, for only one of them joins. Two of the same face in a team only when nothing else is left.
      const from = [fresh.filter((f) => son(f) && near(f)), fresh.filter(son), free.filter(son), free, rival, all].find((q) => q.length)!, f = from.reduce((a, b) => ((last.get(b) ?? -1) - (last.get(a) ?? -1) || draw.get(b)! - draw.get(a)!) < 0 ? b : a);
      book.set(name!, f); taken.add(f); last.set(f, at++);
    }
    for (const r of came) if (r.slot >= 0) place[r.slot] = book.get(boyOf(c, r.number)!.name!);
  }
}
/** The picture of a recruit today, by its name in the bank. Nothing for whoever has a portrait of his own. */
export function lookOf(s: Season, name = ''): string | undefined { const f = facesOf(s).get(name); return f && `${f}${!WORN.includes(f) && (ageOf(s, name) ?? 0) >= MARKED ? '-old' : ''}`; }
