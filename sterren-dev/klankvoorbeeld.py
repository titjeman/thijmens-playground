# Maakt één wav met oud en nieuw om en om, om te beluisteren. python3 klankvoorbeeld.py [app] [oude app] [uit.wav]
import subprocess,time,sys,base64,numpy as np
from scipy.io import wavfile
from playwright.sync_api import sync_playwright
D,OUD,UIT=sys.argv[1:4];SR=32000
srv=subprocess.Popen(['python3','-m','http.server','8264','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);srv2=subprocess.Popen(['python3','-c',f"import http.server,functools\nclass H(http.server.SimpleHTTPRequestHandler):\n def end_headers(s):s.send_header('Access-Control-Allow-Origin','*');super().end_headers()\nhttp.server.HTTPServer(('',8265),functools.partial(H,directory={OUD!r})).serve_forever()"],stderr=subprocess.DEVNULL);time.sleep(1)
B64="const uitB=b=>{const u8=new Uint8Array(b.getChannelData(0).buffer);let t='';for(let k=0;k<u8.length;k+=32768)t+=String.fromCharCode(...u8.subarray(k,k+32768));return btoa(t)};"
# oud: het oude klank.js in een rekencontext, elke klank op zijn eigen tijd
O="async([lijst,duur])=>{"+B64+"""const SR=32000,o=new OfflineAudioContext(1,duur*SR,SR);let nu=0;const src=await(await fetch('http://localhost:8265/klank.js')).text();const nep=new Proxy(o,{get:(t,k)=>k==='currentTime'?nu:k==='resume'?()=>Promise.resolve():k==='state'?'running':typeof t[k]==='function'?t[k].bind(t):t[k]});
const X=new Function('self','localStorage','setInterval','setTimeout',src+';return Klank')({AudioContext:function(){return nep}},{getItem:()=>null,setItem(){}},()=>0,()=>0);for(const[t,c]of lijst){nu=t;new Function('Klank',c)(X)}return uitB(await o.startRendering())}"""
N="async([lijst,duur,lucht])=>{"+B64+"""const SR=32000,o=new OfflineAudioContext(1,duur*SR,SR),g=o.createGain(),q=o.createBiquadFilter(),h=o.createGain(),[f,k]=Klank.LUCHT(lucht);g.gain.value=.4;q.type='lowpass';q.Q.value=.4;q.frequency.value=f;h.gain.value=k;q.connect(h).connect(g);Klank.eind(o,g);let i=0;
for(const[t,id,p]of lijst){const d=Klanken.KL[id],s=o.createBufferSource();s.buffer=await Klank.reken(id,p,i++%d.n);s.playbackRate.value=1+(Math.random()*2-1)*d.j;s.connect(id.slice(0,2)!=='a_'&&d.b==='buiten'?q:g);s.start(t)}return uitB(await o.startRendering())}"""
st=[.15,.65,1.15,1.65,2.15]
def so():return [[t,'Klank.stap(.4)'] for t in st]
def sn(b):return [[t,'stap_'+b,0] for t in st]
P=[('stap op zand (Mars)',3,so(),3,sn('zand'),.5),('stap op ijs (Europa, geen lucht)',3,so(),3,sn('ijs'),0),('stap op metaal (Psyche, geen lucht)',3,so(),3,sn('metaal'),0),
('hakken, laatste klap breekt los (Mars)',2.6,[[.2,'Klank.graaf(.6);Klank.korrel(.3);Klank.binnen(0)'],[1.2,'Klank.korrel(.3);Klank.binnen(0)']],2.8,[[.2,'hak_steen',0],[1.2,'hak_steen',1]],.5),
('vondst',2,[[.2,'Klank.klaar()']],3.2,[[.2,'vondst',0]],1),('niveau omhoog',2,[[.2,'Klank.klaar()']],4.6,[[.1,'niveau',0]],1),
('achtergrond Mars met stappen',2,so()[:4],5.4,[[0,'a_Mars',0]]+[[2+t,'stap_zand',0] for t in st],.5),('achtergrond Titan',1,[],5.4,[[0,'a_Titan',0]]+[[2+t,'stap_slik',0] for t in st],1),('achtergrond Maan, met adem',1,[],5.4,[[0,'a_Moon',0],[.5,'adem',0]]+[[3+t,'stap_poeder',0] for t in st],0)]
uit=[];tijd=0;R=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('http://localhost:8264/');g.wait_for_timeout(800)
  lees=lambda q:np.frombuffer(base64.b64decode(q),dtype=np.float32)
  for n,d1,o,d2,w,l in P:
   for soort,x in(('oud',lees(g.evaluate(O,[o,d1])) if o else np.zeros(int(d1*SR),np.float32)),('nieuw',lees(g.evaluate(N,[w,d2,l])))):
    x=x.copy();k=int(.05*SR);x[-k:]*=np.linspace(1,0,k);R.append(f"{int(tijd//60)}:{tijd%60:04.1f}  {soort:6}{n}{'  (stil: de achtergrond werkte niet)' if soort=='oud' and 'achtergrond' in n else ''}");uit.append(x);uit.append(np.zeros(int(.25*SR),np.float32));tijd+=len(x)/SR+.25
  b.close()
finally:srv.kill();srv2.kill()
a=np.concatenate(uit);print('duur',round(len(a)/SR,1),'piek',round(float(abs(a).max()),2));f=min(4,.85/abs(a).max());print('alles even veel harder gezet, keer',round(float(f),2));wavfile.write(UIT,SR,(a*f*32767).astype(np.int16));open(UIT.replace('.wav','.txt'),'w').write('\n'.join(R)+'\n');print('\n'.join(R))
