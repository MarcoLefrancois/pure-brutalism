"""Makes the two goals, the count of the last five seconds and the end of a period (Marco, 2026-12-25). For us, a hit and a held chord of
Meltdown Protocol, which he made with Suno; against us, the cannon of the tackle and a low horn, built from nothing.

    python tools/sounds/goals.py <folder of the pieces cut from the song> <the cannon: cast('shot') of foundry.ts, raw 32-bit floats at 48 kHz>

Needs numpy, scipy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample
SR=48000; O='public/sounds/'; S=sys.argv[1]+'/'; NOTE='Made from the songs of Marco, with Suno'; rng=np.random.default_rng(5)
c=np.fromfile(sys.argv[2],'<f4'); c/=abs(c).max()
F=lambda x,hz,k,n=2: sosfilt(butter(n,hz,k,fs=SR,output='sos'),x)
T=lambda s: np.arange(int(s*SR))/SR
def pitch(x,r): return resample(x,int(len(x)/r))
def mix(sec,*parts):
    o=np.zeros(int(sec*SR))
    for at,y in parts: i=int(at*SR); y=y[:max(0,len(o)-i)]; o[i:i+len(y)]+=y
    return o
def shape(t,a,r): return np.clip(t/a,0,1)**1.5*np.clip((t[-1]-t)/r,0,1)**1.5
def horn(sec,notes,a=.05,r=.35,top=1100,bend=0):   # a ship's horn: many soft harmonics, breath, no edge
    t=T(sec); y=np.zeros(len(t))
    for hz in notes:
        for det in (1,1.004,.9965): ph=2*np.pi*np.cumsum(hz*det*(1+bend*np.exp(-t/.12)))/SR; y+=sum(np.sin(k*ph)/k**.55 for k in range(1,9))
    y=F(y/abs(y).max(),top,'low')+.05*F(rng.standard_normal(len(t)),[200,900],'band'); return y/abs(y).max()*shape(t,a,r)
def level(y,db,peak=.93):  # loudest 50 ms at db, soft ceiling
    e=np.convolve(y*y,np.ones(2400)/2400,'same').max(); y=y*10**(db/20)/np.sqrt(e); return np.tanh(y/peak)*peak
def mono(n): x,_=sf.read(S+n+'.wav'); return x.mean(1)
big=.9*pitch(c,.62)+0; low=mix(1.4,(0,big),(.004,.7*pitch(c,.4)))
bz=mono('buzzer-2-meltdown'); hit=mono('frappe-2-meltdown'); bz/=abs(bz).max(); hit/=abs(hit).max()
fade=lambda y,r: y*np.clip((len(y)-np.arange(len(y)))/(r*SR),0,1)
theirs=mix(2.7,(0,low*1.2),(.17,1.15*horn(2.3,(73.4,110,146.8),r=.9,bend=-.06)))
ours=mix(2.6,(0,pitch(hit,.84)*1.1),(0,.5*low),(.2,.85*fade(bz,.5)))
for name,y,note in (('goal-ours',F(ours,35,'high'),NOTE),('goal-theirs',F(theirs,35,'high'),'Built from nothing'),('buzzer',F(bz,45,'high'),NOTE),('second',F(hit,40,'high'),NOTE)):
    y=level(y,-6); sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-b:a','64k','-metadata','comment='+note,O+name+'.mp3'],check=True); os.remove('_.wav'); print(name,os.path.getsize(O+name+'.mp3')//1024,'KB')
