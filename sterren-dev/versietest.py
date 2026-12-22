# Klopt het versienummer overal, en zit elk bestand in de cache? python3 versietest.py [app] [git-ref van wat nu live staat]
# Met een ref: is de app veranderd, dan moet het nummer omhoog zijn. Anders houden telefoons de oude versie.
import re,sys,os,subprocess
H=os.path.dirname(os.path.abspath(__file__));D=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','sterren');F=[]
def ok(n,v,x=''):
 print('ok  ' if v else 'MIS ',n,'' if v else x)
 if not v:F.append(n)
h=open(D+'/index.html').read();s=open(D+'/sw.js').read();V=set(re.findall(r'src="[\w.-]+\.js\?v=(\w+)"',h));K=re.search(r"K='sterren-(\d+)'",s)[1]
ok('elk script heeft hetzelfde nummer',len(V)==1,V);ok('cache heeft hetzelfde nummer',V=={K},(V,K))
J=re.findall(r'src="([\w.-]+\.js)(\?v=\w+)?"',h);ok('elk script heeft een nummer',all(q[1] for q in J),[q[0] for q in J if not q[1]])
B=re.findall(r"'([^']+)'",re.search(r'B=\[(.*?)\]',s)[1]);ok('elk script zit in de cache',all(q[0] in B for q in J),[q[0] for q in J if q[0] not in B])
ok('elk bestand in de cache bestaat',all(b=='./' or os.path.exists(f'{D}/{b}') for b in B),[b for b in B if b!='./' and not os.path.exists(f'{D}/{b}')])
if len(sys.argv)>2:
 g=lambda *a:subprocess.run(['git','-C',H,*a],capture_output=True,text=True)
 r=g('show',sys.argv[2]+':sterren/sw.js');ok('live versie gevonden',r.returncode==0,r.stderr[:200])
 if r.returncode==0:
  oud=int(re.search(r"K='sterren-(\d+)'",r.stdout)[1]);anders=g('diff','--quiet',sys.argv[2],'HEAD','--',':/sterren').returncode!=0;ok(f'app veranderd: nummer {oud} moet omhoog',not anders or int(K)>oud,K)
print('KLAAR, fouten:',len(F));sys.exit(1 if F else 0)
