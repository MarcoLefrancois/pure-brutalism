"""Makes the sounds of `public/sounds`: the drums of the stand, the crowd, the foundry of Tarragona and the ball that trails.
Drums and voices are cut from the stems of two songs Marco made with Suno, which stay out of the repository; the last two are built here.

    python tools/sounds/make.py C:/git/projects/SpeedBall/reference/music

Needs numpy, scipy, soundfile and ffmpeg.
"""
import glob, os, struct, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, resample, resample_poly, sosfilt
SR=48000; M=sys.argv[1]+'/'; O='public/sounds/'; NOTE='Made from the songs of Marco, with Suno'; rng=np.random.default_rng(11)
C=M+'00-the-cascade/version-1/stems/'; T=M+'01b-meltdown-protocol/stems/'
def load(d,k,a=0,b=None): return sf.read(glob.glob(f'{d}*{k}.wav')[0],start=int(a*SR),stop=None if b is None else int(b*SR),dtype='float32')[0].mean(1)
def f(x,hz,kind,n=2): return sosfilt(butter(n,hz,kind,fs=SR,output='sos'),x)
def fade(x,a,r): x=x.copy(); na,nr=int(a*SR),int(r*SR); x[:na]*=np.linspace(0,1,na); x[-nr:]*=np.linspace(1,0,nr); return x
def room(x,sec=1.1,wet=.35):  # a big stone hall, dark
    n=int(sec*SR); ir=f(rng.standard_normal(n)*np.exp(-np.arange(n)/SR*6/sec),1800,'low'); ir/=np.sqrt((ir**2).sum()); N=len(x)+n; return np.pad(x,(0,n))+wet*np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)
def loop(make,sec,over=1.5):  # the end melts into the start, so that no seam is heard
    x=make(sec+over); n=int(over*SR); s=int(sec*SR); y=x[:s].copy(); g=np.linspace(0,1,n); y[:n]=y[:n]*np.sqrt(g)+x[s:s+n]*np.sqrt(1-g); return y
def level(x,rms): x=x*10**(rms/20)/np.sqrt((x**2).mean()); return x*min(1,.84/abs(x).max())
def loops(name,x,rate,rms):  # WAV: a compressed file would leave a hole where the loop closes
    d=(resample_poly(np.tile(level(x,rms),3),rate,SR)[len(x)*rate//SR:2*len(x)*rate//SR]*32767).astype('<i2').tobytes(); n=NOTE.encode(); n+=b'\0'*(2-len(n)%2); info=b'INFOICMT'+struct.pack('<I',len(n))+n
    body=b'WAVEfmt '+struct.pack('<IHHIIHH',16,1,1,rate,rate*2,2,16)+b'data'+struct.pack('<I',len(d))+d+b'LIST'+struct.pack('<I',len(info))+info; open(O+name+'.wav','wb').write(b'RIFF'+struct.pack('<I',len(body))+body); print(name,len(body)//1024,'KB')
def once(name,x,rms):
    x=fade(level(x,rms),.001,.3); sf.write('_.wav',x.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-b:a','96k','-metadata','comment='+NOTE,O+name+'.mp3'],check=True); os.remove('_.wav'); print(name,os.path.getsize(O+name+'.mp3')//1024,'KB')
# B: the stand drums. 1, the big drum of The Cascade playing the call of the Boilermen; 2, two bars played in Meltdown Protocol.
h=fade(load(C,'Drums',233.11,233.75),.002,.2); h/=abs(h).max(); h=h+.5*f(f(np.tanh(h*8),160,'high'),2200,'low')
o=np.zeros(int(3.3*SR))
for at,k,a in [(0,1,1),(.34,1,.75),(.51,1.32,.7),(.68,1,1),(1.19,1.32,.65),(1.36,1,1),(1.53,1.32,.75),(1.7,1,.85),(1.87,1.32,.9),(2.04,.88,1.35)]:
    for d in (0,.013,.027): w=resample(h,int(len(h)/(k*rng.uniform(.98,1.02))))*a*(.6 if d else 1); i=int((at+d)*SR); w=w[:len(o)-i]; o[i:i+len(w)]+=w
once('drums-1',room(o),-17)
once('drums-2',room(fade(load(T,'Drums',127.71,131.71)+load(T,'Percussion',127.71,131.71),.003,.1)),-17)
# C: thousands of crumbs of real voices. No crumb is long enough for a word, half of them run backwards.
v=[f(x,140,'high') for x in (load(C,'Lead Vocals'),load(C,'Backing Vocals'),load(T,'Lead Vocals'),load(T,'Backing Vocals'))]; spots=[]
for n,x in enumerate(v):
    w=SR//5; e=np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1)); spots+=[(n,i*w,e[i]) for i in np.where(e>.02)[0]]
print(len(spots),'miettes de voix disponibles')
def crowd(sec,per,lo,hi,dark):
    N=int(sec*SR); y=np.zeros(N+SR)
    for _ in range(int(sec*per)):
        n,i,e=spots[rng.integers(len(spots))]; L=int(rng.uniform(.14,.3)*SR); g=v[n][i:i+L]
        if len(g)<L: continue
        if rng.random()<.5: g=g[::-1]
        g=resample(g,int(L/rng.uniform(lo,hi))); g=g*np.hanning(len(g))/e*rng.uniform(.3,1); p=rng.integers(N); y[p:p+len(g)]+=g
    return f(y[:N],dark,'low')
C1=loop(lambda s:room(crowd(s,150,.55,.95,1500),1.4,.8)[:int(s*SR)],8); loops('crowd-calm',C1,12000,-20)
C2=loop(lambda s:room(crowd(s,260,.65,1.15,2600),1.2,.6)[:int(s*SR)],8); loops('crowd-lively',C2,16000,-20)
# D: La Fundicion. A furnace that breathes slowly, and now and then metal settling far away. No noise.
def forge(sec):
    t=np.arange(int(sec*SR))/SR; b=.6+.4*np.sin(2*np.pi*t/4-1.2); y=sum(a*np.sin(2*np.pi*hz*t+.6*np.sin(2*np.pi*r*t)) for hz,a,r in ((55,.5,.25),(82.5,.45,.5),(110.3,.5,.25),(165,.45,.5),(220.6,.32,.25),(330.4,.12,.5)))*b
    for at,hz in ((1.7,147),(5.6,110),(9.2,147)):
        if at<sec-2.5: i=int(at*SR); n=int(2.4*SR); u=np.arange(n)/SR; y[i:i+n]+=.22*np.minimum(1,u/.02)*np.exp(-u/.6)*(np.sin(2*np.pi*hz*u)+.5*np.sin(2*np.pi*hz*2.76*u))
    return y
loops('foundry',loop(lambda s:room(forge(s),1.5,.5)[:int(s*SR)],8),12000,-20)
# E: a ball that trails. A soft low murmur which turns with the ball; the game lets it die as the ball slows.
def murmur(sec):
    t=np.arange(int(sec*SR))/SR; n=f(f(rng.standard_normal(len(t)),70,'high'),240,'low',4); return (.55*n/abs(n).max()+.3*np.sin(2*np.pi*92*t))*(.72+.28*np.sin(2*np.pi*2*t))
loops('ball',loop(murmur,4,.5),12000,-20)
