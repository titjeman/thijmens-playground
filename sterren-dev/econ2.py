# Hoe lang kun je achter elkaar spelen? Een bot kiest, vliegt, tankt en bouwt. python3 econ2.py [app] [minuten per vlucht]
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','sterren');M=float(sys.argv[2]) if len(sys.argv)>2 else 5.5
srv=subprocess.Popen(['python3','-m','http.server','8176','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
JS='''M=>{const nodig=()=>{const l=[];for(const[k,q]of Object.entries(Smid.SCHIP)){const v=Smid.lvl(k);if(v<(window.DOEL||5))l.push(['s',k,Smid.prijs(q.k[v])])}for(const[k,q]of Object.entries(Smid.BOUW))if(!Smid.geb(k)&&(!q.op||Smid.marsOpen()))l.push(['b',k,Smid.prijs(q.k)]);return l.sort((a,b)=>Object.entries(a[2]).reduce((s,[m,n])=>s+Math.max(0,n-Smid.heb(m))*(m=='titaan'||m=='goud'||m=='licht'?4:1),0)-Object.entries(b[2]).reduce((s,[m,n])=>s+Math.max(0,n-Smid.heb(m))*(m=='titaan'||m=='goud'||m=='licht'?4:1),0))};
const log=[];let t=0,vast=0,nieuw=[];const wie={};while(t<260&&nodig().length){const w=Smid.bekend(),doel=nodig()[0],mist=Object.entries(doel[2]).filter(([m,n])=>Smid.heb(m)<n).map(e=>e[0]);let k=w.filter(p=>Smid.haalt(p)).map(p=>({p,v:mist.reduce((s,m)=>s+(p.b_[m]||0),0)*(p.x2?1.6:1)+Math.random()*.25-(wie[p.id]||0)*.05+(Object.keys(Mineralen.lijst(p)).some(i=>!Smid.ken(i))?.35:0)-Smid.water(p)*.02})).sort((a,b)=>b.v-a.v)[0];if(!k){vast++;t+=5;continue}const p=k.p;wie[p.id]=(wie[p.id]||0)+1;if(!Smid.start(p)){vast++;break}
const l=Mineralen.lijst(p);let cap=(30+10*Smid.lvl('ruim'))*1.1,u={};const z=Mineralen.zeldzaam(p);const vond=[[z,Mineralen.L[z].s=='titaan'?6:10]];for(let i=0;i<7;i++){const q=Mineralen.trek(l);vond.push([q,Math.max(1,Math.round((3+Math.floor(Math.random()*3.5))*Mineralen.AANTAL[Mineralen.raar(q)]))])}if(Expeditie.zwaarte(p))vond.push(['grotkristal',2]);for(const[i,n]of vond){const m=Math.min(n,Math.floor(cap/Mineralen.kg(i)));if(m<1)continue;cap-=m*Mineralen.kg(i);if(Smid.vond(i,m))nieuw.push(Math.round(t));const s=Mineralen.L[i].s;if(s)u[s]=(u[s]||0)+m}
Smid.thuis(p,u);t+=M;if(Smid.s.sonde&&Smid.sondeKlaar())Smid.haalSonde();if(!Smid.s.sonde)Smid.stuur('gordel');Smid.taken().forEach((q,i)=>Smid.innen(i));const b=[];for(let d=1;d;){d=0;for(const q of nodig())if(Smid.kan(q[2])&&(q[0]=='s'?Smid.verbeter(q[1]):Smid.bouw(q[1]))){b.push(q[1]);d=1;break}}log.push([Math.round(t),p.naam,Math.round(Smid.tank()),Smid.heb('ijs'),b.join('+')])}
return{log,vast,nieuw,over:nodig().map(q=>q[1])}}'''
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('http://localhost:8176/');g.wait_for_timeout(1200);r=g.evaluate(JS,M)
  for l in r['log']: print(l)
  print('keer vast:',r['vast'],'| mineralen nieuw in eerste 2 uur:',sum(x<=120 for x in r['nieuw']),'| gebouwd in 2 uur:',sum(len(l[4].split('+')) for l in r['log'] if l[4] and l[0]<=120),'| over:',r['over'])
finally: srv.kill()
