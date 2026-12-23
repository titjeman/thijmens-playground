# Maakt sterren/tex/wolk.webp: vier wolkenbollen (links de helling en holtes, rechts de dichtheid) en sterren/tex/dek.webp: een naadloze tegel van bovenaf.
# Alles berekend, geen foto's. python3 wolkplaat.py <uitmap>
import numpy as np,sys
from scipy.ndimage import map_coordinates,gaussian_filter
from PIL import Image
U=sys.argv[1];rng=np.random.default_rng(7)
def worley(n,c,s,dim=3):
    r=np.random.default_rng(s);p=r.random((c,)*dim+(dim,));g=(np.stack(np.meshgrid(*[np.arange(n)]*dim,indexing='ij'),-1)+.5)/n*c;i=np.floor(g).astype(int);m=np.full((n,)*dim,9.)
    for o in np.ndindex(*(3,)*dim):
        k=i+np.array(o)-1;q=p[tuple((k%c)[...,a] for a in range(dim))]+k-g;m=np.minimum(m,(q**2).sum(-1))
    return np.sqrt(np.maximum(0,1-m*1.15))
N=128;V=sum(a*worley(N,c,c) for c,a in[(4,.42),(8,.28),(16,.18),(32,.12)]);V=(V-V.min())/(V.max()-V.min())
S=512;ST=112;Z=np.linspace(1,-1,ST);yy,xx=np.meshgrid(np.linspace(1.08,-1.08,S),np.linspace(-1.08,1.08,S),indexing='ij');plaat=np.zeros((S*2,S*4,3))
def bollen(v): # een brede voet en hogere koppen, telkens kleinere bollen op de rand van grotere
    r=np.random.default_rng(40+v);B=[]
    for i in range(9):a=i*2.4;d=.52*np.sqrt((i+.3)/9);B.append([np.cos(a)*d*1.12,-.3+np.sin(a)*d*.45+r.random()*.08,np.sin(a*1.7)*.3,.3+r.random()*.12])
    for i in range(6):B.append([(r.random()-.5)*[.55,.8,.4,.7][v],[.16,.06,.24,.1][v]+r.random()*.2,(r.random()-.5)*.4,.27+r.random()*.13])
    for i in range(60):
        b=B[r.integers(0,15)];a=r.random()*7;e=(r.random()-.3)*1.7;q=b[3]*(.3+.3*r.random());B.append([b[0]+np.cos(a)*np.cos(e)*b[3]*.86,b[1]+np.sin(e)*b[3]*.86,b[2]+np.sin(a)*np.cos(e)*b[3]*.86,q])
    return[b for b in B if np.hypot(b[0],b[1])+b[3]<.95]
for v in range(4 if len(sys.argv)<3 else 0):
    B=bollen(v)
    def veld(x,y,z):
        d=np.full(x.shape,-9.)
        for a,b,c,r in B:d=np.maximum(d,1-np.sqrt((x-a)**2+(y-b)**2+(z-c)**2)/r) if False else np.maximum(d,(r-np.sqrt((x-a)**2+(y-b)**2+(z-c)**2)))
        n=map_coordinates(V,[((x*.62+v*.37)%1)*N,((y*.62+v*.21)%1)*N,((z*.62+v*.53)%1)*N],order=1,mode='grid-wrap');n2=map_coordinates(V,[((x*2.1+v*.7)%1)*N,((y*2.1)%1)*N,((z*2.1)%1)*N],order=1,mode='grid-wrap')
        n3=map_coordinates(V,[((x*5.3+v*.2)%1)*N,((y*5.3)%1)*N,((z*5.3)%1)*N],order=1,mode='grid-wrap');return d-(1-n)*.3-(1-n2)*.13-(1-n3)*.05+.14
    T=np.ones((S,S));H=np.zeros((S,S));W=np.zeros((S,S));dz=2/ST
    for z in Z:
        d=np.clip(veld(xx,yy,np.full_like(xx,z))*11,0,1);a=1-np.exp(-d*dz*30);w=T*a;H+=w*z;W+=w;T*=1-a
    A=1-T;zz=H/np.maximum(W,1e-3);zv=gaussian_filter(H,18)/np.maximum(gaussian_filter(W,18),1e-4);zz=np.where(A>.05,zz,zv);e=.018
    G=[veld(xx+dx,yy+dy,zz+dq)-veld(xx-dx,yy-dy,zz-dq) for dx,dy,dq in[(e,0,0),(0,e,0),(0,0,e)]];n=-np.stack(G,-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-6
    zs=gaussian_filter(zz*A,14)/np.maximum(gaussian_filter(A,14),1e-3);zm=gaussian_filter(zz*A,5)/np.maximum(gaussian_filter(A,5),1e-3)
    # grote vorm: helling van het vervaagde reliëf, gemengd met de fijne
    gx=np.gradient(zs,axis=1)*S/2.16;gy=-np.gradient(zs,axis=0)*S/2.16;b=np.stack([-gx,-gy,np.ones_like(gx)],-1);b/=np.linalg.norm(b,axis=-1,keepdims=True);n=n*.55+b*.6;n/=np.linalg.norm(n,axis=-1,keepdims=True)
    ao=np.clip(.62+(zz-zs)*2.3+(zz-zm)*2.6,0,1)
    x0=(v%2)*S;y0=(v//2)*S;plaat[y0:y0+S,x0:x0+S]=np.stack([n[...,0]*.5+.5,n[...,1]*.5+.5,ao],-1);rand=np.clip((1.06-np.maximum(abs(xx),abs(yy)))/.1,0,1);plaat[y0:y0+S,x0+2*S:x0+3*S]=(A*rand)[...,None];print(v,A.mean())
if len(sys.argv)<3:Image.fromarray((np.clip(plaat,0,1)*255).astype('uint8')).resize((1792,896),Image.LANCZOS).save(U+'/wolk.webp',quality=76,method=6)
# de tegel van bovenaf: een veld vol bollen, op dezelfde manier opgeruwd als de wolken. Alleen deze: python3 wolkplaat.py <uitmap> dek
M=512;g=(np.arange(M)+.5)/M;x,y=np.meshgrid(g,g);h=np.zeros((M,M));r_=np.random.default_rng(3)
def bol(a,b,z,r):
    dx=(x-a+.5)%1-.5;dy=(y-b+.5)%1-.5;q=r*r-dx*dx-dy*dy;np.maximum(h,np.where(q>0,z+np.sqrt(np.maximum(q,0)),0),out=h)
B=[]
for i in range(34):a,b,r=r_.random(),r_.random(),.1+r_.random()**2*.13;B.append((a,b,r));bol(a,b,-.02,r)
for i in range(620):
    a,b,r=B[r_.integers(0,34)];q=r*(.14+.3*r_.random());t=r_.random()*7;d=r*np.sqrt(r_.random())*1.02;bol(a+np.cos(t)*d,b+np.sin(t)*d,-.02+np.sqrt(max(0,r*r-d*d))*.94-q*.35,q)
sm=lambda f,k:map_coordinates(V,[(x*k%1)*N,(y*k%1)*N,(f*k%1)*N],order=1,mode='grid-wrap');h=h+.045*sm(h,3)+.018*sm(h,8)
w=lambda f,k:gaussian_filter(f,k,mode='wrap');G=lambda f:((np.roll(f,1,1)-np.roll(f,-1,1))*M*.5,(np.roll(f,1,0)-np.roll(f,-1,0))*M*.5);a,b=G(w(h,1.2)),G(w(h,7));nx=a[0]*.45+b[0]*.75;ny=a[1]*.45+b[1]*.75;l=np.sqrt(nx**2+ny**2+1)
D=np.stack([nx/l*.5+.5,ny/l*.5+.5,np.clip(.5+(h-w(h,16))*7+(h-w(h,5))*9,0,1)],-1);Image.fromarray((np.clip(D,0,1)*255).astype('uint8')).save(U+'/dek.webp',quality=80,method=6)
