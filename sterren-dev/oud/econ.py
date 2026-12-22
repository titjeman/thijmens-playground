import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8148','-d','/home/claude/app'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8148/');g.wait_for_timeout(900)
 print(g.evaluate("""()=>{const A=__sterren.App,S=Smid,N=60,U=30,ev={},res=Array(N).fill(0),k1=['schild','ruim','boor','motor'];for(let u=0;u<U;u++){const s=S.s;s.m={};s.sch={};s.geb={};s.sonde=null;for(let a=0;a<N;a++){let n=0;const tag=x=>{(ev[x]??=[]).push(a+1);n++};
 if(S.geb('kas'))S.geef('ijs',2);if(a){const t=S.geb('antenne')?['gordel','europa','betelgeuze','krab'][a%4]:['gordel','europa'][a%2],f=S.geb('haven')?1.5:1;for(const[m,[x,y]]of Object.entries(S.SONDE[t].b))S.geef(m,Math.round((x+Math.random()*(y-x))*f))}
 const r=Reis.route(Avond.bestemming(Avond.dag()+a+u*2),A).map(q=>q.keus?q.keus[0]:q),pl=r.map(S.plek).filter(Boolean);const al=S.alarm(Avond.dag()+a+u*2);let L=3+S.lvl('motor')+(S.geb('zon')?1:0);if(al){pl.push({k:al.s,...S.PLEK[al.s],x2:0})}
 const nodig=m=>{let t=0;for(const k of k1)if(S.lvl(k)<5)t+=S.prijs(S.SCHIP[k].k[S.lvl(k)])[m]||0;for(const k in S.BOUW)if(!S.geb(k))t+=S.BOUW[k].k[m]||0;return Math.max(.1,t-S.heb(m))};
 pl.sort((p,q)=>{const w=p=>Object.entries(p.b).reduce((s,[m,c])=>s+c*nodig(m),0)*(p.x||1);return w(q)-w(p)});
 for(const p of pl.slice(0,L)){const h=p.h/(1+.45*S.lvl('schild')),fr=Math.max(.35,Math.min(1,1.15-h*1.6))*(Math.random()<h*.8?0:1),q=(6+3*S.lvl('ruim'))*fr*(p.x||1)*(p.o?.v&&Math.random()<.45?2:1);for(const m in p.b)S.geef(m,Math.round(q*p.b[m]))}
 if(a%4==0)S.geef('licht',1);
 for(let i=0;i<9;i++){let d=0;for(const k of['zon','kas','haven','smelter','telescoop','antenne','museum'])if(!S.geb(k)&&S.bouw(k)){tag(k);d=1}for(const k of k1)if(S.verbeter(k)){tag(k+S.lvl(k));d=1}if(!d)break}
 res[a]+=n}}const g=l=>l.reduce((a,b)=>a+b,0)/l.length;S.s.m={};S.s.sch={};S.s.geb={};return 'bereikt op avond (gemiddeld, % spelers):\\n'+Object.entries(ev).map(([k,l])=>[k,g(l),l.length/U]).sort((a,b)=>a[1]-b[1]).map(([k,a,c])=>k+' '+a.toFixed(0)+(c<1?' ('+Math.round(c*100)+'%)':'')).join(', ')+'\\nverbeteringen per avond: '+[0,1,2,3,4,6,9,13,19,29,44,59].map(i=>(i+1)+':'+(res[i]/U).toFixed(1)).join('  ')}"""))
 b.close()
srv.kill()
