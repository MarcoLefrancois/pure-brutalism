/**
 * The few sounds that are files: made by `tools/sounds/make.py`, most of them from the songs Marco made with Suno.
 * They take over once loaded. Without a file the synthesised sound it replaces keeps playing.
 */
/** What turns without end. The crowd is thousands of crumbs of real voices: `calm` is always there, `lively` rises with the play. */
export const LOOPS = { calm: 'crowd-calm.wav', lively: 'crowd-lively.wav', foundry: 'foundry.wav', ball: 'ball.wav' } as const;
export type Loop = keyof typeof LOOPS;
/** The drums of the stand, one after the other. */
export const STAND_DRUMS = ['drums-1.mp3', 'drums-2.mp3'];
