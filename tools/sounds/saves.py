"""Makes the two saves (Marco, 2026-12-25: the wall, out of three tried in a match). The cannon of the tackle, smothered against a chest.
Held closes and stops; beaten away opens, and a breath leaves with the ball. Built from nothing.

    python tools/sounds/saves.py <the cannon: cast('shot') of foundry.ts, raw 32-bit floats at 48 kHz>

Needs numpy, scipy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample
SR=48000; rng=np.random.default_rng(12); c=np.fromfile(sys.argv[1],'<f4'); c/=abs(c).max()
F=lambda x,hz,k,n=2: sosfilt(butter(n,hz,k,fs=SR,output='sos'),x)
T=lambda s: np.arange(int(s*SR))/SR
def mix(sec,*parts):
    o=np.zeros(int(sec*SR))
    for at,y in parts: i=int(at*SR); y=y[:max(0,len(o)-i)]; o[i:i+len(y)]+=y
    return o
def thud(sec,a,b,fall,tau,soft=.003): t=T(sec); return np.sin(2*np.pi*np.cumsum(b+(a-b)*np.exp(-t/fall))/SR)*np.exp(-t/tau)*np.clip(t/soft,0,1)
def breath(sec,f0,f1,peak,fall):
    t=T(sec); n=rng.standard_normal(len(t)); u=t/sec; y=(1-u)*F(n,[f0*.7,f0*1.4],'band')*(f1/f0)**.5+u*F(n,[f1*.7,f1*1.4],'band'); return y/abs(y).max()*np.sin(np.pi/2*np.clip(t/peak,0,1))**2*np.exp(-(np.clip(t-peak,0,None)/fall)**1.5)
gun=lambda r,top: F(resample(c,int(len(c)/r)),top,'low')
def cut(y,at,r): t=np.arange(len(y))/SR; return y*np.clip((at+r-t)/r,0,1)
for name,y in (('stop',mix(.34,(0,1.1*cut(gun(1.15,1500),.12,.1)),(.002,.4*thud(.3,260,112,.03,.055)))),
               ('parry',mix(.6,(0,gun(1.25,2200)),(.002,.35*thud(.3,280,120,.03,.055)),(.06,.4*breath(.5,300,900,.06,.16))))):
    y=F(y,45,'high'); y*=np.clip((len(y)-np.arange(len(y)))/(.05*SR),0,1); e=np.convolve(y*y,np.ones(2400)/2400,'same').max(); y=np.tanh(y*10**(-8/20)/np.sqrt(e)/.93)*.93
    sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-ar','24000','-b:a','48k',f'public/sounds/{name}.mp3'],check=True); os.remove('_.wav'); print(name,os.path.getsize(f'public/sounds/{name}.mp3'),'bytes')
