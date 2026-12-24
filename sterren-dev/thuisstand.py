# Drie basisstanden voor thuistest.py en thuisbeeld.py: een nieuwe basis, een halve en een volle (niveau 20 met 25 versieringen).
# Tijden zijn altijd ten opzichte van nu, dus de uitkomst hangt niet van de datum af.
import json,os
H=os.path.dirname(os.path.abspath(__file__))
SIER=json.load(open(os.path.join(H,'thuissier.json'))) if os.path.exists(os.path.join(H,'thuissier.json')) else {'25':[],'40':[]}
G='kas smelter keuken zon werkplaats haven telescoop garage lab antenne museum'.split()
def stand(n):
 b={'bh':1,'bas':2,'leer':9,'les2':9,'nvq':[],'klaar':{},'begonnen':20400,'robotn':'Bolt','m':{'ijzer':12,'ijs':14},'sp':{},'tk':80}
 if n=='nieuw':b.update(vl=1,NIV=3,geb={'kas':1},nv={'koepel':1},kr=60,KAS=2)
 if n=='half':b.update(vl=6,NIV=10,geb={k:1 for k in G[:5]},nv={'koepel':3,'kas':2,'smelter':2,'keuken':2,'zon':1,'werkplaats':1},kr=900,KAS=1,WERK={'smelter':['plaat',1],'keuken':['soep',0]},GAST=1,BW='haven',mo=SIER['25'][:8],m={'ijzer':60,'ijs':60,'silicium':20},sp={'plaat':12,'glas':12,'staal':8,'lamp':4})
 if n in('vol','oud40'):b.update(vl=9,NIV=20,geb={k:1 for k in G},nv={'koepel':4,'kas':4,'smelter':4,'keuken':4,'werkplaats':4,'lab':4,'silo':4,'zon':4},kr=4000,KAS=1,WERK={'smelter':['plaat',1],'keuken':['soep',1],'werkplaats':['lamp',0],'lab':['lens',1]},GAST=1,BAK=1,PUT=1,mo=SIER['25' if n=='vol' else '40'],tr={k:1 for k in(['oost','west'] if n=='vol' else ['oost','west','noordoost','noordwest'])},sonde={'v':0,'t':1,'d':'gordel'},rz={'Jupiter':{'b':1,'t':1}},m={'ijzer':60,'ijs':60,'silicium':20},sp={'plaat':20,'glas':20,'staal':9,'lamp':6,'soep':4})
 return b
# in de bladzijde: klokken invullen en opslaan
ZET="""(S,proef)=>{if(localStorage.getItem('thuis.klaar'))return;localStorage.setItem('thuis.klaar','1');const n=Date.now(),NV=[0];S.bed=[];if(S.KAS===2)S.bed=[{r:'lucht',b:n-9e4,e:n-1},{r:'lucht',b:n-3e4,e:n+9e7},{r:'lucht',b:n-9e4,e:n-1}];if(S.KAS===1)S.bed=['sla','kool','lucht','sla','lucht'].map((r,i)=>({r,b:n-1e5,e:i%2?n+9e7:n-1}));S.pr={};for(const k in S.WERK||{})S.pr[k]=[{r:S.WERK[k][0],b:n-1e5,e:S.WERK[k][1]?n-1:n+9e7}];if(S.BW)S.bw={k:S.BW,n:1,b:n-1e6,e:n+1e6};if(S.GAST){S.gast={w:'Titan',s:'koop',k:'plaat',n:2,kr:30,e:5};S.gt=n}if(S.PUT)S.put=1;else S.put=n;if(S.BAK)S.bak=n-9e7;else S.bak=n;for(const k of['WERK','KAS','BW','GAST','PUT','BAK'])delete S[k];localStorage.setItem('sterren.smid',JSON.stringify(S));if(proef){localStorage.setItem('sterren.tester','1');localStorage.setItem('sterren.proef','1');localStorage.setItem('sterren.smid.proef',JSON.stringify(S))}else localStorage.setItem('sterren.proef','0')}"""
def zet(c,n,proef=False):
 S=stand(n);c.add_init_script('('+ZET+')('+json.dumps(S)+','+('true' if proef else 'false')+')')
# niveau en rust: pas te zetten als de app er is
START="""()=>{const S=Smid.s;if(S.NIV){S.erv=Niveau.TOT[S.NIV-1]+5;S.nvl=S.NIV;delete S.NIV}S.nvq=[];S.nws=[];S.les2=9;if(window.Hemel)Hemel.gebeurtenis=()=>null;Smid.bewaar()}"""
