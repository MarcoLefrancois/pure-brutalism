"""Makes the siren of a goal, which also ends a period, in twelve voices, one for each arena, and the hit of the last five seconds (Marco, 2026-12-25). Both are cut from
Meltdown Protocol, which he made with Suno; the song and the pieces stay out of the repository.

    python tools/sounds/goals.py <folder of the pieces cut from the song> [only the names that start with this]

Give - instead of the folder when the pieces are lost: the siren of New Sheffield is the song's own chord, and the others are made from it. The hit is then left alone.

Needs numpy, scipy, soundfile and ffmpeg.
"""
import os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; F=lambda x,hz,k: sosfilt(butter(2,hz,k,fs=SR,output='sos'),x)
if sys.argv[1]=='-': S=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','public/sounds/siren-boilermen.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],check=True,capture_output=True).stdout,'<f4').astype(float); hit=None
else: S=sf.read(f'{sys.argv[1]}/buzzer-2-meltdown.wav')[0].mean(1); hit=sf.read(f'{sys.argv[1]}/frappe-2-meltdown.wav')[0].mean(1)
S/=abs(S).max()
def bend(sec,*pts):  # the chord read at a speed that moves: (second, semitones)
    t=np.arange(int(sec*SR))/SR; at=np.cumsum(2**(np.interp(t,[p[0] for p in pts],[p[1] for p in pts])/12)); n=len(S)-1; at=n-abs(at%(2*n)-n); return np.interp(at,np.arange(len(S)),S)
def env(y,a,r): t=np.arange(len(y))/SR; return y*np.clip(t/a,0,1)*np.clip((t[-1]-t)/r,0,1)
def row(sec,*parts):
    o=np.zeros(int(sec*SR))
    for at,y in parts: i=int(at*SR); y=y[:len(o)-i]; o[i:i+len(y)]+=y
    return o
def stroke(sec,st): y=env(bend(sec,(0,st+.8),(.05,st)),.006,.09); return y*(.55+.45*np.exp(-np.arange(len(y))/SR/.16))
def split(sec):  # one voice, then two that leave each other and hold
    up,down=(bend(sec,(0,0),(.55,0),(.8,k),(sec,k)) for k in (5,-7)); return F(env(.62*up+.62*down,.02,.35),2400,'low')
def passing(sec):
    t=np.arange(int(sec*SR))/SR; y=bend(sec,(0,1),(.75,1),(1.05,-5),(sec,-5.6)); return F(env(y,.03,.7),2600,'low')*np.interp(t,[0,.8,1.0,sec],[.45,1,.95,.3])
def boiling(sec):  # three jerks, each higher and cut short, a held breath, then two voices that slide off each other as it runs over
    a=bend(sec,(0,-9),(.2,-7),(.3,-4),(.5,-2),(.6,1),(.8,3),(1.0,7),(1.3,6),(sec,-6)); b=bend(sec,(0,-9),(1.0,7),(1.3,5),(sec,-1)); t=np.arange(int(sec*SR))/SR
    g=np.interp(t,[0,.02,.18,.22,.3,.33,.48,.52,.6,.63,.78,.82,1.0,1.03,sec],[0,.75,.6,0,0,.85,.7,0,0,.95,.8,0,0,1,1]); return F(env(a*g+b*.7*np.interp(t,[1.0,1.3],[0,1]),.01,.7),3000,'low')
def coughing(sec):  # an alarm that nobody mends: it coughs twice, gives up, then starts all at once and wavers as it holds
    t=np.arange(int(sec*SR))/SR; a=bend(sec,(0,-6),(.16,-12),(.34,-5),(.5,-13),(.72,-14),(.8,-3),(sec-.35,-3),(sec,-8)); wow=1+.16*np.sin(2*np.pi*6.5*t)*(t>.9)
    g=np.interp(t,[0,.015,.09,.17,.34,.355,.45,.56,.72,.76,sec],[0,.7,.45,0,0,.8,.5,0,0,1,1]); return F(env(a*g*wow,.004,.4),2100,'low')
def cranked(sec):  # a shelter's siren, turned by hand: each turn of the handle pushes it higher, then somebody lets go and it is cut dead
    t=np.arange(int(sec*SR))/SR; k=np.linspace(0,sec,60); climb=-17+18*(1-np.exp(-k/.62)); y=bend(sec,*zip(k,climb+.7*np.sin(2*np.pi*2.6*k)*np.exp(-k/1.4)))
    return F(env(y*(.8+.2*np.sin(2*np.pi*2.6*t-.9))*np.interp(t,[0,.9,sec],[.35,1,1]),.03,.012),2300,'low')
def swaying(sec):  # a weight that swings: one way, the other, each pass louder, then it strikes and is cut dead
    way=lambda a,b,k: env(bend(.56,(0,a),(.28,b),(.56,a)),.02,.05)*k*np.sin(np.pi*np.linspace(0,1,int(.56*SR)))**.8
    hit=env(bend(.82,(0,1.5),(.04,0),(.82,-.4)),.004,.02); return F(row(sec,(0,way(-12,-7,.62)),(.56,way(-9,-3,.85)),(1.18,hit)),2300,'low')
def winding(sec):  # the other one tried: three low notes, each louder, as a mass that gathers way, then the whole chord
    return F(row(sec,*((at,k*stroke(.36,st)) for at,st,k in ((0,-14,.45),(.38,-12,.62),(.76,-9,.8))),(1.14,env(bend(sec-1.14,(0,-1),(.06,0),(sec-1.14,0)),.008,.45))),2300,'low')
VOICES={
 'siren-boilermen':S,                                                                                   # as he chose it
 'siren-anvil':row(2.1,*((at,stroke(d,-5)) for at,d in ((0,.5),(.58,.5),(1.16,.9)))),                     # a hammer: three blows, low
 'siren-ironport':F(env(bend(2.3,(0,-10),(.25,-9),(1.7,-9),(2.3,-11)),.12,.45),1300,'low'),              # a foghorn: long, dark, it sinks at the end
 'siren-vespera':row(2.0,*((k*.4,env(bend(.41,(0,(-2,-5)[k%2])),.012,.02)) for k in range(5))),           # an alarm: two notes that turn
 'siren-valkyrion':env(bend(2.1,(0,-9),(.7,0),(1.5,0),(2.1,1.5)),.05,.3),                                 # a war horn: it climbs, then holds
 'siren-tarragona':row(2.0,*((at,stroke(d,-2)) for at,d in ((0,.17),(.22,.17),(.44,.34),(.88,1.1)))),     # the stand beating time: short, short, long, longer
 'siren-aetheris':split(2.1),                                                                            # the needle opens: one voice becomes two
 'siren-cinderfall':boiling(2.3),                                                                        # the pot fills by jerks, then runs over
 'siren-dusthaven':coughing(2.2),                                                                        # it coughs twice, then it starts
 'siren-oakhaven':cranked(2.3),                                                                         # turned by hand, cut dead
 'siren-rheinwerk':swaying(2.05),                                                                       # there, back, and the blow
 'siren-shinkuro':passing(2.1),                                                                          # a train that does not stop: it comes, it passes, the chord drops
}
def save(name,y,low):
    y=F(y,low,'high'); y*=.5/np.sqrt(np.convolve(y*y,np.ones(2400)/2400,'same').max()); y=np.tanh(y/.93)*.93
    P=abs(np.fft.rfft(y))**2; q=np.fft.rfftfreq(len(y),1/SR); b=[round(100*P[(q>=a)&(q<z)].sum()/P.sum()) for a,z in ((0,150),(150,1500),(2500,24000))]
    sf.write('_.wav',y.astype('float32'),SR); subprocess.run(['ffmpeg','-v','error','-y','-i','_.wav','-ac','1','-b:a','56k','-metadata','comment=Made from the songs of Marco, with Suno',f'public/sounds/{name}.mp3'],check=True); os.remove('_.wav'); print(name,round(len(y)/SR,1),'s',b,os.path.getsize(f'public/sounds/{name}.mp3')//1024,'KB')
only=sys.argv[2] if len(sys.argv)>2 else ''
for name,y in VOICES.items():
    if name.startswith(only): save(name,y,45)
if hit is not None and 'second'.startswith(only): save('second',hit,40)
