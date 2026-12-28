// Tekent één object in WebGL: ster, nevel, stelsel of sterrenhoop
const Render=(()=>{
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=k=>`precision highp float;
uniform vec2 R;uniform float T,seed,incl,glow,cel,plat;uniform vec4 bg;uniform vec3 bk;const int K=${k};uniform vec3 C,D;
float h(vec2 p){p=fract(p*vec2(123.34,456.21)+seed);p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183+.1+seed*.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+1.7;a*=.5;}return s;}
${GLSL_GAT}
vec3 stars(vec2 p,float s,float dens,float sz){vec2 g=floor(p*s),f=fract(p*s)-.5;float r=h(g);if(r>dens)return vec3(0);
vec2 o=vec2(h(g+3.1),h(g+7.7))*.6-.3;float d=length(f-o),b=.35+.65*h(g+1.3);return mix(vec3(1.,.85,.7),vec3(.75,.86,1.),h(g+9.))*b*exp(-d*d/pow(min(.17,sz*.075*s),2.)/(.5+b));}
vec3 rot(vec3 p,float tilt,float spin){float c=cos(tilt),s=sin(tilt);p=vec3(c*p.x+s*p.y,-s*p.x+c*p.y,p.z);c=cos(spin);s=sin(spin);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void main(){
vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)*2.;vec3 c=stars(u+seed,26.,.12,.1)*.5;
if(K==4){
 vec2 w=u-vec2(0.,.12);vec2 v=vec2(w.x,w.y/plat)/(bg.z>.06?.44:.56);if(bg.z>.06)v+=vec2(.45,0.);float r=length(v);float e=max(0.,r-1.),a=atan(v.y,v.x);
 c+=C*(exp(-e*6.)*.75+exp(-e*1.7)*.17*(.55+.9*n3(vec3(cos(a)*2.5,sin(a)*2.5,T*.12))))*step(.98,r);
 if(r<1.02){float z=sqrt(max(0.,1.-r*r));vec3 q=rot(vec3(v,z),.2,T*.05*(plat<.95?2.5:1.));float s=mix(13.,2.1,cel);
  vec3 wq=q*s+vec3(0.,0.,T*.05)+1.3*cel*vec3(fbm(q*1.7+T*.03),fbm(q*1.7+4.),0.);float f=fbm(wq),g=fbm(wq*2.6+7.);
  float k=mix(.96+.16*f,.42+.85*smoothstep(.28,.68,f)+.25*g,.25+.75*cel);float rand=mix(.62,1.,pow(z,.55));
  vec3 b=C*k*rand;b+=vec3(1.)*(1.-cel)*.34*pow(z,.8);if(cel>.2&&cel<.7)b*=1.-.55*smoothstep(.31,.25,fbm(q*3.1+11.));
  c=mix(c,b,smoothstep(1.,.98,r));}
 if(bg.z>0.){vec2 o=u-bg.xy-vec2(0.,.12);float l=length(o)/bg.z,m=max(0.,l-1.);c+=bk*(exp(-m*bg.w)*.8)*step(.96,l);if(l<1.02)c=mix(c,mix(bk,vec3(1),.35)*(.65+.4*sqrt(max(0.,1.-l*l))),smoothstep(1.,.95,l));}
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
}else if(K==9){float dk;vec3 b=zwartgat(u*1.15,T,C,glow,dk);c=c*(1.-dk)+b;c=1.-exp(-c*1.35);
}else if(K==10){
 vec2 w=u-vec2(0.,.08);float sp=T*incl*2.2,c1=cos(.5),s1=sin(.5);w=mat2(c1,s1,-s1,c1)*w;float r=length(w);float zw=sin(sp)*.55;vec2 q=mat2(cos(zw),sin(zw),-sin(zw),cos(zw))*w;float bn=exp(-q.x*q.x/(.0006+.02*q.y*q.y))*exp(-abs(q.y)*1.15)*(.55+.45*abs(cos(sp)));c+=C*bn*1.5+vec3(1.)*bn*bn*.4;
 for(int i=0;i<5;i++){float a=.16+float(i)*.13;vec2 e=vec2(abs(q.x)-a,q.y);float dd=abs(length(e/vec2(a,a*1.5))-1.);c+=C*.16*exp(-dd*34.)*(1.-float(i)*.14);}
 c+=C*(.1/(r*9.+.12))*exp(-r*2.4);if(r<.085){float z=sqrt(1.-r*r/.00723);c=mix(C,vec3(1.),.7)*(.75+.4*z);}
}else if(K==11){
 vec2 w=u-vec2(0.,.1);float r=length(w)/.68;c+=mix(C,D,.6)*exp(-max(0.,r-1.)*13.)*.35*step(1.,r)*(.35+.65*smoothstep(-.8,.7,dot(normalize(w),vec2(-.7,.5))));
 if(r<1.01){float z=sqrt(max(0.,1.-r*r));vec3 q=rot(vec3(w/.68,z),.35,T*.06);float ba=q.y*mix(2.,9.,cel)+.5*fbm(q*3.+T*.02)*mix(2.5,1.,cel);float f=mix(fbm(q*3.4+fbm(q*2.)*1.4),.5+.5*sin(ba*2.2+fbm(q*5.)*1.6),cel);vec3 k=mix(C,D,smoothstep(.25,.75,f));k*=.75+.45*fbm(q*9.);
  float li=max(0.,dot(vec3(w/.68,z),normalize(vec3(-.62,.42,.66))));vec3 b=k*(.02+1.25*pow(li,.8));if(glow>0.){float ba2=1.-abs(2.*fbm(q*3.2+5.)-1.);b+=vec3(1.,.36,.07)*glow*pow(ba2,14.)*(.5+.8*(1.-li))*1.6;}b+=mix(C,D,.8)*pow(1.-z,3.)*.5*li;c=mix(c,b,smoothstep(1.005,.985,r));}
}else if(K==12){
 vec2 w=u*vec2(1.,1.12);float r=length(w),a=atan(w.y,w.x);float f=fbm(vec3(w*3.,1.)+fbm(vec3(w*5.,T*.01)));float g=fbm(vec3(cos(a)*3.,sin(a)*3.,r*4.));float ri=exp(-pow((r-.62-.1*(g-.5))*6.2,2.));float bi=exp(-pow((r-.42)*5.,2.));
 c*=1.-.4*ri;c+=C*ri*(.35+1.5*f*f+.5*g)+D*bi*(.25+.9*f)+D*.16*exp(-r*2.2);c+=C*.35*exp(-pow((r-.85)*5.,2.))*pow(g,2.)*2.;c+=vec3(.85,.93,1.)*(.0011/(r*r+.0007));
}
c=pow(clamp(c,0.,1.),vec3(.92));gl_FragColor=vec4(c,1.);}`;
const KIND={ster:4,nevel:5,stelsel:6,open:7,bol:8,gat:9,puls:10,planeet:11,ring:12};
let gl,raf=0,cv,par,PR={}; // PR: per soort een eigen programma. Alles in een programma met K als waarde kostte op Windows 30 tellen vertalen, zo 2,6

function init(c){cv=c;gl=c.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!gl)return false;PR={};gl.enableVertexAttribArray(0);par=gl.getExtension('KHR_parallel_shader_compile');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 c.addEventListener('webglcontextlost',()=>{stop();gl=null;c.dispatchEvent(new Event('kapot'))},{once:true});return true}
// vragen om te vertalen en meteen door. klaar() kijkt of het af is zonder te wachten; tot die tijd leeft de rest van de pagina gewoon
function kies(k){return PR[k]??=(()=>{const pr=gl.createProgram(),sh=[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS(k)]].map(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o);return o});gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);return{pr,sh,U:null,t:performance.now()}})()}
function klaar(P){if(P.U)return true;if(par?!gl.getProgramParameter(P.pr,par.COMPLETION_STATUS_KHR):performance.now()-P.t<50)return false;
 if(!gl.getProgramParameter(P.pr,gl.LINK_STATUS)&&!gl.isContextLost())console.error('beeld',P.sh.map(o=>gl.getShaderInfoLog(o)).join(' ').slice(0,600));P.U={};for(const n of['R','T','seed','incl','glow','C','D','cel','plat','bg','bk'])P.U[n]=gl.getUniformLocation(P.pr,n);return true}
function stop(){cancelAnimationFrame(raf);raf=0}
function toon(c,r,seed){stop();if(!gl&&!init(c))return false;const P=kies(KIND[r.k]);
 const d=Math.min(devicePixelRatio||1,2)*(r.k==='gat'?.55:1),maat=()=>{cv.width=cv.clientWidth*d*sch;cv.height=cv.clientHeight*d*sch;gl.viewport(0,0,cv.width,cv.height);zet=false};let vorig=0,zet=false,sch=matchMedia('(prefers-reduced-motion:reduce)').matches?1:.5,vl=0,tr=0,na=0;/* de eerste beelden klein, zie landschap.js */maat();
 const C=r.c||[1,.85,.65],D=r.c2||[.5,.7,1],t0=performance.now(),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);cv.style.background=r.k==='ster'?`radial-gradient(circle at 50% 44%,rgb(${C.map(v=>Math.round(v*255))}) 0 20%,#0000 34%),#000`:'#000';
 const vast=()=>{const U=P.U;zet=true;gl.useProgram(P.pr);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform3fv(U.C,C);gl.uniform3fv(U.D,D);gl.uniform1f(U.seed,seed||.3);gl.uniform1f(U.incl,r.kantel||.5);gl.uniform1f(U.glow,r.gloed||0);gl.uniform1f(U.cel,r.cel??.4);gl.uniform1f(U.plat,r.plat||1);gl.uniform4fv(U.bg,r.bij||[0,0,0,1]);gl.uniform3fv(U.bk,r.bijkl||[1,1,1])};
 (function f(n){raf=requestAnimationFrame(f);if(n-vorig<30||document.body.classList.contains('laag'))return;if(na){const g=n-vorig;if(g>240&&g<6000){vl=0;if(++tr>1&&sch>.16){tr=0;sch*=.6;maat()}}else{tr=0;if(g<60&&sch===.5&&++vl>2){sch=1;maat()}}}vorig=n;if(!zet){if(!klaar(P))return;vast()}gl.uniform1f(P.U.T,stil?3:3+(n-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3);na=1})(performance.now()+40);return true}
return{toon,stop}})();
