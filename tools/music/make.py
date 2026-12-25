"""Makes the song of the title screen: The Cascade, version 1. It opens with its voice, then turns on 16 bars without one.
The file carries half a second of the loop again at its end, so that the silence a compressor adds falls outside the loop points (`LOOP` in `music.ts`).

    python tools/music/make.py <folder of the approved loops: cascade-title-intro.wav, cascade-title-loop.wav>

Needs numpy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
intro, SR = sf.read(f'{sys.argv[1]}/cascade-title-intro.wav'); loop, _ = sf.read(f'{sys.argv[1]}/cascade-title-loop.wav')
sf.write('_.wav', np.concatenate([intro, loop, loop[:SR // 2]]), SR, subtype='PCM_24')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '_.wav', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-metadata', 'title=The Cascade', '-metadata', 'comment=Made by Marco, with Suno', 'public/music/cascade.m4a'], check=True); os.remove('_.wav')
print('loop from', len(intro) / SR + .15, 'for', len(loop) / SR, 's,', os.path.getsize('public/music/cascade.m4a'), 'bytes')
