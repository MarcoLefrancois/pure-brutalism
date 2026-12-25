"""Makes the throws of `public/sounds`, built from nothing: a hydraulic arm lets a steel sphere go. A tight low breath, a brief
magnetic hiss, no snap and no blow (Marco, 2026-12-25). Run from the repository: `python tools/sounds/throws.py`. Needs numpy and scipy.
"""
import struct, numpy as np
from scipy.signal import resample_poly
SR=48000; OUT=24000; O='public/sounds/'; rng=np.random.default_rng(8); L=int(.42*SR); t=np.arange(L)/SR
def air(pts,q):
    fr=np.exp(np.interp(t,[p[0] for p in pts],np.log([p[1] for p in pts]))); x=rng.standard_normal(L)
    for _ in range(2):
        lo=band=0.; y=np.empty(L)
        for i,w in enumerate(2*np.sin(np.pi*fr/SR)): hi=x[i]-lo-band/q; band+=w*hi; lo+=w*band; y[i]=band
        x=y/np.sqrt((y**2).mean())
    return x
def bump(a,peak,fall): u=np.clip(t-a,0,None); return np.sin(np.pi/2*np.clip(u/peak,0,1))**2*np.exp(-(np.clip(u-peak,0,None)/fall)**1.4)
def whoosh(v): p=2*np.pi*np.cumsum(np.interp(t,[0,.07,.42],[70,150*v,62]))/SR; return .55*air([(0,140*v),(.075,420*v),(.42,130*v)],2.4)/2.2*bump(.008,.065,.10)+.5*(np.sin(p)+.35*np.sin(2*p))*bump(.008,.055,.075)
def hiss(v):  # a coil that lets the steel go: a high band riding on a falling electric tone
    p=2*np.pi*np.cumsum(np.interp(t,[0,.42],[3900*v,2500*v]))/SR; return (.6*air([(0,6200*v),(.42,4200*v)],3)/2.2+.4*np.sin(p+1.6*np.sin(2*np.pi*120*t)))*bump(.05,.03,.055)
def save(name,y):
    d=(resample_poly(y,OUT,SR)*32767).astype('<i2').tobytes(); b=b'WAVEfmt '+struct.pack('<IHHIIHH',16,1,1,OUT,OUT*2,2,16)+b'data'+struct.pack('<I',len(d))+d
    open(O+name+'.wav','wb').write(b'RIFF'+struct.pack('<I',len(b))+b); print(name,len(b)//1024,'KB')
for name,(b,c) in {'sweep':(1,.1),'magnet':(.9,.3)}.items():
    for k in range(3):
        v=rng.uniform(.95,1.05); y=np.tanh((b*whoosh(v)+c*hiss(v))*1.3)*np.clip((L/SR-t)/.03,0,1); save(f'{name}-{k+1}',y*.6/abs(y).max())
# The shot: the pass, slower and lower, a great mass set in motion (Marco, 2026-12-25). One file: the game varies its pitch. Nothing of it is above 6 kHz.
OUT=12000; rng=np.random.default_rng(21); L=int(.62*SR); t=np.arange(L)/SR; p=2*np.pi*np.cumsum(np.interp(t,[0,.09,.62],[62,132,40]))/SR
y=.5*air([(0,110),(.1,360),(.62,95)],2)/2.2*bump(.008,.09,.17)+.8*(np.sin(p)+.45*np.sin(2*p)+.15*np.sin(3*p))*bump(.008,.08,.16)
y=np.tanh(y*1.6)*np.clip((L/SR-t)/.05,0,1); save('launch-1',y*10**(-9/20)/np.sqrt(np.convolve(y*y,np.ones(2400)/2400,'same').max()))
# The lob: a pass that goes up. The breath and the tone climb with the ball, and fade at the top (Marco, 2026-12-25).
OUT=10000; rng=np.random.default_rng(34); L=int(.5*SR); t=np.arange(L)/SR; p=2*np.pi*np.cumsum(np.interp(t,[0,.5],[85,230]))/SR
y=.6*air([(0,170),(.18,420),(.5,1150)],2.4)/2.2*bump(.008,.15,.17)+.4*(np.sin(p)+.35*np.sin(2*p))*bump(.008,.12,.14)
y=np.tanh(y*1.3)*np.clip((L/SR-t)/.08,0,1); save('loft-1',y*.6/abs(y).max())
