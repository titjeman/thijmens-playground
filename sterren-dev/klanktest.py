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
W={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:ok('geen fout',False,str(e)[:200]));g.goto('http://localhost:8243/');g.wait_for_timeout(800)
  L=g.evaluate("()=>({J:Object.keys(Roep.JAGER),D:Object.keys(Roep.DIER),N:Object.keys(Roep.DING),wie:Object.keys(Jagers.LIJST)})")
  ok('elke jager heeft een eigen klank',all(k in L['J'] for k in L['wie']),[k for k in L['wie'] if k not in L['J']])
  T=[(k,'jaagt',{'d':14}) for k in L['J']]+[(k,'grijp',{'d':0}) for k in L['J']]+[(k,'ver',{'d':45,'pan':.7}) for k in L['J']]+[(k,m,{'d':4}) for k in L['D'] for m in('groet','blij','schrik')]+[(k,'',{'d':6}) for k in L['N'] if k not in('toren','akkoord','bloei')]+[('toren',i,{'d':3}) for i in range(4)]+[('akkoord',98,{'d':6}),('bloei',220,{'d':6})]
  for id,m,o in T:
   a=np.frombuffer(base64.b64decode(g.evaluate(REK,[id,m,o])),dtype=np.float32).reshape(-1,2);W[id,str(m),o.get('d')]=a;wavfile.write(f'{U}/{id}_{m}.wav',SR,a)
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
  f,t,Z=stft(W[k].mean(1),SR,nperseg=2048,noverlap=1536);q.axis('on');q.pcolormesh(t,f,20*np.log10(np.abs(Z)+1e-6),vmin=-90,vmax=-25,cmap='magma',shading='auto');q.set_yscale('symlog',linthresh=200);q.set_ylim(30,6000);q.axhline(3000,color='w',lw=.4);q.set_title(k[0]+' '+k[1],fontsize=9);q.tick_params(labelsize=6)
 fig.tight_layout();fig.savefig(f'{U}/{naam}.png',dpi=70);plt.close(fig)
plaat(J,'jagers');plaat([k for k in W if k[0] in L['D']],'dieren');plaat([k for k in W if k[0] in L['N']],'wereld')
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
