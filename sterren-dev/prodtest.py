# Bot: kan iemand met gewone landingen blijven leveren? Simuleert uren met een eigen klok. python3 prodtest.py [app]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren')
srv=subprocess.Popen(['python3','-m','http.server','8185','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:print('FOUT',str(e)[:300]));g.goto('http://localhost:8185/');g.wait_for_timeout(1200)
  for seed in range(3):
   r=g.evaluate("""()=>{localStorage.removeItem('sterren.smid');for(const k in Smid.s)delete Smid.s[k];Smid.s.m={};Smid.s.sch={};Smid.s.geb={};let nu=Date.now();const D0=Date.now;Date.now=()=>nu;Productie.begin();const P=Productie,A=__sterren.App,log=[];let laatst=0,gat=0,lv=0,land=0,droog=0;const t0=nu;
    const wer=['p:Moon','p:Mars','p:Moon','m:Europa','p:Mercury','m:Io'].map(i=>Smid.plek({n:A.obj[i].naam,w:A.obj[i].b,o:A.obj[i]}));const punt={};
    for(let m=0;m<120;m++){nu+=6e4; // elke minuut
     for(const w of['kas','smelter'])P.oogst(w);
     if(!Smid.geb('smelter')&&Smid.kan(Smid.prijs(Smid.BOUW.smelter.k)))Smid.bouw('smelter');
     for(let i=0;i<3;i++)if(P.lever(i)){const t=(nu-t0)/6e4;gat=Math.max(gat,t-laatst);laatst=t;lv++}
     for(const w of['kas','smelter'])P.beter(w);while(P.heb('ijs')<8&&P.heb('kr')>75)P.koopStof('ijs');
     // maak wat gevraagd wordt
     const tek={};for(const o of P.bestellingen())for(const k in o.v)tek[k]=(tek[k]||0)+o.v[k];for(const k in P.RECEPT){const u=P.uitVan(k),onder=P.rij(P.RECEPT[k].w).filter(q=>q.r===k).length*P.RECEPT[k].uit;if((tek[u]||0)>P.heb(u)+onder)P.zetAan(k)}if(P.heb('zuurstof')<6)P.zetAan('lucht');
     // om de 6 minuten een landing met een gewone rugzak
     if(m%6===5){const c=wer.filter(p=>Smid.haalt(p)),p=c[land%c.length]||wer[0];if(Smid.start(p)){const l=p.b,u={};let kg=10;const ks=Object.keys(l);for(let i=0;i<12;i++){let r=Math.random(),k=ks[0];for(const q of ks){r-=l[q];if(r<=0){k=q;break}}u[k]=(u[k]||0)+1}Smid.thuis(p,u);land++}}
     if(m===29||m===59||m===119)punt[m+1]={geleverd:lv,krediet:P.heb('kr'),kas:P.niveau('kas'),smelter:Smid.geb('smelter')?P.niveau('smelter'):0}}
    Date.now=D0;return{punt,land,langste_gat_min:Math.round(gat),voorraad:{...Smid.s.m,...Smid.s.sp}}}""");print(r)
  b.close()
finally:srv.kill()
