// Tekent één object in WebGL: planeet, ster, nevel, stelsel of sterrenhoop
const Render=(()=>{
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R;uniform float T,seed,incl,glow;uniform int K;uniform vec3 C,D;uniform sampler2D X;
float h(vec2 p){p=fract(p*vec2(123.34,456.21)+seed);p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183+.1+seed*.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+1.7;a*=.5;}return s;}
vec3 stars(vec2 p,float s,float dens,float sz){vec2 g=floor(p*s),f=fract(p*s)-.5;float r=h(g);if(r>dens)return vec3(0);
vec2 o=vec2(h(g+3.1),h(g+7.7))*.6-.3;float d=length(f-o),b=.35+.65*h(g+1.3);return mix(vec3(1.,.85,.7),vec3(.75,.86,1.),h(g+9.))*b*exp(-d*d/pow(min(.17,sz*.075*s),2.)/(.5+b));}
vec3 rot(vec3 p,float tilt,float spin){float c=cos(tilt),s=sin(tilt);p=vec3(c*p.x+s*p.y,-s*p.x+c*p.y,p.z);c=cos(spin);s=sin(spin);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
vec2 ll(vec3 q){return vec2(atan(q.x,q.z)/6.28318+.5,.5-asin(clamp(q.y,-1.,1.))/3.14159);}
void main(){
vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)*2.;vec3 c=stars(u+seed,26.,.12,.1)*.5;vec3 L=normalize(vec3(-.65,.35,.7));
if(K<=3){
 float S=K==3?.5:.8;vec2 p=u/S;float r=length(p);
 float z=sqrt(max(0.,1.-r*r));vec3 N=vec3(p,z);
 if(r<1.){vec3 col;
  if(K==0||K==3){vec3 q=rot(N,K==3?.42:.2,T*.12);col=texture2D(X,ll(q)).rgb;}
  else if(K==1){vec3 q=rot(N,.5,T*.1);col=C*(.9+.16*fbm(vec3(q.x*.6,q.y*7.,q.z*.6)));}
  else{vec3 q=rot(N,.05,T*.08);float f=fbm(q*4.);float cr=0.;for(int i=0;i<3;i++){float s=4.+float(i)*5.;vec3 g=floor(q*s),e=fract(q*s)-.5;float w=h3(g);float d=length(e);cr+=(smoothstep(.36,.3,d)*-.22+smoothstep(.06,.0,abs(d-.34))*.2)*step(.55,w);}col=C*(.55+.75*f+cr);}
  float li=max(0.,dot(N,L));float edge=smoothstep(1.,.985,r);
  if(K==3){vec3 n=normalize(vec3(-.2,.9,.38));vec3 H=N+L*(-dot(N,n)/dot(L,n));float q=length(H);if(-dot(N,n)/dot(L,n)>0.&&q>1.25&&q<2.25)li*=.45;}
  c=mix(c,col*(.04+1.15*pow(li,.8)),edge);
 }else if(K!=2){c+=C*.10*exp(-(r-1.)*9.)*max(0.,dot(normalize(vec3(p,.2)),L)+.3);}
 if(K==3){vec3 n=normalize(vec3(-.2,.9,.38));float zz=-(n.x*p.x+n.y*p.y)/n.z;float q=length(vec3(p,zz));
  if(q>1.24&&q<2.27&&(r>1.||zz>z)){float b=.55+.45*fbm(vec3(q*16.,1.,2.));b*=smoothstep(1.24,1.5,q)*.75+.25;b*=1.-.92*smoothstep(1.94,1.96,q)*smoothstep(2.04,2.02,q);
   vec3 P=vec3(p,zz);float sh=length(P-L*dot(P,L))<1.&&dot(P,L)<0.?.08:1.;c=mix(c,vec3(.93,.84,.68)*b*sh,.93*smoothstep(2.27,2.24,q));}}
}else if(K==4){
 float r=length(u)/.62;if(r<1.){float z=sqrt(1.-r*r);vec3 q=rot(vec3(u/.62,z),.2,T*.05);float f=fbm(q*5.+vec3(0,0,T*.07)),g=fbm(q*14.-T*.05);
  vec3 b=C*(.55+.8*f+.35*g);b=mix(b,C*vec3(.6,.45,.4),smoothstep(.34,.22,fbm(q*2.2+9.))*.55*step(C.b,.8));c=b*(.45+.65*z)+.18*z;}
 float e=max(0.,r-1.),a=atan(u.y,u.x);c+=C*(exp(-e*5.)*.6+exp(-e*1.7)*.16*(.7+.6*n3(vec3(cos(a)*3.,sin(a)*3.,T*.15))))*step(1.,r);
}else if(K==5){
 vec3 p=vec3(u*1.25,T*.02);vec3 w=vec3(fbm(p*1.5),fbm(p*1.5+5.2),0.);float f=fbm(p*1.7+w*2.4),g=fbm(p*3.1+w*3.+8.);
 float m=smoothstep(1.35,.15,length(u*vec2(.85,1.)+(w.xy-.5)*1.1));
 c*=1.-.5*m;c+=m*(C*pow(f,1.6)*2.1+D*pow(g,2.2)*2.2);c*=1.-.75*smoothstep(.5,.72,fbm(p*2.2+w*1.4+20.));
 c+=vec3(1.,.9,.95)*.8*exp(-length(u-vec2(.05,.08))*5.)*m;c+=stars(u,9.,.3,.16)*1.1;
}else if(K==6){
 float ca=cos(.65),sa=sin(.65);vec2 q=vec2(ca*u.x+sa*u.y,-sa*u.x+ca*u.y);q.y/=incl;float r=length(q),a=atan(q.y,q.x)-T*.03;
 float arm=.5+.5*cos(2.*a+7.5*log(r+.06));arm=pow(arm,1.6);float f=fbm(vec3(q*4.,2.));float d=exp(-r*2.7);
 c+=D*arm*d*(.5+1.4*f)*1.5+C*d*.55+C*exp(-r*r*34.)*1.2+C*exp(-r*6.)*.7;c*=1.-.5*smoothstep(.45,.75,f)*(1.-arm)*exp(-r*.9)*step(.12,r);
 c+=stars(q*vec2(1.,incl),38.,.4,.11)*d*arm*1.6;c+=vec3(.95,.4,.5)*stars(q+4.,17.,.2,.16)*arm*d*1.2;c+=stars(u,8.,.16,.1)*.8;
}else if(K==7){
 float r=length(u);c+=C*glow*(.22*exp(-r*1.8)+.5*pow(fbm(vec3(u*vec2(2.,3.4)+fbm(vec3(u*2.,1.)),4.)),2.4)*exp(-r*1.2));
 for(int i=0;i<16;i++){float f=float(i);vec2 p=(vec2(h(vec2(f,1.7)),h(vec2(f,8.3)))-.5)*vec2(1.7,1.4)*(.35+.65*h(vec2(f,3.)));float b=.3+.7*pow(h(vec2(f,5.5)),2.);vec2 e=u-p;float d=length(e);b*=.92+.08*sin(T*2.+f);
  c+=C*b*(.0007/(d*d+.0005)+glow*.07*exp(-d*7.))+C*b*.18*(exp(-abs(e.x)*130.-abs(e.y)*13.)+exp(-abs(e.y)*130.-abs(e.x)*13.));}
 c+=stars(u,15.,.3*exp(-r),.12);
}else if(K==8){
 float r=length(u);c+=C*(.75*exp(-r*7.)+.22*exp(-r*2.8));for(int i=0;i<5;i++){float s=16.+float(i)*13.;c+=stars(u+float(i)*3.3,s,.95*exp(-r*(1.6+float(i)*.45)),.14)*1.15*mix(vec3(1),C,.5);}
}else{vec2 p=u/.88;float r=length(p);if(r<1.)c=mix(c,texture2D(X,p*vec2(.5,-.5)*.985+.5).rgb*1.05,smoothstep(1.,.985,r));}
c=pow(clamp(c,0.,1.),vec3(.92));gl_FragColor=vec4(c,1.);}`;
const KIND={tex:0,gas:1,rots:2,saturnus:3,ster:4,nevel:5,stelsel:6,open:7,bol:8,maan:9};
let gl,pr,U={},raf=0,cv,cache={};
function init(c){cv=c;gl=c.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!gl)return false;
 pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const n of['R','T','seed','incl','glow','K','C','D','X'])U[n]=gl.getUniformLocation(pr,n);return true}
function tex(naam){if(cache[naam])return cache[naam];const t=cache[naam]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([60,55,50]));
 const im=new Image();im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[p,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v)};im.src=TEXTUREN[naam];return t}
function stop(){cancelAnimationFrame(raf);raf=0}
function toon(c,r,seed){stop();if(!gl&&!init(c))return false;
 const d=Math.min(devicePixelRatio||1,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;gl.viewport(0,0,cv.width,cv.height);
 const t=tex(r.k==='maan'?'Moon':r.x||'Mars'),C=r.c||[1,.85,.65],D=r.c2||[.5,.7,1],t0=performance.now(),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;let vorig=0;
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1i(U.K,KIND[r.k]);gl.uniform3fv(U.C,C);gl.uniform3fv(U.D,D);gl.uniform1f(U.seed,seed||.3);gl.uniform1f(U.incl,r.kantel||.5);gl.uniform1f(U.glow,r.gloed||0);gl.uniform1i(U.X,0);
 (function f(n){raf=requestAnimationFrame(f);if(n-vorig<30)return;vorig=n;gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1f(U.T,stil?3:3+(n-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3)})(performance.now()+40);return true}
return{toon,stop}})();
