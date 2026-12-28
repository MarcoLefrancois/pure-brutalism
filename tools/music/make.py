"""Makes the songs of the game from the loops Marco approved. Every file carries a little of its loop again on the far side of each loop point, so that the silence
a compressor adds falls outside them (`SONGS` in `music.ts`).

    python tools/music/make.py <folder of the approved loops> [cascade] [gridlock] [crane] [meltdown] [whistle] [boiler] [menu]

- cascade: the title screen, The Cascade, version 1. It opens with its voice, then turns on 16 bars without one. From cascade-title-intro.wav and cascade-title-loop.wav.
- gridlock: the matches, 16 bars in three layers that turn together: gridlock-base.wav, gridlock-guitar.wav and gridlock-bass.wav, cut at the same points.
- crane: the matches too, every other evening, Feed the Crane, 8 bars in three layers: the drums, then guitar and synths, then the bass.
- meltdown: Rivalry Night and the finals, Meltdown Protocol, 8 bars in three layers: the drums, then guitar, synths and brass, then the bass.
- whistle, boiler: the teams walk in, No Whistle everywhere but in New Sheffield, which has The Iron Boiler. Half a second of lead, 9.2 s, the great blow, and
  what rings after it, already faded: whistle-walk-in.wav and boiler-walk-in.wav.
- menu: CAREER and the choice of the two clubs, No Whistle again, from another place in the song. A voice alone and the great blow, then 16 bars without the voice:
  whistle-menu-intro.wav and whistle-menu-loop.wav.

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
def menu():
    intro, loop = read('whistle-menu-intro'), read('whistle-menu-loop'); write([intro, loop, loop[:SR // 2]], 'No Whistle', 'whistle-menu'); print('loop from', len(intro), 'for', len(loop), 'samples')
def layers(song, title):
    for layer in ('base', 'guitar', 'bass'): loop = read(f'{song}-{layer}'); write([loop[-SR // 2:], loop, loop[:SR // 2]], title, f'{song}-{layer}'); print('loop from', SR // 2, 'for', len(loop), 'samples')
def walk_in(song, title): write([read(f'{song}-walk-in')], title, f'{song}-walk-in')
MAKE = {'cascade': cascade, 'gridlock': lambda: layers('gridlock', 'Gridlock'), 'crane': lambda: layers('crane', 'Feed the Crane'), 'meltdown': lambda: layers('meltdown', 'Meltdown Protocol'),
        'whistle': lambda: walk_in('whistle', 'No Whistle'), 'boiler': lambda: walk_in('boiler', 'The Iron Boiler'), 'menu': menu}
for name in sys.argv[2:] or MAKE: MAKE[name]()
