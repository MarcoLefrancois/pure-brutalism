"""Makes the breaker, the pylon, its fall and the overload that appears (Marco, 2026-12-25: each one out of three, tried in a match).
The breaker is a diesel generator that gains a level each time (`gen1` to `gen3`, 1). The pylon is a pillar of stone and iron (`pillar`, 2); at the third
hit it breaks first, then its blocks roll (`fall`, 1). An overload draws the air in, then lands (`up`, 3). The versions not chosen stay here: the rubble falls
at random, and in the same way only if everything is drawn in the same order. Built from nothing.

    python tools/sounds/arena.py <the cannon: cast('shot') of foundry.ts, raw 32-bit floats at 48 kHz>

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
def hum(sec,pts,mod=1.6): t=T(sec); p=2*np.pi*np.cumsum(np.interp(t,[q[0] for q in pts],[q[1] for q in pts]))/SR; return np.sin(p+mod*np.sin(p*.5))+.35*np.sin(2*p)
def bell(sec,parts): t=T(sec); return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for f,a,d in parts)*np.clip(t/.004,0,1)
gun=lambda r,top: F(resample(c,int(len(c)/r)),top,'low')
def cut(y,at,r): t=np.arange(len(y))/SR; return y*np.clip((at+r-t)/r,0,1)

def tube(sec,f,parts,beat=1.006): t=T(sec); return sum(a*(np.sin(2*np.pi*f*r*t)+.6*np.sin(2*np.pi*f*r*beat*t))*np.exp(-t/d) for r,a,d in parts)*np.clip(t/.003,0,1)
pitch=lambda y,r: resample(y,int(len(y)/r))
soft=lambda y,a: y*np.clip(np.arange(len(y))/SR/a,0,1)
def drone(sec,notes,rise,fall): t=T(sec); return sum(np.sin(2*np.pi*n*t+.9*np.sin(2*np.pi*n*.5*t))+.35*np.sin(4*np.pi*n*t) for n in notes)/len(notes)*np.sin(np.pi/2*np.clip(t/rise,0,1))**2*np.exp(-(np.clip(t-rise,0,None)/fall)**1.5)
def engine(sec,f0,f1,rise,kind,hold):
    t=T(sec); u=np.clip(t/rise,0,1); f=f0*(f1/f0)**(u*u*(3-2*u)); p=2*np.pi*np.cumsum(f)/SR
    if kind==1: y=sum(np.sin(h*p+h*h)/h**.8 for h in range(1,9))*(.35+.65*np.clip(np.cos(p/2),0,1)**1.5)
    elif kind==2: y=np.sin(p)+.7*np.sin(2*p)+.45*np.sin(3.01*p)+.25*np.sin(4.02*p)
    else: y=np.tanh(2.2*np.sin(p)+1.1*np.sin(2*p))*(.7+.3*np.cos(2*np.pi*np.cumsum(9+9*u)/SR))
    return F(y,1500,'low')*(.35+.65*u)*np.clip(t/.03,0,1)*np.exp(-(np.clip(t-rise-hold,0,None)/.22)**2)
S={}
base={1:62,2:98,3:112}
for k in (1,2,3):
    b=base[k]; clunk=cut(gun(1.0,1500),.1,.09)
    S['gen1',k]=mix(1.0,(0,.8*clunk),(.04,.55*engine(.95,b*.55,b,.38,k,.12)))
    S['gen2',k]=mix(1.15,(0,.8*clunk),(.04,.6*engine(1.1,b,b*1.55,.42,k,.2)))
    S['gen3',k]=mix(2.0,(0,.7*clunk),(.04,.6*engine(1.95,b*1.55,b*2.6,.62,k,.65)),(.64,cut(gun(.68,1300),.35,.22)),(.64,.6*thud(.5,190,65,.05,.13)))
bar=((1,1,.5),(1.52,.8,.42),(2.31,.6,.3),(3.47,.4,.2),(5.1,.2,.1))
stone=lambda s,lo=250,hi=90: thud(s,lo,hi,.04,.09)
P={1: mix(1.6,(0,.9*stone(.5,210,70)),(0,.5*tube(1.55,104,bar,1.005))),
   2: mix(1.2,(0,cut(gun(.78,1400),.3,.2)),(0,.5*tube(1.15,147,((1,1,.26),(1.41,.8,.22),(2.27,.5,.15),(3.6,.25,.08)),1.009)),(.05,.3*breath(.6,420,180,.05,.18))),
   3: mix(1.9,(0,.8*stone(.5,180,62)),(0,.55*soft(tube(1.85,82,((1,.9,.6),(1.99,1,.6),(2.74,.8,.48),(3.76,.55,.36),(4.9,.3,.2)),1.007),.02)))}
for k,b in P.items(): S['pillar',k]=b
block=lambda f: thud(.3,f*2,f,.03,.06)
rubble=lambda at,n,gap,lev: [(at+i*gap+.05*rng.random(),lev*.86**i*block(rng.uniform(70,130))) for i in range(n)]
crack=mix(.9,(0,1.2*cut(gun(.6,2200),.45,.3)),(0,.9*thud(.6,160,42,.06,.2)))
S['fall',1]=mix(2.1,(0,crack),(.08,.5*breath(1.8,600,110,.1,.7)),*rubble(.22,13,.12,.75))
S['fall',2]=mix(1.9,(0,.9*crack),(.08,.45*soft(engine(.6,150,62,.5,1,.05),.05)),(.58,1.1*thud(.8,150,38,.07,.24)),(.58,.9*cut(gun(.55,1100),.4,.25)),*rubble(.78,6,.14,.5))
S['fall',3]=mix(2.0,(0,crack),(0,.45*pitch(tube(1.3,165,bar,1.013),.75)),*[(a,.4*tube(.6,f,((1,1,.14),(2.3,.5,.08)),1.01)) for a,f in ((.3,175),(.52,139),(.8,117))],*rubble(.28,9,.15,.6))
S['up',1]=mix(1.2,(0,.55*engine(.75,48,74,.6,1,.05)),(0,.35*breath(.7,160,420,.4,.15)),(.68,cut(gun(.8,1300),.2,.15)),(.68,.5*thud(.4,190,75,.04,.09)))
horn=lambda s,f: F(np.tanh(1.8*sum(np.sin(2*np.pi*f*r*T(s)) for r in (1,1.006,1.5))),700,'low')*np.clip(T(s)/.04,0,1)*np.clip((s-T(s))/.12,0,1)
S['up',2]=mix(1.0,(0,.6*horn(.34,139)),(.42,.75*horn(.5,139)))
t=T(.8); S['up',3]=mix(1.2,(0,.7*breath(.8,140,900,.78,.02)),(0,.5*engine(.8,55,165,.78,2,0)*(t/.8)**2),(.8,.9*thud(.38,220,70,.03,.08)))
for name,pick in (('one',('gen1',1)),('two',('gen2',1)),('three',('gen3',1)),('pylon',('pillar',2)),('crumble',('fall',1)),('prize',('up',3))):
    y=F(S[pick],50,'high'); y*=np.clip((len(y)-np.arange(len(y)))/(.06*SR),0,1); e=np.convolve(y*y,np.ones(2400)/2400,'same').max(); y=np.tanh(y*10**(-8/20)/np.sqrt(e)/.93)*.93
    sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-ar','24000','-b:a','48k',f'public/sounds/{name}.mp3'],check=True); os.remove('_.wav'); print(name,os.path.getsize(f'public/sounds/{name}.mp3'),'bytes')
