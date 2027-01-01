import * as THREE from 'three';
import { LIGHT } from './device';
import { STAND, dressed, isRecruit, readRecruit } from './recruit';

/** A figure sculpted from its painting (tools/sculpt). It stands in the same skeleton as the others. */
interface Body { geometry: THREE.BufferGeometry; /** A rougher one, enough for a shadow. */ shade: THREE.BufferGeometry }
export interface Sculpt extends Body { map: THREE.Texture }
const base = import.meta.env.BASE_URL;
/** A phone or a television gets smaller paintings: the full ones would fill its memory. */
const small = LIGHT ? '.s' : '';
async function paint(name: string): Promise<THREE.Texture> { const map = await new THREE.TextureLoader().loadAsync(`${base}sculpt/${name}${small}.webp`); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return map; }
async function body(name: string): Promise<Body> {
  const bin = await fetch(`${base}sculpt/${name}.bin`).then((r) => { if (!r.ok || !r.body) throw new Error(`${name}: ${r.status}`); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); });
  const { vertices: n, body: full, shade, min, size } = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 0, 256))) as { vertices: number; body: number; shade: number; min: number[]; size: number[] }; let at = 256;
  const short = (count: number) => { const a = new Uint16Array(bin, at, count); at += count * 2; return a; }, byte = () => { const a = new Uint8Array(bin, at, n * 4); at += n * 4; return a; };
  // Written by tools/sculpt/thin.mjs: places are fractions of the bounding box, everything else is a small normalized integer.
  const position = Float32Array.from(short(n * 3), (v, i) => min[i % 3] + (v / 65535) * size[i % 3]), uv = short(n * 2), whole = short(full), rough = short(shade), normal = new Int8Array(byte().slice().buffer), skinWeight = byte(), skinIndex = byte();
  const parts = { position: new THREE.BufferAttribute(position, 3), normal: new THREE.BufferAttribute(normal, 4, true), hull: new THREE.BufferAttribute(normal, 4, true), uv: new THREE.BufferAttribute(uv, 2, true), skinWeight: new THREE.BufferAttribute(skinWeight, 4, true), skinIndex: new THREE.BufferAttribute(skinIndex, 4), color: new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3), glow: new THREE.BufferAttribute(new Float32Array(n), 1) };
  const dress = (index: Uint16Array) => { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(parts)) g.setAttribute(k, a); g.setIndex(new THREE.BufferAttribute(index, 1)); return g; };
  return { geometry: dress(whole), shade: dress(rough) };
}
/** Who has been sculpted so far. Anyone missing, or a file that will not load, keeps the body made in code. */
export const SCULPTED: Record<string, string> = { Ravok: 'maniac_six', Hexley: 'maniac_one', Brandt: 'maniac_two', Marrow: 'maniac_twelve:maniac_two', Quint: 'maniac_nine', Voss: 'maniac_three:maniac_nine', Krieg: 'maniac_four', Corvin: 'maniac_five:maniac_nine', Lazar: 'maniac_seven:maniac_nine', Riggs: 'maniac_eight:maniac_nine', Tasker: 'maniac_ten:maniac_nine', Nemeth: 'maniac_eleven:maniac_nine', Stannard: 'calm_one', Garrick: 'calm_two', Thackray: 'calm_three', Boothroyd: 'calm_four', Quill: 'calm_five', Ludlam: 'calm_six', Priestley: 'calm_seven', Mercer: 'calm_eight', Ramsden: 'nine_pilot', Wragg: 'calm_ten', Oakes: 'calm_eleven', Cinder: 'calm_twelve', Zatvorov: 'anvil_one', Gromov: 'anvil_two', Lisenko: 'anvil_three', Volkov: 'anvil_four', Sorokin: 'anvil_five', Drozdov: 'anvil_six', Kasatkin: 'anvil_seven', Morozov: 'anvil_eight', Ryabin: 'anvil_nine', Zimin: 'anvil_ten', Kuvaldin: 'anvil_eleven', Medvedko: 'anvil_twelve',
  // Paint of their own on a body already here: file, then whose body.
  Reid: 'iron_one', Galbraith: 'iron_two:anvil_twelve', Struthers: 'iron_three:anvil_six', Tulloch: 'iron_four:eleven', Penhallow: 'iron_five:ten', Haldane: 'iron_six:anvil_three', Lockhart: 'iron_seven:four', Rennick: 'iron_eight:five', Kinnaird: 'iron_nine:nine', Muir: 'iron_ten:anvil_ten', Dunmore: 'iron_eleven:anvil_five', Balfour: 'iron_twelve:twelve',
  Calloway: 'night_one:one', Broussard: 'night_two:two', Vance: 'night_three', Rourke: 'night_four:twelve', Delacroix: 'night_five:six', Montoya: 'night_six:anvil_five', Fontaine: 'night_seven:seven', Escarra: 'night_eight:anvil_three', Whitlock: 'night_nine:anvil_nine', Ledoux: 'night_ten:anvil_seven', Barragan: 'night_eleven:anvil_eleven', Pruitt: 'night_twelve:eleven',
  Halvorsen: 'frost_one:one', Brekke: 'frost_two:anvil_eleven', Sandvik: 'frost_three:anvil_three', Kowalczyk: 'frost_four:four', Ekstrom: 'frost_five:five', Thorsen: 'frost_six:anvil_ten', Dahl: 'frost_seven:seven', Lindqvist: 'frost_eight', Rask: 'frost_nine:ten', Aalto: 'frost_ten:anvil_seven', Skov: 'frost_eleven:eleven', Ravn: 'frost_twelve:twelve',
  Ferrer: 'forge_one:anvil_one', Cruz: 'forge_two', Bastida: 'forge_three:anvil_six', Olmos: 'forge_four:six', Serrano: 'forge_five:five', Vidal: 'forge_six:anvil_three', Navarro: 'forge_seven:anvil_seven', Ibarra: 'forge_eight:anvil_four', Quiroga: 'forge_nine:anvil_nine', Prat: 'forge_ten:ten', Soler: 'forge_eleven:eleven', Carranza: 'forge_twelve:anvil_twelve',
  // Nobody stands on the body of the Vesperan who wears his number.
  Ishida: 'neon_one:anvil_one', Goto: 'neon_two:anvil_two', Mori: 'neon_three:four', Kuroda: 'neon_four:ten', Fujii: 'neon_five:five', Hayashi: 'neon_six:six', Nakano: 'neon_seven:anvil_ten', Sato: 'neon_eight', Ueda: 'neon_nine:anvil_seven', Okabe: 'neon_ten:nine', Shimizu: 'neon_eleven:seven', Hoshino: 'neon_twelve:anvil_three',
  // Nobody stands on the body of the man of Shinkuro who wears his number.
  Santoso: 'mint_one:one', Faleolo: 'mint_two:anvil_twelve', Tran: 'mint_three:six', Mercado: 'mint_four:eleven', Takahashi: 'mint_five', Tamihana: 'mint_six:anvil_eleven', Park: 'mint_seven:seven', Chua: 'mint_eight:anvil_three', Nakoa: 'mint_nine:anvil_nine', Wijaya: 'mint_ten:anvil_ten', Somchai: 'mint_eleven:anvil_five', Bautista: 'mint_twelve:twelve',
  // Nobody but the goalkeeper stands on the body of the man of Shinkuro or Aetheris who wears his number.
  Doyle: 'coral_one:one', Washington: 'coral_two:two', Petrakis: 'coral_three:three', Kowalski: 'coral_four', Mazur: 'coral_five:anvil_five', Tully: 'coral_six:twelve', Okafor: 'coral_seven:anvil_seven', Hatcher: 'coral_eight:anvil_four', Slagle: 'coral_nine:nine', Grady: 'coral_ten:ten', Haskins: 'coral_eleven:four', Dombrowski: 'coral_twelve:anvil_six',
  // The same rule, with the men of Cinderfall too.
  Purvis: 'sodium_one:anvil_one', Boone: 'sodium_two:anvil_six', Delgado: 'sodium_three:eleven', Ochoa: 'sodium_four:anvil_three', Weldon: 'sodium_five:ten', Trejo: 'sodium_six:four', Miller: 'sodium_seven', Dawkins: 'sodium_eight:twelve', Lomax: 'sodium_nine:seven', Pike: 'sodium_ten:anvil_seven', Sosa: 'sodium_eleven:five', Burdette: 'sodium_twelve:three',
  // The same rule, with the men of Dusthaven too.
  Steiner: 'moss_one:one', Hruby: 'moss_two:three', Brunner: 'moss_three:anvil_six', Horvath: 'moss_four:anvil_five', Novak: 'moss_five', Kovar: 'moss_six:anvil_three', Zelenka: 'moss_seven:anvil_twelve', Gruber: 'moss_eight:anvil_nine', Toman: 'moss_nine:anvil_ten', Hofer: 'moss_ten:seven', Varga: 'moss_eleven:six', Bartos: 'moss_twelve:anvil_eleven',
  // The calm paint of the Boilermen, in slate (tools/sculpt/slates.py). Nobody stands on the body of the Boilerman who wears his number, but for the star, whose armour is Boothroyd's under a face of his own.
  Reinhardt: 'slate_one:calm_three', Ziegler: 'slate_two:calm_one', Lindner: 'slate_three:calm_five', Weber: 'slate_four:calm_ten', Demir: 'slate_five:calm_four', Vogt: 'slate_six:calm_twelve', Seidel: 'slate_seven:calm_eight', Wirth: 'slate_eight:calm_seven', Adler: 'slate_nine:calm_ten', Thiele: 'slate_ten:calm_eleven', Hartwig: 'slate_eleven:nine_pilot', Pohl: 'slate_twelve:calm_two',
  // The man everybody wants, once he is ours, and the boy who takes his place over there.
  Gromov_BOILERMEN: 'free_twentyone:anvil_twelve', Yegorov: 'anvil_twentyone:anvil_eight', Lockhart_BOILERMEN: 'free_twentytwo:four', Sorley: 'iron_twentytwo:anvil_ten', Delacroix_BOILERMEN: 'free_twentythree:six', Beckett: 'night_twentythree:five', Dahl_BOILERMEN: 'free_twentyfour:seven', Lund: 'frost_twentyfour:anvil_ten', Olmos_BOILERMEN: 'free_twentyfive:six', Ortega: 'forge_twentyfive:anvil_five',
  // Without a club: in our colours first, then in those of the only club that may sign him instead.
  Corrigan: 'free_thirteen:anvil_four', Corrigan_ANVIL: 'anvil_thirteen:anvil_four', Adeyemi: 'free_fourteen:anvil_nine', Adeyemi_IRONPORT: 'iron_fourteen:anvil_nine', Steenkamp: 'free_fifteen:anvil_twelve', Steenkamp_VESPERA: 'night_fifteen:anvil_twelve',
  Quarles: 'free_sixteen:anvil_five', Quarles_ANVIL: 'anvil_sixteen:anvil_five', Moreau: 'free_seventeen:anvil_seven', Moreau_IRONPORT: 'iron_seventeen:anvil_seven', Takeda: 'free_eighteen:anvil_three', Takeda_VESPERA: 'night_eighteen:anvil_three', Holloway: 'free_nineteen:anvil_eleven',
  // The boys who come up when a man grows too old (src/core/relief.ts).
  Hartley: 'free_twentysix:anvil_two', Bagshaw: 'free_twentyseven:anvil_twelve', Tordoff: 'free_twentyeight:anvil_three', Kirkby: 'free_twentynine:anvil_five', Aldred: 'free_thirty:anvil_ten', Fenwick: 'free_thirtyone:anvil_nine', Sugden: 'free_thirtytwo:anvil_seven', Marsden: 'free_thirtythree:anvil_three',
  Baranov: 'anvil_twentysix:three', Shubin: 'anvil_twentyseven:twelve', Tarasov: 'anvil_twentyeight:two', Gusev: 'anvil_twentynine:three', Bykov: 'anvil_thirty:two', Rudakov: 'anvil_thirtyone:twelve', Belov: 'anvil_thirtytwo:five', Yashkin: 'anvil_thirtythree:ten',
  Lennox: 'iron_twentysix:six', Abernethy: 'iron_twentyseven:anvil_three', Drummond: 'iron_twentyeight:two', Kerr: 'iron_twentynine:anvil_four', Nairn: 'iron_thirty:seven', Falconer: 'iron_thirtyone:anvil_nine', Buchan: 'iron_thirtytwo:one', Ogilvie: 'iron_thirtythree:anvil_twelve', Trevose: 'iron_thirtyfour:six', Sinclair: 'iron_thirtyfive:anvil_seven', Laidlaw: 'iron_thirtysix:anvil_seven', Geddes: 'iron_thirtyseven:seven',
  Hollis: 'night_twentysix:ten', Marchetti: 'night_twentyseven:anvil_ten', Tate: 'night_twentyeight:five', Beaumont: 'night_twentynine:nine', Maddox: 'night_thirty:three', Kessler: 'night_thirtyone:anvil_four', Lawson: 'night_thirtytwo:four', Ybarra: 'night_thirtythree:anvil_seven', Stroud: 'night_thirtyfour:anvil_six', Hargrove: 'night_thirtyfive:anvil_two',
  Nygaard: 'frost_twentysix:six', Holm: 'frost_twentyseven:anvil_five', Berglund: 'frost_twentyeight:three', Strand: 'frost_twentynine:anvil_six',
  Roig: 'forge_twentysix:seven', Medina: 'forge_twentyseven:anvil_ten', Aguirre: 'forge_twentyeight:three', Salas: 'forge_twentynine:twelve', Llorente: 'forge_thirty:nine', Pons: 'forge_thirtyone:four', Casals: 'forge_thirtytwo:one', Moya: 'forge_thirtythree:anvil_twelve', Valdes: 'forge_thirtyfour:anvil_seven', Rius: 'forge_thirtyfive:anvil_five' };
/** Legs as long as they were painted, against those of the first skeleton: the same number as LEGS in tools/sculpt/marks.py. A body made in code keeps the first ones. */
const LEGS = 1.169;
export const legsOf = (who?: string): number => (isSculpted(who) ? LEGS : 1);
/** A player is fetched the first time he is built, so only the clubs of the match are. Those who start come first; the bench waits for them. */
const bench = /_?(ten|eleven|twelve)$/, first = new Set<Promise<void>>(), coming = new Map<string, Promise<Sculpt | undefined>>(), bodies = new Map<string, Promise<Body>>();
const fetched = async (file: string, whose = file, painted = paint): Promise<Sculpt | undefined> => {
  if (bench.test(file)) { await null; await Promise.all(first); }
  try { let b = bodies.get(whose); if (!b) bodies.set(whose, (b = body(whose))); const [shape, map] = await Promise.all([b, painted(file)]); return { ...shape, map }; } catch (e) { bodies.delete(whose); console.warn('sculpt', e); return undefined; }
};
export function arrival(who?: string): Promise<Sculpt | undefined> {
  if (!who || !isSculpted(who)) return Promise.resolve(undefined);
  // Put together for the one figure that asks: nothing of him is kept here, or every recruit of every career would stay in memory.
  if (isRecruit(who)) return fetched(who, bodyOf(who), dressed);
  let s = coming.get(who); if (!s) { const [file, whose] = SCULPTED[who].split(':'); coming.set(who, (s = fetched(file, whose))); if (!bench.test(file)) { const landed: Promise<void> = s.then(() => { first.delete(landed); }); first.add(landed); } } return s;
}
/** His club has left: his painting is fetched again if it comes back. The bodies stay, all the clubs stand on the same few. */
export function forget(who?: string): void { if (who) coming.delete(who); }
/** Whose colours a painting wears, by the first word of its file. */
const COLOURS: Record<string, string> = { maniac: 'MANIACS', anvil: 'ANVIL', iron: 'IRONPORT', night: 'VESPERA', frost: 'VALKYRION', forge: 'TARRAGONA', neon: 'SHINKURO', mint: 'AETHERIS', coral: 'CINDERFALL', sodium: 'DUSTHAVEN', moss: 'OAKHAVEN', slate: 'RHEINWERK' };
/** Under which name his painting is kept: a man who may play for two clubs has one for each. Nothing when he was only ever painted for somebody else: the body made in code wears the right colours. */
export function portrait(name: string | undefined, club: string): string | undefined {
  if (!name) return name; if (`${name}_${club}` in SCULPTED) return `${name}_${club}`;
  const file = SCULPTED[name]; return file && (COLOURS[file.split('_')[0]] ?? 'BOILERMEN') !== club ? '' : name;
}
/** Painted in even colours: the light of the game rounds him, and the neon edge spares his skin (tools/sculpt/calm.py). */
export const isCalm = (who?: string): boolean => /^(calm_|maniac_|slate_|nine_pilot$)/.test(SCULPTED[who ?? ''] ?? '');
/** Whose body he stands on: a file of public/sculpt. */
export const bodyOf = (who: string): string | undefined => (isRecruit(who) ? STAND[readRecruit(who).build] : SCULPTED[who]?.split(':').pop());
export const isSculpted = (who?: string): boolean => !!who && (isRecruit(who) || who in SCULPTED);
