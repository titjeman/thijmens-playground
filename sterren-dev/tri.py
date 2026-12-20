import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
D=sys.argv[1];srv=subprocess.Popen(['python3','-m','http.server','8462','-d',D],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
MEET="""([S,ren,cam])=>{ren.info.autoReset=false;ren.info.reset();ren.render(S,cam);const r={tri:ren.info.render.triangles,calls:ren.info.render.calls};const sm=ren.shadowMap.enabled;ren.shadowMap.enabled=false;ren.info.reset();ren.render(S,cam);r.zonder=[ren.info.render.triangles,ren.info.render.calls];ren.shadowMap.enabled=sm;ren.shadowMap.needsUpdate=true;ren.info.autoReset=true;const per={};
 S.traverseVisible(o=>{if(!(o.isMesh||o.isPoints))return;const g=o.geometry;const n=Math.round((g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1));let p=o,nm='';while(p&&!nm){nm=p.naam||p.name||'';p=p.parent}const k=(nm||'?')+':'+g.type.replace('Geometry','');per[k]=(per[k]||0)+n});
 const ind=[];S.traverseVisible(o=>{if(!o.isMesh)return;const g=o.geometry;const n=Math.round((g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1));if(n>4000)ind.push([n,g.type,(o.isInstancedMesh?'inst'+o.count:'')+(o.castShadow?' S':'')+(o.frustumCulled?'':' nocull'),o.material.type,Math.round(o.position.x)+','+Math.round(o.position.z),o.parent?.type,o.renderOrder,o.material.color?.getHexString?.()])});r.per=Object.entries(per).filter(([k])=>k.startsWith('vul')||k.startsWith('tap')).map(([k,v])=>k+' '+(v/1000).toFixed(1)+'k');r.groot=ind.sort((a,b)=>b[0]-a[0]).slice(0,10);r.top=Object.entries(per).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>k+' '+(v/1000).toFixed(1)+'k');return r}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.add_init_script(("{let a=SEED;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}").replace("SEED",__import__("os").environ.get("SEED","12345")));g.goto('http://localhost:8462/');g.wait_for_timeout(900)
  g.evaluate("()=>{const S=Smid.s;S.vl=9;S.leer=9;S.tk=150;S.geb={kas:1,smelter:1,zon:1,garage:1,telescoop:1,antenne:1,museum:1,haven:1};document.getElementById('zonder').click();__sterren.App.basis()}");g.wait_for_function("laad.hidden&&!!Basis.sc",timeout=60000);g.wait_for_timeout(1500)
  print('BASIS',json.dumps(g.evaluate("(f=>f([Basis.sc,Basis.ren,Basis.cam]))("+MEET+")")))
  g.evaluate("__sterren.App.terug()");g.wait_for_timeout(500)
  for w in sys.argv[2].split(','):
   g.evaluate("Smid.s.tk=150");g.evaluate("""w=>{const A=__sterren.App,o=A.obj[w];A.veld(w[0]=='x'?Smid.plek({bron:w.slice(2),n:w.slice(2)}):Smid.plek(o.soort=='ster'?{n:o.naam,ster:o,o}:{n:o.naam,w:o.b,o}),{})}""",w);g.wait_for_function("laad.hidden&&!!Veld.v&&vwacht.hidden",timeout=90000);g.evaluate("document.querySelector('#vkaart .vk button')?.click();Veld.v.komt=0");g.wait_for_timeout(800)
   print(w,json.dumps(g.evaluate("(f=>f([Veld.v.S,Veld.ren,Veld.v.cam]))("+MEET+")")))
   g.evaluate("(()=>{const s=Veld.v;s.kg=0;s.tas={};s.x=0;s.z=6;s.ex.klaarV=1;Veld.dicht();__sterren.App.terug()})()");g.wait_for_timeout(600)
  b.close()
srv.kill()
