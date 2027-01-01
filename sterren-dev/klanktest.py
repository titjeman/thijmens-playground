# Rekent elke klank van jagers, dieren en landschap uit zonder luidspreker, bewaart ze als wav en meet ze. python3 klanktest.py [app] [uitmap]
# Eisen: geen vervorming (piek), geen scherp hoog (boven 3 kHz), een geleidelijke aanzet, hoorbaar op een telefoon (boven 150 Hz) en alle jagers onderling duidelijk anders.
import subprocess,time,sys,os,json,base64
import numpy as np
from scipy.io import wavfile
from scipy.signal import stft
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/klank';os.makedirs(U,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8243','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[];SR=32000
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x,flush=True)
 if not v:F.append(n)
REK="""async([id,m,o])=>{const b=await Roep.reken(id,m,o),a=b.getChannelData(0),c=b.getChannelData(1),i=new Float32Array(a.length*2);for(let k=0;k<a.length;k++){i[k*2]=a[k];i[k*2+1]=c[k]}const u=new Uint8Array(i.buffer);let s='';for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode(...u.subarray(k,k+32768));return btoa(s)}"""
# de begrenzer komt op gang in de eerste honderdste tellen: daarom pas na 0,3 tel afspelen, anders lijkt een korte klap 10 dB te zacht
REK2="""async([id,p,z,l])=>{const b=await Klank.reken(id,p,z),c=new OfflineAudioContext(1,b.length+9600,32000),s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=.4;let u=s;if(l!=null){const[f,k]=Klank.LUCHT(l),q=c.createBiquadFilter(),h=c.createGain();q.type='lowpass';q.Q.value=.4;q.frequency.value=f;h.gain.value=k;u=s.connect(q).connect(h)}u.connect(g);Klank.eind(c,g);s.start(.3);const r=(await c.startRendering()).getChannelData(0).slice(9600),u8=new Uint8Array(r.buffer);let t='';for(let k=0;k<u8.length;k+=32768)t+=String.fromCharCode(...u8.subarray(k,k+32768));return btoa(t)}"""
W={};G={};DOF={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:200]));g.goto('http://localhost:8243/');g.wait_for_timeout(800)
  L=g.evaluate("()=>({J:Object.keys(Roep.JAGER),D:Object.keys(Roep.DIER),N:Object.keys(Roep.DING),wie:Object.keys(Jagers.LIJST)})")
  ok('elke jager heeft een eigen klank',all(k in L['J'] for k in L['wie']),[k for k in L['wie'] if k not in L['J']])
  T=[(k,'jaagt',{'d':14}) for k in L['J']]+[(k,'grijp',{'d':0}) for k in L['J']]+[(k,'ver',{'d':45,'pan':.7}) for k in L['J']]+[(k,m,{'d':4}) for k in L['D'] for m in('groet','blij','schrik')]+[(k,'',{'d':6}) for k in L['N'] if k not in('toren','akkoord','bloei')]+[('toren',i,{'d':3}) for i in range(4)]+[('akkoord',98,{'d':6}),('bloei',220,{'d':6})]
  for id,m,o in T:
   a=np.frombuffer(base64.b64decode(g.evaluate(REK,[id,m,o])),dtype=np.float32).reshape(-1,2);W[id,str(m),o.get('d')]=a;wavfile.write(f'{U}/{id}_{m}.wav',SR,a)
  # alle gewone klanken uit klanken.js, zoals ze uit het kanaal komen: volume op stand, door de begrenzer
  OPN=set(g.evaluate('()=>Object.keys(Opname.L)'));ok('opnames laden',g.evaluate('async()=>!!await Opname.laad()'))
  OPB=g.evaluate('async()=>{const u=[];for(const[id,q]of Object.entries(Opname.L))for(let p=0;p<q.length;p++)for(let z=0;z<q[p].length;z++){const b=await Opname.stuk(id,p,z);if(!b||Math.abs(b.duration-q[p][z][1])>.02)u.push([id,p,z,b?.duration,q[p][z][1]])}return u}');ok('elke opname wordt op de goede plek uit het bestand geknipt',not OPB,OPB)
  KL=g.evaluate("()=>Object.entries(Klanken.KL).map(([k,q])=>[k,q.n,!!q.lus,q.b])");PS={'stralen':[0,2],'zoek':[0,6],'vind':[0,4],'gruis':[0,4],'berg':[0,2],'sein':[0,4,9],'klok':[196,392,880,1175],'zang':[0,1]}
  for id,n,lus,bus in KL:
   for pp in PS.get(id,[0,1] if id.startswith('hak_') else [0]):
    for z in range(min(n,2)):
     G[id,pp,z]=np.frombuffer(base64.b64decode(g.evaluate(REK2,[id,pp,z])),dtype=np.float32)
     if len(G[id,pp,z])<SR*.7:G[id,pp,z]=np.pad(G[id,pp,z],(0,int(SR*.7)-len(G[id,pp,z]))) # opnames zijn korter dan het venster van de metingen
  DOF={k:np.frombuffer(base64.b64decode(g.evaluate(REK2,['stap_zand',0,0,k])),dtype=np.float32) for k in(0,.5,1)}
  b.close()
finally:srv.kill()
def meet(a):
 x=a.mean(1);e=np.sqrt(np.convolve(x**2,np.ones(640)/640,'same'));pk=float(np.abs(a).max());S=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);tot=S.sum()+1e-12
 i0=np.argmax(e>e.max()*.03);i9=np.argmax(e>e.max()*.7);luid=np.sort(e)[-SR//2:].mean()
 return dict(piek=round(pk,3),luid=round(float(luid),4),hoog=round(float(S[f>3000].sum()/tot),4),tel=round(float(S[f>150].sum()/tot),3),zwaartepunt=int((S*f).sum()/tot),aanzet_ms=int((i9-i0)/SR*1000),duur=round(float((e>e.max()*.05).sum()/SR),2))
M={f'{k[0]}:{k[1]}':meet(a) for k,a in W.items()}
json.dump(M,open(U+'/klank.json','w'),indent=1)
if 'alles' in sys.argv:
 for k,q in M.items():print(f'{k:24}',q)
ok('nergens vervorming (piek onder 0,9)',all(q['piek']<.9 for q in M.values()),[k for k,q in M.items() if q['piek']>=.9])
ok('nergens scherp hoog (minder dan 1% boven 3 kHz)',all(q['hoog']<.01 for q in M.values()),[(k,q['hoog']) for k,q in M.items() if q['hoog']>=.01])
ok('geleidelijke aanzet (minstens 15 ms)',all(q['aanzet_ms']>=15 for q in M.values()),[(k,q['aanzet_ms']) for k,q in M.items() if q['aanzet_ms']<15])
ok('hoorbaar op een telefoon',all(q['tel']>.12 for k,q in M.items() if k.split(':')[1] in('jaagt','groet')),[(k,q['tel']) for k,q in M.items() if q['tel']<=.12 and k.split(':')[1] in('jaagt','groet')])
lu=[q['luid'] for k,q in M.items() if k.endswith(':jaagt')];ok('jagers onderling even luid (binnen 8 dB)',20*np.log10(max(lu)/min(lu))<8,round(20*np.log10(max(lu)/min(lu)),1))
# verschil: vorm van het spectrum in 24 banden, plus hoe snel de sterkte beweegt
def print_(a):
 x=a.mean(1);x=x/np.abs(x).max();f,t,Z=stft(x,SR,nperseg=1024,noverlap=768);P=np.abs(Z)**2;r=np.geomspace(60,3000,25);B=np.array([P[(f>=r[i])&(f<max(r[i+1],r[i]+32))].sum(0) for i in range(24)]);sp=10*np.log10(B.mean(1)/B.sum()+1e-4);sp-=sp.mean()
 e=np.sqrt(B.sum(0));e=e/e.max();am=np.abs(np.fft.rfft(e-e.mean(),256))[:60];am=am/(np.linalg.norm(am)+1e-9);v=np.interp(np.linspace(0,1,24),np.linspace(0,1,len(e)),e);return np.concatenate([sp/14,am*2.2,v*1.2])
J=[k for k in W if k[1]=='jaagt'];V=np.array([print_(W[k]) for k in J]);af=np.linalg.norm(V[:,None]-V[None],axis=2)+np.eye(len(J))*99;i,j=np.unravel_index(af.argmin(),af.shape)
print('dichtst bij elkaar:',J[i][0],J[j][0],round(float(af.min()),2),' gemiddeld',round(float(af[af<90].mean()),2));ok('alle jagers klinken duidelijk anders',af.min()>1,[(J[a][0],J[c][0],round(float(af[a,c]),2)) for a in range(len(J)) for c in range(a) if af[a,c]<=1])
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
def plaat(kk,naam):
 n=len(kk);r=-(-n//5);fig,ax=plt.subplots(r,5,figsize=(17,2.5*r));ax=np.atleast_2d(ax)
 for q in ax.flat:q.axis('off')
 for k,q in zip(kk,ax.flat):
  f,t,Z=stft(W[k].mean(1),SR,nperseg=2048,noverlap=1536);q.axis('on');q.pcolormesh(t,f,20*np.log10(np.abs(Z)+1e-6),vmin=-90,vmax=-25,cmap='magma',shading='auto');q.set_yscale('symlog',linthresh=200);q.set_ylim(30,6000);q.axhline(3000,color='w',lw=.4);q.set_title(k[0]+' '+str(k[1]),fontsize=9);q.tick_params(labelsize=6)
 fig.tight_layout();fig.savefig(f'{U}/{naam}.png',dpi=70);plt.close(fig)
plaat(J,'jagers');plaat([k for k in W if k[0] in L['D']],'dieren');plaat([k for k in W if k[0] in L['N']],'wereld')
# ---------------------------------------------------------------- de gewone klanken
def Aw(f):
 f=np.maximum(f,1);return 1.2589*(12194**2*f**4)/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))
def meet2(x):
 S=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);P=abs(S)**2;tot=P.sum()+1e-15;y=np.fft.irfft(S*Aw(f),len(x));w=int(.1*SR);e=np.sqrt(np.convolve(y**2,np.ones(w)/w,'same'));e0=np.sqrt(np.convolve(x**2,np.ones(320)/320,'same'));Q=P.copy();top=[]
 for _ in range(6):
  i=Q.argmax();a,c=np.searchsorted(f,[f[i]-6,f[i]+6]);top.append(Q[a:c].sum()/tot);Q[a:c]=0
 return dict(dBA=round(float(20*np.log10(e.max()+1e-9)),1),piek=round(float(abs(x).max()),2),hoog=round(float(100*P[f>3000].sum()/tot),2),tel=round(float(100*P[f>150].sum()/tot)),sterkste=round(float(100*top[0])),toon=round(float(100*sum(top))),duur=round(float((e0>e0.max()*.05).sum()/SR),2))
def vinger(x):
 x=x/abs(x).max();f,tt,Z=stft(x,SR,nperseg=1024,noverlap=768);P=abs(Z)**2;r=np.geomspace(60,6000,25);B=np.array([P[(f>=r[i])&(f<max(r[i+1],r[i]+32))].sum(0) for i in range(24)]);sp=10*np.log10(B.mean(1)/B.sum()+1e-4);sp-=sp.mean();e=np.sqrt(B.sum(0));e/=e.max();am=abs(np.fft.rfft(e-e.mean(),256))[:60];am/=np.linalg.norm(am)+1e-9;v=np.interp(np.linspace(0,1,24),np.linspace(0,1,len(e)),e);return np.concatenate([sp/14,am*2.2,v*1.2])
M2={f'{k[0]}|{k[1]}':meet2(a) for k,a in G.items() if k[2]==0};json.dump(M2,open(U+'/klanken.json','w'),indent=1)
if 'alles' in sys.argv:
 for k,q in M2.items():print(f'{k:16}',q)
# echte opnames mogen wel hoog hebben: Thijmen koos ze op gehoor (1 januari 2027). Ze moeten wel ongeveer even hard zijn als de uitgerekende stappen
st_={k:q['dBA'] for k,q in M2.items() if k[:5]=='stap_'};ok('alle stappen even hard (binnen 5 dB)',max(st_.values())-min(st_.values())<5,st_)
los={k:q for k,q in M2.items() if k[:2]!='a_'};mis=lambda D,f:[(k,q) for k,q in D.items() if not f(q)]
for naam,f in[('nergens vervorming (piek onder 0,9)',lambda q:q['piek']<.9),('bijna niets boven 3 kHz (onder 2%)',lambda q:q['hoog']<2),('hoorbaar op een telefoon (meer dan 40% boven 150 Hz)',lambda q:q['tel']>40)]:
 m=mis({k:q for k,q in M2.items() if 'kHz' not in naam or k.split('|')[0] not in OPN},f);ok('gewone klanken: '+naam,not m,m)
m=mis({k:q for k,q in los.items() if k.split('|')[0] not in OPN},lambda q:q['sterkste']<55 and(q['toon']<85 or q['sterkste']<25));ok('gewone klanken: geen kale toon (sterkste toon onder 55%, en zes tonen samen onder 85% of geen enkele boven 25%)',not m,[(k,q['sterkste'],q['toon']) for k,q in m])
for k in('stapje','dooft','bloei','golf'):
 q=meet2(next(a for w,a in W.items() if w[0]==k).mean(1));ok('landschap: '+k+' is geen kale toon',q['sterkste']<55 and(q['toon']<85 or q['sterkste']<25),q)
VG={k:vinger(a) for k,a in G.items() if k[2]==0}
def paren(naam,kk,eis):
 l=sorted((round(float(np.linalg.norm(VG[a]-VG[c])),2),a[0],c[0]) for i,a in enumerate(kk) for c in kk[:i]);print('  dichtst bij elkaar,',naam,l[:3]);ok(naam+' klinken hoorbaar anders',l[0][0]>=eis,l[:5])
paren('vijf families',[(k,0,0) for k in('vondst','opdracht','bestelling','niveau','berg','dier','ster')],1.3)
paren('bodems',[k for k in VG if k[0][:5]=='stap_'],.75);paren('soorten steen',[k for k in VG if k[0][:4]=='hak_' and k[1]==0],.75);paren('achtergronden',[k for k in VG if k[0][:2]=='a_'],.6)
gl=[(k[0],round(float(abs(np.corrcoef(*(a[:min(len(G[k]),len(G[k[0],k[1],1]))] for a in(G[k],G[k[0],k[1],1])))[0,1])),2)) for k in G if k[2]==0 and (k[0],k[1],1) in G];ok('elke stap en elke klap is een andere uitvoering',all(q<.93 for k,q in gl if k[:4] in('stap','hak_')),[q for q in gl if q[1]>=.93])
zp={k:int((abs(np.fft.rfft(a))**2*np.fft.rfftfreq(len(a),1/SR)).sum()/(abs(np.fft.rfft(a))**2).sum()) for k,a in DOF.items()};print('  dezelfde stap, zwaartepunt in Hz: geen lucht, Mars, gewoon',list(zp.values()));ok('zonder lucht klinkt alles doffer',zp[0]<zp[.5]<=zp[1],zp)
W.update({(k[0],k[1]):np.stack([a,a],1) for k,a in G.items() if k[2]==0});plaat([k for k in W if len(k)==2 and k[0][:2]!='a_'],'gewoon');plaat([k for k in W if len(k)==2 and k[0][:2]=='a_'],'achtergrond')
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
