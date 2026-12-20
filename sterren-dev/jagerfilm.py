# Filmstrook: zes beelden van een lopende of jagende jager, en het bos in het donker
import sys;sys.argv=['x','roodmantel,trilloper,snuffel,ijsduiker,sprinkhaak,stormrog']
t=open('/home/claude/src/jagerkijk.py').read()
a=t.index('   r=g.evaluate("""()=>{const s=Veld.v,e=s.ex');b=t.index("   g.evaluate(\"(()=>{document.getElementById('vhud')")
t=t[:a]+r'''   g.evaluate("""()=>{const s=Veld.v,e=s.ex;window.N=s.t;s.komt=0;e.k=0;window.J=e.J[0];s.x=1.8;s.z=5;J.x=24;J.z=18;J.h=.6;J.g.zet(s,J);document.getElementById('vhud').style.visibility='hidden';window.fase=0}""")
   for q in range(6):
    g.evaluate("""q=>{const s=Veld.v,e=s.ex,j=J;for(let i=0;i<(q==3?50:11);i++){s.o2=1;if(q<3){j.st='ver';j.tx=j.x+Math.sin(.6)*30;j.tz=j.z+Math.cos(.6)*30;j.pt=99;j.v=Math.max(j.v,3);s.x=1.8;s.z=5}else{s.x=j.x+Math.sin(j.h)*6;s.z=j.z+Math.cos(j.h)*6;s.y=s.cy=s.H(s.x,s.z);j.st='jaagt';j.al=1.6;j.t=9;j.tx=s.x;j.tz=s.z;j.moe=0}__stap(N+=1000/60)}
     s.ik.visible=false;const c=s.cam,y=s.H(j.x,j.z),R=7,a=j.h+(q<3?1.35:.55),hg=e.soort.gang=='zweef'?3:1.7;c.fov=48;c.position.set(j.x+Math.sin(a)*R,0,j.z+Math.cos(a)*R);c.position.y=Math.max(y+hg,s.H(c.position.x,c.position.z)+1);c.lookAt(j.x,y+hg-.1,j.z);c.updateProjectionMatrix();s.zon.target.position.set(j.x,y,j.z);s.zon.position.copy(s.zon.target.position).addScaledVector(s.zd,42);__ren().render(s.S,c)}""",q)
    g.screenshot(path=f'/tmp/fs_{i}_{q}.png')
   if i in('roodmantel','trilloper'):
    g.evaluate("""()=>{const s=Veld.v,e=s.ex;s.x=36;s.z=-36;s.y=s.cy=s.H(s.x,s.z);for(const o of e.J)o.st='rust',o.t=99;e.fase=2;e.aan=false;e.g=null;e.x=60;e.y=-60;s.yaw=s.draai=2.3;s.ik.visible=true;for(let i=0;i<1500;i++){s.o2=1;__stap(N+=1000/60)}document.getElementById('vhud').style.visibility='';s.cam.fov=50;s.cam.updateProjectionMatrix();__ren().render(s.S,s.cam)}""");g.screenshot(path=f'/tmp/fd_{i}.png')
'''+t[b:]
open('/tmp/jf.py','w').write(t.replace("/tmp/jk'","/tmp/jf'").replace('8198','8199'))
exec(compile(open('/tmp/jf.py').read(),'jf','exec'))
