# Schermafbeeldingen van de stronk (nachtgevaar.js) op de nachtvlakte: hoe goed zie je hem op 12, 20 en 30 meter?
# Zet hem recht voor de camera, naast een boom als die er is, en fotografeert op 844 x 390.
# python3 stronkbeeld.py [app] [uitmap]
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__))
D = sys.argv[1] if len(sys.argv) > 1 else H + '/../sterren'
U = sys.argv[2] if len(sys.argv) > 2 else '/tmp/shots/stronk'
os.makedirs(U, exist_ok=True)
STER = os.environ.get('STER', 's:15863')
P = '8193'
srv = subprocess.Popen(['python3', '-m', 'http.server', P, '-d', D], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
time.sleep(1)
E = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
        g = b.new_page(viewport={'width': 844, 'height': 390}, locale='nl-NL')
        g.set_default_timeout(150000)
        g.on('pageerror', lambda e: E.append(str(e)[:300]))
        g.goto(f'http://localhost:{P}/')
        g.wait_for_selector('#start:not([hidden])')
        g.wait_for_function("typeof Meet!=='undefined'&&typeof Rijk!=='undefined'")
        g.evaluate("()=>{const S=Smid.s;S.leer=9;S.bh=1;S.bas=2;S.les2=9;Klank.zet(false);Hemel.gebeurtenis=()=>null;Opening.nodig=()=>false;document.getElementById('zonder').click()}")
        g.evaluate("([w])=>{const A=__sterren.App,o=A.obj[w];Smid.s.tk=150;Smid.s.vl=12;for(const i in RijkGevaar.dwing)delete RijkGevaar.dwing[i];RijkGevaar.dwing.nacht='nacht';Tocht.kies('blij');A.veld(Smid.plek({n:o.naam,ster:o,o}),{})}", [STER])
        g.wait_for_function("laad.hidden&&!!Veld.v?.bl?.rijk&&!Veld.v.af&&vwacht.hidden")
        g.evaluate("document.querySelector('#vkaart:not([hidden]) .vk button')?.click()")
        g.wait_for_timeout(1500)
        for d in (12, 20, 30):
            r = g.evaluate("""(d)=>{const s=Veld.v,G=s.bl.gevaar;if(!G)return 'geen gevaar';
              const V=G.g.position.constructor,f=new V;s.cam.getWorldDirection(f);f.y=0;f.normalize();{const a=.2,c=Math.cos(a),n=Math.sin(a),x=f.x*c-f.z*n;f.z=f.x*n+f.z*c;f.x=x} // iets opzij, anders staat je eigen reiziger ervoor
              
              // liefst naast een boom die ongeveer op d meter recht vooruit staat
              let x=s.x+f.x*d,z=s.z+f.z*d,best=1e9;
              for(const[bx,bz,r]of s.blok){const D=Math.hypot(bx-s.x,bz-s.z),vo=((bx-s.x)*f.x+(bz-s.z)*f.z)/D;if(vo<.9||Math.abs(D-d)>5||r<.35)continue;const k=Math.abs(D-d)-vo*3;if(k<best){best=k;x=bx-f.z*(r+.5);z=bz+f.x*(r+.5)}}
              G.x=x;G.z=z;G.y=s.H(x,z);G.h=Math.atan2(s.x-x,s.z-z);G.pose=0;G.st='ver';G.wacht=1e9;G.komt=0;G.sinds=G.tijd;G.g.visible=true;s.ov.ti=21;
              return [Math.hypot(x-s.x,z-s.z).toFixed(1),best<1e9]}""", d)
            g.wait_for_timeout(900)
            g.screenshot(path=f'{U}/stronk{d}.png')
            print(d, 'm:', r, flush=True)
        b.close()
finally:
    srv.kill()
print('fouten:', E[:2] if E else 'geen')
