/** Who among the players is a woman: nothing in a match, a price or a save looks at it. The faces and the words of the screens do. One line for each club, then the only one of the first twelves. */
const WOMEN = new Set([
  'Murgatroyd Openshaw Pogson Rothwell Satterthwaite Sidebottom Sowerby Threlfall Uttley Wadsworth Widdop Yardley',
  'Karpukhin Lapshin Lukashin Nazarov Ovchinnikov Prokudin Rybakov Samsonov',
  'Colquhoun Crichton Curnow Dinwoodie Fairbairn Galloway Glendinning Guthrie Innes Keir Leckie',
  'Cordova Dalton Dempsey Donovan Ellsworth Garrity Guidry Hawkins Holbrook Malone Montrose',
  'Bjerke Bolstad Dalgaard Engstrom Fjeld Frandsen Grahn Hedlund Henriksen Isaksen Kallio Knudsen Langeland',
  'Cabanes Camps Carbonell Cervera Climent Dalmau Escribano Galiano Gisbert Herrero Jover Maestre',
  'Lindqvist',
].flatMap((l) => l.split(' ')));
export const isWoman = (name?: string): boolean => !!name && WOMEN.has(name);

const HER: Record<string, string> = { he: 'she', his: 'her', him: 'her', himself: 'herself' };
/** A sentence about one player, written with he, his and him. It comes back as it is for a man, and with she and her for a woman.
 *  Two players in a sentence: each part goes through here with the name of the one it speaks of. */
export function about(name: string | undefined, text: string): string {
  return isWoman(name) ? text.replace(/\b(he|his|him|himself)\b/gi, (w) => { const s = HER[w.toLowerCase()]; return w === w.toUpperCase() ? s.toUpperCase() : w[0] === w[0].toUpperCase() ? s[0].toUpperCase() + s.slice(1) : s; }) : text;
}
