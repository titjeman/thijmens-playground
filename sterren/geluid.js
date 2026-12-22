// Nagebootste geluiden per wereld, live gemaakt met WebAudio (geen opnames)
const Geluid=(()=>{
const S={ // wind:[toonhoogte,breedte,sterkte,vlaagsnelheid]
 Venus:{wind:[95,1.2,.5,.08],brom:[38,.5],tx:'Zware, trage lucht en dof gerommel'},
 Mars:{wind:[260,.8,.22,.22],dof:700,tx:'IJle wind, zacht en dof'},
 Jupiter:{wind:[190,.6,.45,.13],brom:[30,.35],donder:1,tx:'Storm met donder in de diepte'},
 Saturn:{wind:[420,1.4,.42,.18],tx:'Een straalstroom die nooit stopt'},
 Uranus:{wind:[620,2.5,.28,.11],tx:'IJskoude, ijle wind'},
 Neptune:{wind:[340,1.1,.55,.4],brom:[44,.25],tx:'De hardste wind van het zonnestelsel'},
 Titan:{wind:[150,.8,.25,.06],drup:1,tx:'Dikke lucht met trage druppels methaan'},
 Io:{brom:[27,.8],tx:'Het trillen van de grond, hoorbaar gemaakt'}};
let ac=null,uit=null,hg=null,vol_=.8;
function stop(){if(!uit)return;const u=uit;uit=null;clearInterval(u.klok);try{u.g.gain.setTargetAtTime(0,ac.currentTime,.2)}catch{}setTimeout(()=>{u.n.forEach(x=>{try{x.stop()}catch{}});u.g.disconnect()},900)}
function start(k){stop();const s=S[k];if(!s)return false;ac??=new(self.AudioContext||self.webkitAudioContext)();ac.resume();const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(.8,ac.currentTime,.6);if(!hg){hg=ac.createGain();hg.connect(ac.destination)}dm=1;hg.gain.value=vol_*1.25;g.connect(hg);const n=[];
 const L=ac.sampleRate*4,b=ac.createBuffer(1,L,ac.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<L;i++){v=(v+.02*(Math.random()*2-1))/1.02;d[i]=v*3.5}const X=ac.sampleRate/2|0;for(let i=0;i<X;i++)d[L-X+i]=d[L-X+i]*(1-i/X)+d[i]*(i/X); // zachte naad
 const ruis=(uitg,r=1)=>{const q=ac.createBufferSource();q.buffer=b;q.loop=true;q.loopStart=.5;q.loopEnd=4;q.playbackRate.value=r;q.connect(uitg);q.start();n.push(q)};
 if(s.wind){const[f,Q,a,v]=s.wind;for(const m of[1,1.7]){const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*m;bp.Q.value=Q;const w=ac.createGain();w.gain.value=a*(m===1?3:1.6);const lf=ac.createOscillator(),lg=ac.createGain(),lh=ac.createGain();lf.frequency.value=v*m;lg.gain.value=f*m*.45;lh.gain.value=w.gain.value*.5;lf.connect(lg).connect(bp.frequency);lf.connect(lh).connect(w.gain);lf.start();n.push(lf);ruis(bp,m===1?1:1.3);bp.connect(w).connect(g)}}
 if(s.brom){const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=s.brom[0]*4;const w=ac.createGain();w.gain.value=s.brom[1]*3.4;ruis(lp,.45);lp.connect(w).connect(g);const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=s.brom[0]*1.6;og.gain.value=s.brom[1]*.25;o.connect(og).connect(g);o.start();n.push(o)}
 const klap=()=>{if(s.donder){const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(420,ac.currentTime);lp.frequency.exponentialRampToValueAtTime(50,ac.currentTime+2.6);const w=ac.createGain();w.gain.setValueAtTime(0,ac.currentTime);w.gain.linearRampToValueAtTime(4.5,ac.currentTime+.06);w.gain.exponentialRampToValueAtTime(.01,ac.currentTime+3);const q=ac.createBufferSource();q.buffer=b;q.connect(lp).connect(w).connect(g);q.start(0,Math.random());q.stop(ac.currentTime+3.1)}
  if(s.drup){const o=ac.createOscillator(),w=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(260+Math.random()*160,t);o.frequency.exponentialRampToValueAtTime(90,t+.13);w.gain.setValueAtTime(.16,t);w.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(w).connect(g);o.start();o.stop(t+.2)}};
 uit={g,n,klok:s.donder?setInterval(()=>Math.random()<.35&&klap(),1800):s.drup?setInterval(klap,310):0};return true}
let dm=1;function demp(x){dm=x;if(hg)hg.gain.setTargetAtTime(vol_*1.25*dm,ac.currentTime,x<1?.9:1.6)}
return{demp,vol(x){vol_=x;if(hg)hg.gain.value=x*1.25},stilte(a){if(ac)a?ac.suspend():ac.resume()},start,stop,S,get aan(){return!!uit}}})();
