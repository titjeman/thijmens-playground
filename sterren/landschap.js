// Uitzicht ter plekke: een berekend landschap of wolkendek met de juiste lucht, zon en zwaarte van die wereld
const Landschap=(()=>{
// Eén bron, vier soorten programma. #if haalt eruit wat deze wereld niet heeft: wolken en rotsgrond zaten vroeger in één programma, en dat vertalen zette Windows 110 seconden stil.
// textureLod in plaats van texture2D: zonder die vaste laag rolt Windows elke lus met een plaatje helemaal uit, en dat was het grootste deel van die tijd.
const KOP2='#version 300 es\n#define uit_ kl_\nout highp vec4 kl_;\n',KOP1='#define textureLod(a,b,c) texture2D(a,b)\n#define uit_ gl_FragColor\n';
const FS=`precision highp float;precision highp int;
uniform vec2 R;uniform float T,yaw,pit,ruw,krater,wolk,mist,zongr,sterren,deeltje,barst,flits,bolr,golf,zaad,ringb,meer,rots,slier,rook,vlak,hoog,duik;uniform vec2 pos,mp;uniform vec4 dg[4];uniform vec3 dk;uniform vec3 wv;uniform vec3 zon,zk,lo,hi,ga,gb,mk,bol,bolk;uniform sampler2D X,V;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p,int o){float s=0.,a=.5;for(int i=0;i<7;i++){if(i>=o)break;s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.47;}return s;}
float kr(vec2 p,float s){vec2 g=floor(p/s),f=fract(p/s)-.5;float w=h(g+s);if(w<.5)return 0.;vec2 o=vec2(h(g+1.7),h(g+5.3))*.36-.18;float r=.14+.18*h(g+2.9),d=length(f-o)/r;return s*r*(d<1.?mix(-.42,.16,d*d*d):.16*exp(-(d-1.)*4.)*smoothstep(.5,.36,max(abs(f.x),abs(f.y))));}
#if !WOLK
float H(vec2 p,int o){p+=zaad*vec2(37.,-23.);
 float a=ruw*(fb(p*.11,o)*3.6-1.9);a+=ruw*2.2*smoothstep(14.,60.,length(vec2(p.y-zaad*-23.,(p.x-zaad*37.)*.6)))*fb(p*.045+7.,3);
#if GOLF
 a+=golf*(.5+.5*sin(p.x*1.1+p.y*.55+fb(p*.35,3)*5.))*.32;
#endif
#if KRATER
 a+=krater*(kr(p,17.)+kr(p+31.,7.)+kr(p+5.,2.9)*.8+(o>4?kr(p,1.1)*.7:0.));
#endif
#if VLAK
 a+=9.*smoothstep(26.,60.,length(vec2(p.y-zaad*-23.,(p.x-zaad*37.)*.55)))*pow(fb(p*.09+2.,4),1.6);
#endif
#if BARST
 {float v=abs(fb(p*.55,4)-.45);a-=barst*.35*smoothstep(.05,0.,v);}
#endif
#if ROTS
 {for(int i=0;i<2;i++){float s=i==0?1.7:.62;vec2 g=floor(p/s),f=fract(p/s)-.5;float w=h(g+s);if(w>.72){vec2 q=vec2(h(g+1.7),h(g+5.3))*.4-.2;float k=.1+.2*h(g+2.9);vec2 e=(f-q)/k;e.x*=.8+.5*h(g+4.);float l=dot(e,e);if(l<1.)a+=rots*s*k*sqrt(1.-l)*(.45+.9*n(p*6./s));}}}
#endif
 return max(a,meer);}
#endif
#if !METEN
vec3 lucht(vec3 d){float y=max(d.y,0.);vec3 c=mix(lo,hi,pow(min(1.,y*1.5),.55));float m=dot(d,zon);
#if SLIER
 {vec2 q=d.xz/(y+.12);float v=fb(vec2(q.x*.35-T*.12,q.y*1.5)+zaad,5);c=mix(c,vec3(.92,.97,1.),slier*smoothstep(.5,.78,v)*smoothstep(.02,.2,y));}
#endif
#if RINGB
 {vec3 a=vec3(0.,sin(ringb),-cos(ringb));float k=-a.y/dot(d,a);if(k>0.){float w=length(vec3(0,1,0)+d*k);if(w>1.236&&w<2.27){float b=.45+.55*n(vec2(w*34.,1.))*(.5+.5*n(vec2(w*90.,4.)));b*=smoothstep(1.236,1.5,w)*.7+.3;b*=1.-.95*smoothstep(1.945,1.955,w)*smoothstep(2.03,2.02,w);c=mix(c,vec3(1.,.95,.82)*1.15,.8*b*smoothstep(0.,.12,y));}}}
#endif
#if ROOK
 {vec2 v=vec2(atan(d.x,d.z)+.34,d.y);float b=.02+v.y*.55;float pl=smoothstep(b,b*.2,abs(v.x+.03*sin(v.y*30.+T*.5)))*smoothstep(.34,.05,v.y)*smoothstep(-.01,.02,v.y);c+=rook*vec3(.55,.62,.8)*pl*(.45+.9*fb(vec2(v.x*18.,v.y*14.-T*.5),4));c+=rook*vec3(1.2,.35,.08)*exp(-length(v*vec2(1.,1.6))*26.);}
#endif
#if STERREN
 {vec2 s=vec2(atan(d.x,d.z),d.y)*62.;vec2 g=floor(s),f=fract(s)-.5;float r=h(g);if(r>.86){vec2 o=vec2(h(g+3.),h(g+8.))*.6-.3;c+=sterren*vec3(1.,.97,.92)*(.25+1.1*pow(h(g+1.),4.))*smoothstep(.09,0.,length(f-o));}}
#endif
#if BOLR
 {vec3 b=normalize(bol);float cs=dot(d,b),r=sin(bolr);vec3 e=d-b*cs;float l=length(e)/r;if(cs>0.&&l<1.){vec3 rr=normalize(cross(vec3(0,1,0),b)),uu=cross(b,rr);vec3 N=vec3(dot(e,rr)/r,dot(e,uu)/r,sqrt(1.-l*l));vec2 uv=vec2(atan(N.x,N.z)/6.2832+.5,.5-asin(N.y)/3.14159);vec3 t=textureLod(X,uv,0.).rgb;t*=t;vec3 sl=normalize(vec3(dot(zon,rr),dot(zon,uu),-dot(zon,b)+.35));c=mix(c,c*.2+t*bolk*1.5*max(0.,dot(N,sl)),smoothstep(1.,.985,l)*(1.-mist*8.>0.?1.-mist*8.:.15));}}
#endif
 float ang=acos(clamp(m,-1.,1.));c+=zk*(smoothstep(zongr*1.04,zongr*.96,ang)*3.+exp(-ang*(sterren>.4?26.:9.))*(sterren>.4?.5:.45)+(sterren>.4?.025:.22)*exp(-ang*3.));return c;}
#if WOLK
float v3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 q=(i.xy+vec2(37.,239.)*i.z)+f.xy;vec2 g=textureLod(V,(q+.5)/256.,0.).yx;return mix(g.x,g.y,f.z);}
float D(vec3 p,bool fijn){
#if WERVEL
 {vec2 m=p.xz-vec2(-5.,pos.y+17.);float r=length(m),a=2.6*exp(-r*.16);m=mat2(cos(a),-sin(a),sin(a),cos(a))*m;p.xz=m;p.y+=.9*exp(-r*r*.05)-.75*exp(-(r-6.5)*(r-6.5)*.12);}
#endif
 vec3 q=p*wv-vec3(T*.09-zaad*7.3,0.,zaad*11.);q.x+=.5*sin(p.z*.16);float f=.5*v3(q);q=q*2.02+vec3(0.,T*.05,0.);f+=.25*v3(q);q*=2.03;f+=.125*v3(q);if(fijn){q*=2.01;f+=.0625*v3(q);q*=2.02;f+=.035*v3(q);}return clamp(.12-p.y-.0*p.z+.75*sin(p.z*.2+1.4*sin(p.x*.07))+2.9*(f-.48)*1.5,0.,1.);}
vec4 dek(vec3 o,vec3 d,float st){vec4 s=vec4(0);float t=(1.9-o.y)/min(d.y,-1e-4);t=o.y>1.9?max(0.,t):0.;t+=.05+st*.12;for(int i=0;i<58;i++){if(s.a>.985||t>60.)break;vec3 p=o+d*t;if(p.y>1.95&&d.y>0.)break;float e=D(p,t<14.);if(e>.01){float di=clamp((e-D(p+zon*.42,false))/.55,0.,1.);vec3 k=mix(gb,ga,smoothstep(.25,1.,e)*.85);k=mix(k,k*mix(ga*1.5,vec3(1.1),.5),.5+.5*sin(p.z*.22+1.6));vec3 c=k*(mix(lo,hi,.45)*.42+zk*di*2.1+.02);c=mix(c,mix(lo,mk,.5),1.-exp(-mist*.22*t*t));float a=e*min(1.,.42*max(1.,t*.18));s+=vec4(c*a,a)*(1.-s.a);}t+=max(.1,.034*t);}return s;}
#endif
#if DING
// vindplaatsen: 1 maanlander, 2 vlag, 3 karretje, 4 Venera, 5 Huygens, 6 rots of ijspiek, 7 helikopter
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float kap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
float cyl(vec3 p,float r,float l){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,l);return min(max(d.x,d.y),0.)+length(max(d,0.));}
vec2 un(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 O(vec3 p,float k){
#if K1
 if(k<1.5){vec3 q=abs(p);float a=max(max(q.x,q.z),(q.x+q.z)*.7071);vec2 r=vec2(max(a-1.35,abs(p.y-1.35)-.5),1.);r=un(r,vec2(cyl(p-vec3(0.,.62,0.),.42,.2),3.));vec3 l=vec3(q.x<q.z?vec2(q.z,q.x):vec2(q.x,q.z),p.y).xzy;r=un(r,vec2(min(kap(l,vec3(1.25,1.5,0.),vec3(2.5,.12,0.),.06),kap(l,vec3(1.2,.95,.5),vec3(2.2,.5,0.),.04)),3.));r=un(r,vec2(cyl(l-vec3(2.5,.06,0.),.34,.05),1.));return r;}
#endif
#if K2
 if(k<2.5){vec2 r=vec2(kap(p,vec3(0.),vec3(0.,1.75,0.),.025),3.);return un(r,vec2(bx(p-vec3(.45,1.45,.05*sin(p.x*7.)),vec3(.44,.27,.012)),4.));}
#endif
#if K3
 if(k<3.5){vec2 r=vec2(bx(p-vec3(0.,.78,0.),vec3(.42,.15,.8))-.03,4.);vec3 q=vec3(abs(p.x)-.72,p.y-.27,abs(p.z-.0)<.4?p.z:abs(p.z)-.82);float w=max(abs(length(q.yz)-.2)-.07,abs(q.x)-.12);r=un(r,vec2(w*.8,3.));vec3 s=vec3(abs(p.x),p.yz);r=un(r,vec2(min(kap(s,vec3(.6,.62,.82),vec3(.6,.75,0.),.035),kap(s,vec3(.6,.75,0.),vec3(.6,.5,-.82),.035)),3.));r=un(r,vec2(kap(p,vec3(.25,.9,.6),vec3(.25,1.65,.6),.045),3.));r=un(r,vec2(bx(p-vec3(.25,1.72,.6),vec3(.2,.1,.1)),4.));r=un(r,vec2(bx(p-vec3(0.,.95,-.95),vec3(.16,.14,.22)),3.));return un(r,vec2(kap(p,vec3(-.2,.7,.8),vec3(-.35,.75,1.45),.05),1.));}
#endif
#if K4
 if(k<4.5){vec2 r=vec2(length(p-vec3(0.,1.05,0.))-.55,4.);r=un(r,vec2(cyl(p-vec3(0.,1.62,0.),.95,.035),4.));r=un(r,vec2(cyl(p-vec3(0.,1.95,0.),.32,.3),4.));vec2 q=vec2(length(p.xz)-.68,p.y-.12);r=un(r,vec2(length(q)-.13,3.));float a=atan(p.z,p.x);a=mod(a+.3927,.7854)-.3927;vec3 s=vec3(length(p.xz)*cos(a),p.y,length(p.xz)*sin(a));return un(r,vec2(kap(s,vec3(.68,.15,0.),vec3(.42,.8,0.),.03),3.));}
#endif
#if K5
 if(k<5.5){vec3 q=p-vec3(0.,.28,0.);float a=length(q*vec3(1.,2.6,1.))-.75;vec2 r=vec2(a*.4,1.);r=un(r,vec2(cyl(q-vec3(0.,.16,0.),.52,.12),4.));return un(r,vec2(kap(q,vec3(.2,.2,0.),vec3(.3,.75,0.),.015),3.));}
#endif
#if K6
 if(k<6.5){vec3 q=p;q.xz=mat2(.8,.6,-.6,.8)*q.xz;float a=n(p.xz*2.4+p.y*1.1)*.16;float d=dot(abs(q),normalize(vec3(1.,.42,1.)))-.62-a;q=p-vec3(.7,0.,.2);d=min(d,dot(abs(q),normalize(vec3(1.,.5,.8)))-.34-a*.6);return vec2(d*.8,5.);}
#endif
#if K7
 vec2 r=vec2(bx(p-vec3(0.,.42,0.),vec3(.12))-.01,1.);r=un(r,vec2(kap(p,vec3(0.,.5,0.),vec3(0.,.85,0.),.02),3.));float a=T*9.;vec3 q=p-vec3(0.,.72,0.);q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;r=un(r,vec2(min(bx(q,vec3(.8,.008,.05)),bx(q.zyx-vec3(0.,.1,0.),vec3(.8,.008,.05))),3.));vec3 s=abs(p);return un(r,vec2(kap(vec3(s.x,p.y,s.z),vec3(.1,.4,.1),vec3(.34,.0,.34),.014),3.));
#else
 return vec2(1e3,5.);
#endif
}
#endif
#endif
void main(){
#if METEN
 float y=clamp(H(mp,4)/40.+.5,0.,.9999);uit_=vec4(floor(y*255.)/255.,fract(y*255.),0.,1.);
#else
 vec2 u=(gl_FragCoord.xy-.5*R)/R.y*1.15;float cy=cos(yaw),sy=sin(yaw),cp=cos(pit),sp=sin(pit);vec3 d=normalize(vec3(u.x,u.y,1.));d=vec3(d.x,cp*d.y+sp*d.z,-sp*d.y+cp*d.z);d=vec3(cy*d.x+sy*d.z,d.y,-sy*d.x+cy*d.z);
#if WOLK
 vec3 s=lucht(d);vec3 o=vec3(pos.x,2.35,pos.y);vec4 w=dek(o,normalize(d-vec3(0.,.02,0.)),h(gl_FragCoord.xy+fract(T)));float ho=smoothstep(.0,-.05,d.y);vec3 c=mix(s,mix(lo,mk,.5),ho);c=c*(1.-w.a)+w.rgb;if(duik>0.){float a=smoothstep(0.,.35,duik);vec3 dz=mix(mix(lo,ga,.5),ga*.12,smoothstep(.1,.8,duik))+vec3(.5,.13,.02)*smoothstep(.65,1.,duik)*(.5+.5*fb(u*2.5+vec2(0.,-T*.7),4));float st2=fb(vec2(u.x*2.4+T*.12,u.y*3.+T*.9),5);c=mix(c,dz*(.55+.9*st2),a*.96);}
#if FLITS
  {float q=floor(T*.9);float k=step(.8,h(vec2(q,3.)))*exp(-fract(T*.9)*7.)*(.6+.4*sin(T*70.));vec3 b=normalize(vec3(h(vec2(q,1.))*1.6-.8,-.16,1.));c+=vec3(.75,.8,1.)*flits*k*w.a*exp(-acos(clamp(dot(d,b),-1.,1.))*7.)*1.4;}
#endif
  c*=1.-.2*dot(u,u);uit_=vec4(pow(1.-exp(-c*1.5),vec3(1./2.1)),1.);
#else
 vec3 o=vec3(pos.x,0.,pos.y);o.y=max(H(o.xz,4),H(o.xz+vec2(0.,1.2),4)*.6+H(o.xz,4)*.4)+1.25+hoog;
 float t=.05,g=-1.;for(int i=0;i<90;i++){vec3 p=o+d*t;float y=p.y-H(p.xz,4);if(y<.002*t){g=t;break;}t+=max(.02,y*.42)+t*.004;if(t>130.||(d.y>0.&&p.y>14.))break;}
 if(g<0.&&(d.y<-.004||(t<130.&&o.y+d.y*t<13.)))g=min(t,130.);
 vec3 s=lucht(d),c=s;
#if DING
 float od=-1.,om=0.;vec3 oN=vec3(0);for(int i=0;i<4;i++){vec4 q=dg[i];float k=floor(q.w);if(k<.5)continue;vec3 b=o-vec3(q.x,q.y+1.2,q.z);float bb=dot(b,d),D2=bb*bb-dot(b,b)+10.5;if(D2<0.)continue;float w=max(0.,-bb-sqrt(D2)),e2=-bb+sqrt(D2);if(e2<0.||g>0.&&w>g)continue;float hk=fract(q.w)*6.2832,ch=cos(hk),sh2=sin(hk);for(int j=0;j<64;j++){vec3 l=o+d*w-vec3(q.x,q.y,q.z);l.xz=mat2(ch,-sh2,sh2,ch)*l.xz;vec2 z=O(l,k);if(z.x<.002+w*.0007){if((g<0.||w<g+.05)&&(od<0.||w<od)){od=w;om=z.y;vec2 h2=vec2(.004,0.);vec3 nn=normalize(vec3(O(l+h2.xyy,k).x-O(l-h2.xyy,k).x,O(l+h2.yxy,k).x-O(l-h2.yxy,k).x,O(l+h2.yyx,k).x-O(l-h2.yyx,k).x));nn.xz=mat2(ch,sh2,-sh2,ch)*nn.xz;oN=nn;}break;}w+=z.x;if(w>e2)break;}}
 if(od>0.){float li=max(0.,dot(oN,zon));vec3 b=om<1.5?vec3(.72,.48,.16):om<3.5?vec3(.11,.115,.125):om<4.5?vec3(.74,.74,.72):dk;vec3 hv=normalize(zon-d);float sp=pow(max(0.,dot(oN,hv)),om<1.5?22.:34.);c=b*(zk*li*1.3+mix(lo,hi,.5)*.7*(.5+.5*oN.y)+.05)+zk*sp*(om<4.5?.35:.12);c=mix(c,mk,1.-exp(-od*mist));}
 else
#endif
 if(g>0.){vec3 p=o+d*g;float e=max(.012,g*.006);float ver=smoothstep(22.,85.,g);vec3 hh=vec3(0.);for(int i=0;i<3;i++){float q=H(p.xz+(i==0?vec2(0.):i==1?vec2(e,0.):vec2(0.,e)),7);hh+=i==0?vec3(q,0.,0.):i==1?vec3(0.,q,0.):vec3(0.,0.,q);}float a=hh.x;vec3 N=normalize(vec3(a-hh.y,e,a-hh.z));bool nat=vlak<.5&&a<=meer+.001;if(vlak>.5&&a<=meer+.001){N=normalize(vec3(.06*(n(p.xz*1.4)-.5),1.,.06*(n(p.xz*1.4+5.)-.5)));}if(nat)N=normalize(vec3(.015*(n(p.xz*3.+T*.4)-.5),1.,.03*(n(p.xz*vec2(1.5,5.)+T*.5)-.5)));
  float li=max(0.,dot(N,zon)),sh=1.;{float q=.15;for(int i=0;i<14;i++){vec3 w=p+zon*q;float y=w.y-H(w.xz,4);sh=min(sh,smoothstep(-.02,.06+q*.03,y));q*=1.45;}}sh=mix(sh,.75,ver);N=normalize(mix(N,vec3(0.,1.,0.),ver*.8));li=max(0.,dot(N,zon));
#if DING
  for(int i=0;i<4;i++){if(dg[i].w<.5)continue;vec2 q=p.xz-dg[i].xz;float a=dot(q,normalize(zon.xz)),r0=length(q+normalize(zon.xz)*clamp(-a,0.,2.4));sh*=mix(.25,1.,smoothstep(.35,1.35,r0+(floor(dg[i].w)==2.?.9:0.)));}
#endif
  float v=fb(p.xz*.7,5);vec3 b=mix(ga,gb,smoothstep(.3,.7,v+N.y*.25-.12));if(wolk<.5)b*=.72+.5*n(p.xz*9.)*exp(-g*.08)+.1;
#if BARST
  {float k=abs(fb(p.xz*.55,4)-.45);b*=mix(.45,1.,smoothstep(0.,.05,k));}
#endif
  c=b*(zk*li*sh*1.25+mix(lo,hi,.5)*.55*(.5+.5*N.y)+.012);float f=1.-exp(-g*mist*1.);
#if NAT
  if(nat)c=mix(vec3(.03,.018,.01),lucht(reflect(d,N))*.72,.25+.75*pow(1.-max(0.,dot(-d,N)),3.));
#endif
  vec3 ms=mix(mk,lucht(normalize(vec3(d.x,.02,d.z))),sterren>.4?0.:.45);c=mix(c,ms,f);}
#if FLITS
 {float w=floor(T*.9);float k=step(.8,h(vec2(w,3.)))*exp(-fract(T*.9)*7.)*(.6+.4*sin(T*70.));vec3 b=normalize(vec3(h(vec2(w,1.))*1.6-.8,-.05,1.));c+=vec3(.75,.8,1.)*flits*k*exp(-acos(clamp(dot(d,b),-1.,1.))*5.);}
#endif
#if DEELTJE
 {for(int i=0;i<3;i++){float l=float(i);vec2 q=u*(5.+l*5.)+vec2(deeltje>1.5?T*.35:-T*(2.2+l),deeltje>1.5?T*(3.4-l*.7):T*.12);vec2 k=floor(q),z=fract(q)-.5;float w=h(k+l*7.);if(w>.72){vec2 m=vec2(h(k+2.),h(k+6.))*.6-.3;z-=m;float a=deeltje>1.5?smoothstep(.03,0.,abs(z.x-z.y*.1))*smoothstep(.22,.0,abs(z.y)):smoothstep(.05,0.,length(z*vec2(.45,1.)));c=mix(c,(deeltje>1.5?vec3(1.,.9,.6):mk*1.25),a*.35);}}}
#endif
 c*=1.-.25*dot(u,u);uit_=vec4(pow(1.-exp(-c*1.5),vec3(1./2.1)),1.);
#endif
#endif
}`;
// zongr = schijnbare straal van de zon in radialen (op aarde .00465), hier echt op schaal
const Z=.00465,basis={ruw:.7,krater:0,wolk:0,mist:.004,sterren:0,deeltje:0,barst:0,flits:0,golf:0,bolr:0,zaad:0,ringb:0,meer:-99,rots:0,slier:0,rook:0,vlak:0,hoog:0,duik:0,dk:[.5,.45,.4],wv:[.5,.8,.5],bol:[0,.4,1],bolk:[1,1,1],zk:[1,.95,.85],zon:[.45,.32,.83]};
const W={
Moon:{zonw:1,bolr:.0166,rots:.5,ruw:.55,krater:1,sterren:.55,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.2,.195,.185],gb:[.42,.41,.39],mk:[0,0,0],zongr:Z,zon:[-.75,.3,.6],bol:[.16,.40,1],tex:'earth.jpg'},
Mercury:{zonw:1,zaad:7,rots:.5,ruw:.6,krater:1,sterren:.5,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.2,.18,.16],gb:[.43,.39,.35],mk:[0,0,0],zk:[1.35,1.3,1.2],zongr:Z*2.6,zon:[.3,.36,.9]},
Venus:{zaad:4,rots:.35,ruw:.3,barst:1,mist:.045,lo:[.82,.46,.12],hi:[.62,.36,.1],ga:[.3,.17,.08],gb:[.5,.29,.13],mk:[.82,.45,.12],zk:[.42,.24,.07],zongr:.25,zon:[.1,.75,.65]},
Mars:{zonw:1,zaad:2.6,rots:.75,ruw:.75,golf:.6,krater:.3,mist:.011,deeltje:1,lo:[.72,.5,.34],hi:[.36,.25,.19],ga:[.34,.14,.07],gb:[.62,.31,.16],mk:[.7,.47,.31],zk:[1,.92,.82],zongr:Z*.66,zon:[.38,.2,.9]},
Jupiter:{zonw:1,wolk:1,mist:.011,flits:1,lo:[.8,.62,.42],hi:[.2,.25,.36],ga:[.55,.36,.21],gb:[.95,.86,.72],mk:[.78,.6,.42],zk:[.95,.85,.7],zongr:Z*.19,zon:[-.4,.24,.9]},
Saturn:{zonw:1,zaad:1,ringb:.42,wv:[.3,.9,.75],wolk:1,mist:.014,flits:.4,lo:[.9,.74,.44],hi:[.36,.36,.36],ga:[.7,.54,.3],gb:[.98,.88,.64],mk:[.88,.72,.44],zk:[.8,.7,.5],zongr:Z*.105,zon:[.42,.26,.87]},
Uranus:{zonw:1,zaad:2,slier:.25,wv:[.22,.7,.32],wolk:1,mist:.018,lo:[.45,.74,.78],hi:[.1,.3,.4],ga:[.32,.6,.66],gb:[.78,.95,.96],mk:[.46,.74,.78],zk:[.5,.6,.6],zongr:Z*.052,zon:[-.3,.3,.9]},
Neptune:{zonw:1,zaad:3.4,slier:.85,wv:[.28,1.1,1.],wolk:1,mist:.014,lo:[.2,.42,.76],hi:[.03,.1,.3],ga:[.13,.3,.62],gb:[.75,.88,1],mk:[.2,.42,.75],zk:[.45,.52,.62],zongr:Z*.033,zon:[.35,.28,.9]},
Titan:{zaad:3,meer:-.2,rots:.35,ruw:1.1,mist:.022,lo:[.7,.42,.14],hi:[.5,.3,.1],ga:[.2,.11,.05],gb:[.36,.21,.09],mk:[.68,.4,.14],zk:[.2,.12,.05],zongr:.0001,deeltje:2},
Pluto:{zonw:1,zaad:9,rots:.5,ruw:.5,meer:-.35,vlak:1,sterren:.6,mist:.0012,lo:[.07,.11,.19],hi:[0,0,0],ga:[.78,.66,.54],gb:[1,.95,.87],mk:[.08,.12,.2],zk:[1.5,1.45,1.4],zongr:.0009,zon:[-.5,.26,.85]},
Io:{zonw:1,zaad:6,rots:.7,rook:1,ruw:.75,sterren:.5,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.42,.26,.07],gb:[.82,.7,.28],mk:[0,0,0],zongr:Z*.19,zon:[.7,.28,.5],bolr:.17,bol:[.2,.5,1],tex:'jupiter.jpg'},
Ganymede:{zonw:1,zaad:8,ruw:.5,krater:.5,golf:1.1,sterren:.55,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.3,.28,.26],gb:[.68,.67,.64],mk:[0,0,0],zongr:Z*.19,zon:[-.5,.3,.8],bolr:.066,bol:[.22,.42,1],tex:'jupiter.jpg'},
Callisto:{zonw:1,zaad:5,ruw:.4,krater:1,rots:.5,sterren:.55,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.16,.14,.12],gb:[.5,.47,.43],mk:[0,0,0],zongr:Z*.19,zon:[.55,.26,.8],bolr:.038,bol:[-.2,.42,1],tex:'jupiter.jpg'},
Europa:{zonw:1,zaad:0,ruw:.35,barst:1.2,sterren:.5,mist:0,lo:[0,0,0],hi:[0,0,0],ga:[.5,.4,.34],gb:[.86,.86,.84],mk:[0,0,0],zongr:Z*.19,zon:[-.8,.3,.5],bolr:.104,bol:[.2,.36,1],tex:'jupiter.jpg'}};
const SOM=['ruw','krater','wolk','mist','zongr','sterren','deeltje','barst','flits','golf','bolr','zaad','ringb','meer','rots','slier','rook','vlak'],DRIE=['zon','zk','lo','hi','ga','gb','mk','bol','bolk','wv','dk'];
function maak(cv){const opt={antialias:false,preserveDrawingBuffer:true},g2=cv.getContext('webgl2',opt),gl=g2||cv.getContext('webgl',opt);if(!gl)return null;const par=gl.getExtension('KHR_parallel_shader_compile'),VS=(g2?'#version 300 es\nin':'attribute')+' vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 // programma's per soort uitzicht. begin() vraagt de telefoon om te vertalen en gaat meteen verder; af() kijkt of het klaar is zonder te wachten
 const PR={};let vers=0;
 const begin=k=>PR[k]??=(()=>{const pr=gl.createProgram(),sh=[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,(g2?KOP2:KOP1)+k+FS]].map(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o);return o});gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);return{pr,sh,U:{},vers:-1,af:false,t:performance.now()}})();
 const af=(P,nu)=>{if(P.af)return true;if(!nu&&(par?!gl.getProgramParameter(P.pr,par.COMPLETION_STATUS_KHR):performance.now()-P.t<60))return false;P.af=true;if(!gl.getProgramParameter(P.pr,gl.LINK_STATUS)&&!gl.isContextLost()){P.mis=true;console.error('landschap',P.sh.map(o=>gl.getShaderInfoLog(o)).join(' ').slice(0,900),gl.getProgramInfoLog(P.pr))}P.sh.forEach(o=>gl.deleteShader(o));return true};
 const u=(P,n)=>n in P.U?P.U[n]:P.U[n]=gl.getUniformLocation(P.pr,n);
 // alles wat per wereld vaststaat hoeft er maar één keer in
 const pak=P=>{gl.useProgram(P.pr);if(P.vers===vers)return;P.vers=vers;for(const k of SOM)gl.uniform1f(u(P,k),w[k]);for(const k of DRIE)gl.uniform3fv(u(P,k),w[k]);gl.uniform2f(u(P,'R'),cv.width,cv.height);gl.uniform4fv(u(P,'dg'),ding);gl.uniform1i(u(P,'X'),0);gl.uniform1i(u(P,'V'),1)};
 const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);const leeg=()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([90,90,90,255]));leeg();{const N=256,g=new Uint8Array(N*N),d=new Uint8Array(N*N*4);let s=12345;for(let i=0;i<N*N;i++){s=s*16807%2147483647;g[i]=s%256}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;d[i*4]=g[((y+239)%N)*N+(x+37)%N];d[i*4+1]=g[i];d[i*4+3]=255}gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);gl.activeTexture(gl.TEXTURE0)}for(const[p,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v);
 let raf=0,yaw=0,pit=.05,t0=0,vorig=0,zicht=true,w=null,kw=cv.id==='lcv'?.48:.62,sl=null,soort='',dingL=[],liggen=false,beurt=0;const ding=new Float32Array(16),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
 // welke stukken heeft dit uitzicht nodig?
 const vlag=(meten)=>{const J=(n,v)=>`#define ${n} ${v?1:0}\n`,W_=w.wolk>.5,k=new Set(W_?[]:dingL.map(q=>min(7,Math.floor(q.k))));return J('METEN',meten)+J('WOLK',W_)+J('GOLF',w.golf>0)+J('KRATER',w.krater>0)+J('VLAK',w.vlak>.5)+J('NAT',w.meer>-50&&w.vlak<.5)+J('BARST',w.barst>0)+J('ROTS',w.rots>0)+(meten?'':J('SLIER',w.slier>0)+J('RINGB',w.ringb>0)+J('ROOK',w.rook>0)+J('STERREN',w.sterren>0)+J('BOLR',w.bolr>0)+J('FLITS',w.flits>0)+J('WERVEL',W_&&w.flits>.5)+J('DEELTJE',!W_&&w.deeltje>0)+J('DING',k.size)+[1,2,3,4,5,6,7].map(i=>J('K'+i,k.has(i))).join(''))};
 const {min}=Math,kies=()=>{soort=vlag(false);const P=begin(soort);if(dingL.length&&!w.wolk)begin(vlag(true));return P};
 let loop=null;const teken=(t,nu=true)=>{const P=kies();if(!af(P,nu))return false;if(dingL.length&&!liggen&&!w.wolk&&!leg(nu))return false;pak(P);if(loop)gl.uniform2f(u(P,'pos'),loop.x,loop.z);else gl.uniform2f(u(P,'pos'),0,t*(w?.wolk?.35:.12));gl.uniform1f(u(P,'hoog'),loop?.y||0);gl.uniform1f(u(P,'duik'),loop?.duik||0);gl.uniform1f(u(P,'T'),t);gl.uniform1f(u(P,'yaw'),yaw);gl.uniform1f(u(P,'pit'),pit);gl.drawArrays(gl.TRIANGLES,0,3);return true};
 const maat=()=>{const d=min(devicePixelRatio||1,2)*kw;cv.width=Math.max(2,cv.clientWidth*d);cv.height=Math.max(2,cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);vers++};
 const io=new IntersectionObserver(e=>zicht=e.at(-1).isIntersecting);let tel=0,som=0,traag=0,proef=0,eerst=null;const heel=()=>{if(proef){kw=proef;proef=0;maat()}};
 // De eerste beelden zijn klein: op een toestel zonder snelle videochip staat het scherm dan geen tel stil. Gaat het vlot, dan meteen op volle scherpte

 function lus(n){raf=requestAnimationFrame(lus);if(!zicht||n-vorig<(loop?30:38)||cv.id!=='lcv'&&document.body.classList.contains('laag'))return;const dt=n-vorig;vorig=n;if(eerst){if(!teken(6+n/1000%600,false))return;const f=eerst;eerst=null;tel=som=traag=0;t0=1;f();return}if(proef&&dt<60){if(++tel>2){heel();tel=som=0}teken(6+n/1000%600);return}if(dt>240&&dt<6000){proef=0;if(++traag>1&&kw>.16){traag=0;kw*=.6;maat()}}else traag=0;if(dt<600&&++tel>4){som+=dt;if(tel===24){if(som/20>(loop?52:75)&&kw>(loop?.2:.3)){kw*=.68;maat()}tel=som=0}}if(stil&&t0)return;t0=1;teken(6+n/1000%600)}
 cv.style.touchAction='pan-y';cv.onpointerdown=e=>{sl=Scherm.xy(e);try{cv.setPointerCapture(e.pointerId)}catch{}};cv.onpointermove=e=>{if(!sl)return;const q=Scherm.xy(e);yaw-=(q[0]-sl[0])*.005;pit=Math.max(-.25,min(.6,pit+(q[1]-sl[1])*.004));sl=q;if(stil&&!eerst)teken(6)};cv.onpointerup=cv.onpointercancel=()=>sl=null;
 // hoogte van de grond op één plek, met een klein eigen programma
 function meet(x,z){const P=begin(vlag(true)),p=new Uint8Array(4);af(P,true);pak(P);gl.viewport(0,0,1,1);gl.uniform2f(u(P,'mp'),x,z);gl.drawArrays(gl.TRIANGLES,0,3);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);gl.viewport(0,0,cv.width,cv.height);return((p[0]+p[1]/255)/255-.5)*40}
 function leg(nu){if(!af(begin(vlag(true)),nu))return false;dingL.forEach((q,i)=>ding.set([q.x,meet(q.x,q.z)-.06,q.z,q.k+(q.d||.1)],i*4));liggen=true;vers++;return true}
 // zolang de telefoon nog vertaalt: lucht en grond in de kleuren van die wereld
 const kleur=c=>`rgb(${c.map(v=>Math.round(255*(1-Math.exp(-Math.max(0,v)*1.2))**(1/2.1)))})`,wachtbeeld=()=>{cv.style.background=`linear-gradient(${kleur(w.hi)},${kleur(w.lo)} 52%,${kleur(w.wolk?w.gb:w.mk.map((v,i)=>v*.4+w.gb[i]*.6))} 56%,${kleur(w.ga)})`;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)};
 return{loop(l,dingen=[]){loop=l;ding.fill(0);dingL=dingen.slice(0,4);liggen=false;vers++},get yaw(){return yaw},get pit(){return pit},zetYaw(a){yaw=a},meet,get klaar(){return!eerst},
 // geeft een belofte die klaar is zodra het echte beeld er staat. Het scherm blijft tot dan gewoon werken
 toon(p){cancelAnimationFrame(raf);const ik=++beurt;loop=null;dingL=[];ding.fill(0);w={...basis,...p};yaw=0;pit=.06;t0=0;if(proef)kw=proef;proef=0;if(!stil&&kw>.3){proef=kw;kw*=.5}maat();wachtbeeld();const z=Math.hypot(...w.zon);w.zon=w.zon.map(v=>v/z);leeg();if(w.tex)fetch('tex/'+w.tex).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(i=>{if(ik===beurt)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)}).catch(()=>{});io.observe(cv);vorig=performance.now();raf=requestAnimationFrame(lus);return new Promise(r=>eerst=r)},stop(){cancelAnimationFrame(raf);io.disconnect()},beeld:t=>{heel();eerst?.();eerst=null;teken(t)},kijk(a,b){yaw+=a;pit=Math.max(-.25,min(.7,pit+b))},vast(){proef=0;kw=1;maat()}}}
return{maak,W,Z}})();
