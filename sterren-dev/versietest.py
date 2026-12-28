# Klopt het versienummer overal, en zit elk bestand in de cache? python3 versietest.py [app] [git-ref van wat nu live staat]
# Met een ref: is de app veranderd, dan moet het nummer omhoog zijn. Anders houden telefoons de oude versie.
import re,sys,os,subprocess
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren');F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x)
 if not v:F.append(n)
h=open(D+'/index.html',encoding='utf-8').read();s=open(D+'/sw.js',encoding='utf-8').read();V=set(re.findall(r'src="[\w.-]+\.js\?v=(\w+)"',h));K=re.search(r"K='sterren-(\d+)'",s)[1]
ok('elk script heeft hetzelfde nummer',len(V)==1,V);ok('cache heeft hetzelfde nummer',V=={K},(V,K))
J=re.findall(r'src="([\w.-]+\.js)(\?v=\w+)?"',h);ok('elk script heeft een nummer',all(q[1] for q in J),[q[0] for q in J if not q[1]])
# sw.js bewaart alles wat in index.html een ?v= heeft, plus de lijst B: een script hoeft dus maar op een plek te staan
U=[a or b for a,b in re.findall(r'<script\b[^>]*\ssrc="([^"]+)"|<link rel="stylesheet" href="([^"]+)"',h)];ok('elk script en elke stijl heeft ?v=nummer, dus zit in de cache',all(re.fullmatch(r'[\w./-]+\.(js|css)\?v=\d+',u) for u in U),[u for u in U if not re.fullmatch(r'[\w./-]+\.(js|css)\?v=\d+',u)]);ok('ook de stijlen hebben dat nummer',{u.split('=')[1] for u in U}=={K},{u.split('=')[1] for u in U})
ok('geen script twee keer',len(J)==len({q[0] for q in J}),sorted(q[0] for q in J if [x[0] for x in J].count(q[0])>1))
# zonder defer draait een script voor alle andere en bestaan de namen die het nodig heeft nog niet
X=[t for t in re.findall(r'<script\b[^>]*\ssrc="[^>]*>',h) if ' defer' not in t];ok('elk script heeft defer',not X,X);ok('app.js is het laatste van het beginscherm',re.search(r'app\.js[^\n]*\n<!-- SPEL -->',h.replace('\r','')))
los=[f for f in os.listdir(D) if f.endswith('.js') and f not in('sw.js','three.module.min.js') and f not in [q[0] for q in J]];ok('elk script in de map staat in index.html',not los,los)
B=[u.split('?')[0] for u in U]+re.findall(r"'([^']+)'",re.search(r'B=\[(.*?)\]',s)[1])
ok('elk bestand in de cache bestaat',all(b=='./' or os.path.exists(f'{D}/{b}') for b in B),[b for b in B if b!='./' and not os.path.exists(f'{D}/{b}')])
if len(sys.argv)>2:
 g=lambda *a:subprocess.run(['git','-C',H,*a],capture_output=True,text=True)
 r=g('show',sys.argv[2]+':sterren/sw.js');ok('live versie gevonden',r.returncode==0,r.stderr[:200])
 if r.returncode==0:
  oud=int(re.search(r"K='sterren-(\d+)'",r.stdout)[1]);anders=g('diff','--quiet',sys.argv[2],'HEAD','--',':/sterren').returncode!=0;ok(f'app veranderd: nummer {oud} moet omhoog',not anders or int(K)>oud,K)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
