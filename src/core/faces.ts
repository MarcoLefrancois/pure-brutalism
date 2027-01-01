import { PLAYABLE } from './invited';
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

/** The men of the first day who are nobody's star, those without a club and the first boys, by the face each was painted from (tools/portraits/rivals.json, with their numbers). A portrait of their own, so no season has to say it. */
const DRAWN: Record<string, string> = {
  'heavy-1': 'Bykov',
  'heavy-3': 'Medvedko Broussard Ibarra',
  'heavy-4': 'Steenkamp Volkov Barragan Carranza Buchan',
  'heavy-5': 'Corrigan Gromov Balfour Rourke Ravn Ferrer Maddox Kessler Berglund Strand Salas Casals Moya',
  'heavy-6': 'Zatvorov Yegorov Gusev Rudakov Stroud Hargrove',
  'heavy-7': 'Drozdov Struthers Halvorsen Bastida Hartley Bagshaw Tarasov Ogilvie Aguirre',
  'heavy-8': 'Holloway',
  'heavy-9': 'Kuvaldin Galbraith Calloway Brekke Baranov Shubin Drummond Kerr',
  'runner-1': 'Rennick Escarra Skov Soler Beckett Ybarra Ortega',
  'runner-2': 'Adeyemi Lennox Lawson Nygaard Roig Pons',
  'runner-3': 'Ryabin Dunmore Ekstrom Quiroga Tordoff Kirkby Fenwick Sorley Abernethy Falconer Geddes Tate Beaumont Lund Holm Valdes Rius',
  'runner-4': 'Takeda Kinnaird Pruitt Kowalczyk Vidal',
  'runner-5': 'Quarles Lisenko Haldane Ledoux Aalto Navarro Sugden Marsden Hollis Marchetti',
  'runner-6': 'Muir Whitlock Sandvik Serrano Nairn',
  'runner-7': 'Zimin Tulloch Montoya Thorsen Olmos Trevose Sinclair',
  'runner-8': 'Moreau Kasatkin Penhallow Fontaine Rask Prat Laidlaw',
  'runner-9': 'Sorokin Lockhart Delacroix Dahl Aldred Belov Yashkin Medina Llorente',
};
const byName = (l: Record<string, string>): Record<string, string> => Object.fromEntries(Object.entries(l).flatMap(([f, names]) => names.split(' ').map((n) => [n, f])));
export const FIRST: Readonly<Record<string, string>> = byName(DRAWN);
/** Painted by Marco from close up, by the portrait each comes from (tools/portraits/close.json, with their numbers). Those of the league stay in FIRST too: the face each had there is still kept from the recruits, or a career on its way would change some of them. */
const NEAR: Record<string, string> = {
  '6-white-tank': 'Drozdov',
  'ironport-11-dunmore': 'Zimin Dunmore Aalto',
  'ironport-7-lockhart': 'Lockhart Dahl',
  'ironport-9-kinnaird': 'Kinnaird Thorsen Toman',
  'vespera-1-calloway': 'Calloway',
  '4-black-tank': 'Rourke',
  'tarragona-7-navarro': 'Navarro',
  'shinkuro-2-goto': 'Goto',
  'shinkuro-3-mori': 'Mori Tran',
  'shinkuro-4-kuroda': 'Kuroda',
  'shinkuro-5-fujii': 'Fujii',
  'shinkuro-6-hayashi': 'Hayashi Chua',
  'shinkuro-9-ueda': 'Ueda',
  'shinkuro-10-okabe': 'Okabe',
  'shinkuro-11-shimizu': 'Shimizu',
  'thorne': 'Krieg',
  'quill': 'Tasker',
};
export const CLOSE: Readonly<Record<string, string>> = byName(NEAR);

const books = new Map<string, Map<string, string>>();
/** The face of everybody who came up in this career, and of those who were turned away. */
export function facesOf(s: Season): Map<string, string> {
  const l = raised(s) ?? [], root = s.root ?? s.seed, key = `${root}/${s.apart ? 'apart/' : ''}${l.map((r) => [r.club, r.year, r.slot, r.number, r.other]).join('/')}`; let book = books.get(key);
  if (!book) { book = new Map(); for (const c of ALL) house(root, c, l.filter((r) => r.club === c), book, s.apart); if (books.size > 7) books.clear(); books.set(key, book); } return book;
}
/** One club, one winter after the other. What I choose between two of them changes the face of nobody who came the same year: both are kept away from the others. */
function house(root: number, c: Club, l: Relief[], book: Map<string, string>, apart?: true): void {
  // In a career begun since the first men were painted, nobody comes up with the face of a man who is still there. In an older one, no recruit changes his.
  const place: (string | undefined)[] = apart ? [...PLAYABLE[c].members, ...PLAYABLE[c].bench!].map((p) => FIRST[p.name!]) : [], last = new Map<string, number>(); let at = 0;
  // Whoever comes up in mid-season comes alone, once my choice of the winter is made: those I turned away keep nothing from him.
  const waves = [...new Set(l.map((r) => r.year))].flatMap((y) => { const all = l.filter((r) => r.year === y); return [all.filter((r) => !r.sold), ...all.filter((r) => r.sold).map((r) => [r])]; });
  for (const came of waves) {
    if (apart) for (const r of came) if (r.slot >= 0) place[r.slot] = undefined; // Whoever leaves takes his face with him.
    const taken = new Set(place.filter((f) => f)), builds = came.map((r) => [r.number, r.other].map((n) => { const { name, role } = boyOf(c, n)!; return { build: buildOf(name!, role), son: n >= SON }; }));
    for (const r of came) for (const n of [...new Set([r.number, r.other])].sort((a, b) => a - b)) {
      const { name, role } = boyOf(c, n)!; if (n < KIN && !apart) continue; // The first boys have a portrait of their own, which serves in the older careers.
      const dice = roll(root ^ mark(name!) ^ 0x3ace), local = dice() < LOCAL, all = FACES[buildOf(name!, role)], draw = new Map(all.map((f) => [f, dice()])), son = (f: string) => n < SON || !DARK.includes(f), near = (f: string) => HOME[c].includes(f) === local, free = all.filter((f) => !taken.has(f)), fresh = free.filter((f) => !WORN.includes(f)), rival = all.filter((f) => f === book.get(boyOf(c, n === r.number ? r.other : r.number)!.name!));
      // As many faces as there are men still to come are kept for them: the two of one place share one before that.
      const due = builds.slice(came.indexOf(r) + 1).map((l) => l.filter((q) => q.build === buildOf(name!, role))).filter((l) => l.length), kept = apart && rival.some(son) && (free.length <= due.length || free.filter((f) => !DARK.includes(f)).length <= due.filter((l) => l.some((q) => q.son)).length);
      // The country gives way first, then a young face, then the skin of the father, then the two of one place look alike, for only one of them joins. Two of the same face in a team only when nothing else is left.
      const from = [kept ? rival.filter(son) : [], fresh.filter((f) => son(f) && near(f)), fresh.filter(son), free.filter(son), ...(apart ? [rival.filter(son)] : []), free, rival, all].find((q) => q.length)!, f = from.reduce((a, b) => ((last.get(b) ?? -1) - (last.get(a) ?? -1) || draw.get(b)! - draw.get(a)!) < 0 ? b : a);
      book.set(name!, f); taken.add(f); last.set(f, at++);
    }
    for (const r of came) if (r.slot >= 0) place[r.slot] = book.get(boyOf(c, r.number)!.name!);
  }
}
/** The picture of a recruit today, by its name in the bank. Nothing for whoever has a portrait of his own. */
export function lookOf(s: Season, name = ''): string | undefined { const f = facesOf(s).get(name); return f && aged(f, ageOf(s, name)); }
const aged = (f: string, age = 0): string => `${f}${!WORN.includes(f) && age >= MARKED ? '-old' : ''}`;
/** The same for a man who was painted, in a club he was never painted for: the face his portrait came from, or one of his build when he has none there. */
export function spareLook(name: string, role: Role, s?: Season): string {
  const b = buildOf(name, role), own = b === 'woman' ? undefined : FIRST[name], plain = FACES[b].filter((f) => !WORN.includes(f) && !DARK.includes(f));
  return aged(own ?? plain[(mark(name) >>> 0) % plain.length], ageOf(s ?? {}, name));
}
