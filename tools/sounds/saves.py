"""Makes the two saves, the post and the wall (Marco, 2026-12-25: each one out of three tried in a match). The cannon of the tackle, smothered against a chest.
Held closes and stops; beaten away opens, and a breath leaves with the ball.
The post is a hollow steel tube that rings; the wall is bare concrete, and does not. Built from nothing.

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
def tube(sec,f,parts,beat=1.006): t=T(sec); return sum(a*(np.sin(2*np.pi*f*r*t)+.6*np.sin(2*np.pi*f*r*beat*t))*np.exp(-t/d) for r,a,d in parts)*np.clip(t/.003,0,1)
for name,low,y in (('stop',45,mix(.34,(0,1.1*cut(gun(1.15,1500),.12,.1)),(.002,.4*thud(.3,260,112,.03,.055)))),
               ('parry',45,mix(.6,(0,gun(1.25,2200)),(.002,.35*thud(.3,280,120,.03,.055)),(.06,.4*breath(.5,300,900,.06,.16)))),
               ('post',50,mix(1.3,(0,.55*tube(1.28,196,((1,1,.34),(2.76,.75,.22),(5.4,.35,.11)))),(0,.6*cut(gun(1.1,1800),.1,.09)),(0,.4*thud(.3,240,110,.03,.05)))),
               ('wall',50,mix(.26,(0,.75*thud(.25,250,105,.02,.045)),(0,.8*cut(gun(1.5,1300),.05,.06))))):
    y=F(y,low,'high'); y*=np.clip((len(y)-np.arange(len(y)))/(.05*SR),0,1); e=np.convolve(y*y,np.ones(2400)/2400,'same').max(); y=np.tanh(y*10**(-8/20)/np.sqrt(e)/.93)*.93
    sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-ar','24000','-b:a','48k',f'public/sounds/{name}.mp3'],check=True); os.remove('_.wav'); print(name,os.path.getsize(f'public/sounds/{name}.mp3'),'bytes')
