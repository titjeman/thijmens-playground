// Planeetmodellen: per pixel berekende bol met echte kaart, reliëf, dampkring, afplatting en ringen. Sleep opzij om te draaien.
const Modellen=(()=>{
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;out vec4 uit;
uniform vec2 R;uniform float T,S,plat,bult,lucht,zacht,ring,wolk,warp,leeg,nacht;uniform mat3 M;uniform vec3 L,luk;uniform sampler2D A,B,W,Q;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 ster(vec2 p,float s,float d){vec2 g=floor(p*s),f=fract(p*s)-.5;if(h1(g)>d)return vec3(0);vec2 o=vec2(h1(g+3.1),h1(g+7.7))*.6-.3;float l=length(f-o);return mix(vec3(1.,.85,.7),vec3(.75,.86,1.),h1(g+9.))*(.25+.75*h1(g+1.3))*smoothstep(.07*s/26.,0.,l);}
vec3 kaart(sampler2D t,vec2 uv,vec2 dx,vec2 dy){return textureGrad(t,uv,dx,dy).rgb;}
float rk(float q){return clamp((q-1.236)/(2.327-1.236),0.,1.);}
void main(){
 float px=2./(min(R.x,R.y)*S);vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)*2.;if(leeg<.5)u.y-=.13;vec2 p=u/S;
 vec3 c=leeg>.5?vec3(0):ster(u+3.3,18.,.16)+ster(u+1.7,33.,.14)*.6;float al=0.;
 vec3 k=vec3(1.,1./plat,1.);vec3 o=(transpose(M)*vec3(p,0.))*k,d=(transpose(M)*vec3(0.,0.,1.))*k,l=normalize((transpose(M)*L)*k);
 float a=dot(d,d),b=dot(o,d),e=dot(o,o)-1.,D=b*b-a*e;float t=D>0.?(-b+sqrt(D))/a:-99.;
 vec3 q=o+d*max(t,-50.);vec2 uv=vec2(atan(q.x,q.z)/6.2831853+.5,.5-asin(clamp(q.y,-1.,1.))/3.14159265);
 if(warp>0.){uv.x+=warp*(n3(vec3(q.xz*9.,q.y*34.+T*.12))-.5);uv.y+=warp*.35*(n3(vec3(q.xz*13.+T*.1,q.y*40.))-.5);}
 vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);if(D<=0.){dx=vec2(.001);dy=dx;}
 float rand=length(p*vec2(1.));
 if(D>0.){
  vec3 N=normalize(M*(q*k)),G=N;vec3 col=kaart(A,uv,dx,dy);col=pow(col,vec3(2.2));
  if(bult>0.){vec3 nm=kaart(B,uv,dx,dy)*2.-1.;float lo=atan(q.x,q.z),la=asin(clamp(q.y,-1.,1.));vec3 ea=vec3(cos(lo),0.,-sin(lo)),no=vec3(-sin(la)*sin(lo),cos(la),-sin(la)*cos(lo));vec3 nn=normalize(vec3(nm.xy*bult,max(nm.z,.05)));N=normalize(M*normalize(ea*nn.x+no*nn.y+q*nn.z));}
  if(wolk>0.){vec3 w=pow(kaart(W,uv+vec2(T*.0015,0.),dx,dy),vec3(2.2));col=mix(col,w,wolk);N=normalize(mix(N,G,wolk));}
  float gl=dot(G,L),li=max(0.,dot(N,L))*smoothstep(-.06,.1,gl);li=mix(li,smoothstep(-.18,1.,gl),zacht);
  if(ring>0.){float s=-q.y/l.y;vec3 r=q+l*s;float w=length(r.xz);if(s>0.&&w>1.24&&w<2.32)li*=1.-.82*texture(Q,vec2(rk(w),.5)).a;}
  float z=max(0.,G.z);vec3 c2=col*(nacht+1.55*li)*mix(1.,pow(z,.35),zacht*.8);
  float fr=pow(1.-z,3.);c2+=luk*lucht*(fr*1.2+.06)*smoothstep(-.25,.6,gl);
  c2=pow(1.-exp(-c2*1.35),vec3(1./2.2));float ed=smoothstep(0.,px*1.6,sqrt(D)/sqrt(a)*.5);ed=clamp(D/(a*px*3.),0.,1.);c=mix(c,c2,ed);al=ed;
 }
 if(lucht>0.&&D<=0.){float bu=sqrt(max(0.,dot(o,o)-b*b/a))-1.;vec3 g=normalize(vec3(p,.25));float gl=exp(-max(0.,bu)*38.)*smoothstep(-.35,.6,dot(g,L));vec3 at=luk*lucht*gl*.75;c+=at;al=max(al,max(at.r,max(at.g,at.b)));}
 if(ring>0.){float s=-o.y/d.y;vec3 r=o+d*s;float w=length(r.xz);if(w>1.236&&w<2.327&&(D<0.||s>t)){vec4 x=texture(Q,vec2(rk(w),.5));
  float bb=dot(r,l),cc=dot(r,r)-1.,dd=bb*bb-cc;float sh=(dd>0.&&bb<0.)?smoothstep(.12,0.,dd)*.9+.06:1.;
  float boven=sign(d.y)*sign(l.y)>0.?1.:.35;vec3 rc=pow(x.rgb*vec3(1.16,1.06,.92),vec3(1.1))*1.25*sh*boven;float ra=x.a*.96;c=mix(c,rc,ra);al=max(al,ra);}}
 uit=leeg>.5?vec4(c*1.,al):vec4(c,1.);
}`;
// k: kaart, n: reliëf, w: wolken, S: grootte in beeld, kantel: ashelling
const L={
 moon:{n:1.5,nacht:.003,S:.76,kantel:0,draai:0,spin:0,ster:1},mercury:{n:1.6,nacht:.003,S:.78,kantel:0,draai:40,spin:3},
 venus:{zacht:1,lucht:.55,luk:[1,.82,.5],S:.78,kantel:3,draai:0,spin:-4,nacht:.003},'venus-op':{k:'venus-op',nm:'venus',n:1.8,S:.78,kantel:3,draai:60,spin:-3,nacht:.003,lucht:.35,luk:[1,.6,.25]},
 earth:{S:.76,lucht:1,luk:[.35,.6,1],kantel:23,draai:-10,spin:6,nacht:.003},mars:{n:1.7,lucht:.28,luk:[.95,.66,.45],S:.78,kantel:25,draai:75,spin:4,nacht:.003},
 jupiter:{plat:.935,zacht:.85,lucht:.14,luk:[.9,.8,.65],S:.76,kantel:3,draai:-62,spin:7,warp:.004,nacht:.003},saturn:{plat:.902,zacht:.85,lucht:.12,luk:[1,.88,.6],ring:1,S:.43,tilt:19,kantel:14,draai:0,spin:7,warp:.002,nacht:.003},
 uranus:{plat:.977,zacht:1,lucht:.5,luk:[.55,.9,.95],S:.76,kantel:98,draai:0,spin:5,nacht:.003},neptune:{plat:.983,zacht:.95,lucht:.55,luk:[.35,.6,1],S:.76,kantel:28,draai:30,spin:6,nacht:.003},
 pluto:{S:.76,kantel:120,rol:10,draai:180,spin:5,nacht:.003,lucht:.22,luk:[.4,.6,1]},io:{S:.76,kantel:0,spin:5,nacht:.003},europa:{S:.76,kantel:0,spin:5,nacht:.003},ganymede:{S:.76,kantel:0,spin:5,nacht:.003},callisto:{S:.76,kantel:0,spin:5,nacht:.003},titan:{S:.76,kantel:0,spin:5,zacht:.9,lucht:.95,luk:[.95,.62,.25],nacht:.003}};
const mul=(a,b)=>[0,1,2].map(r=>[0,1,2].map(c=>a[r][0]*b[0][c]+a[r][1]*b[1][c]+a[r][2]*b[2][c]));
const rx=a=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]],ry=a=>[[Math.cos(a),0,Math.sin(a)],[0,1,0],[-Math.sin(a),0,Math.cos(a)]],rz=a=>[[Math.cos(a),-Math.sin(a),0],[Math.sin(a),Math.cos(a),0],[0,0,1]],g=Math.PI/180;
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const bestanden={};const laad=n=>bestanden[n]??=fetch('tex/'+n).then(r=>{if(!r.ok)throw Error(n);return r.blob()}).then(b=>new Promise((ok,nee)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=nee;i.src=URL.createObjectURL(b)})).catch(e=>{delete bestanden[n];throw e});
function maak(cv){
 const gl=cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)return null;
 const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);gl.useProgram(pr);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const U={};for(const n of['R','T','S','plat','bult','lucht','zacht','ring','wolk','warp','leeg','nacht','M','L','luk','A','B','W','Q'])U[n]=gl.getUniformLocation(pr,n);
 ['A','B','W','Q'].forEach((n,i)=>gl.uniform1i(U[n],i));const an=gl.getExtension('EXT_texture_filter_anisotropic'),tx={};
 function tex(i,naam,leeg){gl.activeTexture(gl.TEXTURE0+i);if(!naam){naam='_'+leeg}let t=tx[naam];if(!t){t=tx[naam]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(leeg));t.klaar=naam[0]==='_'?Promise.resolve():laad(naam).then(im=>{gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,naam==='ringen.png'?gl.CLAMP_TO_EDGE:gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)})}
  gl.bindTexture(gl.TEXTURE_2D,t);return t.klaar}
 let st=null,raf=0,yaw=0,pit=0,vy=0,zoom=1,vorig=0,oud=0;const stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function teken(tijd){const o=st,m=mul(rx((o.tilt??12)*g+pit),mul(rz(-(o.rol??o.kantel)*g),ry((-o.draai)*g+yaw)));
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  tex(0,o.k+'.jpg',[70,64,58,255]);tex(1,o.n?(o.nm||o.k)+'-n.jpg':null,[128,128,255,255]);tex(2,null,[0,0,0,255]);tex(3,o.ring?'ringen.png':null,[0,0,0,0]);
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,tijd);gl.uniform1f(U.S,o.S*zoom);gl.uniform1f(U.plat,o.plat||1);gl.uniform1f(U.bult,o.n||0);gl.uniform1f(U.lucht,o.lucht||0);gl.uniform1f(U.zacht,o.zacht||0);gl.uniform1f(U.ring,o.ring||0);gl.uniform1f(U.wolk,0);gl.uniform1f(U.warp,o.warp||0);gl.uniform1f(U.leeg,o.leeg||0);gl.uniform1f(U.nacht,o.nacht||.01);
  gl.uniformMatrix3fv(U.M,false,[0,1,2].flatMap(c=>[0,1,2].map(r=>m[r][c])));gl.uniform3fv(U.L,norm(o.licht||[-.62,.28,.74]));gl.uniform3fv(U.luk,o.luk||[0,0,0]);gl.drawArrays(gl.TRIANGLES,0,3)}
 function lus(n){raf=requestAnimationFrame(lus);if(n-vorig<28||document.body.classList.contains('laag'))return;const dt=Math.min(.1,(n-oud)/1000);oud=vorig=n;if(!hou){yaw+=(stil?0:st.spin*g*dt)+vy;vy*=.94}teken(n/1000)}
 let hou=false,lx=0,ly=0;const ving=new Map;let kn=0;
 cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{if(!st)return;ving.set(e.pointerId,[e.clientX,e.clientY]);hou=true;lx=e.clientX;ly=e.clientY;vy=0;kn=0;try{cv.setPointerCapture(e.pointerId)}catch{}});
 cv.addEventListener('pointermove',e=>{if(!ving.has(e.pointerId))return;ving.set(e.pointerId,[e.clientX,e.clientY]);if(ving.size===2){const[a,b]=[...ving.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(kn)zoom=Math.max(.7,Math.min(3,zoom*d/kn));kn=d;return}const s=1/(cv.clientHeight*.42*zoom*st.S);vy=(e.clientX-lx)*s;yaw+=vy;pit=Math.max(-1.2,Math.min(1.2,pit+(e.clientY-ly)*s*.8));lx=e.clientX;ly=e.clientY});
 for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{ving.delete(e.pointerId);kn=0;if(!ving.size)hou=false});
 return{toon(naam,extra={}){cancelAnimationFrame(raf);const b=L[naam];st={k:naam,kantel:0,draai:0,spin:4,...b,...extra};yaw=pit=vy=0;zoom=1;const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);oud=vorig=performance.now();
   const kl=Promise.all([tex(0,st.k+'.jpg',[70,64,58,255]),tex(1,st.n?(st.nm||st.k)+'-n.jpg':null,[128,128,255,255]),tex(3,st.ring?'ringen.png':null,[0,0,0,0])]);if(!extra.stilstaan)raf=requestAnimationFrame(lus);return kl},
  licht(l){if(st)st.licht=l},zet(o){Object.assign(st,o)},beeld(t=0){teken(t)},stop(){cancelAnimationFrame(raf);raf=0}}}
return{maak,lijst:L}})();
