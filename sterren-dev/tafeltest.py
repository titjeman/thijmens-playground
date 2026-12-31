# De werktafel: elke vondst ligt er zelf, heeft een eigen bewerking die met de echte tijd verandert, en eindigt met een onthulling. Plus: elk monster geeft iets dat bestaat. python3 tafeltest.py [app] [map]
import subprocess,time,sys,os,json,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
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
     if(m.geeft?.gaaf&&(!Array.isArray(BT.N['gv_'+m.geeft.gaaf])||/undefined/.test(Gaven.icoon(m.geeft.gaaf,40))))f.push('gave bestaat niet: '+m.geeft.gaaf);try{if(!M.teken(i,60))f.push('geen beeld')}catch(e){f.push('beeld '+e)}
     q.p[i]=1;q.z[i]=1;let r=null;try{r=M.uitkomst(i)}catch(e){f.push('uitkomst '+e)}if(!r)f.push('geen uitkomst');if(!M.weet(i))f.push('niet onthouden');if(f.length)u.push(i+': '+f.join(', '))}
     for(const k in M.MAAK){const s=M.MAAK[k].uit.sier;if(s&&!Mooi.L[s])u.push('maak '+k+': '+s)}return{n:Object.keys(M.L).length,u,w:[...new Set(Object.values(M.L).map(m=>m.w))]}}""")
   ok(f'{taal}: {r["n"]} monsters van {len(r["w"])} werelden geven iets dat bestaat',not r['u'] and r['n']>=48,r['u'][:12])
   if taal=='nl':
    S=g.evaluate("()=>[...new Set([...Object.values(Monster.L).map(m=>m.geeft?.sier),...Object.values(Monster.MAAK).map(m=>m.uit.sier)])].filter(k=>k&&Mooi.L[k])")
    B=g.evaluate("""S=>S.map(k=>{let u='';try{u=BasisWereld.plaatje('m',k)}catch(e){return[k,'fout '+e,0]}return[k,u,u.length]})""",S)
    ok(f'{len(S)} versieringen hebben een eigen beeld',all(x[2]>900 for x in B) and len({x[1] for x in B})==len(B),[x[0] for x in B if x[2]<=900]);
    g.evaluate("""B=>{const d=document.createElement('div');d.id='blad';d.style='position:fixed;inset:0;z-index:999;background:#e9ded0;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:60px 6px;align-content:start;font:9px sans-serif;text-align:center';d.innerHTML=B.map(x=>'<span><img width=70 height=70 src="'+x[1]+'"><br>'+x[0]+'</span>').join('');document.body.append(d)}""",B);g.wait_for_timeout(700);g.screenshot(path=U+'/versieringen.png');g.evaluate("blad.remove()")
    # ---- onderzoeken leeft: elke vondst heeft een eigen bewerking, die met de echte tijd verder is, zonder een lamp of vertaling erbij
    g.evaluate("""()=>{window.__lamp=()=>{let n=0;BasisWereld.sc.traverse(o=>{if(o.isLight)n++});return n};window.__leg=(id,f)=>{const n=Date.now(),b=n-f*36e5,e=n+(1-f)*36e5,[s,k]=id.split(':');Smid.s.oz=null;delete Smid.s.bs;for(const i of Object.keys(Bodem.L))if(Bodem.stand(i).s===2)Bodem.zet(i,{s:3});if(s==='bodem')Bodem.zet(k,{s:2,b,e});else Smid.s.oz={id,b,e};Basis.kies('');Basis.kies('tafel')}}""")
    A=g.evaluate("()=>[...Object.keys(Uitrusting.ONTWIKKEL).filter(k=>Onderzoek.steen(k)/* lier en kernboor leer je bij de plek zelf (dieper.js) */).map(k=>'steen:'+Onderzoek.steen(k)),...Object.keys(Bodem.L).map(k=>'bodem:'+k),...Object.keys(Eigen.TECH).map(k=>'tech:'+k),...DierTekst.soorten.slice(0,3).map(k=>'dier:'+k)]")
    L0=g.evaluate("__lamp()");mis=[];srt={}
    for i in A:
     r=g.evaluate("i=>{__leg(i,.5);const o=Object.values(Werktafel.D).find(o=>o.id===i);return[Werktafel.soort(i),!!o,Object.keys(Werktafel.D).length]}",i);srt.setdefault(r[0],i)
     if not r[1] or r[2]!=1:mis.append([i,r])
    ok(f'{len(A)} vondsten liggen zelf op tafel',not mis,mis[:6]);ok('acht verschillende bewerkingen',len(srt)==8,srt);ok('het aantal lampen blijft gelijk',g.evaluate("__lamp()")==L0)
    def stil(i,f):g.evaluate("([i,f])=>__leg(i,f)",[i,f]);g.wait_for_timeout(1700);return Image.open(io.BytesIO(g.screenshot(clip={'x':0,'y':0,'width':393,'height':410}))).convert('L').resize((98,102))
    g.evaluate("Instel.S.rust=1")
    for sr,i in srt.items():
     x,y=stil(i,.15),stil(i,.85);d=sum(1 for q in ImageChops.difference(x,y).tobytes() if q>18);x.save(f'{U}/{sr}_15.png');y.save(f'{U}/{sr}_85.png');ok(f'{sr}: halverwege terugkomen ziet er anders uit ({d} punten)',d>=25)
    g.evaluate("Instel.S.rust=0");P0=g.evaluate("Basis.ren.info.programs.length");[g.evaluate("i=>__leg(i,.6)",i) or g.wait_for_timeout(500) for i in srt.values()];ok('niets wordt nog vertaald tijdens het kijken',g.evaluate("Basis.ren.info.programs.length")<=P0,[P0,g.evaluate("Basis.ren.info.programs.length")])
    # ---- de onthulling: wat het is en wat je er nu mee kunt, in één zin
    for i in srt.values():
     g.evaluate("i=>{__leg(i,1.01)}",i);g.wait_for_timeout(300);g.locator('#bdok [data-onthul]').first.tap();g.wait_for_function('!bkaart.hidden');g.wait_for_timeout(900);r=g.evaluate("[bkaart.hidden,bkaart.querySelector('h2')?.textContent||'',bkaart.querySelector('p')?.textContent||'',bkaart.querySelectorAll('.wtb img,.wtb svg,.wtb i,.boglas canvas').length]");ok('onthulling '+i,not r[0] and r[1] and len(r[2])>8 and r[3]>0 and len(r[2])<190,r);g.screenshot(path=f"{U}/onthul_{i.replace(':','_')}.png");g.evaluate("Basis.g.kaartDicht()")
   ok(taal+': geen fouten in de bladzijde',not E,E[:3]);c.close()
  b.close()
finally:s.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
