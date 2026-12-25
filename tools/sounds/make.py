"""Cuts the sounds of `public/sounds` from the stems of Meltdown Protocol, a song Marco made with Suno.

    python tools/sounds/make.py C:/git/projects/SpeedBall/reference/music/01b-meltdown-protocol/stems

The stems stay out of the repository. Needs numpy, scipy and soundfile.
"""
import glob, struct, sys, numpy as np, soundfile as sf
from scipy.signal import butter, resample_poly, sosfilt
SR, OUT = 48000, 24000
def load(k):
    x, sr = sf.read(glob.glob(f'{sys.argv[1]}/*{k}.wav')[0], dtype='float32'); assert sr == SR; return x.mean(1)
def band(x, f, kind): return sosfilt(butter(2, f, kind, fs=SR, output='sos'), x)
def cut(x, t, sec, a, r):
    y = x[int(t * SR):int((t + sec) * SR)].copy(); na, nr = int(a * SR), int(r * SR); y[:na] *= np.linspace(0, 1, na); y[-nr:] *= np.linspace(1, 0, nr); return y
def norm(y, rms): return np.tanh(y * 10 ** (rms / 20) / np.sqrt((y ** 2).mean()) * 1.1) / np.tanh(1.1)
def soft(y): return band(band(y, 1500, 'low'), 2200, 'low')  # after the drive, which adds top end of its own
def save(name, y):
    y = resample_poly(y, 1, 2); n = OUT // 100; y[-n:] *= np.linspace(1, 0, n); y *= 10 ** (-1.5 / 20) / abs(y).max(); d = (y * 32767).astype('<i2').tobytes()
    note = b'Cut from Meltdown Protocol, made with Suno by Marco'; note += b'\0' * (2 - len(note) % 2)
    info = b'INFO' + b'ICMT' + struct.pack('<I', len(note)) + note
    body = b'WAVE' + b'fmt ' + struct.pack('<IHHIIHH', 16, 1, 1, OUT, OUT * 2, 2, 16) + b'data' + struct.pack('<I', len(d)) + d + b'LIST' + struct.pack('<I', len(info)) + info
    open(f'public/sounds/{name}.wav', 'wb').write(b'RIFF' + struct.pack('<I', len(body)) + body); print(name, f'{len(y) / OUT:.2f} s, {len(body) // 1024} KB')
# A chord the guitar and the bass hold: no top end, starts at once, stops dead.
save('buzzer', soft(norm(band(cut(band(load('Guitar'), 110, 'high') + .35 * band(load('Bass'), 60, 'high'), 73.70, 1.7, .006, .012), 2200, 'low'), -14)))
# The last blow of the song, and a driven copy of it that a phone speaker can play.
x = cut(load('Drums') + load('Percussion') + load('Other'), 246.70, .75, .002, .15); x /= abs(x).max()
save('second', norm(x + .55 * band(band(np.tanh(x * 9), 170, 'high'), 2400, 'low'), -15))
