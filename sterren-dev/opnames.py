# Mengt de opnames van Kenney (CC0) tot sterren/klank/opnames.mp3 en schrijft sterren/opname.js erbij: één bestand voor alles, met een lijst waar elke klank begint.
# python3 sterren-dev/opnames.py [map met impact-sounds, rpg-audio en sci-fi-sounds]   Nodig: ffmpeg, numpy, scipy
# Pakketten: kenney.nl/assets/impact-sounds, /rpg-audio en /sci-fi-sounds. Gekozen door Thijmen op gehoor (1 januari 2027); stap_poeder, stap_zand, stap_ijs, neer en start bleven uitgerekend.
# Een recept: naam, waar, duur, lagen (bestand, sterkte, {r toonhoogte, t begin, d duur, a aanzet, lp/hp filter, k andere opname}) en bij hakken ook de lagen van de laatste klap.
import subprocess,json,glob,os,re,sys,numpy as np
from scipy.signal import butter,sosfilt
if len(sys.argv)<2:sys.exit('Geef de map met de pakketten van Kenney')
BR=sys.argv[1];D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');SR=44100
def laad(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float); i=np.argmax(abs(x)>.02*abs(x).max()); return x[max(0,i-60):]/abs(x).max()
def bron(p):
    l=sorted(sum([glob.glob(f'{BR}/{d}/**/{p}*.ogg',recursive=True) for d in('impact-sounds','rpg-audio','sci-fi-sounds')],[])); assert l,p; return l
def tempo(x,r): n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def filt(x,t,f): return sosfilt(butter(2,f,t,fs=SR,output='sos'),x)
def meng(lagen,i,duur):
    u=np.zeros(int(duur*SR))
    for L in lagen:
        p,g=L[0],L[1];o=L[2] if len(L)>2 else {}
        l=bron(p);x=tempo(laad(l[(i+o.get('k',0))%len(l)]),o.get('r',1))
        if 'lp' in o:x=filt(x,'low',o['lp'])
        if 'hp' in o:x=filt(x,'high',o['hp'])
        if 'd' in o:n=min(len(x),int(o['d']*SR));x=x[:n]*np.linspace(1,0,n)**1.5
        if 'a' in o:n=min(len(x),int(o['a']*SR));x=x.copy();x[:n]*=np.linspace(0,1,n)
        s=int(o.get('t',0)*SR);n=min(len(x),len(u)-s);u[s:s+n]+=x[:n]*g
    n=int(.04*SR);u[-n:]*=np.linspace(1,0,n);return u
F='footstep_'
R={
'stap_sneeuw':('Stap in sneeuw','Pluto',.7,[(F+'snow',1,{'r':.95})]),
'stap_metaal':('Stap op metaal','Psyche',.6,[(F+'concrete',1),('impactPlate_light',.6,{'r':.8,'d':.35})]),
'stap_glas':('Stap op glas','Glaswerelden',.6,[(F+'concrete',1,{'r':1.1}),('impactGlass_light',.4,{'d':.3})]),
'stap_slik':('Stap in slik','Titan',.7,[(F+'grass',.8,{'r':.7}),('slime_',.45,{'r':1.3,'d':.3})]),
'stap_korst':('Stap op korst','Io',.6,[(F+'concrete',1,{'r':.85}),(F+'snow',.3,{'r':.9,'t':.03})]),
'stap_zout':('Stap op zout','Zoutvlaktes',.6,[(F+'snow',1,{'r':1.25}),(F+'grass',.4)]),
'stap_mos':('Stap op mos','Levende werelden',.7,[(F+'grass',1,{'r':.8,'a':.04,'lp':1500}),(F+'carpet',.2,{'r':.9,'a':.03})]),
'stap_vloer':('Stap in de basis','Basisvloer',.6,[(F+'concrete',1,{'r':.95}),('impactPlate_light',.12,{'r':.6,'d':.2})]),
'hak_steen':('Steen hakken','Laatste klap breekt los',1.1,[('impactMining',1)],[('impactMining',1,{'r':.85}),('impactGeneric_light',.5,{'t':.09,'r':.8}),('impactGeneric_light',.4,{'t':.2,'k':2}),('impactGeneric_light',.3,{'t':.33,'k':3,'r':1.2})]),
'hak_ijs':('IJs hakken','Laatste klap breekt los',1.2,[('impactMining',.8,{'r':1.2}),('impactGlass_medium',.6,{'hp':500})],[('impactMining',.7),('impactGlass_heavy',.9,{'hp':500}),('impactGlass_light',.4,{'t':.15}),('impactGlass_light',.3,{'t':.28,'k':2})]),
'hak_metaal':('Metaal hakken','Laatste klap breekt los',1.2,[('impactMetal_medium',1),('impactMining',.35)],[('impactMetal_heavy',1),('impactMining',.4),('impactTin_medium',.35,{'t':.18}),('impactTin_medium',.25,{'t':.33,'k':2})]),
'hak_glas':('Kristal hakken','Laatste klap breekt los',1.2,[('impactGlass_medium',1,{'hp':500}),('impactMining',.15,{'r':1.3})],[('impactGlass_heavy',1,{'hp':500}),('impactGlass_medium',.5,{'t':.1}),('impactGlass_light',.5,{'t':.21}),('impactGlass_light',.4,{'t':.32,'k':3})]),
'bouw':('Bouwen','Basis',1.5,[('impactMetal_light',.6),('impactMetal_light',.6,{'t':.19,'k':1}),('impactMetal_light',.7,{'t':.38,'k':2}),('impactPlate_heavy',1,{'t':.66,'r':.9})]),
'zak':('Iets in je rugzak stoppen','Overal',.7,[('handleSmallLeather',1),('cloth1',.4,{'t':.02})]),
'klik':('Mechanische klik','Apparaten',.4,[('metalClick',.8,{'d':.3}),('metalLatch',.5,{'d':.3})]),
'landen':('De lander landt','Begin van een landing',3.6,[('thrusterFire',.5,{'r':.7,'a':.3}),('thrusterFire',.4,{'r':.6,'t':.7,'k':1,'a':.3}),('spaceEngineLow',.5,{'d':1.6}),('impactMetal_heavy',.55,{'t':1.5,'r':.5}),('impactSoft_heavy',1,{'t':1.5,'r':.6})]),
'barst':('Uitbarsting','Io, Enceladus',2.2,[('explosionCrunch',1,{'r':.8}),('lowFrequency_explosion',.6)]),
'dreun':('Zware dreun','Iets groots in de buurt',1.2,[('impactPunch_heavy',.7,{'r':.5}),('lowFrequency_explosion',.7,{'d':1.1}),('impactSoft_heavy',.6,{'r':.6})]),
}

# een telefoon haalt bijna niets onder 150 Hz: dat weghalen, anders slokt het de ruimte op. Daarna de hoogste pieken zacht ombuigen, zodat de klap even hard kan als de andere klanken
LAAG=butter(4,190,'high',fs=SR,output='sos')
def zacht(x):x=x/np.percentile(abs(x[abs(x)>abs(x).max()*.02]),97);return np.where(abs(x)<.7,x,np.sign(x)*(.7+.5*np.tanh((abs(x)-.7)/.5)))
AANTAL={'landen':1,'barst':3}   # verder overal vier uitvoeringen
uit=[np.zeros(int(.2*SR))];t=.2;lijst={};GAT=.2
for id,q in R.items():
    lijst[id]=[]
    for pp in range(len(q)-3):
        rij=[]
        for z in range(AANTAL.get(id,4)):
            x=sosfilt(LAAG,meng(q[3+pp],z,q[2]));x=zacht(x);e=np.flatnonzero(abs(x)>abs(x).max()*.004)[-1]+1;x=x[:min(len(x),e+int(.03*SR))].copy();n=int(.03*SR);x[-n:]*=np.linspace(1,0,n);x*=.89/abs(x).max()
            rij.append([round(t,3),round(len(x)/SR,3)]);uit+=[x,np.zeros(int(GAT*SR))];t=sum(map(len,uit))/SR
        lijst[id].append(rij)
os.makedirs(D+'/klank',exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-b:a','80k',D+'/klank/opnames.mp3'],input=np.concatenate(uit).astype(np.float32).tobytes(),check=True)
f=D+'/opname.js';s=open(f,encoding='utf-8').read();s,n=re.subn(r'const L = .*?; // LIJST','const L = '+json.dumps(lijst,separators=(',',':'))+'; // LIJST',s);assert n==1;open(f,'w',encoding='utf-8').write(s)
print(len(lijst),'klanken,',sum(len(r) for v in lijst.values() for r in v),'uitvoeringen,',round(t,1),'tellen,',os.path.getsize(D+'/klank/opnames.mp3')//1024,'KB')
