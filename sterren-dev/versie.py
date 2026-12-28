# Zet het versienummer overal tegelijk, of zet er een script bij.
#   python3 sterren-dev/versie.py 70                        nummer omhoog: sw.js (K) en elke ?v= in index.html
#   python3 sterren-dev/versie.py + vertrek.js uitslag.js   nieuw script vertrek.js, vlak na uitslag.js. Zonder tweede naam: achteraan bij het spel
# Meer lijsten zijn er niet: de service worker en de laadbalk lezen index.html. Controle: versietest.py
import re,sys,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren');I,S=D+'/index.html',D+'/sw.js'
lees=lambda f:open(f,encoding='utf-8',newline='').read()
def zet(f,t):open(f,'w',encoding='utf-8',newline='').write(t)
h,s=lees(I),lees(S);nu=re.search(r"K='sterren-(\d+)'",s)[1];A=sys.argv[1:]
if A and A[0].isdigit():
 if int(A[0])<=int(nu):sys.exit(f'Het nummer is nu {nu} en moet omhoog')
 h,n=re.subn(r'\?v=\d+',f'?v={A[0]}',h);zet(I,h);zet(S,s.replace(f"K='sterren-{nu}'",f"K='sterren-{A[0]}'"));print(f'versie {nu} is nu {A[0]}, {n} bestanden')
elif A and A[0]=='+' and len(A)>1:
 n,na=A[1],A[2] if len(A)>2 else None
 if not os.path.exists(f'{D}/{n}'):sys.exit(n+' bestaat niet')
 if f'src="{n}?' in h:sys.exit(n+' staat er al')
 r=f'<script src="{n}?v={nu}" defer></script>';nl='\r\n' if '\r\n' in h else '\n'
 m=re.search(rf'<script src="{re.escape(na)}\?v=\d+" defer></script>',h) if na else None
 if na and not m:sys.exit(na+' niet gevonden')
 h=h[:m.end()]+nl+r+h[m.end():] if m else h.replace('<!-- EINDE SCRIPTS -->',r+nl+'<!-- EINDE SCRIPTS -->')
 zet(I,h);print(n,'toegevoegd, na',na or 'het laatste script van het spel')
else:print(__doc__ or open(__file__,encoding='utf-8').read().split('import')[0]);sys.exit(1)
