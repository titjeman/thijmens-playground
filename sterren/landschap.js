// Uitzicht ter plekke: een berekend landschap of wolkendek met de juiste lucht, zon en zwaarte van die wereld
const Landschap=(()=>{
const FS=`precision highp float;
uniform vec2 R;uniform float T,yaw,pit,ruw,krater,wolk,mist,zongr,sterren,deeltje,barst,flits,bolr,golf;uniform vec3 zon,zk,lo,hi,ga,gb,mk,bol,bolk;uniform sampler2D X,V;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p,int o){float s=0.,a=.5;for(int i=0;i<7;i++){if(i>=o)break;s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.47;}return s;}
float kr(vec2 p,float s){vec2 g=floor(p/s),f=fract(p/s)-.5;float w=h(g+s);if(w<.5)return 0.;vec2 o=vec2(h(g+1.7),h(g+5.3))*.36-.18;float r=.14+.18*h(g+2.9),d=length(f-o)/r;return s*r*(d<1.?mix(-.42,.16,d*d*d):.16*exp(-(d-1.)*4.)*smoothstep(.5,.36,max(abs(f.x),abs(f.y))));}
float H(vec2 p,int o){
 float a=ruw*(fb(p*.11,o)*3.6-1.9);a+=ruw*2.2*smoothstep(14.,60.,length(vec2(p.y,p.x*.6)))*fb(p*.045+7.,3);
 if(golf>0.)a+=golf*(.5+.5*sin(p.x*1.1+p.y*.55+fb(p*.35,3)*5.))*.32;
 if(krater>0.)a+=krater*(kr(p,17.)+kr(p+31.,7.)+kr(p+5.,2.9)*.8+(o>4?kr(p,1.1)*.7:0.));
 if(barst>0.){float v=abs(fb(p*.55,4)-.45);a-=barst*.35*smoothstep(.05,0.,v);}return a;}
vec3 lucht(vec3 d){float y=max(d.y,0.);vec3 c=mix(lo,hi,pow(min(1.,y*1.5),.55));float m=dot(d,zon);
 if(sterren>0.){vec2 s=vec2(atan(d.x,d.z),d.y)*62.;vec2 g=floor(s),f=fract(s)-.5;float r=h(g);if(r>.86){vec2 o=vec2(h(g+3.),h(g+8.))*.6-.3;c+=sterren*vec3(1.,.97,.92)*(.25+1.1*pow(h(g+1.),4.))*smoothstep(.09,0.,length(f-o));}}
 if(bolr>0.){vec3 b=normalize(bol);float cs=dot(d,b),r=sin(bolr);vec3 e=d-b*cs;float l=length(e)/r;if(cs>0.&&l<1.){vec3 rr=normalize(cross(vec3(0,1,0),b)),uu=cross(b,rr);vec3 N=vec3(dot(e,rr)/r,dot(e,uu)/r,sqrt(1.-l*l));vec2 uv=vec2(atan(N.x,N.z)/6.2832+.5,.5-asin(N.y)/3.14159);vec3 t=texture2D(X,uv).rgb;t*=t;vec3 sl=normalize(vec3(dot(zon,rr),dot(zon,uu),-dot(zon,b)+.35));c=mix(c,c*.2+t*bolk*1.5*max(0.,dot(N,sl)),smoothstep(1.,.985,l)*(1.-mist*8.>0.?1.-mist*8.:.15));}}
 float ang=acos(clamp(m,-1.,1.));c+=zk*(smoothstep(zongr*1.04,zongr*.96,ang)*3.+exp(-ang*(sterren>.4?26.:9.))*(sterren>.4?.5:.45)+(sterren>.4?.025:.22)*exp(-ang*3.));return c;}
float v3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 q=(i.xy+vec2(37.,239.)*i.z)+f.xy;vec2 g=texture2D(V,(q+.5)/256.).yx;return mix(g.x,g.y,f.z);}
float D(vec3 p,bool fijn){vec3 q=p*vec3(.5,.8,.5)-vec3(T*.09,0.,0.);q.x+=.5*sin(p.z*.16);float f=.5*v3(q);q=q*2.02+vec3(0.,T*.05,0.);f+=.25*v3(q);q*=2.03;f+=.125*v3(q);if(fijn){q*=2.01;f+=.0625*v3(q);q*=2.02;f+=.035*v3(q);}return clamp(.12-p.y-.0*p.z+.75*sin(p.z*.2+1.4*sin(p.x*.07))+2.9*(f-.48)*1.5,0.,1.);}
vec4 dek(vec3 o,vec3 d,float st){vec4 s=vec4(0);float t=(1.9-o.y)/min(d.y,-1e-4);t=o.y>1.9?max(0.,t):0.;t+=.05+st*.12;for(int i=0;i<58;i++){if(s.a>.985||t>60.)break;vec3 p=o+d*t;if(p.y>1.95&&d.y>0.)break;float e=D(p,t<14.);if(e>.01){float di=clamp((e-D(p+zon*.42,false))/.55,0.,1.);vec3 k=mix(gb,ga,smoothstep(.25,1.,e)*.85);k=mix(k,k*mix(ga*1.5,vec3(1.1),.5),.5+.5*sin(p.z*.22+1.6));vec3 c=k*(mix(lo,hi,.45)*.42+zk*di*2.1+.02);c=mix(c,mix(lo,mk,.5),1.-exp(-mist*.22*t*t));float a=e*min(1.,.42*max(1.,t*.18));s+=vec4(c*a,a)*(1.-s.a);}t+=max(.1,.034*t);}return s;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y*1.15;float cy=cos(yaw),sy=sin(yaw),cp=cos(pit),sp=sin(pit);vec3 d=normalize(vec3(u.x,u.y,1.));d=vec3(d.x,cp*d.y+sp*d.z,-sp*d.y+cp*d.z);d=vec3(cy*d.x+sy*d.z,d.y,-sy*d.x+cy*d.z);
 if(wolk>.5){vec3 s=lucht(d);vec3 o=vec3(0.,2.35,T*.35);vec4 w=dek(o,normalize(d-vec3(0.,.02,0.)),h(gl_FragCoord.xy+fract(T)));float ho=smoothstep(.0,-.05,d.y);vec3 c=mix(s,mix(lo,mk,.5),ho);c=c*(1.-w.a)+w.rgb;
  if(flits>0.){float q=floor(T*.9);float k=step(.8,h(vec2(q,3.)))*exp(-fract(T*.9)*7.)*(.6+.4*sin(T*70.));vec3 b=normalize(vec3(h(vec2(q,1.))*1.6-.8,-.16,1.));c+=vec3(.75,.8,1.)*flits*k*w.a*exp(-acos(clamp(dot(d,b),-1.,1.))*7.)*1.4;}
  c*=1.-.2*dot(u,u);gl_FragColor=vec4(pow(1.-exp(-c*1.5),vec3(1./2.1)),1.);return;}
 vec3 o=vec3(0.,0.,T*.12);o.y=max(H(o.xz,4),H(o.xz+vec2(0.,1.2),4))+1.25;
 float t=.05,g=-1.;for(int i=0;i<90;i++){vec3 p=o+d*t;float y=p.y-H(p.xz,4);if(y<.002*t){g=t;break;}t+=max(.02,y*.42)+t*.004;if(t>130.||(d.y>0.&&p.y>14.))break;}
 if(g<0.&&(d.y<-.004||(t<130.&&o.y+d.y*t<13.)))g=min(t,130.);
 vec3 s=lucht(d),c=s;
 if(g>0.){vec3 p=o+d*g;float e=max(.012,g*.006);float ver=smoothstep(22.,85.,g);float a=H(p.xz,7);vec3 N=normalize(vec3(a-H(p.xz+vec2(e,0.),7),e,a-H(p.xz+vec2(0.,e),7)));
  float li=max(0.,dot(N,zon)),sh=1.;{float q=.15;for(int i=0;i<14;i++){vec3 w=p+zon*q;float y=w.y-H(w.xz,4);sh=min(sh,smoothstep(-.02,.06+q*.03,y));q*=1.45;}}sh=mix(sh,.75,ver);N=normalize(mix(N,vec3(0.,1.,0.),ver*.8));li=max(0.,dot(N,zon));
  float v=fb(p.xz*.7,5);vec3 b=mix(ga,gb,smoothstep(.3,.7,v+N.y*.25-.12));if(wolk<.5)b*=.72+.5*n(p.xz*9.)*exp(-g*.08)+.1;
  if(barst>0.){float k=abs(fb(p.xz*.55,4)-.45);b*=mix(.45,1.,smoothstep(0.,.05,k));}
  c=b*(zk*li*sh*1.25+mix(lo,hi,.5)*.55*(.5+.5*N.y)+.012);float f=1.-exp(-g*mist*1.);vec3 ms=mix(mk,lucht(normalize(vec3(d.x,.02,d.z))),sterren>.4?0.:.45);c=mix(c,ms,f);}
 if(flits>0.){float w=floor(T*.9);float k=step(.8,h(vec2(w,3.)))*exp(-fract(T*.9)*7.)*(.6+.4*sin(T*70.));vec3 b=normalize(vec3(h(vec2(w,1.))*1.6-.8,-.05,1.));c+=vec3(.75,.8,1.)*flits*k*exp(-acos(clamp(dot(d,b),-1.,1.))*5.);}
 if(deeltje>0.){for(int i=0;i<3;i++){float l=float(i);vec2 q=u*(5.+l*5.)+vec2(deeltje>1.5?T*.35:-T*(2.2+l),deeltje>1.5?T*(3.4-l*.7):T*.12);vec2 k=floor(q),z=fract(q)-.5;float w=h(k+l*7.);if(w>.72){vec2 m=vec2(h(k+2.),h(k+6.))*.6-.3;z-=m;float a=deeltje>1.5?smoothstep(.03,0.,abs(z.x-z.y*.1))*smoothstep(.22,.0,abs(z.y)):smoothstep(.05,0.,length(z*vec2(.45,1.)));c=mix(c,(deeltje>1.5?vec3(1.,.9,.6):mk*1.25),a*.35);}}}
 c*=1.-.25*dot(u,u);gl_FragColor=vec4(pow(1.-exp(-c*1.5),vec3(1./2.1)),1.);}`;
// zongr = schijnbare straal van de zon in radialen (op aarde .00465), hier echt op schaal
const Z=.00465,basis={ruw:.7,krater:0,wolk:0,mist:.004,sterren:0,deeltje:0,barst:0,flits:0,golf:0,bolr:0,bol:[0,.4,1],bolk:[1,1,1],zk:[1,.95,.85],zon:[.45,.32,.83]};
const W={
Moon:{ruw:.55,krater:1,sterren:.55,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.2,.195,.185],gb:[.42,.41,.39],mk:[0,0,0],zongr:Z,zon:[-.75,.3,.6],bolr:.034,bol:[.16,.40,1],tex:'earth.jpg'},
Mercury:{ruw:.6,krater:1,sterren:.5,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.2,.18,.16],gb:[.43,.39,.35],mk:[0,0,0],zk:[1.35,1.3,1.2],zongr:Z*2.6,zon:[.3,.36,.9]},
Venus:{ruw:.3,barst:1,mist:.045,lo:[.82,.46,.12],hi:[.62,.36,.1],ga:[.3,.17,.08],gb:[.5,.29,.13],mk:[.82,.45,.12],zk:[.42,.24,.07],zongr:.25,zon:[.1,.75,.65]},
Mars:{ruw:.75,golf:.6,krater:.3,mist:.011,deeltje:1,lo:[.72,.5,.34],hi:[.36,.25,.19],ga:[.34,.14,.07],gb:[.62,.31,.16],mk:[.7,.47,.31],zk:[1,.92,.82],zongr:Z*.66,zon:[.38,.2,.9]},
Jupiter:{wolk:1,mist:.011,flits:1,lo:[.8,.62,.42],hi:[.2,.25,.36],ga:[.55,.36,.21],gb:[.95,.86,.72],mk:[.78,.6,.42],zk:[.95,.85,.7],zongr:Z*.19,zon:[-.4,.24,.9]},
Saturn:{wolk:1,mist:.014,flits:.4,lo:[.9,.74,.44],hi:[.36,.36,.36],ga:[.7,.54,.3],gb:[.98,.88,.64],mk:[.88,.72,.44],zk:[.8,.7,.5],zongr:Z*.105,zon:[.42,.26,.87]},
Uranus:{wolk:1,mist:.018,lo:[.45,.74,.78],hi:[.1,.3,.4],ga:[.32,.6,.66],gb:[.78,.95,.96],mk:[.46,.74,.78],zk:[.5,.6,.6],zongr:Z*.052,zon:[-.3,.3,.9]},
Neptune:{wolk:1,mist:.014,lo:[.2,.42,.76],hi:[.03,.1,.3],ga:[.13,.3,.62],gb:[.75,.88,1],mk:[.2,.42,.75],zk:[.45,.52,.62],zongr:Z*.033,zon:[.35,.28,.9]},
Titan:{ruw:.4,mist:.04,lo:[.7,.42,.14],hi:[.5,.3,.1],ga:[.2,.11,.05],gb:[.36,.21,.09],mk:[.68,.4,.14],zk:[.2,.12,.05],zongr:.0001,deeltje:2},
Europa:{ruw:.35,barst:1.2,sterren:.5,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.5,.4,.34],gb:[.86,.86,.84],mk:[0,0,0],zongr:Z*.19,zon:[-.8,.3,.5],bolr:.104,bol:[.2,.36,1],tex:'jupiter.jpg'}};
function maak(cv){const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!gl)return null;const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U={},u=n=>U[n]??=gl.getUniformLocation(pr,n);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);const leeg=()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([90,90,90,255]));leeg();{const N=256,g=new Uint8Array(N*N),d=new Uint8Array(N*N*4);let s=12345;for(let i=0;i<N*N;i++){s=s*16807%2147483647;g[i]=s%256}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;d[i*4]=g[((y+239)%N)*N+(x+37)%N];d[i*4+1]=g[i];d[i*4+3]=255}gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(pr,'V'),1);gl.uniform1i(gl.getUniformLocation(pr,'X'),0);gl.activeTexture(gl.TEXTURE0)}for(const[p,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v);
 let raf=0,yaw=0,pit=.05,t0=0,vorig=0,zicht=true,w=null,kw=.62,sl=null;const stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const teken=t=>{gl.uniform1f(u('T'),t);gl.uniform1f(u('yaw'),yaw);gl.uniform1f(u('pit'),pit);gl.drawArrays(gl.TRIANGLES,0,3)};
 const maat=()=>{const d=Math.min(devicePixelRatio||1,2)*kw;cv.width=Math.max(2,cv.clientWidth*d);cv.height=Math.max(2,cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u('R'),cv.width,cv.height)};
 const io=new IntersectionObserver(e=>zicht=e.at(-1).isIntersecting);let tel=0,som=0;
 function lus(n){raf=requestAnimationFrame(lus);if(!zicht||n-vorig<38)return;const dt=n-vorig;vorig=n;if(dt<600&&++tel>4){som+=dt;if(tel===24){if(som/20>75&&kw>.3){kw*=.68;maat()}tel=som=0}}if(stil&&t0)return;t0=1;teken(6+n/1000%600)}
 cv.style.touchAction='pan-y';cv.onpointerdown=e=>{sl=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch{}};cv.onpointermove=e=>{if(!sl)return;yaw-=(e.clientX-sl[0])*.005;pit=Math.max(-.25,Math.min(.6,pit+(e.clientY-sl[1])*.004));sl=[e.clientX,e.clientY];if(stil)teken(6)};cv.onpointerup=cv.onpointercancel=()=>sl=null;
 return{toon(p){cancelAnimationFrame(raf);w={...basis,...p};yaw=0;pit=.06;t0=0;maat();const z=Math.hypot(...w.zon);w.zon=w.zon.map(v=>v/z);for(const k of['ruw','krater','wolk','mist','zongr','sterren','deeltje','barst','flits','golf','bolr'])gl.uniform1f(u(k),w[k]);for(const k of['zon','zk','lo','hi','ga','gb','mk','bol','bolk'])gl.uniform3fv(u(k),w[k]);leeg();if(w.tex)fetch('tex/'+w.tex).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(i=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)).catch(()=>{});io.observe(cv);vorig=performance.now();raf=requestAnimationFrame(lus)},stop(){cancelAnimationFrame(raf);io.disconnect()},beeld:teken,vast(){kw=1;maat()}}}
return{maak,W,Z}})();
