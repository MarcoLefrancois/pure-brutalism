/** Two fonts of `lettering.css`, for what is painted on a canvas: names on the floor, walls, boards and shirts. */
export const HEAVY = '"Pure Heavy", Impact, sans-serif', PLAIN = '"Pure Plain", Bahnschrift, sans-serif';

/** A page takes a font whenever it lands; a canvas keeps what it was painted with. Wait for this before the first one. A font that never comes does not hold the game. */
export async function lettered(patience = 4000): Promise<void> {
  const fonts = [`400 20px ${HEAVY}`, `600 20px ${PLAIN}`, `900 20px ${PLAIN}`].map((f) => document.fonts.load(f));
  await Promise.race([Promise.allSettled(fonts), new Promise((ok) => setTimeout(ok, patience))]);
}
