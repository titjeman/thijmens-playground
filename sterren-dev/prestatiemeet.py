# Prestaties meten in een echte browser met een echte grafische kaart. Werkt op Windows en Linux.
#   python prestatiemeet.py <map van de app> <uit.json> [wat] [werelden] [cpu] [breedte x hoogte] [seconden lopen]
#   wat: werelden | basis | start | lek | schaduw       cpu: vertraging van de processor (4 = middenklasse telefoon, 6 = oude telefoon)
#   python prestatiemeet.py sterren voor.json werelden p:Mars,m:Titan,s:21421 4
# Telt op het laagste niveau (elke tekenopdracht van WebGL), dus schaduw en elke andere pas tellen mee, ook als three.js zijn teller tussendoor leegt.
# Draai fps-metingen altijd alleen: twee browsers tegelijk geven onzin. Vergelijk voor en na op dezelfde computer.
# 'ijk' is hoe lang een vast rekensommetje duurt, vlak voor elke wereld. Loopt dat op, dan was de computer met iets anders bezig en telt de meting niet.
# De CPU-vertraging remt alleen javascript, niet de grafische kaart: 'gpu' is de echte tijd op de kaart van deze computer.
import sys,os,json,time,gzip,threading,functools,statistics as st
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
A=sys.argv+['']*8
APP=A[1] or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');UIT=A[2] or 'meting.json';WAT=A[3] or 'werelden'
WL=(A[4] or 'p:Moon,p:Mars,m:Io,m:Europa,m:Titan,p:Venus,p:Pluto,m:Ganymede,x:enceladus,x:ceres,x:miranda,x:bennu,s:21421,s:91262,s:71683').split(',')
CPU=float(A[5] or 4);BW,BH=map(int,(A[6] or '844x390').split('x'));SEC=float(A[7] or 12)
GZ={}
class Stil(SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a):pass
    # tekst ingepakt versturen, net als GitHub Pages: anders meet je een veel te zware start
    def do_GET(s):
        f=s.translate_path(s.path)
        if os.path.isdir(f): f=os.path.join(f,'index.html')
        if not f.endswith(('.js','.css','.html','.webmanifest')) or not os.path.exists(f): return super().do_GET()
        k=(f,os.path.getmtime(f))
        if k not in GZ: GZ[k]=gzip.compress(open(f,'rb').read(),6)
        s.send_response(200);s.send_header('Content-Type',s.guess_type(f));s.send_header('Content-Encoding','gzip');s.send_header('Content-Length',str(len(GZ[k])));s.send_header('Cache-Control','max-age=600');s.end_headers();s.wfile.write(GZ[k])
    def handle(s):
        try: super().handle()
        except (ConnectionError,OSError): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Stil,directory=APP));srv.daemon_threads=True
threading.Thread(target=srv.serve_forever,daemon=True).start();URL=f'http://localhost:{srv.server_address[1]}/'
HAAK=r"""(()=>{const M=window.__M={f:{d:0,t:0},beeld:[],prog:0,shaders:0,tex:0,texB:0,buf:0,geoB:0,gpu:[],aan:false,lang:[]};
const P=WebGL2RenderingContext.prototype,tri=(m,n)=>m===4?n/3:m===5||m===6?Math.max(0,n-2):0;
const om=(k,f)=>{const o=P[k];P[k]=function(...a){f.call(this,a);return o.apply(this,a)}};
om('drawElements',a=>{M.f.d++;M.f.t+=tri(a[0],a[1])});om('drawArrays',a=>{M.f.d++;M.f.t+=tri(a[0],a[2])});
om('drawElementsInstanced',a=>{M.f.d++;M.f.t+=tri(a[0],a[1])*a[4]});om('drawArraysInstanced',a=>{M.f.d++;M.f.t+=tri(a[0],a[2])*a[3]});
const mt=(k,n)=>{const o=P[k];P[k]=function(...a){const r=o.apply(this,a);if(r)M[n]++;return r}};mt('createProgram','prog');mt('createTexture','tex');mt('createBuffer','buf');
om('deleteProgram',a=>{if(a[0])M.prog--});om('deleteTexture',a=>{if(a[0])M.tex--});om('deleteBuffer',a=>{if(a[0])M.buf--});
om('linkProgram',()=>{M.f.p=(M.f.p||0)+1});om('bufferData',a=>{M.f.b=(M.f.b||0)+(a[1]?.byteLength||0)});
om('texStorage2D',a=>{M.f.x=(M.f.x||0)+1});om('texImage2D',a=>{M.f.x=(M.f.x||0)+1});
const raf=requestAnimationFrame.bind(window);let vorig=0,gl=null,ext=null,Q=[];
window.requestAnimationFrame=cb=>raf(n=>{const a=performance.now();cb(n);M.js=(M.js||0)+performance.now()-a});
const g0=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){const c=g0.call(this,t,...a);if(c&&t==='webgl2'){gl=c;ext=c.getExtension('EXT_disjoint_timer_query_webgl2')}return c};
let q=null;const eind=()=>{if(q&&gl){gl.endQuery(ext.TIME_ELAPSED_EXT);Q.push(q);q=null}};
(function lus(n){raf(lus);if(ext&&gl&&!gl.isContextLost()){try{eind();while(Q.length&&gl.getQueryParameter(Q[0],gl.QUERY_RESULT_AVAILABLE)){const r=gl.getQueryParameter(Q[0],gl.QUERY_RESULT)/1e6;gl.deleteQuery(Q.shift());if(M.aan&&r>.05)M.gpu.push(r)}if(M.aan&&Q.length<6){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}}catch{}}
 if(M.aan&&vorig)M.beeld.push([n-vorig,M.js||0,M.f.d,M.f.t|0,M.f.p||0,M.f.x||0,M.f.b||0]);M.js=0;M.f={d:0,t:0};vorig=n})(0);
M.reset=()=>{M.beeld=[];M.gpu=[];M.aan=true};})()"""
OPSLAG={'m':{'ijzer':900,'ijs':900,'koolstof':900,'silicium':900,'titaan':900},'sch':{'schild':1,'motor':3},'geb':{'zon':2,'garage':1,'kas':2},'klaar':{},'vl':14,'leer':5,'les2':9,'bh':1,'bas':2,'op1':2,'rel':{'Moon':1,'Mars':1},'tk':100}
def kwart(l,p):
    l=sorted(l);return l[min(len(l)-1,int(len(l)*p))] if l else 0
def vat(m):
    b=m['beeld'][2:];f=[x[0] for x in b]
    if not f:return {}
    # hapering: een beeld dat meer dan twee keer zo lang duurt als gewoon en boven 50 ms zit
    md=st.median(f);h=[x for x in b if x[0]>max(50,2.2*md)]
    return {'fps':round(1000/(sum(f)/len(f)),1),'ms':round(md,1),'p95':round(kwart(f,.95),1),'langst':round(max(f)),'js':round(st.median([x[1] for x in b]),1),'js95':round(kwart([x[1] for x in b],.95),1),'gpu':round(st.median(m['gpu']),1) if m['gpu'] else None,
        'haperingen':len(h),'haper_met_shader':sum(1 for x in h if x[4]),'haper_met_plaatje':sum(1 for x in h if x[5]),'haper_met_vorm':sum(1 for x in h if x[6]>2e5),'shaders_onderweg':sum(x[4] for x in b),'drie':round(st.median([x[3] for x in b])),'drie_max':max(x[3] for x in b),'opdr':round(st.median([x[2] for x in b])),'opdr_max':max(x[2] for x in b),
        'programmas':m['prog'],'plaatjes':m['tex'],'buffers':m['buf']}
# waar zitten de driehoeken? per onderdeel van het beeld, zonder schaduw, alleen wat zichtbaar aanstaat
IJK="()=>{let b=1e9;for(let k=0;k<4;k++){const t=performance.now();let x=0;for(let i=0;i<4e6;i++)x+=Math.sin(i);window.__x=x;b=Math.min(b,performance.now()-t)}return Math.round(b)}"
DEEL=r"""()=>{const s=Veld.v;if(!s)return[];const L=[];const tel=o=>{let t=0,d=0;(function r(o){if(!o.visible)return;if(o.isMesh&&o.geometry){const g=o.geometry,n=g.index?g.index.count:g.attributes.position?.count||0;const q=Math.min(n,g.drawRange.count)/3*(o.isInstancedMesh?o.count:1);if(q>0){t+=q;d++}}o.children.forEach(r)})(o);return[t|0,d]};
 for(const o of s.S.children){const[t,d]=tel(o);if(t>4000||d>8)L.push([o.name||o.userData?.naam||o.type+(o.geometry?':'+o.geometry.type:'')+(o.isInstancedMesh?' x'+o.count:''),t,d,o.castShadow?1:0])}return L.sort((a,b)=>b[1]-a[1]).slice(0,12)}"""
LAND="""w=>{const A=__sterren.App,o=A.obj[w],p=w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o});window.__t0=performance.now();A.veld(p,{})}"""
LOOP=r"""()=>{const s=Veld.v;if(!s||s.af)return;s.o2=1;if(s.ov){s.ov.ti=21;s.ov.e=1}const kn=document.querySelector('#vkaart:not([hidden]) .vk button');if(kn&&!/Opstijgen/.test(kn.innerText))kn.click();
 // rondje: rechtuit, langzaam draaien, en loslaten van wie vastloopt
 s.jy=1;s.jx=.15;s.yaw+=.02;const v=window.__vp||[0,0];if(Math.hypot(s.x-v[0],s.z-v[1])<.4)s.yaw+=.9;window.__vp=[s.x,s.z]}"""
with sync_playwright() as p:
    try: b=p.chromium.launch(channel='chrome',args=['--mute-audio'])
    except Exception: b=p.chromium.launch(args=['--mute-audio'])
    F=[]
    def nieuw(opslag=OPSLAG,sw='block'):
        c=b.new_context(viewport={'width':BW,'height':BH},device_scale_factor=3,has_touch=True,is_mobile=True,locale='nl-NL',timezone_id='Europe/Amsterdam',service_workers=sw);g=c.new_page();g.set_default_timeout(90000)
        g.on('pageerror',lambda e:F.append(str(e)[:300]));g.on('console',lambda m:F.append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else 0)
        g.add_init_script(HAAK)
        if opslag:g.add_init_script("if(!localStorage.getItem('sterren.smid'))localStorage.setItem('sterren.smid',%s)"%json.dumps(json.dumps(opslag)))
        cd=c.new_cdp_session(g);cd.send('Performance.enable');return c,g,cd
    def geheugen(cd):
        cd.send('HeapProfiler.collectGarbage');m={x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']};return round(m['JSHeapUsedSize']/1e6)
    def open_(g): g.goto(URL);g.wait_for_selector('#start:not([hidden])');g.evaluate("Hemel.gebeurtenis=()=>null");g.evaluate("document.getElementById('zonder').click()");g.wait_for_timeout(600)
    R={'app':os.path.abspath(APP),'cpu':CPU,'beeld':f'{BW}x{BH}','wat':WAT,'uitslag':{}}
    def schrijf(k,v): R['uitslag'][k]=v;print(k,json.dumps({a:c for a,c in v.items() if a!='delen'},ensure_ascii=False),flush=True)
    if WAT in('werelden','lek'):
        c,g,cd=nieuw();open_(g)
        R['renderer']=g.evaluate("(()=>{const c=document.createElement('canvas').getContext('webgl'),e=c.getExtension('WEBGL_debug_renderer_info');return c.getParameter(e.UNMASKED_RENDERER_WEBGL)})()");print(R['renderer'])
        for i,w in enumerate(WL):
            try:
                ijk=g.evaluate(IJK);cd.send('Emulation.setCPUThrottlingRate',{'rate':CPU});g.evaluate("Smid.s.tk=100");g.evaluate("__M.reset()");t=time.time();g.evaluate(LAND,w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.classList.contains('weg')",timeout=80000)
                laad=round(time.time()-t,1);ladl=round(max([x[0] for x in g.evaluate('__M.beeld')] or [0]))
                if WAT=='lek':
                    g.wait_for_timeout(2500);u=vat(g.evaluate('({beeld:__M.beeld.slice(-60),gpu:[],prog:__M.prog,tex:__M.tex,buf:__M.buf})'));r={'laad':laad,**{k:u.get(k) for k in('programmas','plaatjes','buffers')}}
                else:
                    # eerste vijf tellen na het laadscherm, stilstaand; daarna lopen
                    g.evaluate("__M.reset()");g.wait_for_timeout(4000);s0=vat(g.evaluate('__M'));g.evaluate("__M.reset()");t=time.time()
                    while time.time()-t<SEC: g.evaluate(LOOP);g.wait_for_timeout(250)
                    l=vat(g.evaluate('__M'));g.evaluate("Veld.v&&(Veld.v.jx=Veld.v.jy=0)");r={'laad':laad,'langste_beeld_laden':ladl,'eerst':{k:s0.get(k) for k in('fps','ms','langst','haperingen','shaders_onderweg')},**l,'scherpte':g.evaluate("Veld.v?.kwal||0"),'heap':geheugen(cd),'delen':g.evaluate(DEEL)}
            except Exception as e: r={'mislukt':str(e)[:200]}
            r['ijk']=ijk;cd.send('Emulation.setCPUThrottlingRate',{'rate':1});g.evaluate("Veld.dicht()");g.wait_for_timeout(500);g.evaluate("(()=>{const l=document.getElementById('veld');if(!l.hidden)Veld.dicht()})()");g.wait_for_timeout(300)
            if WAT=='lek': r.update(heap_na=geheugen(cd),**{k+'_na':v for k,v in g.evaluate('({prog:__M.prog,tex:__M.tex,buf:__M.buf})').items()})
            schrijf(f'{i+1} {w}' if WAT=='lek' else w,r)
        c.close()
    if WAT=='schaduw':
        # wat gebeurt er als kwaliteit.js op een trage telefoon de schaduw uitzet? Mag geen nieuwe programma's kosten
        c,g,cd=nieuw();open_(g)
        for w in WL:
            g.evaluate("Smid.s.tk=100");g.evaluate(LAND,w);g.wait_for_function("!veld.hidden&&vwacht.hidden&&!!Veld.v&&laad.classList.contains('weg')",timeout=80000);g.wait_for_timeout(1500);voor=g.evaluate("[Veld.v.zon.castShadow,Veld.v.schW,Veld.v.kwal||0]");g.evaluate("__M.reset();Veld.v.schW=false");g.wait_for_function("__M.beeld.length>40");m=g.evaluate('__M')
            schrijf(w,{"voor":voor,"na":g.evaluate("[Veld.v.zon.castShadow,Veld.v.schW]"),"beelden":len(m["beeld"]),"langste_beeld":round(max(x[0] for x in m['beeld'])),'nieuwe_programmas':sum(x[4] for x in m['beeld'])});g.evaluate("Veld.dicht()");g.wait_for_timeout(500);g.evaluate("veld.hidden||Veld.dicht()");g.wait_for_timeout(300)
        c.close()
    if WAT=='basis':
        c,g,cd=nieuw();open_(g);cd.send('Emulation.setCPUThrottlingRate',{'rate':CPU});g.evaluate("__M.reset()");t=time.time();g.evaluate("basisknop.click()");g.wait_for_function("!document.getElementById('basis').hidden&&!!Basis.sc&&laad.hidden");laad=round(time.time()-t,1);g.wait_for_timeout(1500);g.evaluate("document.querySelector('#bkaart:not([hidden]) button.vol')?.click()");g.evaluate("__M.reset()");g.wait_for_timeout(int(SEC*1000));schrijf('basis',{'laad':laad,**vat(g.evaluate('__M')),'heap':geheugen(cd)})
    if WAT=='start':
        # eerste bezoek met lege opslag: tijd tot de knoppen er staan, tot de opening speelbaar is, en hoeveel er over de lijn ging. 4G en trage 4G zoals in Lighthouse
        for naam,down,rtt,cpu in(('4g',9e6,60,CPU),('traag4g',1.6e6,150,CPU)):
            c,g,cd=nieuw(None);N={'n':0,'b':0,'js':0};cd.send('Network.enable');cd.on('Network.loadingFinished',lambda e:N.update(n=N['n']+1,b=N['b']+e['encodedDataLength']))
            cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':rtt,'downloadThroughput':down/8,'uploadThroughput':down/16});cd.send('Emulation.setCPUThrottlingRate',{'rate':cpu});t=time.time();g.goto(URL,wait_until='commit');g.wait_for_selector('#start:not([hidden])');r={'start':round(time.time()-t,1),'verzoeken_start':N['n'],'MB_start':round(N['b']/1e6,2)}
            g.wait_for_timeout(300);tik=time.time();g.evaluate("document.getElementById('metbasis').click()");g.wait_for_function("opening.classList.contains('er')&&!!Opening.v");r.update(speelbaar=round(time.time()-t,1),na_tik=round(time.time()-tik,1),verzoeken=N['n'],MB=round(N['b']/1e6,2));schrijf(naam,r);c.close()
    R['fouten']=F;json.dump(R,open(UIT,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('fouten:',len(F),F[:5]);b.close()
srv.shutdown()
