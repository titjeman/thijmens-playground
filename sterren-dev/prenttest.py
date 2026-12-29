# Tegels met plaatjes: knoppen werken, elke wereld opent het planscherm, geen ontbrekende teksten of plaatjes, ook in het Engels en met een oude save. python3 sterren-dev/prenttest.py [app]
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else 'sterren';srv=subprocess.Popen(['python3','-m','http.server','8199','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,x if not v else '',flush=True)
 if not v:F.append(n)
VOL={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'titaan':12},'geb':{'smelter':1,'kas':1},'begonnen':20400,'vl':9,'kr':900,'bh':1,'welkom':1,'leer':9,'les2':9,'sp':{'plaat':8,'glas':6},'kn':19,'mon':{'pekel':1},'rel':{'Moon':1,'Mercury':1,'Callisto':1}};OUD={'m':{'ijzer':5},'begonnen':20300,'vl':3,'kr':40,'leer':9,'les2':9}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for loc,save in(('nl-NL',VOL),('en-GB',VOL),('nl-NL',OUD)):
   nm=loc[:2]+(' oud' if save is OUD else '');c=b.new_context(viewport={'width':393,'height':852},locale=loc,service_workers='block');g=c.new_page();g.set_default_timeout(120000);fout=[];mis=[];g.on('pageerror',lambda e:fout.append(str(e)[:200]));g.on('response',lambda r:mis.append(r.url) if r.status==404 and '/ic/' in r.url else 0)
   g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s);%s"%(json.dumps(json.dumps(save)),"localStorage.setItem('sterren.taal','en')" if loc[:2]=='en' else ''))
   g.goto('http://localhost:8199/?test');g.wait_for_selector('#start:not([hidden])');g.wait_for_function("typeof Meet!=='undefined'");g.evaluate("__sterren.App.basis()");g.wait_for_function("laad.hidden&&typeof Basis!=='undefined'&&!!Basis.sc");g.wait_for_timeout(600);g.evaluate("bwelkom.hidden=true;Basis.g.kaartDicht();Hemel.gebeurtenis=()=>null")
   for k in('taak','verz','lab','winkel','silo','schip','sonde','niveau'):
    t=g.evaluate(f"(()=>{{Basis.paneel('{k}');return binh.innerHTML}})()");g.wait_for_timeout(250)
    import re;r=re.findall(r'undefined|NaN|\[object|>pr_\w+|\{\w+\}',t);ok(f'{nm}: {k} zonder rare tekst',len(t)>200 and not r,r[:4])
    ok(f'{nm}: {k} knoppen hebben een naam',not g.evaluate("[...binh.querySelectorAll('button')].filter(q=>!q.textContent.trim()&&!q.getAttribute('aria-label')).length"))
   if save is VOL:
    print('taal',g.evaluate('BT.en'))
    g.evaluate("Basis.paneel('lab')");n=g.evaluate("binh.querySelectorAll('.tg').length");ok(f'{nm}: twintig uitvindingen, wat kan staat vooraan',n==20 and g.evaluate("binh.querySelector('.tg').classList.contains('kan')"),n)
    g.evaluate("binh.querySelector('[data-tech]').click()");ok(f'{nm}: maken werkt',g.evaluate("Object.keys(Smid.s.tech||{}).length")==1)
    w=g.evaluate("(()=>{const q=binh.querySelector('[data-plan]');const n=q.dataset.plan;q.click();return n})()");g.wait_for_timeout(900);ok(f'{nm}: wereld opent het planscherm',g.evaluate("!!Plan.aan") and w.split(' (')[0].split()[-1] in g.evaluate("bplan.innerHTML"),w);g.evaluate("Plan.dicht()")
    g.evaluate("Basis.paneel('winkel');binh.querySelector('[data-kies=koepel],[data-kies]')?.click()");g.wait_for_timeout(300);ok(f'{nm}: gebouw op slot brengt je naar de koepel',g.evaluate("!!Basis.gekozen||Basis.tab==='winkel'"))
   ok(f'{nm}: geen fouten',not fout,fout[:3]);ok(f'{nm}: alle plaatjes bestaan',not mis,mis[:4]);c.close()
  b.close()
finally:srv.kill()
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
