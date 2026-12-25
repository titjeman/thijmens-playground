// Vel met alle dieren en jagers van dichtbij, voor modelkijk.py: python3 sterren-dev/modelkijk.py sterren /tmp/beest/vel.jpg sterren-dev/velcellen.js 300 300 7
Jagers.zetT(T);const L=[],bx=new T.Box3,sz=new T.Vector3,mi=new T.Vector3;
const cel=(n,maak,kij=.55,f=1)=>{let o=maak();const c={n,lucht:0x39424e,grond:0x6a6660,fov:28,maak:()=>o,licht:[3,5,5],hemi:1.1};o.updateMatrixWorld(true);bx.setFromObject(o);bx.getSize(sz);bx.getCenter(mi);const r=Math.max(sz.x,sz.y*1.1,sz.z*.8)*f;c.sch=r*1.2;const d=r*2.05+.6;c.cam=[mi.x+Math.sin(kij)*d,Math.max(.4,mi.y+r*.22),mi.z+Math.cos(kij)*d];c.kijk=[mi.x,mi.y,mi.z];L.push(c)};
for(const k in Jagers.LIJST){const q=Jagers.LIJST[k];cel(k,()=>{const g=Jagers.bouw(T,k),s={H:()=>0,x:3,z:9,y:0,cy:0,yaw:0,S:new T.Group,beef:0,blok:[],p:{},zd:new T.Vector3(.5,.6,.5),jx:0,jy:0,grond:0x777777,ex:{soort:q,donker:1,z:1,J:[]},ov:{}},j={g,i:0,x:0,z:0,h:0,v:.8,st:'zoekt',tx:0,tz:9,al:.4,t:0,d:6,lucht:0,cd:0,stap:1e12,kijk:0};g.zet(s,j);for(let i=0;i<20;i++)g.tik(s,j,.05,5000+i*50,6);return g},.5,{maaiwagen:.42,nevelrog:.62,stormrog:.62,vorstganger:.8,roodmantel:.8,spiegelman:.8}[k]||.92)}
for(const [k,i] of [['stofpluis',0],['dobber',0],['sneeuwneus',0],['jong',0],['krukel',0],['gapper',0]])cel(k,()=>{const g=Dieren.model(T,k,i);g.anim({v:0,f:0,blij:0,kijk:0},.016,500);return g});

return L;
