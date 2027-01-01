import { PLAYABLE } from '../core/invited';
/** What each club wears in the flat games, after Marco's concept picture: teal steel for Boilermen, the others in the same family. The amber is that of the Maniacs; Dusthaven has the yellow it wears in 3D. */
export interface Suit {
  /** The paint of the plates, and the light of its lines, its lamps and its name on the screen. */ main: number; light: string;
  helmet: 'steel' | 'main'; crest: 'fin' | 'ridge' | 'horns' | 'bolts' | 'twins' | 'wings' | 'crown' | 'moon' | 'blade' | 'pipes' | 'band';
  eyes: number; /** Eyes that shine, or a dark visor. */ glow: boolean; /** The stencils. */ ink: string; /** Some of its men play with bare arms and bandages, under a steel breastplate. */ taped: boolean;
  /** Shoulder plates in a paint of their own, and the ink of their numbers: from above they are most of a man. */ pads?: number; padInk?: string;
  /** The armour of suit.ts: every man but the keeper is taped, in a steel helmet. The keeper is shut in the paint of the club, behind a dark visor. */ sealed?: boolean;
}
export const SUITS: Record<string, Suit> = {
  BOILERMEN: { main: 0x1f97a5, light: '#4fe0f2', helmet: 'steel', crest: 'fin', eyes: 0x8ff6ff, glow: true, ink: '#f2f4ee', taped: true },
  ANVIL: { main: 0xb0241d, light: '#ff4a3d', helmet: 'main', crest: 'horns', eyes: 0xffc24a, glow: true, ink: '#f2ead8', taped: true },
  IRONPORT: { main: 0xa9622f, light: '#e08a4e', helmet: 'steel', crest: 'bolts', eyes: 0x161a22, glow: false, ink: '#f2ead8', taped: false },
  VESPERA: { main: 0x6a45bb, light: '#a982ff', helmet: 'main', crest: 'twins', eyes: 0xe2d0ff, glow: true, ink: '#f4f0ff', taped: false },
  VALKYRION: { main: 0xd5dfe6, light: '#a9ccff', helmet: 'main', crest: 'wings', eyes: 0x3f8dff, glow: true, ink: '#1a2838', taped: true },
  TARRAGONA: { main: 0x74872b, light: '#b4dc4e', helmet: 'steel', crest: 'crown', eyes: 0xe9ff8a, glow: true, ink: '#f2f0dc', taped: false },
  SHINKURO: { main: 0xcf2f7f, light: '#ff5cb4', helmet: 'main', crest: 'moon', eyes: 0x161a22, glow: false, ink: '#fff0f7', taped: false },
  AETHERIS: { main: 0x5ccb9b, light: '#87f0b4', helmet: 'main', crest: 'blade', eyes: 0x161a22, glow: false, ink: '#10241c', taped: false },
  CINDERFALL: { main: 0xe57b80, light: '#ff9aa4', helmet: 'steel', crest: 'pipes', eyes: 0xffb45a, glow: true, ink: '#2a1214', taped: true },
  DUSTHAVEN: { main: 0xd2c42a, light: '#f4da34', helmet: 'main', crest: 'ridge', eyes: 0x161a22, glow: false, ink: '#17150f', taped: false },
  OAKHAVEN: { main: 0x6d7a42, light: '#a9ba74', helmet: 'steel', crest: 'bolts', eyes: 0x161a22, glow: false, ink: '#eef0e2', taped: false, pads: 0xb4b0a2, padInk: '#1a1e12' },
  MANIACS: { main: 0xe08c0e, light: '#ffa51f', helmet: 'steel', crest: 'band', eyes: 0xffd98a, glow: true, ink: '#f4efe2', taped: true, sealed: true },
  RHEINWERK: { main: 0x5b6d94, light: '#8da3cc', helmet: 'main', crest: 'ridge', eyes: 0xffcf6a, glow: true, ink: '#f4e3b4', taped: false },
};
/** The clubs that have been drawn flat, in the order of PLAYABLE. */
export const FLAT = PLAYABLE.filter((c) => c.short in SUITS);
