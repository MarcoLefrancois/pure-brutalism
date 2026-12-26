/** What the game runs on, asked once. The Android app adds `?tv` to the address when it is on a television. */
export const machine = (coarse: boolean, search: string): { hand: boolean; tv: boolean; light: boolean } => { const tv = new URLSearchParams(search).has('tv'); return { hand: coarse && !tv, tv, light: coarse || tv }; };
const here = machine(matchMedia('(pointer: coarse)').matches, typeof location === 'undefined' ? '' : location.search);
/** A phone or a tablet, held close and played with the thumbs. */
export const HAND = here.hand;
/** A television: the chip and the memory of a phone, no finger, and seen from the couch. */
export const TV = here.tv;
/** Little memory: smaller paintings, a smaller floor, and a low quality drawn straight to the page. A TCL with 2.4 GB closed the game on its title without this (2026-12-26). */
export const LIGHT = here.light;
