"""The sounds of The Assembly Hall, the game show of the Maniacs, in two versions that take turns: two sirens, two jingles, two tills. Marco kept them all on 2026-12-28.

    python tools/sounds/show.py <folder of the pieces cut from Meltdown Protocol> <drum stem of the song> <folder of the Mixkit files>

Writes to `public/sounds/`, and the second till to `public/lent/`. The sirens are the chord of Meltdown Protocol, as in every arena (goals.py), and the drums of the jingles are the real ones of the song; brass, bass, wheel and till are computed here.
Only the second till holds a sound of Mixkit, a bag of coins: `public/lent/` is never committed (see `lent.py`).
Needs numpy, scipy, soundfile and ffmpeg.
"""
import glob, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; OUT='public/sounds'; rng=np.random.default_rng(75); T=lambda sec: np.arange(int(sec*SR))/SR
F=lambda x,hz,k: sosfilt(butter(2,hz,k,fs=SR,output='sos'),x)
def read(p,at=0,sec=None): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(at),*(['-t',str(sec)] if sec else []),'-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
S=sf.read(f'{sys.argv[1]}/buzzer-2-meltdown.wav')[0].mean(1); S/=abs(S).max()
def bend(sec,*pts): t=T(sec); at=np.cumsum(2**(np.interp(t,[p[0] for p in pts],[p[1] for p in pts])/12)); n=len(S)-1; at=n-abs(at%(2*n)-n); return np.interp(at,np.arange(len(S)),S)
def env(y,a,r): t=T(len(y)/SR)[:len(y)]; return y*np.clip(t/a,0,1)*np.clip((t[-1]-t)/r,0,1)
def row(sec,*parts):
    o=np.zeros(int(sec*SR))
    for at,y in parts: i=int(at*SR); y=y[:max(0,len(o)-i)]; o[i:i+len(y)]+=y
    return o

# --- sirens: low, never shrill, the voice of the song
def reboot(sec):  # the power goes: the chord sinks and dies. A silence. Then it gets back up twice as fast as it fell, and holds
    a=bend(sec,(0,0),(.12,0),(.74,-17),(.92,-17),(1.23,4.5),(1.33,3),(sec,3)); g=np.interp(T(sec),[0,.01,.2,.74,.76,.92,1.0,1.23,sec],[0,.9,.8,.12,0,0,.35,1.1,1]); return F(env(a*g,.004,.35),2300,'low')
def fanfare(sec):  # a show that opens: short, short, then a long one higher up, that shakes like the bulbs
    b=lambda d,st: env(bend(d,(0,st-.7),(.04,st)),.006,.03); t=T(1.55); return F(row(sec,(0,b(.15,-7)),(.19,b(.15,-7)),(.38,b(.26,-2)),(.68,env(b(1.52,3)*(1+.22*np.sin(2*np.pi*8*t[:int(1.52*SR)])),.006,.45))),2300,'low')

# --- the band
def brass(notes,sec,hold=True):  # saws a hair apart behind a filter that opens on the attack, as lips do
    t=T(sec); o=np.zeros(len(t))
    for m in notes:
        f0=440*2**((m-69)/12)
        for c in (-7,0,6):
            f=f0*2**(c/1200)*(1-.03*np.exp(-t/.03))*(1+.004*np.sin(2*np.pi*5.2*t)*np.clip((t-.35)/.3,0,1)); ph=2*np.pi*np.cumsum(f)/SR; cut=1700+2600*np.exp(-t/.2)
            for k in range(1,20): o+=np.sin(k*ph+c)/k*np.exp(-(k*f0/cut)**2)
    return env(o,.012,.28 if hold else .04)/len(notes)
def bass(m,sec): t=T(sec); f=440*2**((m-69)/12); return env(sum(np.sin(2*np.pi*k*f*t)/k**1.2*np.exp(-t*k*1.6) for k in range(1,8)),.004,.06)
DR=sys.argv[2]; one=lambda at,sec: (lambda y: env(y/abs(y).max(),.001,.08))(read(DR,at-.005,sec)); KICK,SNARE,TOM=one(196.33,.3),one(158.71,.34),one(75.94,.3)
def ticks(times,k=1.0):  # the leather tongue of a prize wheel on its pegs
    def peg(v): t=T(.05); return v*(np.sin(2*np.pi*610*t)*np.exp(-t/.009)+.6*np.sin(2*np.pi*1130*t)*np.exp(-t/.005)+.5*F(rng.standard_normal(len(t)),[500,2200],'band')*np.exp(-t/.004))
    return [(at,k*peg(.7+.3*rng.random())) for at in times]
I=(45,52,57,61,64); IV=(50,57,62,66); VII=(43,50,55,59,62); TOPS=(45,52,57,61,64,69)
UP=1.15  # the colossus is on its feet: the last chord lands there (halls.ts)
def showband(sec):  # the band in the pit: three stabs, a roll, the last chord as it stands
    s=lambda n,d: brass(n,d,False); hits=[(0,s(I,.13)),(.19,s(I,.13)),(.38,s(IV,.3)),(.77,s(VII,.3)),(UP,brass(TOPS,1.5))]
    low=[(0,.8*bass(33,.18)),(.19,.8*bass(33,.18)),(.38,.8*bass(38,.36)),(.77,.8*bass(31,.36)),(UP,bass(33,1.4))]
    dr=[(0,.8*KICK),(.19,.5*SNARE),(.38,.8*KICK),(.58,.6*SNARE),(.77,.8*KICK)]+[(.77+i*.063,(.25+.09*i)*SNARE) for i in range(1,6)]+[(UP,KICK),(UP,.9*SNARE)]
    return F(row(sec,*hits,*low,*dr),6000,'low')
def wheel(sec):  # the wheel of prizes: it runs, it slows, one last peg, and the band says who won
    at,l,d=0.0,[],.034
    while at<UP-.1: l.append(at); at+=d; d*=1.115
    return F(row(sec,*ticks(l,1.2),(UP-.12,.0*KICK),(0,.35*env(sum(np.sin(2*np.pi*np.cumsum(f*(1+.35*T(UP)/UP))/SR) for f in (110,165)),.3,.03)),(UP,1.1*brass(TOPS,.16,False)),(UP+.2,1.2*brass(TOPS,1.35)),(UP,bass(33,.2)),(UP+.2,bass(33,1.3)),(UP,.9*KICK),(UP+.2,KICK),(UP+.2,.8*SNARE)),6000,'low')

# --- the till
def bell(f,sec): t=T(sec); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t/(sec*d)) for k,a,d in ((1,1,.3),(2.0,.35,.2),(2.76,.3,.12),(.5,.25,.35)))
def clunk(f,sec,v=1): t=T(sec); return v*(np.sin(2*np.pi*f*t*(1-.2*t/sec))*np.exp(-t/(sec*.2))+.7*F(rng.standard_normal(len(t)),[180,1500],'band')*np.exp(-t/(sec*.1)))
def coin(v): t=T(.16); f=1350*(1+.5*rng.random()); return v*sum(a*np.sin(2*np.pi*f*k*t+k)*np.exp(-t/d) for k,a,d in ((1,1,.035),(1.52,.6,.025),(2.31,.3,.014)))
def till(sec):  # an old one: the key, the crank, the bell, the drawer, and what falls in it
    return F(row(sec,(0,.6*clunk(190,.1)),*[(.09+i*.028,clunk(420,.03,.5)) for i in range(5)],(.26,.55*bell(880,1.1)),(.27,.55*clunk(110,.22)),(.27,.35*F(rng.standard_normal(int(.22*SR)),[250,1100],'band')*np.hanning(int(.22*SR))),(.5,.6*clunk(130,.18)),*[(.52+.75*rng.random()**1.4,coin(.22+.3*rng.random())) for _ in range(26)]),5200,'low')
def jackpot(sec,bag):  # the machine that pays: a clack, then coins, coins, coins in a steel tray
    o=[(0,.5*clunk(180,.12)),(.12,.4*clunk(120,.2))]
    for i in range(9):
        r=.72+.35*rng.random(); y=np.interp(np.arange(0,len(bag)-1,r),np.arange(len(bag)),bag); o.append((.14+i*.15+.05*rng.random(),y*(1.5-.1*i)))
    tray=row(sec,*[(.15+1.35*rng.random(),clunk(260+160*rng.random(),.07,.3)) for _ in range(16)]); return F(row(sec,*o),5200,'low')+tray

FILES={'siren-a':'siren-maniacs','siren-b':'on-air','jingle-a':'jingle-1','jingle-b':'jingle-2','till-a':'till','till-b':'../lent/mix-3187'}
def save(name,y,low=45):
    y=F(y,low,'high') if low else y; y=np.r_[y,np.zeros(int(.02*SR))]; y=np.tanh(y/max(.93,1e-9))*.93 if abs(y).max()>.93 else y; y=y*(.9/abs(y).max())
    P=abs(np.fft.rfft(y))**2; q=np.fft.rfftfreq(len(y),1/SR); sf.write(f'{OUT}/_.wav',y.astype('float32'),SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/_.wav','-ac','1','-b:a','56k',*([] if name=='till-b' else ['-metadata','comment=Made from the songs of Marco, with Suno']),f'{OUT}/{FILES[name]}.mp3'],check=True); os.remove(f'{OUT}/_.wav')
    print(f'{name:18}',round(len(y)/SR,2),'s','%<150/150-1500/>2000/>4000:',[round(100*P[(q>=a)&(q<z)].sum()/P.sum()) for a,z in ((0,150),(150,1500),(2000,24000),(4000,24000))])
os.makedirs('public/lent',exist_ok=True); bag=read(glob.glob(f'{sys.argv[3]}/*-3187.wav')[0]); bag/=abs(bag).max()
sirens={'siren-a':reboot(2.2),'siren-b':fanfare(2.2)}; jingles={'jingle-a':showband(2.7),'jingle-b':wheel(2.75)}; tills={'till-a':till(1.5),'till-b':jackpot(1.9,bag)}
for n,y in {**sirens,**jingles,**tills}.items(): save(n,y)
def alike(a,b): a,b=a-a.mean(),b-b.mean(); return a@b/np.sqrt((a@a)*(b@b)+1e-12)
def shape(y): w=SR//50; y=F(y,2300,'low'); n=int(2.0*SR); y=np.r_[y,np.zeros(max(0,n-len(y)))][:n]; return np.array([np.log10(1e-4+abs(np.fft.rfft(y[i:i+4096]*np.hanning(4096)))[4:120]) for i in range(0,n-4096,w)]).ravel()
others={os.path.basename(p)[6:-4]:shape(read(p)) for p in glob.glob('public/sounds/siren-*.mp3') if 'maniacs' not in p}
for n,y in sirens.items(): print(n,'nearest sirens',sorted(((round(float(alike(shape(y),o)),2),k) for k,o in others.items()),reverse=True)[:3])
print('two already in the game, at most',max(round(float(alike(a,b)),2) for i,a in others.items() for j,b in others.items() if i<j))
# Heard on paper: the loudness of each tenth of a second, in dB under its loudest
for n,y in {**sirens,**jingles,**tills}.items(): e=[np.sqrt((y[i:i+SR//10]**2).mean())+1e-6 for i in range(0,len(y)-SR//10,SR//10)]; print(n,[int(round(20*np.log10(v/max(e)))) for v in e])
