# Loopt elk scherm na op vier telefoonmaten, rechtop en plat: tekst over elkaar, afgekapte tekst, te kleine letters, knoppen kleiner dan 44 punten of buiten beeld.
# python3 schermtest.py [app] [uitmap] [maat,maat]   Meldingen per scherm; dezelfde melding op meer maten telt als een regel.
import subprocess,time,sys,os,json,collections
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');U=sys.argv[2] if len(sys.argv)>2 else '/tmp/shots/scherm';os.makedirs(U,exist_ok=True)
MT={'375x667':(375,667),'390x844':(390,844),'430x932':(430,932),'820x1180':(820,1180),'844x390':(844,390),'667x375':(667,375)};MATEN=sys.argv[3].split(',') if len(sys.argv)>3 else list(MT)
srv=subprocess.Popen(['python3','-m','http.server','8199','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);M=collections.OrderedDict();FOUT=[]
KIJK=r"""()=>{const uit=[],W=innerWidth,H=innerHeight,zicht=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const c=getComputedStyle(p);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.15||p.hidden)return false}return true};
const naam=e=>{let p=e,s='';while(p&&p!==document.body){if(p.id){s='#'+p.id+(p===e?'':' ')+s;break}p=p.parentElement}return s+(e.id?'':e.tagName.toLowerCase()+(e.classList[0]?'.'+e.classList[0]:''))};
const snij=(e,r)=>{let q={l:Math.max(0,r.left),t:Math.max(0,r.top),r:Math.min(W,r.right),b:Math.min(H,r.bottom)};for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const c=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(c.overflow+c.overflowX+c.overflowY)){const b=p.getBoundingClientRect();q={l:Math.max(q.l,b.left),t:Math.max(q.t,b.top),r:Math.min(q.r,b.right),b:Math.min(q.b,b.bottom)}}}return q};
const boven=(e,q)=>{let n=0,m=0;for(const[x,y]of[[.5,.5],[.2,.5],[.8,.5]]){const t=document.elementFromPoint(q.l+(q.r-q.l)*x,q.t+(q.b-q.t)*y);m++;if(t&&(t===e||e.contains(t)||t.contains(e)))n++}return n/m};
const gedraaid=document.body.classList.contains('kantel');
const T=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,s=n.data.trim();if(!s||/^(SCRIPT|STYLE|TITLE|OPTION)$/.test(n.parentElement.tagName)||n.parentElement.closest('[data-proef]')||!zicht(n.parentElement))continue;const g=document.createRange();g.selectNodeContents(n);const f=parseFloat(getComputedStyle(n.parentElement).fontSize);for(const r of g.getClientRects()){const q=snij(n.parentElement,r);if(q.r-q.l<4||q.b-q.t<4)continue;T.push({e:n.parentElement,s:s.slice(0,40),q,f,n})}}
const klein=new Set;for(const t of T)if(t.f<14&&boven(t.e,t.q)>.6){const k=naam(t.e)+' "'+t.s+'"';if(!klein.has(k)){klein.add(k);uit.push(['letters '+t.f,k])}}
const Z=T.filter(t=>boven(t.e,t.q)>.6);for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){const a=Z[i],b=Z[j];if(a.n===b.n||a.e.contains(b.e)&&a.e===b.e)continue;const x=Math.min(a.q.r,b.q.r)-Math.max(a.q.l,b.q.l),y=Math.min(a.q.b,b.q.b)-Math.max(a.q.t,b.q.t),dik=(gedraaid?x:y);if(x>5&&y>5&&dik>5)uit.push(['over elkaar',naam(a.e)+' "'+a.s+'" en '+naam(b.e)+' "'+b.s+'"'])}
for(const e of document.querySelectorAll('button,a[href],input,[role=button],h1,h2,h3,b,span,p')){if(!zicht(e))continue;const c=getComputedStyle(e);if(/hidden|clip/.test(c.overflowX)&&e.scrollWidth>e.clientWidth+2&&e.textContent.trim()&&e.clientWidth>8&&c.textOverflow!=='ellipsis')uit.push(['afgekapt',naam(e)+' "'+e.textContent.trim().slice(0,40)+'"'])}
for(const e of document.querySelectorAll('button,[role=button],input[type=checkbox],input[type=range],a[data-fm]')){if(!zicht(e)||e.disabled||e.closest('[data-proef]'))continue;const d=e.closest('label')||e,r=d.getBoundingClientRect(),q=snij(d,r);if(r.width<1||q.r-q.l<3||q.b-q.t<3)continue;if(boven(d,q)<.3)continue;if(Math.min(r.width,r.height)<43.5)uit.push(['knop '+Math.round(r.width)+'x'+Math.round(r.height),naam(e)+' "'+(e.textContent.trim()||e.getAttribute('aria-label')||'').slice(0,30)+'"']);if(e.tagName==='BUTTON'&&!e.textContent.trim()&&!e.getAttribute('aria-label')&&!e.title)uit.push(['knop zonder naam',naam(e)])}
return uit}"""
LAND="w=>{Smid.s.tk=100;const A=__sterren.App,o=A.obj[w];A.veld(Smid.plek({n:o.naam,w:o.b,o}),{})}"
VOL={'m':{'ijzer':60,'ijs':50,'koolstof':30,'silicium':30,'zuurstof':20,'titaan':12,'goud':4},'sch':{'schild':2,'motor':2,'ruim':1},'geb':{k:1 for k in'zon kas garage haven smelter telescoop antenne museum'.split()},'klaar':{},'begonnen':20400,'vl':9,'kr':900,'bh':1,'welkom':1,'leer':9,'sp':{'plaat':8,'glas':6}}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
  for mt in MATEN:
   w,h=MT[mt]
   for save in(None,VOL):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers='block');g=c.new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:FOUT.append(str(e)[:300]));W=g.wait_for_timeout
    if save:g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(save)))
    def dicht():
     if g.evaluate("!!document.querySelector('.vel.open')"):g.evaluate("__sterren.App.sluit()")
     W(500)
    def kijk(n,js=None,wacht=600):
     try:
      if js:g.evaluate(js)
      W(wacht);r=g.evaluate(KIJK);g.screenshot(path=f'{U}/{mt}_{n}.png')
      for s,t in r:M.setdefault((n,s.split(' ')[0] if s[:5]!='knop ' else s if 'naam' in s else 'knop te klein',t),set()).add(mt+('' if s[:4] not in('knop','lett') else ' '+s.split(' ',1)[1]))
     except Exception as e:FOUT.append(f'{mt} {n}: {str(e)[:160]}')
    g.goto('http://localhost:8199/');g.wait_for_selector('#start:not([hidden])')
    if not save:
     kijk('start');kijk('hemel',"document.getElementById('zonder').click()",900);kijk('menu',"menuknop.click()")
     for k in('avond','kal','log','inst','tijd'):dicht();g.evaluate("menuknop.click()");W(300);kijk('menu-'+k,f"document.querySelector('#menu [data-m={k}]')?.click()",900)
     dicht();kijk('zoek',"zoek.click()",700)
     for o in('p:Mars','p:Jupiter','s:32349'):kijk('info-'+o[2:],f"__sterren.open(__sterren.App.obj['{o}'])",1500)
     dicht()
    kijk('basis-'+('vol' if save else 'nieuw'),"__sterren.App.basis()",100);g.wait_for_function("laad.hidden&&!!Basis.sc");kijk('basis-'+('vol' if save else 'nieuw'),None,2500)
    if save:
     g.evaluate("bwelkom.hidden=true")
     for k in g.evaluate("Basis.TABS||['pad','silo','taak','schip','sonde','verz','winkel','lab']"):kijk('paneel-'+k,f"Basis.paneel('{k}')",800)
     g.evaluate("Basis.paneel('');if(Plan.aan)Plan.dicht?.()")
     for k in g.evaluate("Basis.KIESBAAR||['koepel','kas','smelter','bord','zon','silo']"):kijk('dok-'+k,f"Basis.kies('{k}')",900)
     g.evaluate("Basis.kies('')");kijk('instellingen',"Instel.toon(false)");g.evaluate("Instel.dicht()")
     for o in('p:Mars','m:Europa'):
      g.evaluate(LAND,o);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden");kijk('landing-kaart-'+o[2:],None,900);kijk('landing-'+o[2:],"document.querySelector('#vkaart:not([hidden]) .vk button')?.click();Veld.v.komt=0;vscan.click()",2500);kijk('rugzak-'+o[2:],"for(const k of Object.keys(Mineralen?.M||{}).slice(0,6))Veld.v.tas[k]=2;vtas_.click()",900);kijk('pauze-'+o[2:],"document.querySelector('#vzak [data-z=dicht]')?.click();vterug.click()",600)
      g.evaluate("(()=>{Instel.dicht();const s=Veld.v;s.kg=0;s.tas={};s.x=0;s.z=6;s.ex.klaarV=1;vterug.click();document.querySelector('[data-d=stop]')?.click();document.querySelector('#vkaart .vk button')?.click()})()");kijk('eindscherm-'+o[2:],None,1200);g.evaluate("document.querySelector('[data-u=verder],[data-u=basis]')?.click()");W(1200)
    c.close()
  b.close()
finally:srv.kill()
for(n,s,t),m in M.items():print(f'{n:22} {s:14} {t}   [{", ".join(sorted(m))}]')
for f in dict.fromkeys(FOUT):print('FOUT',f)
print('KLAAR, meldingen:',len(M),'fouten:',len(FOUT));sys.exit(1 if M or FOUT else 0)
