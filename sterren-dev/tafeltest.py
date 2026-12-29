# De onderzoekstafel: elk monster onderzoeken, elke stof ergens goed voor, elke versiering zichtbaar op de basis. python3 tafeltest.py [app] [map]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))+'/../sterren';U=sys.argv[2] if len(sys.argv)>2 else '/tmp/beeld';os.makedirs(U,exist_ok=True);P=8787;F=[]
def ok(n,w,x=''):print('ok  ' if w else 'MIS ',n,'' if w else x,flush=True);w or F.append(n)
s=subprocess.Popen(['python3','-m','http.server',str(P),'-d',D],stderr=-3,stdout=-3);time.sleep(1)
OUD={'m':{'ijzer':60},'sch':{'schild':2,'motor':2,'warmte':2},'geb':{'zon':1,'silo':1,'kas':1,'smelter':1},'nv':{'koepel':3},'klaar':{},'vl':12,'leer':5,'welkom':1,'les2':9,'kr':300,'nvl':9}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for taal in('nl','en'):
   c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,service_workers='block',locale=taal+'-NL');g=c.new_page();g.set_default_timeout(90000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
   g.add_init_script("localStorage.getItem('sterren.smid')||localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(OUD)))
   g.goto(f'http://localhost:{P}/');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("Opening.nodig=()=>false;metbasis.click()");g.wait_for_function("laad.hidden&&!!Basis.sc")
   r=g.evaluate("""()=>{const u=[],M=Monster,q=M.S(),oud=Smid.s;for(const i in M.L){const m=M.L[i],f=[];if(!Array.isArray(m.n)||!m.n[0]||!m.n[1])f.push('naam');if(!m.geeft||!Object.keys(m.geeft).length)f.push('geeft niets');
     if(m.geeft?.sier&&!Mooi.L[m.geeft.sier])f.push('versiering bestaat niet: '+m.geeft.sier);if(m.geeft?.stof&&!M.STOF[m.geeft.stof])f.push('stof bestaat niet');if(m.geeft?.stof&&!Object.values(M.MAAK).some(k=>k.in[m.geeft.stof]))f.push('stof nergens goed voor');
     if(m.geeft?.gaaf&&!(m.geeft.gaaf in Gaven.DUUR||m.geeft.gaaf in Gaven.AANTAL))f.push('gave bestaat niet: '+m.geeft.gaaf);try{if(!M.teken(i,60))f.push('geen beeld')}catch(e){f.push('beeld '+e)}
     q.p[i]=1;q.z[i]=1;let r=null;try{r=M.uitkomst(i)}catch(e){f.push('uitkomst '+e)}if(!r)f.push('geen uitkomst');if(!M.weet(i))f.push('niet onthouden');if(f.length)u.push(i+': '+f.join(', '))}
     for(const k in M.MAAK){const s=M.MAAK[k].uit.sier;if(s&&!Mooi.L[s])u.push('maak '+k+': '+s)}return{n:Object.keys(M.L).length,u,w:[...new Set(Object.values(M.L).map(m=>m.w))]}}""")
   ok(f'{taal}: {r["n"]} monsters van {len(r["w"])} werelden geven iets dat bestaat',not r['u'] and r['n']>=48,r['u'][:12])
   if taal=='nl':
    S=g.evaluate("()=>[...new Set([...Object.values(Monster.L).map(m=>m.geeft?.sier),...Object.values(Monster.MAAK).map(m=>m.uit.sier)])].filter(k=>k&&Mooi.L[k])")
    B=g.evaluate("""S=>S.map(k=>{let u='';try{u=BasisWereld.plaatje('m',k)}catch(e){return[k,'fout '+e,0]}return[k,u,u.length]})""",S)
    ok(f'{len(S)} versieringen hebben een eigen beeld',all(x[2]>900 for x in B) and len({x[1] for x in B})==len(B),[x[0] for x in B if x[2]<=900]);
    g.evaluate("""B=>{const d=document.createElement('div');d.id='blad';d.style='position:fixed;inset:0;z-index:999;background:#e9ded0;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:60px 6px;align-content:start;font:9px sans-serif;text-align:center';d.innerHTML=B.map(x=>'<span><img width=70 height=70 src="'+x[1]+'"><br>'+x[0]+'</span>').join('');document.body.append(d)}""",B);g.wait_for_timeout(700);g.screenshot(path=U+'/versieringen.png');g.evaluate("blad.remove()")
    for w in r['w']:
     g.evaluate("w=>{const q=Monster.S();for(const i in Monster.L)if(Monster.L[i].w===w)q.p[i]=2}",w)
    g.evaluate("Smid.bewaar?.();Tafel.staat();Tafel.open()");g.wait_for_timeout(900);g.screenshot(path=U+'/tafel.png')
    m=g.evaluate("()=>{const e=mtafel.querySelector('.in'),r=e.getBoundingClientRect();return[r.left>=0&&r.right<=innerWidth+1,r.top>=0&&r.bottom<=innerHeight+1,e.scrollWidth-e.clientWidth]}");ok('de tafel past in beeld',m[0] and m[1] and m[2]<3,m);g.evaluate("Tafel.dicht()")
   ok(taal+': geen fouten in de bladzijde',not E,E[:3]);c.close()
  b.close()
finally:s.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
