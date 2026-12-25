// Speelt een blije wereld zoals een kind: naar de pijl toe, en op de knop als die iets doet. Geeft terug wat de vingers doen. Voor blijtest.py en blijkijk.py
()=>{const s=Veld.v,b=s?.bl;if(!b||s.af)return null;const n=v=>Math.max(-1,Math.min(1,v)),h=a=>Math.atan2(Math.sin(a),Math.cos(a)),d=b.fase==='spel'?b.W.doel(s,b):null,r={jx:0,jy:0,druk:0,fase:b.fase,n:b.n,max:b.max,t:s.duurt,kaart:!!document.getElementById('vblijk')};if(b.fase!=='spel')return r;
const naar=(x,z,v=1)=>{const t=Math.atan2(x-s.x,z-s.z);r.jx=Math.sin(s.yaw-t)*v;r.jy=Math.cos(s.yaw-t)*v},T=performance.now()/1000;
if(b.w==='vlieg'){if(!b.vlucht){r.druk=T%1<.4;r.jy=.6}else{const w=h(Math.atan2(d[0]-s.x,d[2]-s.z)-s.yaw);r.jx=n(-w*1.6);r.jy=.2;r.druk=d[1]-2.4>s.y}}
if(b.w==='spuit'){naar(d?.[0]??s.x,d?.[2]??s.z,d?1:0)}
if(b.w==='tuin'&&d){const e=Math.hypot(d[0]-s.x,d[2]-s.z);if(e>5)naar(d[0],d[2]);else{const t=Math.atan2(d[0]-s.x,d[2]-s.z)+1.25;r.jx=Math.sin(s.yaw-t);r.jy=Math.cos(s.yaw-t)}r.druk=e<8}
if(b.w==='klif'){if(b.st==='klaar')r.druk=T%1<.3;if(b.st==='glij'){const q=b.X.find(q=>!q.weg&&q.z>s.z+1);if(q)r.jx=n(-(q.d-b.d)*.5);r.druk=q&&q.h>2&&q.z-s.z<4}if(b.st==='vlucht')r.druk=1}
if(b.w==='bak'){if(b.til)r.druk=T%.8<.3;else if(d){naar(d[0],d[2]);r.druk=b.kt==='til'&&T%.8<.3}}
if(b.w==='lied'&&d){naar(d[0],d[2]);r.druk=T%2.2<.25}return r}
