import type { Cast } from './foundry';
import type { Club } from './houses';
/**
 * The few sounds that are files: made by `tools/sounds`, most of them from the songs Marco made with Suno.
 * They take over once loaded. Without a file the synthesised sound it replaces keeps playing.
 */
/** What turns without end. The crowd is thousands of crumbs of real voices: `calm` is always there, `lively` rises with the play. */
export const LOOPS = { calm: 'crowd-calm.wav', lively: 'crowd-lively.wav', foundry: 'foundry.wav', ball: 'ball.wav' } as const;
export type Loop = keyof typeof LOOPS;
/** What plays once, one file for each take: the drums of the stand, the throws (`throws.py`), the goals and the clock (`goals.py`), the saves, the post and the wall (`saves.py`), the breaker, the pylon and the overload that appears (`arena.py`), the game show of the Maniacs (`show.py`). */
export const ONCE = { drums: ['drums-1.mp3', 'drums-2.mp3'], sweep: ['sweep-1.wav', 'sweep-2.wav', 'sweep-3.wav'], magnet: ['magnet-1.wav', 'magnet-2.wav', 'magnet-3.wav'], launch: ['launch-1.wav'], loft: ['loft-1.wav'],
  siren: ['siren-boilermen.mp3', 'siren-anvil.mp3', 'siren-ironport.mp3', 'siren-vespera.mp3', 'siren-valkyrion.mp3', 'siren-tarragona.mp3', 'siren-shinkuro.mp3', 'siren-aetheris.mp3', 'siren-cinderfall.mp3', 'siren-dusthaven.mp3', 'siren-oakhaven.mp3', 'siren-maniacs.mp3', 'siren-rheinwerk.mp3'], onair: ['on-air.mp3'], jingle: ['jingle-1.mp3', 'jingle-2.mp3'], till: ['till.mp3'], second: ['second.mp3'], stop: ['stop.mp3'], parry: ['parry.mp3'], post: ['post.mp3'], wall: ['wall.mp3'],
  one: ['one.mp3'], two: ['two.mp3'], three: ['three.mp3'], pylon: ['pylon.mp3'], crumble: ['crumble.mp3'], prize: ['prize.mp3'] } satisfies Partial<Record<Cast, string[]>>;
/** The siren of a club. */
export const sirenOf = (club: Club): number => SIRENS.indexOf(club);
/** Whose siren each file is: one song, a voice for each arena. */
export const SIRENS: readonly Club[] = ['BOILERMEN', 'ANVIL', 'IRONPORT', 'VESPERA', 'VALKYRION', 'TARRAGONA', 'SHINKURO', 'AETHERIS', 'CINDERFALL', 'DUSTHAVEN', 'OAKHAVEN', 'MANIACS', 'RHEINWERK'];
