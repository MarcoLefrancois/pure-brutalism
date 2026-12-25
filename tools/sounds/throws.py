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
# The shot: the same arm, wide open. It rises faster, sweeps higher, and the low body of the ball leaves with it. One file: the game varies its pitch.
L=int(.5*SR); t=np.arange(L)/SR
p=2*np.pi*np.cumsum(np.interp(t,[0,.05,.5],[85,185,48]))/SR
y=.75*air([(0,190),(.055,820),(.2,330),(.5,120)],2)/2.2*bump(.007,.055,.13)+.75*(np.sin(p)+.4*np.sin(2*p))*bump(.007,.052,.12)+.28*hiss(1.08)
y=np.tanh(y*2)*np.clip((L/SR-t)/.04,0,1); save('launch-1',y*.8/abs(y).max())
