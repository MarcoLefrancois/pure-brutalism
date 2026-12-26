"""Makes the songs of the game from the loops Marco approved. Every file carries a little of its loop again on the far side of each loop point, so that the silence
a compressor adds falls outside them (`SONGS` in `music.ts`).

    python tools/music/make.py <folder of the approved loops> [cascade] [gridlock] [meltdown]

- cascade: the title screen, The Cascade, version 1. It opens with its voice, then turns on 16 bars without one. From cascade-title-intro.wav and cascade-title-loop.wav.
- gridlock: the matches, 16 bars in three layers that turn together: gridlock-base.wav, gridlock-guitar.wav and gridlock-bass.wav, cut at the same points.
- meltdown: Rivalry Night and the finals, Meltdown Protocol, 8 bars in three layers: the drums, then guitar, synths and brass, then the bass.

Needs numpy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
src, SR = sys.argv[1], 48000
read = lambda name: sf.read(f'{src}/{name}.wav')[0]
def write(parts, title, out):
    path = f'public/music/{out}.m4a'; sf.write('_.wav', np.concatenate(parts), SR, subtype='PCM_24')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '_.wav', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-metadata', f'title={title}', '-metadata', 'comment=Made by Marco, with Suno', path], check=True); os.remove('_.wav')
    print(path, os.path.getsize(path), 'bytes')
def cascade():
    intro, loop = read('cascade-title-intro'), read('cascade-title-loop'); write([intro, loop, loop[:SR // 2]], 'The Cascade', 'cascade'); print('loop from', len(intro), 'for', len(loop), 'samples')
def layers(song, title):
    for layer in ('base', 'guitar', 'bass'): loop = read(f'{song}-{layer}'); write([loop[-SR // 2:], loop, loop[:SR // 2]], title, f'{song}-{layer}'); print('loop from', SR // 2, 'for', len(loop), 'samples')
MAKE = {'cascade': cascade, 'gridlock': lambda: layers('gridlock', 'Gridlock'), 'meltdown': lambda: layers('meltdown', 'Meltdown Protocol')}
for name in sys.argv[2:] or MAKE: MAKE[name]()
