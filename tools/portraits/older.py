"""The second age of a face: folds, bags, a harder look, a scar, and a short beard for a man, on the painting of the same person when young.

The marks are drawn once, on a sheet of 600 x 744. FACE says where the eyes, the nose, the mouth and the chin of each build are on a painting of 864 x 1152, and the marks follow.
Used by bank.py. The shadows are a share of the colour of the skin, so that every skin takes them."""
import cv2,numpy as np
w,h=600,744
yy,xx=np.mgrid[0:h,0:w].astype(np.float32); bump=lambda cx,cy,sx,sy:np.exp(-((xx-cx)/sx)**2-((yy-cy)/sy)**2)
SCARS={'brow':[[(425,235),(440,270),(436,312)],[(438,375),(452,410),(446,446)]],'cheek':[[(385,470),(412,498),(446,512)]],'left':[[(150,232),(166,268),(160,306)],[(158,380),(166,420),(154,452)]],'lip':[[(382,515),(388,545),(372,572)]]}
# where it is on the drawing sheet, then on the painting (864 x 1152): height, left, right for the eyes, the foot of the nose, the corners of the mouth, the chin
SHEET=np.array([(344,175,406),(512,212,372),(575,215,372),(650,215,372)],np.float32)
FACE={k:np.array([(y/G+103.7,a/G+328.3,b/G+328.3) for y,a,b in v],np.float32) for G in [480/207.36] for k,v in {'heavy':[(213,185,297),(286,196,284),(328,190,291),(398,190,291)],'runner':[(263,185,290),(334,192,282),(372,190,288),(412,190,288)]}.items()}
FACE['woman']=np.array([(149+y*138/744,376+a*112/600,376+b*112/600) for y,a,b in SHEET],np.float32)
def line(y,a,b):
    """Straight between the marks, and on in the same direction past the first and the last."""
    o=np.interp(y,a,b); s0,s1=(b[1]-b[0])/(a[1]-a[0]),(b[-1]-b[-2])/(a[-1]-a[-2]); return np.where(y<a[0],b[0]+(y-a[0])*s0,np.where(y>a[-1],b[-1]+(y-a[-1])*s1,o))
def curve(p,n=60): p=np.array(p,np.float32); t=np.linspace(0,1,n)[:,None]; return (1-t)**2*p[0]+2*t*(1-t)*p[1]+t**2*p[2]
def stroke(lay,p,wd,a,peak=.35):
    c=curve(p); n=len(c); L=np.zeros((h*2,w*2),np.uint8)
    for i in range(n):
        u=i/(n-1); r=wd*((u/peak)**.7 if u<peak else ((1-u)/(1-peak))**.8); cv2.circle(L,(int(c[i][0]*2),int(c[i][1]*2)),max(0,int(round(r*1.55))),255,-1,cv2.LINE_AA)
    np.maximum(lay,cv2.resize(L,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255*a,out=lay)
def soft(lay,p,wd,a,s,dx=0,dy=0): t=np.zeros((h,w),np.float32); stroke(t,[(x+dx,y+dy) for x,y in p],wd,1,.5); lay+=cv2.GaussianBlur(t,(0,0),s)*a
def aged(im,body,scar):
    """The painting, some twelve seasons later. `scar`: one of SCARS."""
    beard=body!='woman'; k=1.05 if beard else 1.
    F=FACE[body]; y=np.arange(h,dtype=np.float32); q=np.clip(y,SHEET[0,0],SHEET[-1,0]); sl,sr=(np.interp(q,SHEET[:,0],SHEET[:,i]) for i in (1,2)); fy=line(y,SHEET[:,0],F[:,0]); fl,fr=(np.interp(q,SHEET[:,0],F[:,i]) for i in (1,2))
    mx=(fl[:,None]+(xx-sl[:,None])*((fr-fl)/(sr-sl))[:,None]).astype(np.float32); my=np.repeat(fy[:,None],w,1).astype(np.float32); face=cv2.remap(im,mx,my,cv2.INTER_CUBIC)
    dy=k*(6.5*bump(212,576,38,24)+6.5*bump(378,574,38,24)+7*bump(225,290,60,24)+7*bump(345,290,60,24)+6*bump(165,322,60,14)+6*bump(415,320,60,14)); dx=k*(5*bump(230,290,45,26)-5*bump(342,290,45,26))
    f=cv2.remap(face,xx-dx,yy-dy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    m=np.zeros((h,w),np.float32); cv2.fillPoly(m,[np.array([(82,235),(500,235),(512,400),(490,560),(400,730 if beard else 650),(190,730 if beard else 650),(108,560),(80,400)],np.int32)],1); v=f.max(2); hsv=cv2.cvtColor(f.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2HSV); skin=cv2.GaussianBlur(m*((hsv[...,0]<22)&(hsv[...,1]>45)&(v>75)),(0,0),1.6).astype(np.float32); m=cv2.GaussianBlur(m,(0,0),2)
    base=np.median(f[(skin>.9)],axis=0); g=f.mean(2,keepdims=True); wea=(f*.92+g*.08)*np.array([.98,.975,.985],np.float32); f=f*(1-skin[...,None])+wea*skin[...,None]
    shade,light,ink=(np.zeros((h,w),np.float32) for _ in range(3))
    for p,s in (([(230,496),(208,520),(200,560)],-1),([(354,496),(378,520),(387,558)],1)): soft(shade,p,12,.5,7,6*s,2); soft(light,p,7,.3,5,-11*s,-3); stroke(ink,p,3,.62)
    for p in ([(122,374),(172,402),(226,372)],[(360,372),(412,400),(462,368)]): soft(shade,p,10,.6,6,0,-5); soft(light,p,5,.35,4,0,8); stroke(ink,p,2.5,.6)
    for p in ([(100,352),(90,360),(84,374)],[(106,364),(98,376),(94,392)],[(486,342),(496,350),(502,364)],[(482,356),(490,368),(494,384)]): stroke(ink,p,2,.6)
    for p in ([(264,284),(271,298),(265,314)],[(313,283),(306,297),(311,313)]): soft(shade,p,7,.4,5); stroke(ink,p,2.1,.55)
    for p in ([(170,250),(230,241),(290,249)],[(330,248),(385,240),(440,250)]): stroke(ink,p,1.8,.45)
    for p in ([(126,440),(140,500),(172,552)],[(476,438),(458,500),(420,552)]): soft(shade,p,26,.42,15); stroke(ink,p,1.6,.28)
    for p in ([(210,590),(204,602),(208,618)],[(382,588),(388,600),(384,616)]): soft(shade,p,7,.35,5); stroke(ink,p,1.8,.42)
    f*=1-(np.clip(shade,0,.85)*skin*.62*k)[...,None]*np.array([1.12,.98,.72],np.float32); f+=(np.clip(light,0,1)*skin)[...,None]*base*.24
    if beard:
        rng=np.random.default_rng(3); b=np.zeros((h,w),np.float32); cv2.fillPoly(b,[np.array([(100,500),(165,545),(215,540),(262,528),(293,536),(325,528),(378,540),(425,545),(498,500),(478,585),(385,655),(200,655),(108,585)],np.int32)],1); b=cv2.GaussianBlur(b,(0,0),9); lip=np.zeros((h,w),np.float32); cv2.ellipse(lip,(293,585),(94,30),0,0,360,1,-1); b*=(1-cv2.GaussianBlur(lip,(0,0),6))*skin
        n=lambda: (lambda q:q/q.std())(cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),1.5))
        # the beard is that of his brows: what is there in place of dark hair says that he is blond
        z=np.zeros((h,w),np.uint8)
        for q in ([(110,285),(150,262),(245,295),(245,318),(140,292)],[(328,295),(440,258),(480,285),(440,290),(330,318)]): cv2.fillPoly(z,[np.array(q,np.int32)],1)
        blond=(z*(f.mean(2)<base.mean()*.5)).sum()/z.sum()<.12; tint=np.array([.55,.78,.92],np.float32) if blond else np.ones(3,np.float32)
        for a,c in ((b*.36,.72 if blond else .38),(b*np.clip(n()-.2,0,1)*.3,.5 if blond else .2)): f=f*(1-a[...,None])+base*tint*c*a[...,None]
        a=b*np.clip(n()-1.2,0,1)*.42; f=f*(1-a[...,None])+(base*.45+np.array([85,88,92],np.float32))*a[...,None]
    # grey hairs in the brows
    rng=np.random.default_rng(5); lum=f.mean(2); br=np.zeros((h,w),np.uint8)
    for q in ([(85,300),(145,262),(245,295),(245,318),(140,292)],[(328,295),(440,258),(500,290),(440,290),(330,318)]): cv2.fillPoly(br,[np.array(q,np.int32)],1)
    dark=cv2.GaussianBlur(br*(lum<base.mean()*.5).astype(np.float32),(0,0),1.3); L=np.zeros((h,w),np.float32)
    for _ in range(70):
        x,y=rng.integers(90,495),rng.integers(258,318)
        if dark[y,x]>.6: s=1 if x>290 else -1; stroke(L,[(x,y+6),(x+4*s,y),(x+11*s,y-5)],1.3,.55)
    f=f*(1-(L*dark)[...,None])+np.array([140,145,150],np.float32)*(L*dark)[...,None]
    for p in SCARS[scar]:
        q=np.zeros((h,w),np.float32); stroke(q,p,5,.75,.5); q*=m; f=f*(1-q[...,None])+np.clip(base*np.array([1.22,1.16,1.1],np.float32)+np.array([22,16,14],np.float32),0,240)*q[...,None]; e=np.zeros((h,w),np.float32); stroke(e,[(x+5,y+1) for x,y in p],2.2,.75,.5); e*=m; f=f*(1-e[...,None])+base*.3*e[...,None]
    i=(ink*m*np.clip(skin*2,0,1))[...,None]; f=f*(1-i)+base*np.array([.14,.18,.34],np.float32)*i
    # back on the painting, four points for one so that nothing jumps
    H,W=im.shape[:2]; d=(f.clip(0,255)-face.astype(np.float32))*np.clip(m*1.2,0,1)[...,None]; x0,x1,y0,y1=int(mx.min())-1,int(mx.max())+2,int(my.min())-1,int(my.max())+2; Y=(np.arange((y1-y0)*4,dtype=np.float32)+.5)/4+y0-.5; X=(np.arange((x1-x0)*4,dtype=np.float32)+.5)/4+x0-.5
    sy=line(Y,F[:,0],SHEET[:,0]); q=np.clip(sy,SHEET[0,0],SHEET[-1,0]); sl,sr=(np.interp(q,SHEET[:,0],SHEET[:,i]) for i in (1,2)); fl,fr=(np.interp(q,SHEET[:,0],F[:,i]) for i in (1,2)); sx=sl[:,None]+(X[None]-fl[:,None])*((sr-sl)/(fr-fl))[:,None]
    big=cv2.remap(d,sx.astype(np.float32),np.repeat(sy[:,None],len(X),1).astype(np.float32),cv2.INTER_LINEAR,borderValue=(0,0,0)); out=im.astype(np.float32); out[y0:y1,x0:x1]+=cv2.resize(big,(x1-x0,y1-y0),interpolation=cv2.INTER_AREA); return out.clip(0,255).astype(np.uint8)
