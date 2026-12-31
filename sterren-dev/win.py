# Draait een bestaande (Linux-)test op Windows, zonder die test te veranderen. python win.py <test> [app] [uitmap] [rest]
#   python sterren-dev/win.py basistest            python sterren-dev/win.py greeptest regels   (woord dat geen map is = vierde argument)
# Maakt een kopie van sterren-dev met Windows-paden, de echte grafische kaart en eigen poorten, zodat meerdere werkmappen tegelijk kunnen testen.
import sys,os,re,shutil,subprocess,tempfile,zlib
import time
H=os.path.dirname(os.path.abspath(__file__))
# wachtrij: hooguit twee browsertests tegelijk op deze computer (weinig geheugen). Een slot valt vanzelf vrij als het proces stopt
def slot(n):
    try:import msvcrt
    except ImportError:return []
    # wie het eerst komt, is het eerst aan de beurt: een kaartje met tijd en procesnummer. Een kaartje dat niemand vasthoudt, is van een gestopt proces en gaat weg
    d=tempfile.gettempdir();mijn=os.path.join(d,'sterren-kaartje-%015d-%d'%(time.time()*1000,os.getpid()));kf=open(mijn,'w')
    kf.write('x');kf.flush();kf.seek(0);msvcrt.locking(kf.fileno(),msvcrt.LK_NBLCK,1)
    def aan_de_beurt():
        for k in sorted(q for q in os.listdir(d) if q.startswith('sterren-kaartje-')):
            w=os.path.join(d,k)
            if w==mijn:return True
            try:os.remove(w)          # lukt op Windows alleen als niemand hem open heeft
            except OSError:return False
        return True
    h=[];t0=time.time()
    while not aan_de_beurt():time.sleep(1)
    while len(h)<n:
        for i in range(2):
            if any(k==i for k,_ in h):continue
            f=open(os.path.join(tempfile.gettempdir(),'sterren-slot%d'%i),'a+')
            try:f.seek(0);msvcrt.locking(f.fileno(),msvcrt.LK_NBLCK,1);h.append((i,f))
            except OSError:f.close()
            if len(h)==n:break
        if len(h)<n:
            if n>1 and h and time.time()-t0>20:   # niet op elkaar blijven wachten
                for _,f in h:f.close()
                h=[];t0=time.time()
            time.sleep(1)
    kf.close()
    try:os.remove(mijn)
    except OSError:pass
    return h
# eigen script via de wachtrij: python win.py --los script.py ...   ;  --alleen: beide plekken, voor snelheidsmetingen
if sys.argv[1] in('--los','--alleen'):
    S_=slot(2 if sys.argv[1]=='--alleen' else 1);sys.exit(subprocess.run([sys.executable,'-u',*sys.argv[2:]],env={**os.environ,'PYTHONUTF8':'1'}).returncode)
S_=slot(1);T=sys.argv[1].removesuffix('.py');R=sys.argv[2:]
APP=os.path.join(H,'..','sterren')
if R and os.path.isdir(R[0]):APP=R.pop(0)
APP=os.path.realpath(APP).replace('\\','/')
TMP=os.path.join(tempfile.gettempdir(),'sd%d-%d'%(os.getpid(),time.time())).replace('\\','/');DEV=TMP+'/sterren-dev';UIT=TMP+'/uit'
if R and ('/' in R[0] or '\\' in R[0]):UIT=R.pop(0)
CH=next((c for c in(r'C:\Program Files\Google\Chrome\Application\chrome.exe',r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')if os.path.exists(c)),'').replace('\\','/')
PY=getattr(sys,'_base_executable',sys.executable).replace('\\','/')
K=1000*(2+zlib.crc32((H+T+''.join(R)).encode())%40)   # vaste sprong per werkmap en test
shutil.copytree(H,DEV,ignore=shutil.ignore_patterns('dashboard','oud','iconen','__pycache__'));os.makedirs(UIT,exist_ok=True)
# de gewone http.server weigert op Windows verbindingen bij veel bestanden tegelijk (wachtrij van 5)
open(DEV+'/winserver.py','w').write("import sys,functools\nfrom http.server import ThreadingHTTPServer as S,SimpleHTTPRequestHandler as Q\nS.request_queue_size=256\nS(('',int(sys.argv[1])),functools.partial(Q,directory=sys.argv[3])).serve_forever()\n")
poort=lambda m:m[1]+str(int(m[2])+K)
for f in os.listdir(DEV):
    if not f.endswith(('.py','.js')) or f=='win.py':continue
    p=DEV+'/'+f;t=open(p,encoding='utf-8').read()
    t=t.replace('/usr/bin/google-chrome',CH).replace("'python3'",repr(PY)).replace('/tmp/',TMP+'/')
    if 'ZACHT' not in os.environ:t=t.replace("'--use-gl=angle','--use-angle=swiftshader'","'--use-angle=d3d11','--mute-audio','--disable-speech-api','--disable-speech-synthesis-api'")   # ZACHT=1: zonder grafische kaart, zoals GitHub
    t=re.sub(r"((?:localhost|127\.0\.0\.1):)([89]\d{3})\b",poort,t);t=re.sub(r"(http\.server',\s*')([89]\d{3})(?=')",poort,t)
    t=t.replace("'-m','http.server'",repr(DEV+'/winserver.py'))
    open(p,'w',encoding='utf-8',newline='\n').write(t)
r=1
try:r=subprocess.run([sys.executable,'-u',DEV+'/'+T+'.py',APP,UIT,*R],env={**os.environ,'PYTHONUTF8':'1'}).returncode
finally:
    if r==0 or 'NAKIJK' not in os.environ:shutil.rmtree(DEV if UIT.startswith(TMP) else TMP,ignore_errors=True)
    print('klaar, code',r,'beelden in',UIT)
sys.exit(r)
